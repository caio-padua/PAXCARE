import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  HeartHandshake,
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
    kicker: "PAXCARE B2C · CLIENTE PACIENTE",
    badge: "Acesso individual · Paciente",
    title: "Seu prontuário no seu bolso,",
    emphasis: "em qualquer cidade ou país.",
    summary:
      "O PAXCARE é do paciente, não da clínica. Você guarda exames, laudos, receitas e atestados em um só lugar e leva tudo no celular, inclusive em viagens internacionais. Para mostrar seu histórico a um médico — particular, de outro país ou do posto de saúde — basta convidá-lo: ele aceita e já vê na hora, pelo próprio celular, sem pagar nada e sem instalar sistema. Em termos técnicos: prontuário pessoal portátil (PHR), com compartilhamento por convite, por categoria, com prazo e revogação a qualquer momento.",
    highlights: [
      "Exames de vários laboratórios em uma linha do tempo, com gráficos de evolução",
      "Convite instantâneo ao médico, inclusive da rede pública e no exterior — gratuito para ele",
      "Receitas, protocolos, dieta, treino e atestados enviados pelo seu médico chegam direto aqui",
      "Cotação e compra de fórmulas e de equipamentos fitness na própria plataforma",
    ],
  },
  medico: {
    kicker: "PAXCARE B2C · CLIENTE MÉDICO",
    badge: "Acesso individual · CPF + CRM",
    title: "O paciente convida,",
    emphasis: "você vê o histórico na hora.",
    summary:
      "Recebeu o convite de um paciente? Aceite com Nome, CRM e CPF e veja pelo celular os exames e registros que ele liberou — sem mensalidade, sem instalar sistema, seja no consultório, no plantão, no posto de saúde ou no exterior. Você só enxerga o que o paciente autorizou, pelo tempo que ele definiu.",
    highlights: [
      "Acesso gratuito para o médico convidado, direto do celular",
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
                  Sou médico <ArrowRight size={15} />
                </Button>
              </>
            )}
          </div>
        </article>

        <div className="b2c-architecture-stack">
          <div className="b2c-group-label b2c-family-banner">
            <BrandArtwork className="b2c-family-brand" />
            <span>B2C · APLICATIVO PARA O CLIENTE E PACIENTE</span>
            <p>B2C significa da empresa para o cliente. Aqui, você tem sua história de saúde no celular e escolhe com quem compartilhá-la.</p>
            <div className="b2c-partnership-note"><HeartHandshake size={18} /><span>Paciente, médico e clínica: parceiros no cuidado.</span></div>
          </div>
          <div className="b2c-doors-pair">
            <Button
              type="button"
              variant="quiet"
              className={`b2c-door-card ${!isDoctor ? "is-selected" : ""}`}
              onClick={() => onSelect("paciente")}
              aria-pressed={!isDoctor}
            >
              <div className="b2c-door-head"><User size={20} /><h4>Cliente Paciente</h4></div>
              <p>O prontuário é seu: leve para qualquer lugar e compartilhe com o médico que quiser, por convite.</p>
            </Button>

            <Button
              type="button"
              variant="quiet"
              className={`b2c-door-card ${isDoctor ? "is-selected" : ""}`}
              onClick={() => onSelect("medico")}
              aria-pressed={isDoctor}
            >
              <div className="b2c-door-head"><Stethoscope size={20} /><h4>Cliente Médico</h4></div>
              <p>Convidado pelo paciente, o médico vê o histórico liberado na hora, sem pagar e sem instalar sistema, e pode ingressar no PAXCARE Medical Members.</p>
            </Button>
          </div>

          <div className="b2c-pj-bridge">
            <div className="b2c-pj-head">
              <Building2 size={22} />
              <h4>PAXMED</h4>
            </div>
            <span className="b2c-group-label">B2B · FERRAMENTA PARA MÉDICOS E CLÍNICAS</span>
            <div className="b2c-pj-body">
              <h4>Para médicos, clínicas e empresas de saúde</h4>
              <p>B2B significa de empresa para empresa: tecnologia para organizar o atendimento e a operação da clínica.</p>
              <ul className="b2c-info-floors">
                <li><strong>Gestão do atendimento</strong><p>Prontuário eletrônico e ferramentas para organizar a rotina clínica.</p></li>
                <li><strong>Prescrições e protocolos</strong><p>Receitas, protocolos injetáveis, prescrição de dieta e de treino.</p></li>
                <li><strong>Documentos médicos</strong><p>Pedidos de exames, encaminhamentos e atestados de falta ou de horário.</p></li>
                <li><strong>Continuidade no PAXCARE</strong><p>O que o médico emite no PAXMED chega ao PAXCARE do paciente, reunindo o cuidado em sua história pessoal.</p></li>
              </ul>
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