import { useState } from "react";
import { Check, Copy, Share2, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import wordmark from "@/assets/paxcare-wordmark-isolated.png.asset.json";
import { PaxterSymbolGlass } from "@/components/pax-fx/PaxterSymbolGlass";
import { PaxterRasterGlow } from "@/components/pax-fx/PaxterRasterGlow";

type ShareState = "idle" | "shared" | "copied" | "error";

async function copyText(text: string) {
  if (navigator.clipboard) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const field = document.createElement("textarea");
  field.value = text;
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.appendChild(field);
  field.select();
  const copied = document.execCommand("copy");
  field.remove();
  if (!copied) throw new Error("copy_failed");
}

function wasCancelled(error: unknown) {
  return error instanceof DOMException && error.name === "AbortError";
}

type BrandSize = "default" | "compact" | "footer" | "ecosystem";

const BRAND_SPECS: Record<BrandSize, { symbol: number; word: number; wordClass: string; showSubtitle: boolean }> = {
  default: { symbol: 38, word: 150, wordClass: "paxcare-live-logo-word", showSubtitle: true },
  compact: { symbol: 20, word: 86, wordClass: "paxcare-live-logo-word-compact", showSubtitle: false },
  footer: { symbol: 42, word: 166, wordClass: "paxcare-live-logo-word-footer", showSubtitle: true },
  ecosystem: { symbol: 34, word: 136, wordClass: "paxcare-live-logo-word-ecosystem", showSubtitle: false },
};

export function BrandArtwork({
  compact = false,
  size,
  tone = "dark",
  className = "",
}: {
  compact?: boolean;
  size?: BrandSize;
  tone?: "dark" | "light";
  className?: string;
}) {
  const resolvedSize: BrandSize = size ?? (compact ? "compact" : "default");
  const spec = BRAND_SPECS[resolvedSize];
  return (
    <span className={`paxcare-live-logo paxcare-live-logo-${resolvedSize} ${className}`}>
      <PaxterSymbolGlass size={spec.symbol} tone={tone} />
      <span className="paxcare-live-logo-copy">
        <PaxterRasterGlow
          facePng={wordmark.url}
          faceCleanPng={wordmark.url}
          width={spec.word}
          tone={tone}
          cycleDelay={900}
          className={spec.wordClass}
          alt="PAXCARE"
        />
        {spec.showSubtitle && <span className="paxcare-live-logo-subtitle">SUA SAÚDE, COM VOCÊ</span>}
      </span>
    </span>
  );
}

export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a href="#inicio" className={`brand ${footer ? "brand-footer" : ""}`} aria-label="PAXCARE — voltar ao início">
      <BrandArtwork size={footer ? "footer" : "default"} />
    </a>
  );
}

export function PaxcareMedallionLockup({ variant = "hero" }: { variant?: "hero" | "portal" }) {
  const isHero = variant === "hero";
  return (
    <span className={`paxcare-medallion-lockup paxcare-medallion-lockup-${variant}`}>
      <PaxterSymbolGlass size={isHero ? 188 : 88} tone="dark" className="paxcare-medallion-hero-glass" />
      <PaxterRasterGlow
        facePng={wordmark.url}
        faceCleanPng={wordmark.url}
        width={isHero ? 256 : 154}
        tone="dark"
        cycleDelay={900}
        className={isHero ? "paxcare-medallion-word-hero" : "paxcare-medallion-word-portal"}
        alt="PAXCARE"
      />
    </span>
  );
}

export function ShareSiteButton({
  label = "Compartilhar com quem você ama",
  variant = "outline",
}: {
  label?: string;
  variant?: "outline" | "champagne" | "quiet";
}) {
  const [status, setStatus] = useState<ShareState>("idle");

  async function handleShare() {
    const url = window.location.href.split("#")[0] ?? window.location.href;
    const text = "Conheça a experiência PAXCARE: uma nova forma de reunir e viver a sua história de saúde.";
    try {
      if (navigator.share) {
        await navigator.share({ title: "PAXCARE | Sua saúde, com você", text, url });
        setStatus("shared");
      } else {
        await copyText(url);
        setStatus("copied");
      }
    } catch (error) {
      if (wasCancelled(error)) return;
      setStatus("error");
    }
  }

  const feedback = {
    idle: "",
    shared: "O compartilhamento foi aberto no seu dispositivo.",
    copied: "Link copiado. Agora é só enviar para quem você ama.",
    error: "Você pode copiar o endereço desta página na barra do navegador.",
  }[status];

  return (
    <div className="share-control">
      <Button type="button" variant={variant} onClick={handleShare} className="share-trigger">
        {status === "copied" || status === "shared" ? <Check size={16} /> : <Share2 size={16} />}
        {status === "copied" ? "Link copiado" : label}
      </Button>
      <span className="share-feedback" role="status" aria-live="polite">{feedback}</span>
    </div>
  );
}

export function SharePaxmedInviteButton() {
  const [status, setStatus] = useState<ShareState>("idle");

  async function handleInvite() {
    const url = window.location.href.split("#")[0] ?? window.location.href;
    const message = `Olá, doutor(a)! Conheci a experiência PAXCARE e sua conexão com o PAXMED, a plataforma criada para clínicas e médicos. Gostaria de apresentar essa proposta para cuidarmos da minha história de saúde com ainda mais continuidade: ${url}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: "Apresentar o PAXMED ao meu profissional", text: message, url });
        setStatus("shared");
      } else {
        await copyText(message);
        setStatus("copied");
      }
    } catch (error) {
      if (wasCancelled(error)) return;
      setStatus("error");
    }
  }

  const feedback = {
    idle: "Crie uma mensagem para apresentar essa visão ao seu médico ou clínica.",
    shared: "O convite foi aberto para você compartilhar.",
    copied: "Convite copiado. Envie por mensagem ou e-mail ao seu profissional.",
    error: "Não foi possível copiar automaticamente. Tente novamente pelo menu do navegador.",
  }[status];

  return (
    <div className="share-control">
      <Button type="button" variant="champagne" onClick={handleInvite}>
        {status === "copied" || status === "shared" ? <Check size={16} /> : status === "error" ? <Copy size={16} /> : <Stethoscope size={16} />}
        {status === "copied" ? "Convite pronto para enviar" : "Apresentar o PAXMED ao meu médico"}
      </Button>
      <span className="share-feedback" role="status" aria-live="polite">{feedback}</span>
    </div>
  );
}
