// Partial presentation extraction: tools and client layouts, no administrative controller.
import {useState} from "react";import {ChevronDown,SlidersHorizontal} from "lucide-react";import {Button} from "@/components/ui/button";
import PlanilhaComparativaPortal from "./PlanilhaComparativaPortal";import {GraficoZonas} from "./GraficoZonas";
const BOTAO_FERRAMENTA="min-h-[44px] px-3 text-xs";
const Dica=({rotulo,texto}:{rotulo:string;texto:string})=><details><summary aria-label={rotulo}>?</summary><p className="text-xs">{texto}</p></details>;
function MedidorFaixa({ nivel }: { nivel: number }) {
  return (
    <span className="flex h-4 items-end gap-[3px]" aria-hidden>
      {[5, 8, 11, 14, 17].map((h, i) => {
        const acesa = nivel === 0 || nivel === i + 1;
        return (
          <span
            key={i}
            className="w-[4px] rounded-[1px]"
            style={{ height: h, background: acesa ? (nivel === 0 ? "currentColor" : "var(--champagne-ink)") : "currentColor", opacity: acesa ? 1 : 0.28 }}
          />
        );
      })}
    </span>
  );
}

// SINALIZAR FAIXA: 5 posições fixas do MENOR valor ao MAIOR (espelha ZoneKey do
// backend: below→t1→t2→t3→above). O filtro é por POSIÇÃO, nunca por nome — assim
// os nomes custom de cada exame não poluem a planilha (eles vivem só no gráfico
// individual). A célula acesa brilha na cor da própria faixa daquele exame.
const FAIXAS_POSICAO = [
  { key: "below", label: "Extremo baixo" },
  { key: "t1", label: "Baixo" },
  { key: "t2", label: "Médio" },
  { key: "t3", label: "Alto" },
  { key: "above", label: "Extremo alto" },
] as const;

type LayoutMode = "lado" | "topo" | "sanfona" | "fixo" | "linha";
const LAYOUTS: { id: LayoutMode; label: string }[] = [
  { id: "lado", label: "Ao lado" },
  { id: "topo", label: "Topo largura total" },
  { id: "sanfona", label: "Sanfona" },
  { id: "fixo", label: "Fixo (rodapé)" },
  { id: "linha", label: "Abaixo da linha" },
];

// Na Área do Cliente (coluna estreita) só entram as formas que alinham bem.
const LAYOUTS_CLIENTE: LayoutMode[] = ["topo", "sanfona", "linha"];export default function EvolucaoExamesPanel(){
 const [ferramentasAbertas,setFerramentasAbertas]=useState(true),[zonaAcesa,setZonaAcesa]=useState<string|null>(null),[layout,setLayout]=useState<LayoutMode>("topo");
 const modoCliente=true;const alternarFerramentas=()=>setFerramentasAbertas(v=>!v);
 const graph=<GraficoZonas titulo="Analito de exemplo" unidade="sem resultado clínico" pontos={[]} zonas={null}/>;
 return <div data-testid="evolucao-exames-extraida" className="space-y-4">
      <div className="mb-3" data-testid="evolucao-ferramentas">
        {/* TRAVE: retângulo de ponta a ponta; título à esquerda, estado atual no meio, botão no extremo direito */}
        <Button variant="quiet"
          type="button"
          onClick={alternarFerramentas}
          aria-expanded={ferramentasAbertas}
          aria-controls="evolucao-ferramentas-corpo"
          title={ferramentasAbertas ? "Recolher" : "Abrir"}
          className="evo-trave group flex w-full items-center gap-2 px-3 py-2 text-left"
        >
          <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-[#b8924d]" aria-hidden />
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[color:var(--evo-ink)]">Ferramentas da planilha</span>
          <span className="ml-auto flex min-w-0 items-center gap-1.5 overflow-hidden">
            <span className="evo-chip truncate">{zonaAcesa === null ? "Todas" : (FAIXAS_POSICAO.find((f) => f.key === zonaAcesa)?.label ?? "—")}</span>
            <span className="evo-chip truncate">{LAYOUTS.find((l) => l.id === layout)?.label ?? "—"}</span>
          </span>
          <span className="evo-bevel flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[color:var(--evo-ink)]" aria-hidden>
            <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${ferramentasAbertas ? "rotate-180" : ""}`} />
          </span>
        </Button>

        {ferramentasAbertas && (
          <div id="evolucao-ferramentas-corpo" className="evo-corpo mt-1.5 flex flex-col gap-2 p-2">
            <div>
              <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[color:var(--evo-muted)]">
                Faixas de Exames
                <Dica rotulo="O que são as faixas" texto="Acende na planilha os resultados que estão naquela posição da referência de cada exame: de extremo baixo (primeira barra) a extremo alto (última barra). Clique de novo para desligar." />
              </div>
              <div data-testid="evolucao-faixas" className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
                {[{ key: null as string | null, label: "Todas", nivel: 0 }, ...FAIXAS_POSICAO.map((f, i) => ({ key: f.key as string | null, label: f.label, nivel: i + 1 }))].map((f) => {
                  const ativo = zonaAcesa === f.key;
                  return (
                    <Button variant="quiet"
                      key={f.key ?? "todas"}
                      type="button"
                      onClick={() => setZonaAcesa(f.key === null || ativo ? null : f.key)}
                      aria-pressed={ativo}
                      className={`evo-bevel flex h-14 w-full flex-col items-center justify-center gap-1.5 rounded-[5px] px-1 text-center text-[9px] font-bold uppercase leading-tight tracking-wide ${ativo ? "evo-bevel-ativo" : ""}`}
                    >
                      <MedidorFaixa nivel={f.nivel} />
                      <span>{f.label}</span>
                    </Button>
                  );
                })}
              </div>
            </div>
            <div>
              <div className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[color:var(--evo-muted)]">Gráficos</div>
              <div data-testid="evolucao-graficos" className="grid gap-1.5" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(112px, 1fr))" }}>
                {LAYOUTS.filter((l) => !modoCliente || LAYOUTS_CLIENTE.includes(l.id)).map((l) => {
                  const ativo = layout === l.id;
                  return (
                    <Button variant="quiet"
                      key={l.id}
                      type="button"
                      onClick={() => setLayout(l.id)}
                      aria-pressed={ativo}
                      className={`${BOTAO_FERRAMENTA} evo-bevel ${ativo ? "evo-bevel-ativo" : ""}`}
                    >
                      {l.label}
                    </Button>
                  );
                })}
              </div>
            </div>
            <div data-testid="deex-painel"><p className="text-xs">DEEx</p><div className="flex gap-2 mt-2"><Button variant="quiet" disabled data-testid="deex-ultimas5">DEEx · 5 coletas</Button><Button variant="quiet" disabled data-testid="deex-completo">DEEx · Completo</Button></div><p className="source-disclosure mt-2">PDF e conferência são realizados no portal; nenhum arquivo é gerado aqui.</p></div></div>)} </div>
{layout==="topo"&&graph}<PlanilhaComparativaPortal />{layout==="sanfona"&&<details><summary>Gráfico do analito</summary>{graph}</details>}{layout==="linha"&&graph}</div>;}
