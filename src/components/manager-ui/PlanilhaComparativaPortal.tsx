// Presentation extraction: Manager 7192c5e3. No production operations.
import {useState} from "react";import {FlaskConical} from "lucide-react";
interface PZone { key: string; name: string; color: string; }
interface PCell {
  value: string | null;
  valueNum: number | null;
  unit: string | null;
  status: string | null;
  documentId: number;
  zone: PZone | null;
}
interface PAnalyte {
  key: string;
  name: string;
  unit: string | null;
  zones: { key: string; name: string; color: string }[] | null;
  cells: Record<string, PCell>;
}
interface PColumn {
  key: string;
  date: string | null;
  lab: string | null;
  confLevel: "ia" | "c1" | "c2" | null;
}
interface PEvolucaoData { columns: PColumn[]; analytes: PAnalyte[]; }

function fmtDatePlanilha(iso: string | null | undefined): string {
  if (!iso) return "—";
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? `${m[3]}/${m[2]}/${(m[1] ?? "").slice(2)}` : iso;
}

// Legenda dinâmica: recolhe as zonas únicas de todos os analitos carregados
function legendaZonas(analytes: PAnalyte[]): { name: string; color: string }[] {
  const seen = new Map<string, string>();
  for (const a of analytes) {
    if (!a.zones) continue;
    for (const z of a.zones) {
      if (!seen.has(z.name)) seen.set(z.name, z.color);
    }
  }
  return Array.from(seen.entries()).map(([name, color]) => ({ name, color }));
}

export default function PlanilhaComparativaPortal() {
 const [filtro,setFiltro]=useState("");
 const data:PEvolucaoData={columns:[{key:"exemplo",date:null,lab:"Exemplo isolado",confLevel:null}],analytes:[{key:"exemplo",name:"Analito de exemplo",unit:null,zones:null,cells:{}}]};
  const { columns, analytes } = data;
  const temPreliminares = columns.some((col) => col.confLevel === "ia" || col.confLevel === "c1");

  const analitosFiltrados = filtro.trim()
    ? analytes.filter((a) => a.name.toLowerCase().includes(filtro.toLowerCase()))
    : analytes;

  const legenda = legendaZonas(analytes);

  return (
    <div className="panel-3d relative isolate z-0 rounded-xl overflow-hidden">
      {temPreliminares && (
        <div
          role="alert"
          aria-live="polite"
          className="border-b border-amber-300 bg-amber-50 px-4 py-3 text-[11px] font-bold leading-relaxed text-amber-950"
        >
          PRELIMINAR — NÃO CONFERIDO PELO MÉDICO. IA significa extração automática; C1 significa primeira etapa de conferência.
          As faixas e cores nesses valores são indicativas até a conferência.
        </div>
      )}
      {/* Cabeçalho */}
      <div className="login-card-topbar px-5 py-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <FlaskConical className="w-4 h-4 text-accent" />
          <span className="text-primary font-black text-xs uppercase tracking-widest">
            Planilha Comparativa — {analitosFiltrados.length} analito{analitosFiltrados.length !== 1 ? "s" : ""}
          </span>
        </div>
        <input
          type="search"
          placeholder="Filtrar analito…"
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          className="concave-3d text-xs px-3 py-1 w-44 focus:outline-none rounded-lg"
        />
      </div>

      {/* Tabela-pivô */}
      <div className="overflow-x-auto">
        <table className="min-w-full text-xs border-collapse">
          <thead>
            <tr className="bg-primary/90 text-white">
              <th className="text-left px-3 py-2 font-black uppercase tracking-wider sticky left-0 bg-primary/90 z-10 min-w-[180px]">
                Analito
              </th>
              {columns.map((col) => (
                <th key={col.key} className="text-center px-3 py-2 font-black whitespace-nowrap min-w-[80px]">
                  {fmtDatePlanilha(col.date)}
                  {(col.confLevel === "ia" || col.confLevel === "c1") && (
                    <div
                      className="mt-1 rounded bg-amber-200 px-1 py-0.5 text-[8px] font-black text-amber-950"
                      title="PRELIMINAR — NÃO CONFERIDO PELO MÉDICO"
                    >
                      PRELIMINAR · {col.confLevel === "ia" ? "IA" : "C1"}
                    </div>
                  )}
                  {col.lab && (
                    <div className="text-[9px] font-normal opacity-75 truncate max-w-[76px]">{col.lab}</div>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {analitosFiltrados.map((analyte, i) => (
              <tr key={analyte.key} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                {/* Coluna do nome — fixa à esquerda */}
                <td className="px-3 py-1.5 font-semibold text-primary sticky left-0 z-10 bg-inherit border-r border-border/30">
                  <div className="truncate max-w-[176px]" title={analyte.name}>{analyte.name}</div>
                  {analyte.unit && (
                    <div className="text-[10px] text-muted-foreground">{analyte.unit}</div>
                  )}
                </td>
                {/* Uma célula por coluna de data — coloring via zone.color (5 faixas) */}
                {columns.map((col) => {
                  const cell: PCell | undefined = analyte.cells[col.key];
                  if (!cell || cell.value == null) {
                    return (
                      <td key={col.key} className="px-3 py-1.5 text-center text-muted-foreground text-[11px]">
                        —
                      </td>
                    );
                  }
                  const cor = cell.zone?.color ?? null;
                  const faixaNome = cell.zone?.name ?? null;
                  return (
                    <td key={col.key} className="px-2 py-1.5 text-center">
                      {/* Célula com borda esquerda colorida na cor da faixa (padrão idêntico ao EvolucaoExamesPanel) */}
                      <span
                        className="inline-block px-2 py-0.5 rounded text-[11px] font-bold text-primary"
                        style={
                          cor
                            ? {
                                borderLeft: `3px solid ${cor}`,
                                background: `${cor}18`,
                              }
                            : { borderLeft: "3px solid #c8d3e0", background: "#f4f6fa" }
                        }
                        title={faixaNome ?? undefined}
                      >
                        {cell.value}
                        {cell.unit && ` ${cell.unit}`}
                      </span>
                      {faixaNome && (
                        <div className="text-[9px] text-muted-foreground mt-0.5 uppercase tracking-wide">
                          {faixaNome}
                        </div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Legenda dinâmica — cores reais das 5 faixas configuradas */}
      {legenda.length > 0 && (
        <div className="flex flex-wrap gap-3 px-4 py-2 text-[10px] text-muted-foreground border-t border-border/30">
          <span className="font-black uppercase tracking-wider text-primary/60 self-center">FAIXAS DOS RESULTADOS CONFERIDOS:</span>
          {legenda.map((z) => (
            <span key={z.name} className="flex items-center gap-1">
              <span
                className="w-3 h-3 rounded inline-block border"
                style={{ background: `${z.color}30`, borderColor: z.color }}
              />
              {z.name}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
