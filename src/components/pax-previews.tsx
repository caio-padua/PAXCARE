import { useState } from "react";
import {
  Activity,
  Bell,
  Check,
  Clock3,
  FileCheck2,
  FileText,
  FolderOpen,
  Pill,
  Sparkles,
  Syringe,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/pax-care";

type ExamCategory = "vitaminas" | "metabolico" | "hormonal";

const EXAM_CATEGORIES: Record<
  ExamCategory,
  {
    label: string;
    rows: Array<{ name: string; ref: string; d1: string; d2: string; d3: string }>;
  }
> = {
  vitaminas: {
    label: "Vitaminas",
    rows: [
      { name: "Vitamina D", ref: "Ref. ilustrativa: 30–60 ng/mL", d1: "24,8", d2: "36,2", d3: "42,5" },
      { name: "Vitamina B12", ref: "Ref. ilustrativa: 200–900 pg/mL", d1: "310", d2: "425", d3: "512" },
      { name: "Ferritina", ref: "Ref. ilustrativa: 30–300 ng/mL", d1: "38", d2: "54", d3: "71" },
    ],
  },
  metabolico: {
    label: "Metabólico",
    rows: [
      { name: "Glicemia em jejum", ref: "Ref. ilustrativa: 70–99 mg/dL", d1: "98", d2: "92", d3: "88" },
      { name: "Hemoglobina glicada", ref: "Ref. ilustrativa: < 5,7%", d1: "5,6%", d2: "5,4%", d3: "5,2%" },
      { name: "Triglicerídeos", ref: "Ref. ilustrativa: < 150 mg/dL", d1: "148", d2: "126", d3: "112" },
    ],
  },
  hormonal: {
    label: "Tireoide",
    rows: [
      { name: "TSH", ref: "Ref. ilustrativa: 0,4–4,5 mUI/L", d1: "3,4", d2: "2,6", d3: "2,1" },
      { name: "T4 Livre", ref: "Ref. ilustrativa: 0,8–1,8 ng/dL", d1: "1,0", d2: "1,2", d3: "1,3" },
    ],
  },
};

export function ExamsPreview() {
  const [category, setCategory] = useState<ExamCategory>("vitaminas");
  const current = EXAM_CATEGORIES[category];

  return (
    <div className="exam-visual">
      <div className="visual-top">
        <div>
          <span className="mini-eyebrow">PRÉVIA ILUSTRATIVA · EXAMES CATEGORIZADOS</span>
          <h4>Comparativo por categoria e data</h4>
        </div>
        <StatusBadge kind="planejado" />
      </div>
      <div className="category-tabs" role="tablist" aria-label="Categorias ilustrativas de exames">
        {(Object.keys(EXAM_CATEGORIES) as ExamCategory[]).map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={category === key}
            className={`category-tab ${category === key ? "active" : ""}`}
            onClick={() => setCategory(key)}
          >
            {EXAM_CATEGORIES[key].label}
          </button>
        ))}
      </div>
      <div className="exam-table-wrap">
        <table className="exam-table">
          <caption>Exemplo ilustrativo — não representa dados reais de pacientes</caption>
          <thead>
            <tr>
              <th>Indicador</th>
              <th>JAN</th>
              <th>ABR</th>
              <th>JUL</th>
            </tr>
          </thead>
          <tbody>
            {current.rows.map((row) => (
              <tr key={row.name}>
                <td>
                  {row.name}
                  <small>{row.ref}</small>
                </td>
                <td>{row.d1}</td>
                <td>{row.d2}</td>
                <td>
                  <span className="result-positive">{row.d3}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="exam-visual-foot">
        <span>
          <FileText size={15} /> Relatório consolidado para consulta (planejado)
        </span>
        <span className="pdf-label">
          <FolderOpen size={13} /> Arquivos de saúde
        </span>
      </div>
      <p className="illustrative-disclaimer">
        Visualização meramente ilustrativa da proposta de organização. Não exibe dados reais.
      </p>
    </div>
  );
}

export function RoutinePreview() {
  const [choice, setChoice] = useState<string | null>(null);

  return (
    <div className="routine-visual">
      <div className="routine-card">
        <div className="visual-top">
          <div>
            <span className="mini-eyebrow">PRÉVIA ILUSTRATIVA · ROTINA PESSOAL</span>
            <h4>Medicamentos e suplementos</h4>
          </div>
          <StatusBadge kind="planejado" />
        </div>
        <ul className="routine-list">
          <li>
            <span className="routine-icon">
              <Pill size={16} />
            </span>
            <div>
              <strong>Creatina monohidratada · 5 g</strong>
              <span>Suplemento cadastrado por você · Após o almoço</span>
            </div>
            <span className="routine-time">13:00</span>
          </li>
          <li>
            <span className="routine-icon">
              <Sparkles size={16} />
            </span>
            <div>
              <strong>Whey protein · 1 dose</strong>
              <span>Suplemento cadastrado por você · Pós-treino</span>
            </div>
            <span className="routine-time">18:30</span>
          </li>
          <li>
            <span className="routine-icon">
              <Bell size={16} />
            </span>
            <div>
              <strong>Medicamento de uso contínuo</strong>
              <span>Prescrição acompanhada · Manhã</span>
            </div>
            <span className="routine-time">08:00</span>
          </li>
        </ul>
        <div className="reminder-box">
          <p className="message-question">Simulação ilustrativa de lembrete: como foi o registro de hoje?</p>
          <div className="reminder-buttons">
            {["Tomei", "Adiar", "Esqueci"].map((label) => (
              <Button
                key={label}
                type="button"
                variant={choice === label ? "care" : "outline"}
                onClick={() => setChoice(label)}
              >
                {label === "Tomei" ? <Check size={14} /> : label === "Adiar" ? <Clock3 size={14} /> : null}
                {label}
              </Button>
            ))}
          </div>
          <p className="reminder-feedback" aria-live="polite">
            {choice
              ? `Demonstração ilustrativa: opção "${choice}" marcada apenas nesta página comercial.`
              : "Exemplo ilustrativo — nenhuma ação aqui salva dados ou dispara lembretes reais."}
          </p>
        </div>
      </div>
    </div>
  );
}

export function InjectablesPreview() {
  return (
    <div className="injectables-grid">
      <article className="injectable-card">
        <div className="injectable-head">
          <span className="routine-icon">
            <Syringe size={18} />
          </span>
          <StatusBadge kind="planejado" />
        </div>
        <h4>Protocolo injetável da clínica integrada</h4>
        <p>
          Quando sua clínica utiliza o PAXMED, a proposta é receber as etapas e aplicações do seu protocolo no PAX CARE para acompanhar datas e evolução com clareza.
        </p>
        <span className="card-footnote">Exemplo ilustrativo · depende de integração futura com a clínica.</span>
      </article>
      <article className="injectable-card">
        <div className="injectable-head">
          <span className="routine-icon">
            <FileCheck2 size={18} />
          </span>
          <StatusBadge kind="planejado" />
        </div>
        <h4>Protocolo injetável cadastrado por você</h4>
        <p>
          Faz aplicações em outra clínica ou com outro especialista? A proposta permite cadastrar suas próprias sessões e manter o histórico completo para levar a qualquer consulta.
        </p>
        <span className="card-footnote">Exemplo ilustrativo · autonomia fora de uma única clínica.</span>
      </article>
    </div>
  );
}

export function SpineMriFutureCard() {
  return (
    <div className="future-mri-card" aria-labelledby="mri-future-title">
      <div className="future-mri-top">
        <span className="future-mri-icon">
          <Activity size={20} />
        </span>
        <StatusBadge kind="desenvolvimento" />
      </div>
      <h3 id="mri-future-title">Comparação futura de laudos de ressonância de coluna</h3>
      <p>
        Estamos estudando formas de organizar laudos sequenciais de ressonância de coluna lado a lado para facilitar a leitura histórica durante a consulta com seu médico.
      </p>
      <div className="future-mri-notice">
        <strong>Transparência importante (em desenvolvimento):</strong> esta visão futura não realiza diagnóstico automático nem oferece garantia de identificar melhora ou piora clínica. A interpretação de qualquer exame pertence exclusivamente ao profissional de saúde.
      </div>
    </div>
  );
}