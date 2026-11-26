export interface ExplainedTerm {
  term: string;
  explanation: string;
}

export interface ReportExplanation {
  summary: string;
  terms: ExplainedTerm[];
  questions: string[];
}

export const REPORT_TEXT_MIN_LENGTH = 15;
export const REPORT_TEXT_MAX_LENGTH = 12000;

export function validateReportText(raw: string): { ok: true; text: string } | { ok: false; error: string } {
  const text = raw.trim();
  if (!text) {
    return { ok: false, error: "Cole ou escreva o texto do laudo antes de enviar." };
  }
  if (text.length < REPORT_TEXT_MIN_LENGTH) {
    return {
      ok: false,
      error: `Inclua pelo menos ${REPORT_TEXT_MIN_LENGTH} caracteres do laudo para gerar uma explicação útil.`,
    };
  }
  if (text.length > REPORT_TEXT_MAX_LENGTH) {
    return {
      ok: false,
      error: `O texto excede o limite de ${REPORT_TEXT_MAX_LENGTH.toLocaleString("pt-BR")} caracteres. Envie um trecho menor do laudo.`,
    };
  }
  return { ok: true, text };
}

export const SAMPLE_REPORTS = [
  {
    id: "rm-coluna",
    label: "Exemplo: Ressonância de coluna",
    text: "Ressonância magnética da coluna lombar: discretas alterações degenerativas discais em L4-L5 e L5-S1, com pequena protrusão discal posterior mediana em L5-S1 tocando a face ventral do saco dural, sem estenose significativa do canal vertebral ou compressão radicular evidente.",
  },
  {
    id: "lab-metabolico",
    label: "Exemplo: Painel metabólico",
    text: "Hemoglobina glicada (HbA1c): 5,8%. Insulina basal: 11,4 uUI/mL. Ferritina sérica: 28 ng/mL. 25-hidroxivitamina D: 24 ng/mL. TSH ultrassensível: 2,3 mUI/L. Perfil lipídico dentro da faixa de referência laboratorial.",
  },
] as const;