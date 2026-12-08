// Original category presentation with no assigned patient level.
import {Award} from "lucide-react";
// Minha Categoria (Área do Cliente): textos fixos e tipados.
// Regra do Dr. Caio (14/11/2026): a categoria comercial (Prata, Ouro, Platinum, Diamond) é uma área INDEPENDENTE
// do Grupo VIP. Só exibe o que está cadastrado; nenhum benefício, preço ou comparativo é afirmado aqui.
// Nomes e cores dos níveis vivem em nivel-cliente.ts.

export const MINHA_CATEGORIA_TITULO = "MINHA CATEGORIA";
export const MINHA_CATEGORIA_SUBTITULO = "A categoria do seu relacionamento com o Instituto Pádua";

export const MINHA_CATEGORIA_NOTAS: readonly string[] = [
  "Esta área mostra somente as informações cadastradas pelo Instituto. Condições e benefícios da categoria só aparecerão aqui depois de cadastrados e aprovados.",
  "A sua categoria é independente do Grupo VIP e dos convites especiais.",
];

export default function MinhaCategoriaCliente(){
  return (
    <div className="space-y-4" data-testid="minha-categoria">
      <header className="panel-3d rounded-xl overflow-hidden">
        <div className="login-card-topbar px-5 py-4">
          <p className="text-accent text-[9px] font-black uppercase tracking-widest">Instituto Pádua</p>
          <h2 className="text-primary font-black text-2xl mt-0.5 tracking-wide" style={{ fontFamily: "'EB Garamond', serif" }}>
            {MINHA_CATEGORIA_TITULO}
          </h2>
          <p className="text-muted-foreground text-xs leading-snug mt-1">{MINHA_CATEGORIA_SUBTITULO}</p>
        </div>
      </header>

      <section className="panel-3d rounded-xl overflow-hidden" aria-label="Sua categoria">
        <div className="login-card-topbar flex items-center gap-2 px-4 py-3">
          <Award className="w-4 h-4 text-accent" aria-hidden="true" />
          <h3 className="text-primary text-xs font-black uppercase tracking-widest">Sua categoria</h3>
        </div>
        <div className="p-4">
          <p className="concave-3d rounded-lg px-4 py-4 text-muted-foreground text-xs leading-relaxed text-center" data-testid="minha-categoria-sem-nivel">Nenhuma categoria atribuída neste exemplo.</p>
        </div>
      </section>

      <section className="panel-3d-sub rounded-xl p-4 space-y-2" aria-label="Sobre esta área" data-testid="minha-categoria-notas">
        {MINHA_CATEGORIA_NOTAS.map((n) => (
          <p key={n} className="text-muted-foreground text-xs leading-relaxed">{n}</p>
        ))}
      </section>
    </div>
  );
}
