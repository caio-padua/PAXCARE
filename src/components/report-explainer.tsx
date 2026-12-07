import { useEffect, useRef, useState } from "react";
import { BookOpen, Check, Copy, Loader2, MessageSquareText, RotateCcw, Sparkles, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  REPORT_TEXT_MAX_LENGTH,
  SAMPLE_REPORTS,
  validateReportText,
  type ReportExplanation,
} from "@/lib/report-explainer";

export function ReportExplainer() {
  const [reportText, setReportText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [explanation, setExplanation] = useState<ReportExplanation | null>(null);
  const [copied, setCopied] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => () => abortRef.current?.abort(), []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const check = validateReportText(reportText);
    if (!check.ok) {
      setError(check.error);
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);
    setCopied(false);

    try {
      const response = await fetch("/api/explain-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reportText: check.text }),
        signal: controller.signal,
      });

      const data = (await response.json().catch(() => null)) as
        | { explanation?: ReportExplanation; error?: string }
        | null;

      if (!response.ok) {
        const serviceUnavailable = response.status === 401 || response.status === 402 || response.status === 403;
        setError(serviceUnavailable
          ? "O serviço de explicação está indisponível neste momento. Tente novamente mais tarde; seus dados não precisam ser reenviados agora."
          : data?.error ?? "Não foi possível analisar o laudo neste momento. Tente novamente.");
        return;
      }

      if (!data?.explanation) {
        setError("Não recebemos a explicação do laudo. Tente enviar o texto novamente.");
        return;
      }

      setExplanation(data.explanation);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        setError("Análise interrompida.");
        return;
      }
      setError("Não foi possível conectar ao serviço de explicação. Verifique sua conexão e tente novamente.");
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
      setLoading(false);
    }
  }

  function handleStop() {
    abortRef.current?.abort();
  }

  function handleClear() {
    abortRef.current?.abort();
    setReportText("");
    setError(null);
    setExplanation(null);
    setCopied(false);
  }

  async function handleCopyQuestions() {
    if (!explanation || explanation.questions.length === 0) return;
    const formatted = explanation.questions.map((question, index) => `${index + 1}. ${question}`).join("\n");
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setError("Não foi possível copiar automaticamente. Selecione as perguntas diretamente na lista.");
    }
  }

  return (
    <div className="explainer-shell">
      <form className="explainer-form" onSubmit={handleSubmit} noValidate>
        <div className="explainer-form-head">
          <label htmlFor="report-text-input">Texto do laudo</label>
          <span className="explainer-counter" aria-live="polite">
            {reportText.length.toLocaleString("pt-BR")} / {REPORT_TEXT_MAX_LENGTH.toLocaleString("pt-BR")}
          </span>
        </div>

        <div className="explainer-samples" aria-label="Textos ilustrativos para experimentar">
          {SAMPLE_REPORTS.map((sample) => (
            <button
              key={sample.id}
              type="button"
              className="explainer-sample-chip"
              disabled={loading}
              onClick={() => {
                setReportText(sample.text);
                setError(null);
              }}
            >
              {sample.label}
            </button>
          ))}
        </div>

        <textarea
          id="report-text-input"
          name="reportText"
          className="explainer-textarea"
          rows={6}
          maxLength={REPORT_TEXT_MAX_LENGTH}
          placeholder="Cole aqui o trecho do seu laudo ou resultado de exame (evite incluir CPF, endereço ou dados pessoais sensíveis)..."
          value={reportText}
          onChange={(event) => {
            setReportText(event.target.value);
            if (error) setError(null);
          }}
          disabled={loading}
        />

        {error && (
          <p className="explainer-error" role="alert">
            {error}
          </p>
        )}

        <div className="explainer-actions">
          {!loading ? (
            <Button type="submit" variant="champagne">
              <Sparkles size={15} /> Explicar termos do laudo
            </Button>
          ) : (
            <Button type="button" variant="outline" onClick={handleStop}>
              <Square size={14} /> Interromper análise
            </Button>
          )}
          {(reportText.length > 0 || explanation) && !loading && (
            <Button type="button" variant="ghost" onClick={handleClear}>
              <RotateCcw size={15} /> Limpar
            </Button>
          )}
          {loading && (
            <span className="explainer-loading" role="status" aria-live="polite">
              <Loader2 size={15} className="animate-spin" /> Traduzindo termos e organizando perguntas...
            </span>
          )}
        </div>
        <p className="explainer-disclaimer">Ao explicar, o texto é enviado ao serviço de IA. Use os exemplos e não inclua dados pessoais. A leitura não substitui a avaliação médica.</p>
      </form>

      {explanation && (
        <div className="explainer-results" aria-live="polite">
          <div className="explainer-summary-card">
            <span className="eyebrow">EM LINGUAGEM SIMPLES</span>
            <p>{explanation.summary}</p>
          </div>

          <div className="explainer-columns">
            <div className="explainer-block">
              <div className="explainer-block-head">
                <BookOpen size={17} />
                <h3>Termos explicados</h3>
              </div>
              <dl className="explainer-terms-list">
                {explanation.terms.map((item) => (
                  <div key={item.term} className="explainer-term-item">
                    <dt>{item.term}</dt>
                    <dd>{item.explanation}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="explainer-block explainer-questions-block">
              <div className="explainer-block-head">
                <MessageSquareText size={17} />
                <h3>Perguntas para levar ao médico</h3>
              </div>
              <ol className="explainer-questions-list">
                {explanation.questions.map((question) => (
                  <li key={question}>{question}</li>
                ))}
              </ol>
              <Button type="button" variant="outline" className="explainer-copy-btn" onClick={handleCopyQuestions}>
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? "Perguntas copiadas" : "Copiar perguntas para a consulta"}
              </Button>
            </div>
          </div>

          <p className="explainer-disclaimer">
            Esta leitura usa Lovable AI para facilitar a compreensão do vocabulário do laudo e preparar perguntas. Ela não substitui a avaliação clínica nem estabelece diagnóstico.
          </p>
        </div>
      )}
    </div>
  );
}