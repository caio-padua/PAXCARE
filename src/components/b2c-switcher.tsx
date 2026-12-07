import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandArtwork } from "@/components/pax-care";

export type AudienceProfile = "paciente" | "medico";

const PATIENT_AREA_URL = "https://paxmed.com.br/area";
const PAXMED_SITE_URL = "https://paxmed.com.br";

type AudienceCapsuleProps = {
  active: AudienceProfile;
  onSelect?: (profile: AudienceProfile) => void;
  mode?: "switch" | "navigate";
};

export function AudienceCapsule({ active, onSelect, mode = "switch" }: AudienceCapsuleProps) {
  const isDoctor = active === "medico";

  if (mode === "navigate") {
    return (
      <div className="audience-capsule" role="navigation" aria-label="Alternar perfil PAXCARE B2C">
        <span className={`audience-thumb ${isDoctor ? "is-doctor" : ""}`} aria-hidden="true" />
        <Link to="/" className={`audience-pill-btn ${!isDoctor ? "is-active" : ""}`}>
          <User size={14} />
          <span>Cliente Paciente</span>
        </Link>
        <Link to="/medicos" className={`audience-pill-btn ${isDoctor ? "is-active" : ""}`} aria-current={isDoctor ? "page" : undefined}>
          <Stethoscope size={14} />
          <span>Cliente Médico</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="audience-capsule" role="tablist" aria-label="Escolher experiência PAXCARE B2C">
      <span className={`audience-thumb ${isDoctor ? "is-doctor" : ""}`} aria-hidden="true" />
      <Button
        type="button"
        variant="quiet"
        role="tab"
        aria-selected={!isDoctor}
        className={`audience-pill-btn ${!isDoctor ? "is-active" : ""}`}
        onClick={() => onSelect?.("paciente")}
      >
        <User size={14} />
        <span>Cliente Paciente</span>
      </Button>
      <Button
        type="button"
        variant="quiet"
        role="tab"
        aria-selected={isDoctor}
        className={`audience-pill-btn ${isDoctor ? "is-active" : ""}`}
        onClick={() => onSelect?.("medico")}
      >
        <Stethoscope size={14} />
        <span>Cliente Médico</span>
      </Button>
    </div>
  );
}

type B2cSubdivisionStageProps = {
  active: AudienceProfile;
  onSelect: (profile: AudienceProfile) => void;
};

const PROFILE_CONTENT: Record<
  AudienceProfile,
  {
    kicker: string;
    badge: string;
    title: string;
    emphasis: string;
    summary: string;
    highlights: string[];
  }
> = {
  paciente: {
    kicker: "PAXCARE B2C · CLIENTE PACIENTE (PESSOA FÍSICA)",
    badge: "Acesso individual · Paciente",
    title: "Sua história inteira,",
    emphasis: "sem sacolinhas nem logins perdidos.",
    summary:
      "Comece pelos exames e registros que já estão com você, sem depender de uma clínica. Reúna resultados de diferentes lugares, acompanhe sua rotina e escolha por categoria o que compartilhar com cada profissional.",
    highlights: [
      "Exames de vários laboratórios em uma linha do tempo",
      "Rotina de medicamentos, creatina e whey",
      "Compartilhamento por categoria, com prazo e revogação",
    ],
  },
  medico: {
    kicker: "PAXCARE B2C · CLIENTE MÉDICO (PESSOA FÍSICA)",
    badge: "Acesso individual · CPF + CRM",
    title: "Os exames do seu paciente,",
    emphasis: "acessados como médico pessoa física.",
    summary:
      "A proposta para médicos pessoa física não exige a implantação de um sistema empresarial. Com identificação por Nome, CRM e CPF, você acessa somente os exames autorizados pelo paciente e pode conhecer o PAXCARE Medical Members.",
    highlights: [
      "Adesão individual PF com Nome, CRM e CPF",
      "Resultados de múltiplos laboratórios em uma única tela",
      "Ingresso por convite no PAXCARE Medical Members",
    ],
  },
};

export function B2cSubdivisionStage({ active, onSelect }: B2cSubdivisionStageProps) {
  const content = PROFILE_CONTENT[active];
  const isDoctor = active === "medico";

  return (
    <div className={`b2c-stage ${isDoctor ? "is-doctor-focus" : "is-patient-focus"}`}>
      <div className="b2c-stage-topbar">
        <div className="b2c-stage-brand">
          <BrandArtwork compact />
          <span className="b2c-stage-tag"><Sparkles size={13} /> UM CLIQUE · ESCOLHA SEU PERFIL B2C</span>
        </div>
        <AudienceCapsule active={active} onSelect={onSelect} />
      </div>

      <div className="b2c-stage-grid">
        <article className="b2c-lens-panel" aria-live="polite">
          <div className="b2c-lens-glow" aria-hidden="true" />
          <div className="b2c-lens-meta">
            <span className="b2c-lens-kicker">{content.kicker}</span>
            <span className="b2c-lens-pill"><ShieldCheck size={13} /> {content.badge}</span>
          </div>
          <h3>{content.title} <em>{content.emphasis}</em></h3>
          <p>{content.summary}</p>
          <ul className="b2c-lens-list">
            {content.highlights.map((item) => (
              <li key={item}><Check size={15} /><span>{item}</span></li>
            ))}
          </ul>
          <div className="b2c-lens-actions">
            {isDoctor ? (
              <>
                <Button asChild variant="champagne">
                  <Link to="/medicos">Entrar na Área do Médico <ArrowRight size={15} /></Link>
                </Button>
                <Button type="button" variant="quiet" onClick={() => onSelect("paciente")}>
                  Ver visão do paciente
                </Button>
              </>
            ) : (
              <>
                <Button asChild variant="champagne">
                  <a href={PATIENT_AREA_URL}>Entrar como paciente <ArrowUpRight size={15} /></a>
                </Button>
                <Button type="button" variant="quiet" onClick={() => onSelect("medico")}>
                  Sou médico (PF) <ArrowRight size={15} />
                </Button>
              </>
            )}
          </div>
        </article>

        <div className="b2c-architecture-stack">
          <div className="b2c-group-label">PAXCARE · B2C (PESSOA FÍSICA)</div>
          <div className="b2c-doors-pair">
            <Button
              type="button"
              variant="quiet"
              className={`b2c-door-card ${!isDoctor ? "is-selected" : ""}`}
              onClick={() => onSelect("paciente")}
              aria-pressed={!isDoctor}
            >
              <div className="b2c-door-head">
                <span>01 · PF</span>
                <User size={16} />
              </div>
              <h4>Cliente Paciente</h4>
              <p>Cofre pessoal, exames de vários laboratórios, rotina e compartilhamento.</p>
            </Button>

            <Button
              type="button"
              variant="quiet"
              className={`b2c-door-card ${isDoctor ? "is-selected" : ""}`}
              onClick={() => onSelect("medico")}
              aria-pressed={isDoctor}
            >
              <div className="b2c-door-head">
                <span>02 · PF</span>
                <Stethoscope size={16} />
              </div>
              <h4>Cliente Médico</h4>
              <p>Acesso individual por CPF e CRM aos exames liberados e ao PAXCARE Medical Members.</p>
            </Button>
          </div>

          <div className="b2c-pj-bridge">
            <div className="b2c-pj-head">
              <span>PAXMED · B2B (PESSOA JURÍDICA)</span>
              <Building2 size={16} />
            </div>
            <div className="b2c-pj-body">
              <div>
                <h4>Clínicas e Empresas de Saúde (PJ)</h4>
                <p>Quando o consultório ou clínica adquire a plataforma institucional completa conectada diretamente ao PAXCARE.</p>
              </div>
              <a href={PAXMED_SITE_URL} target="_blank" rel="noopener noreferrer" className="b2c-pj-link">
                Conhecer o PAXMED <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}