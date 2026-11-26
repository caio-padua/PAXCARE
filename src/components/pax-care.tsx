import { ArrowUpRight, HeartPulse, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import symbolMark from "@/assets/paxcare-symbol.png.asset.json";

export function Brand({ footer = false }: { footer?: boolean }) {
  return <a href="#inicio" className={`brand ${footer ? "brand-footer" : ""}`} aria-label="PAX CARE — início"><span className="brand-mark"><img src={symbolMark.url} alt="" width={520} height={502} /></span><span>PAX<span className="brand-care">CARE</span><span className="brand-caption">SUA SAÚDE, COM VOCÊ.</span></span></a>;
}

export function AccessButton({ label = "Entrar na minha área", champagne = false }: { label?: string; champagne?: boolean }) {
  return <Button asChild variant={champagne ? "champagne" : "care"}><a href="https://paxmed.com.br">{label}<ArrowUpRight size={17} /></a></Button>;
}

export function HealthPreview() {
  return <div className="health-preview" aria-label="Exemplo do acompanhamento de saúde no PAX CARE">
    <div className="preview-heading"><span className="preview-icon"><HeartPulse size={20} /></span><div><strong>Sua saúde está evoluindo.</strong><span>Cada cuidado faz a diferença.</span></div><span className="live-dot" /></div>
    <div className="preview-chart"><div><span>Adesão ao tratamento</span><strong>94<small>%</small><span>↑ 12% este mês</span></strong></div><svg viewBox="0 0 160 60" role="img" aria-label="Gráfico ilustrativo de evolução positiva"><path className="chart-fill" d="M0 55L16 40L30 46L49 31L64 37L83 19L101 25L118 11L139 17L160 3V60H0Z"/><path className="chart-line" d="M0 55L16 40L30 46L49 31L64 37L83 19L101 25L118 11L139 17L160 3"/></svg></div>
    <div className="preview-foot"><ShieldCheck size={14} /><span>Seu histórico seguro. Sempre com você.</span></div>
  </div>;
}
