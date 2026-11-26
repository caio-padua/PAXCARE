import { useEffect, useState } from "react";
import { Check, Copy, Info, LockKeyhole, Share2, Stethoscope, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import symbolMark from "@/assets/paxcare-symbol.png.asset.json";

export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a href="#inicio" className={`brand ${footer ? "brand-footer" : ""}`} aria-label="PAX CARE — voltar ao início">
      <span className="brand-mark">
        <img src={symbolMark.url} alt="" width={520} height={502} />
      </span>
      <span>
        PAX<span className="brand-care">CARE</span>
        <span className="brand-caption">SUA SAÚDE, COM VOCÊ.</span>
      </span>
    </a>
  );
}

export function StatusBadge({ kind }: { kind: "disponivel" | "futuro" | "desenvolvimento" }) {
  const label =
    kind === "disponivel"
      ? "Disponível via clínica PAXMED"
      : kind === "desenvolvimento"
        ? "Em desenvolvimento · Visão futura"
        : "Visão futura · Em estudo";
  return <span className={`status-badge status-${kind}`}>{label}</span>;
}

export function TransparentAccessButton({
  label = "Entrar no aplicativo",
  champagne = false,
  onOpen,
}: {
  label?: string;
  champagne?: boolean;
  onOpen: () => void;
}) {
  return (
    <Button type="button" variant={champagne ? "champagne" : "care"} onClick={onOpen}>
      <LockKeyhole size={15} />
      {label}
    </Button>
  );
}

export function ShareSiteButton({ label = "Compartilhar com familiares", variant = "outline" }: { label?: string; variant?: "outline" | "champagne" | "quiet" }) {
  const [status, setStatus] = useState<string | null>(null);

  async function handleShare() {
    const url = window.location.href.split("#")[0] ?? window.location.href;
    const text = "Conheça o PAX CARE, a proposta para reunir exames, rotina e história de saúde em um só lugar.";
    try {
      if (navigator.share) {
        await navigator.share({ title: "PAX CARE | Sua saúde, com você", text, url });
        setStatus("Compartilhamento aberto.");
        return;
      }
      await navigator.clipboard.writeText(url);
      setStatus("Link desta página copiado para enviar à família.");
    } catch {
      setStatus("Copie o endereço da página na barra do navegador para compartilhar.");
    }
  }

  return (
    <div className="share-control">
      <Button type="button" variant={variant} onClick={handleShare} className="share-trigger">
        {status ? <Check size={15} /> : <Share2 size={15} />}
        {label}
      </Button>
      {status && (
        <span className="share-feedback" role="status" aria-live="polite">
          {status}
        </span>
      )}
    </div>
  );
}

export function SharePaxmedInviteButton() {
  const [copied, setCopied] = useState(false);

  async function handleInvite() {
    const url = window.location.href.split("#")[0] ?? window.location.href;
    const message = `Olá, doutor(a)! Conheci o PAX CARE, que faz parte do ecossistema PAXMED para clínicas e médicos. Gostaria de apresentar essa proposta para acompanharmos melhor minha história de saúde: ${url}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: "Apresentar PAXMED ao meu profissional", text: message, url });
      } else {
        await navigator.clipboard.writeText(message);
      }
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="share-control">
      <Button type="button" variant="champagne" onClick={handleInvite}>
        {copied ? <Check size={16} /> : <Stethoscope size={16} />}
        {copied ? "Convite pronto para enviar" : "Apresentar o PAXMED ao meu profissional"}
      </Button>
      <span className="share-feedback" role="status" aria-live="polite">
        {copied ? "Mensagem de apresentação copiada — você pode enviar por mensagem ou e-mail ao seu médico." : "Gera um convite simples para apresentar o PAXMED à sua clínica ou médico."}
      </span>
    </div>
  );
}

export function AccessStatusModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="access-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="access-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-head">
          <span className="modal-icon">
            <Info size={18} />
          </span>
          <div>
            <span className="mini-eyebrow">ACESSO PENDENTE DE CONFIRMAÇÃO</span>
            <h3 id="access-modal-title">Acesso ao PAX CARE via clínica PAXMED</h3>
          </div>
          <Button type="button" variant="ghost" size="icon" aria-label="Fechar aviso de acesso" onClick={onClose}>
            <X size={18} />
          </Button>
        </div>
        <p>
          Esta é a <strong>página comercial de apresentação</strong> do PAX CARE, distinta do aplicativo real do paciente.
        </p>
        <p>
          Atualmente, o PAX CARE funciona como área/cofre pessoal dentro do ecossistema PAXMED e o cadastramento depende de <strong>convite pela clínica</strong>. Ainda não há cadastro autônomo B2C nem aplicativo publicado nas lojas.
        </p>
        <div className="modal-note">
          <Copy size={15} />
          <span>
            Pendência técnica: o endereço de acesso do paciente ainda aguarda verificação de conexão segura antes de ser ativado como link direto nesta página. Nenhum login é simulado aqui.
          </span>
        </div>
        <div className="modal-actions">
          <Button type="button" variant="care" onClick={onClose}>
            Entendi, voltar à página
          </Button>
        </div>
      </div>
    </div>
  );
}
