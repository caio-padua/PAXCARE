// Manager 7192c5e3 presentation extraction; no API or authentication.
import { Button } from "@/components/ui/button";
import { useState } from "react";


// PAXSTORE: agrupa as lojas de venda. Botoes retangulares empilhados (um embaixo do outro).
type Aba = { k: string; t: string; url?: string };
const ABAS: Aba[] = [
  { k: "paxlab", t: "PAXLAB", url: "https://paxlab.lovable.app" },
  { k: "paxpharma", t: "PAXPHARMA" },
  { k: "paxfit", t: "PAXFIT", url: "https://paxfitness.lovable.app" },
  { k: "paxscent", t: "PAXSCENT", url: "https://paxbeauty.lovable.app" },
];

const BTN = "min-h-[48px] w-full rounded-md px-4 text-left text-xs font-black uppercase tracking-wide";

// Site externo: duas opcoes. Navegar aqui dentro (embutido) ou abrir o site completo em outra aba.
export function SiteEmbutido({titulo,url}:{titulo:string;url:string}) {
 return <section className="space-y-3" data-testid={`site-${titulo.toLowerCase()}`}><div className="panel-3d-sub rounded-xl p-3 grid gap-2 sm:grid-cols-2"><Button variant="quiet" disabled>Navegar aqui dentro do PaxCare</Button><a href={url} target="_blank" rel="noopener noreferrer" className="bevel-3d p-4 text-xs">Abrir o site {titulo} completo</a></div><p className="concave-3d p-4 text-xs">A integração é externa. Nenhum site é carregado automaticamente nem recebe informações desta página.</p></section>;
}
export default function PaxStore({ token, onSair }: { token?: string; onSair?: () => void }) {
  const [aba, setAba] = useState("paxlab");
  const atual = ABAS.find((a) => a.k === aba)!;
  return (
    <div className="grid gap-4 lg:grid-cols-[14rem_minmax(0,1fr)] items-start" data-testid="paxstore">
      <nav className="panel-3d rounded-xl p-3 flex flex-col gap-2 lg:sticky lg:top-24" aria-label="Lojas">
        <h1 className="text-primary font-black text-2xl px-1" style={{ fontFamily: "'EB Garamond', serif" }}>PAXSTORE</h1>
        {ABAS.map((a) => (
          <Button variant="quiet" key={a.k} type="button" aria-pressed={a.k === aba} onClick={() => setAba(a.k)} className={`${BTN} ${a.k === aba ? "concave-3d text-accent" : "bevel-3d"}`}>{a.t}</Button>
        ))}
        {onSair && <Button variant="quiet" type="button" onClick={onSair} className={`${BTN} bevel-3d`}>Sair da loja</Button>}
      </nav>
      <div className="min-w-0">
        {atual.k === "paxpharma" ? <section className="panel-3d rounded-xl p-4" data-testid="paxpharma"><h2>PAXPHARMA</h2><p className="text-xs text-muted-foreground mt-3">Área de apresentação. Nenhuma fórmula, venda, pagamento ou entrega é oferecida nesta vitrine.</p><div className="grid grid-cols-2 gap-2 mt-4">{["1. Sacola","2. Pagamento","3. Assinatura","4. Entrega"].map(t=><Button key={t} variant="quiet" disabled>{t}</Button>)}</div></section> : <SiteEmbutido key={atual.k} titulo={atual.t} url={atual.url ?? ""} />}
      </div>
    </div>
  );
}
