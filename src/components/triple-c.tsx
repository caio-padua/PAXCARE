import { Building2, BriefcaseBusiness, LockKeyhole, ArrowUpRight, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { corporateAccessConfig } from "@/lib/corporate-access";

export type TripleCDoor = "cliente" | "clinica" | "corporate";
const DOORS = [
  { id: "cliente", label: "Cliente", Icon: UserRound },
  { id: "clinica", label: "Clínica", Icon: Building2 },
  { id: "corporate", label: "Corporate", Icon: BriefcaseBusiness },
] as const;

export function TripleCSelector({ active, onSelect }: { active: TripleCDoor; onSelect: (door: TripleCDoor) => void }) {
  return (
    <div className="hero-audience-bar">
      <div className="audience-capsule institutional-capsule" role="tablist" aria-label="Escolher acesso PAXCARE">
        <span className={`audience-thumb institutional-thumb is-${active}`} aria-hidden="true" />
        {DOORS.map(({ id, label, Icon }) => (
          <Button key={id} type="button" variant="quiet" role="tab" id={`door-${id}`} aria-selected={active === id} aria-controls={`door-panel-${id}`} className={`audience-pill-btn ${active === id ? "is-active" : ""}`} onClick={() => onSelect(id)}>
            <Icon size={16} aria-hidden="true" /><span>{label}</span>
          </Button>
        ))}
      </div>
    </div>
  );
}

export function CorporatePanel() {
  const { accessUrl } = corporateAccessConfig();
  return (
    <div className="corporate-access-panel">
      <span className="eyebrow hero-eyebrow"><span /> DESENVOLVIMENTO E INTELIGÊNCIA EMPRESARIAL</span>
      <h2>Corporate.<br /><em>A inteligência por trás do cuidado.</em></h2>
      <p className="corporate-subtitle">Strategic Management &amp; Business Intelligence</p>
      <p>Uma porta exclusiva para os desenvolvedores autorizados que constroem e evoluem o PAXCARE. Tecnologia, visão estratégica e inteligência empresarial reunidas para apoiar a continuidade do produto.</p>
      <div className="triple-c-specialties"><span>Desenvolvimento tecnológico</span><span>Evolução do produto</span><span>Gestão estratégica</span><span>Inteligência empresarial</span></div>
      <p className="corporate-audience-note">Não é o portal de pacientes, médicos ou clínicas. O acesso ao ambiente Corporate depende de autorização no sistema responsável.</p>
      <div className="hero-actions">
        {accessUrl ? (
          <Button asChild variant="champagne"><a href={accessUrl} target="_blank" rel="noopener noreferrer"><LockKeyhole size={16} /> Acessar Corporate <ArrowUpRight size={16} /></a></Button>
        ) : <Button type="button" variant="champagne" disabled><LockKeyhole size={16} /> Acesso exclusivo</Button>}
      </div>
      {!accessUrl && <p className="corporate-access-note">O endereço do ambiente Corporate será integrado após confirmação.</p>}
      <div className="corporate-signature"><span>TECNOLOGIA</span><strong>PADCOM</strong></div>
    </div>
  );
}