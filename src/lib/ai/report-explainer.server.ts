import { createOpenAI } from "@ai-sdk/openai";
import { APICallError, NoObjectGeneratedError, Output, streamText } from "ai";
import { z } from "zod";

import {
  createLovableAiGatewayRunIdFetch,
  getLovableAiGatewayResponseHeaders,
  getLovableAiGatewayRunId,
} from "./run-id.ts";
import { validateReportText, type ReportExplanation } from "@/lib/report-explainer";

const GATEWAY_BASE_URL = "https://ai.gateway.lovable.dev/v1";
const DEFAULT_MODEL = "openai/gpt-6.1-sol";

const explanationSchema = z.object({
  summary: z.string(),
  terms: z.array(
    z.object({
      term: z.string(),
      explanation: z.string(),
    }),
  ),
  questions: z.array(z.string()),
});

const INSTRUCTIONS = [
  "Você é um assistente acolhedor e claro do PAXCARE que ajuda pessoas pacientes a compreender o texto de laudos e exames médicos em português do Brasil.",
  "Regras essenciais:",
  "1. Escreva um resumo breve em linguagem simples e humana (2 a 3 frases) explicando do que o laudo trata, sem fazer diagnóstico, sem prescrever condutas e sem afirmar melhora ou piora clínica.",
  "2. Identifique entre 3 e 8 termos médicos, siglas ou expressões técnicas presentes no texto enviado e explique cada um em linguagem cotidiana, direta e respeitosa.",
  "3. Sugira entre 4 e 6 perguntas práticas e objetivas que a pessoa paciente pode levar para a conversa com seu médico.",
  "4. Baseie-se exclusivamente no texto enviado. Se algum trecho estiver incompleto ou pouco legível, reconheça isso com serenidade e inclua uma pergunta sugerida para esclarecer com o médico.",
  "5. Nunca invente resultados, valores ou diagnósticos que não estejam no texto.",
].join("\n");

function normalizeExplanation(raw: z.infer<typeof explanationSchema>): ReportExplanation {
  const summary = raw.summary.trim();
  const terms = raw.terms
    .map((item) => ({ term: item.term.trim(), explanation: item.explanation.trim() }))
    .filter((item) => item.term.length > 0 && item.explanation.length > 0)
    .slice(0, 10);
  const questions = raw.questions
    .map((question) => question.trim())
    .filter((question) => question.length > 0)
    .slice(0, 8);
  return { summary, terms, questions };
}

function parseFallbackJson(text: string): ReportExplanation | null {
  const trimmed = text.trim();
  if (!trimmed) return null;
  try {
    const parsed = explanationSchema.safeParse(JSON.parse(trimmed));
    if (!parsed.success) return null;
    const normalized = normalizeExplanation(parsed.data);
    if (!normalized.summary && normalized.terms.length === 0 && normalized.questions.length === 0) {
      return null;
    }
    return normalized;
  } catch {
    return null;
  }
}

function jsonResponse(body: Record<string, unknown>, status: number, runId?: string) {
  const baseHeaders = new Headers({ "Content-Type": "application/json; charset=utf-8" });
  if (runId) {
    baseHeaders.set("X-Lovable-AIG-Run-ID", runId);
  }
  return new Response(JSON.stringify(body), {
    status,
    headers: getLovableAiGatewayResponseHeaders(undefined, baseHeaders),
  });
}

function mapGatewayError(error: unknown, runId?: string): Response {
  if (error instanceof DOMException && error.name === "AbortError") {
    return jsonResponse({ error: "A análise foi cancelada." }, 499, runId);
  }
  if (error instanceof Error && error.name === "AbortError") {
    return jsonResponse({ error: "A análise foi cancelada." }, 499, runId);
  }

  if (APICallError.isInstance(error)) {
    const status = error.statusCode ?? 502;
    if (status === 401) {
      return jsonResponse({ error: "Configuração do serviço de explicação indisponível no momento." }, 401, runId);
    }
    if (status === 402) {
      return jsonResponse(
        { error: "Os créditos de IA do espaço de trabalho estão esgotados. Adicione créditos em Settings → Plans & credits para continuar." },
        402,
        runId,
      );
    }
    if (status === 403) {
      return jsonResponse(
        { error: "O acesso ao modelo configurado não está liberado para este espaço de trabalho no momento." },
        403,
        runId,
      );
    }
    if (status === 429) {
      return jsonResponse(
        { error: "Muitas solicitações em sequência. Aguarde alguns instantes e tente novamente." },
        429,
        runId,
      );
    }
    if (status === 400 || status === 404) {
      return jsonResponse(
        { error: "Não foi possível processar este texto com o serviço configurado." },
        status,
        runId,
      );
    }
    return jsonResponse(
      { error: "O serviço de explicação enfrentou uma instabilidade temporária. Tente novamente em instantes." },
      status >= 500 && status < 600 ? status : 502,
      runId,
    );
  }

  return jsonResponse(
    { error: "Não foi possível gerar a explicação agora. Tente novamente em instantes." },
    500,
    runId,
  );
}

export async function handleExplainReport(request: Request): Promise<Response> {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ error: "Envie um JSON válido contendo o campo reportText." }, 400);
  }

  const reportText =
    typeof payload === "object" && payload !== null && "reportText" in payload && typeof payload.reportText === "string"
      ? payload.reportText
      : "";

  const validation = validateReportText(reportText);
  if (!validation.ok) {
    return jsonResponse({ error: validation.error }, 400);
  }

  const lovableApiKey = process.env["LOVABLE_API_KEY"]?.trim();
  if (!lovableApiKey) {
    return jsonResponse({ error: "Chave de acesso do Lovable AI Gateway não configurada no servidor." }, 401);
  }

  const runIdFetch = createLovableAiGatewayRunIdFetch(getLovableAiGatewayRunId(request));
  const provider = createOpenAI({
    baseURL: GATEWAY_BASE_URL,
    apiKey: lovableApiKey,
    headers: {
      "Lovable-API-Key": lovableApiKey,
      "X-Lovable-AIG-SDK": "vercel-ai-sdk",
    },
    fetch: runIdFetch.fetch,
  });

  try {
    const result = streamText({
      model: provider.responses(DEFAULT_MODEL),
      instructions: INSTRUCTIONS,
      messages: [
        {
          role: "user",
          content: `Explique em linguagem simples os termos do laudo abaixo e sugira perguntas para levar ao médico:\n\n${validation.text}`,
        },
      ],
      output: Output.object({ schema: explanationSchema }),
      maxRetries: 0,
      abortSignal: request.signal,
      providerOptions: {
        openai: {
          store: false,
          forceReasoning: true,
          reasoningEffort: "low",
          reasoningSummary: "auto",
          include: ["reasoning.encrypted_content"],
        },
      },
    });

    let explanation: ReportExplanation | null = null;
    try {
      const output = await result.output;
      explanation = normalizeExplanation(output);
    } catch (error) {
      if (NoObjectGeneratedError.isInstance(error) && error.text) {
        explanation = parseFallbackJson(error.text);
      } else {
        throw error;
      }
    }

    const runId = runIdFetch.getRunId();
    if (!explanation || (!explanation.summary && explanation.terms.length === 0 && explanation.questions.length === 0)) {
      return jsonResponse(
        { error: "O modelo não retornou uma explicação estruturada para este texto. Tente enviar um trecho mais completo do laudo." },
        422,
        runId,
      );
    }

    return jsonResponse({ explanation }, 200, runId);
  } catch (error) {
    return mapGatewayError(error, runIdFetch.getRunId());
  }
}