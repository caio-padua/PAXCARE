import { Building2, BriefcaseBusiness, LockKeyhole, ArrowUpRight, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandArtwork } from "@/components/pax-care";
import { corporateAccessConfig } from "@/lib/corporate-access";

export type TripleCDoor = "cliente" | "clinica" | "corporate";
const DOORS = [
  { id: "cliente", label: "Cliente", Icon: UserRound },
  { id: "clinica", label: "Clinic", Icon: Building2 },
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
  const { accessUrl, recoveryUrl } = corporateAccessConfig();
  return (
    <div className="corporate-access-panel">
      <BrandArtwork className="corporate-brand" />
      <h2>Corporate</h2>
      <p className="corporate-subtitle">Strategic Management &amp; Business Intelligence</p>
      <div className="corporate-fields" aria-describedby="corporate-access-note">
        <label htmlFor="corporate-identity">Identificação do usuário</label>
        <input id="corporate-identity" type="text" disabled autoComplete="off" placeholder="Identificação corporativa" />
        <label htmlFor="corporate-password">Senha</label>
        <input id="corporate-password" type="password" disabled autoComplete="off" placeholder="Senha de acesso" />
        {recoveryUrl ? (
          <Button asChild variant="link" className="corporate-recovery"><a href={recoveryUrl} target="_blank" rel="noopener noreferrer">Recuperar acesso <ArrowUpRight size={14} /></a></Button>
        ) : <Button type="button" variant="link" disabled className="corporate-recovery">Recuperar acesso</Button>}
        {accessUrl ? (
          <Button asChild variant="champagne"><a href={accessUrl} target="_blank" rel="noopener noreferrer"><LockKeyhole size={16} /> Acesso seguro <ArrowUpRight size={16} /></a></Button>
        ) : <Button type="button" variant="champagne" disabled><LockKeyhole size={16} /> Acesso seguro</Button>}
      </div>
      <p id="corporate-access-note" className="corporate-access-note">{accessUrl ? "Identificação e senha serão solicitadas no sistema Corporate. Nenhuma credencial é recebida nesta página." : "Acesso aguardando integração com o sistema Corporate. Não informe credenciais nesta prévia."}</p>
      <div className="corporate-signature"><span>TECNOLOGIA</span><strong>PADCOM</strong></div>
    </div>
  );
}