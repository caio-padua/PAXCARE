// Manager 7192c5e3 presentation extraction; no API or authentication.
import { Button } from "@/components/ui/button";
import { useState, type ReactNode } from "react";
import { CalendarDays, CheckCircle, ChevronDown, ChevronUp, ChevronRight, Clock, FlaskConical, FileText, Syringe, ShieldCheck, CreditCard, Download, ExternalLink, Check, AlertCircle } from "lucide-react";
import PedidosMedicosCliente from "./PedidosMedicosCliente";
import ExamesAvulsosCliente from "./ExamesAvulsosCliente";
import type { PortalDestination } from "@/lib/paxcare-portal";
const STATUS_LABELS: Record<string,string> = { scheduled:"Agendado",completed:"Realizado",cancelled:"Cancelado",paid:"Pago",pending:"Pendente" };
const PROC_LABELS: Record<string,string> = {}; const METHOD_LABELS: Record<string,string> = {};
const brDate=(d:string|null|undefined)=>d?d.slice(0,10).split("-").reverse().join("/"):"—";
const brMoney=(v:number)=>v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const toTitleCase=(s:string)=>s;
const Empty=({msg}:{msg:string})=><div className="concave-3d p-4 text-sm text-muted-foreground">{msg}</div>;
function MetaField({ label, value, quebrar = false }: { label: string; value: React.ReactNode; quebrar?: boolean }) {
  return (
    <div className="concave-3d rounded-lg px-3 py-2">
      <p className="text-accent text-[9px] font-black uppercase tracking-widest leading-none mb-1">{label}</p>
      <p className={`text-primary text-xs font-semibold ${quebrar ? "break-all" : "truncate"}`}>{value ?? "—"}</p>
    </div>
  );
}

// Separador de seção
function SecLabel({ label, count }: { label: string; count?: number }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <span className="text-primary text-[10px] font-black uppercase tracking-widest">{label}</span>
      {count !== undefined && (
        <span className="concave-3d text-[9px] font-black text-accent px-2 py-0.5 rounded">{count}</span>
      )}
      <div className="flex-1 h-px bg-border/60" />
    </div>
  );
}

// Badge de status
/** Barra segmentada — cada segmento = 1 sessão/atendimento */
function SegmentedBar({ completed, total, height = 14 }: { completed: number; total: number; height?: number }) {
  const n = Math.max(total, 1);
  return (
    <div className="flex gap-[3px]" style={{ height }}>
      {Array.from({ length: n }).map((_, i) => (
        <div key={i} className="paxter-bar-track flex-1" style={{ borderRadius: 4 }}>
          {i < completed && (
            <span className="paxter-bar-fill block h-full" style={{ width: "100%", borderRadius: 4 }} />
          )}
        </div>
      ))}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    active:    "bg-cyan-100 text-cyan-700 border-cyan-200",
    completed: "bg-green-100 text-green-700 border-green-200",
    cancelled: "bg-slate-100 text-slate-500 border-slate-200",
    scheduled: "bg-primary/10 text-primary border-primary/20",
    confirmed: "bg-cyan-100 text-cyan-700 border-cyan-200",
    missed:    "bg-red-100 text-red-600 border-red-200",
    paid:      "bg-primary/8 text-primary border-primary/15",
    pending:   "bg-red-100 text-red-600 border-red-200",
  };
  const cls = map[status] ?? "bg-slate-100 text-slate-500 border-slate-200";
  return (
    <span className={`inline-block border text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${cls}`}>
      {STATUS_LABELS[status] ?? status}
    </span>
  );
}

// ---------------------------------------------------------------------------
// INÍCIO
// ---------------------------------------------------------------------------
type Resumo = {
  client: { name: string };
  protocolsCount: number;
  activeProtocolsCount: number;
  totalSessions: number;
  completedSessions: number;
  nextSession: { id: number; scheduledDate: string; scheduledTime: string; unit: string | null; status: string } | null;
};

export function InicioTab({ onGo }: { onGo: (t: PortalDestination) => void }) {
  const data = { client:{name:"Pessoa de exemplo"}, totalSessions:0, completedSessions:0, activeProtocolsCount:0, nextSession:null as null | {status:string;scheduledDate:string;scheduledTime:string;unit:string} };
  const pct = data.totalSessions > 0 ? Math.round((data.completedSessions / data.totalSessions) * 100) : 0;

  return (
    <div className="space-y-4">
      {/* Saudação */}
      <div className="panel-3d rounded-xl overflow-hidden">
        <div className="login-card-topbar px-5 py-4">
          <p className="text-muted-foreground text-xs uppercase tracking-widest">BEM-VINDO(A)</p>
          <h2 className="text-primary font-black text-2xl mt-0.5">{data.client.name}</h2>
        </div>
        {/* Meta grid 2×2 */}
        <div className="grid grid-cols-2 gap-2 p-3">
          <MetaField label="PROTOCOLOS ATIVOS" value={data.activeProtocolsCount} />
          <MetaField label="ATENDIMENTOS REALIZADOS" value={`${data.completedSessions} / ${data.totalSessions}`} />
        </div>
        {/* Barra de progresso */}
        <div className="px-3 pb-3">
          <div className="flex items-center justify-between mb-1.5">
            <p className="text-accent text-[9px] font-black uppercase tracking-widest">PROGRESSO DO TRATAMENTO</p>
            <p className="text-accent font-black text-sm">{pct}%</p>
          </div>
          <SegmentedBar completed={data.completedSessions} total={data.totalSessions} height={10} />
        </div>
      </div>

      {/* Próximo atendimento */}
      {data.nextSession ? (
        <div className="panel-3d rounded-xl overflow-hidden">
          {/* TOP BAR */}
          <div className="login-card-topbar flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-accent" />
              <span className="text-primary text-xs font-black uppercase tracking-widest">PRÓXIMO ATENDIMENTO</span>
            </div>
            <StatusBadge status={data.nextSession.status} />
          </div>
          <div className="p-4 grid grid-cols-2 gap-2">
            <MetaField label="DATA" value={brDate(data.nextSession.scheduledDate)} />
            <MetaField label="HORA" value={data.nextSession.scheduledTime} />
            <MetaField label="LOCAL" value={data.nextSession.unit} />
            <MetaField label="CÓDIGO DE ACESSO" value="Ver WhatsApp" />
          </div>
        </div>
      ) : (
        <div className="panel-3d-sub rounded-xl p-4 flex items-center gap-3">
          <Clock className="w-5 h-5 text-muted-foreground flex-shrink-0" />
          <p className="text-accent text-sm">Nenhum atendimento futuro agendado.</p>
        </div>
      )}

      {/* Validação de código */}
      <div className="concave-3d p-3"><label className="text-xs">Código de acesso<input aria-label="Código de acesso de exemplo" disabled className="field-engraved block w-full mt-2 p-3" /></label><Button variant="quiet" disabled className="mt-2">Validar código</Button><p className="text-xs text-muted-foreground">Identificação e validação são realizadas no portal; nenhum código é enviado aqui.</p></div>

      {/* Atalhos */}
      <div className="grid grid-cols-2 gap-3">
        <Button variant="quiet" onClick={() => onGo("protocolos")}
          className="btn-3d-soft flex items-center justify-center gap-2 h-12 text-xs font-black uppercase tracking-wider">
          <Syringe className="w-4 h-4" /> Protocolos
        </Button>
        <Button variant="quiet" onClick={() => onGo("documentos")}
          className="btn-3d-soft flex items-center justify-center gap-2 h-12 text-xs font-black uppercase tracking-wider">
          <FileText className="w-4 h-4" /> Documentos
        </Button>
      </div>
      {/* Acesso discreto: Meus Bolões (somente leitura) */}
      <Button variant="quiet" onClick={() => onGo("boloes")}
        className="w-full text-center text-accent text-[10px] font-black uppercase tracking-widest py-2 underline-offset-4 hover:underline">
        Meus Bolões
      </Button>
    </div>
  );
}

type ProtoItem = {
  id: number; substanceName: string; color: string; procedureType: string; dose: string;
  totalSessions: number; completedSessions: number; intervalDays: number; startDate: string;
  frequency: string; mainFunction: string | null;
};
type Proto = {
  id: number; title: string; status: string; startDate: string; endDate: string | null;
  unit: string | null; serviceType: string; totalSessions: number; completedSessions: number;
  totalValue: number; items: ProtoItem[];
};

export function ProtocolCard({ p }: { p: Proto }) {
  const [expanded, setExpanded] = useState(p.status === "active");
  const pct = p.totalSessions > 0 ? Math.round((p.completedSessions / p.totalSessions) * 100) : 0;

  const stMap: Record<string, { text: string; cls: string }> = {
    active:    { text: "Ativo",     cls: "text-cyan-400" },
    completed: { text: "Concluído", cls: "text-green-400" },
    cancelled: { text: "Cancelado", cls: "text-slate-400" },
  };
  const st = stMap[p.status] ?? { text: p.status, cls: "text-primary" };

  return (
    <div className="panel-3d rounded-xl overflow-hidden">
      {/* TÍTULO */}
      <div className="login-card-topbar px-4 pt-4 pb-3">
        <h3 className="text-primary font-black text-base leading-snug">{toTitleCase(p.title)}</h3>
      </div>

      {/* GRADE UNIFORME 3×2 — todos concave, mesma altura */}
      <div className="grid grid-cols-2 gap-2 p-4 pb-3">
        <MetaField label="STATUS" value={<span className={`font-black text-xs ${st.cls}`}>{st.text}</span>} />
        <MetaField label="INÍCIO" value={brDate(p.startDate)} />
        <MetaField label="LOCAL" value={p.unit} />
        <MetaField label="TIPO" value={PROC_LABELS[p.serviceType] ?? p.serviceType} />
        <MetaField label="SESSÕES" value={`${p.completedSessions} / ${p.totalSessions}`} />
        <MetaField label="CONCLUSÃO" value={brDate(p.endDate)} />
      </div>

      {/* BARRA DE PROGRESSO */}
      <div className="px-4 pb-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-accent text-[9px] font-black uppercase tracking-widest">PROGRESSO</span>
          <span className="text-accent text-xs font-black">{pct}%</span>
        </div>
        <SegmentedBar completed={p.completedSessions} total={p.totalSessions} height={10} />
      </div>

      {/* Substâncias — colapsável */}
      <div className="border-t border-border/40">
        <Button variant="quiet"
          onClick={() => setExpanded((x) => !x)}
          className="w-full flex items-center justify-between px-4 py-2.5 text-accent hover:text-primary transition-colors"
        >
          <span className="text-[10px] font-black uppercase tracking-widest">
            {p.items.length} {p.items.length === 1 ? "substância" : "substâncias"}
          </span>
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </Button>

        {expanded && (
          <div className="concave-3d mx-4 mb-4 rounded-xl p-3 space-y-2">
            {p.items.map((it) => (
              <div key={it.id} className="panel-3d-sub rounded-lg p-3 border-l-4 flex flex-col gap-1.5"
                style={{ borderLeftColor: it.color }}>
                {/* Grade interna da substância */}
                <div className="flex items-start justify-between gap-2">
                  <p className="text-primary font-black text-sm leading-tight min-w-0 truncate">{it.substanceName}</p>
                  <span className="text-[9px] font-black uppercase tracking-wider text-accent shrink-0">
                    {PROC_LABELS[it.procedureType] ?? it.procedureType}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1">
                  <div className="concave-3d rounded px-2 py-1">
                    <p className="text-[8px] font-black text-accent uppercase tracking-wider">DOSE</p>
                    <p className="text-primary text-xs font-semibold">{it.dose || "—"}</p>
                  </div>
                  <div className="concave-3d rounded px-2 py-1">
                    <p className="text-[8px] font-black text-accent uppercase tracking-wider">SESSÕES</p>
                    <p className="text-primary text-xs font-semibold">{it.completedSessions}/{it.totalSessions}</p>
                  </div>
                  <div className="concave-3d rounded px-2 py-1">
                    <p className="text-[8px] font-black text-accent uppercase tracking-wider">INTERVALO</p>
                    <p className="text-primary text-xs font-semibold">A cada {it.intervalDays}d</p>
                  </div>
                </div>
                {it.mainFunction && (
                  <p className="text-accent text-xs leading-snug">{it.mainFunction}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function AgendaTab() {
 const [open,setOpen]=useState(false); const isReagendar=false; const onClose=()=>undefined;
 const [resourceId,setResourceId]=useState<number|null>(null); const [date,setDate]=useState(""); const [time,setTime]=useState("");
 const recursos:Array<{id:number;name:string;modality:string}>=[]; const MODALITY_PT:Record<string,string>={}; const slots:string[]=[];
 const loadingSlots=false, saving=false; const error=""; const reagendar:{scheduledDate:string}|null=null;
 const todayISO=()=>"2026-12-07",tomorrowISO=()=>"2026-12-08"; const confirmar=()=>undefined;
  if (!open && !isReagendar) {
    return (
      <Button variant="quiet"
        onClick={() => setOpen(true)}
        className="btn-3d w-full px-4 py-4 flex items-center gap-3 text-left"
      >
        <div className="w-11 h-11 bg-accent/15 rounded-lg flex items-center justify-center flex-shrink-0">
          <CalendarDays className="w-6 h-6 text-accent" />
        </div>
        <div className="min-w-0 flex-1">
          <span className="block text-sm font-black uppercase tracking-widest leading-tight">GERENCIAR AGENDA</span>
          <span className="block text-[11px] font-semibold tracking-wide opacity-80 leading-tight mt-0.5">Marcar ou remarcar seu atendimento</span>
        </div>
        <ChevronRight className="w-5 h-5 flex-shrink-0 opacity-80" />
      </Button>
    );
  }

  return (
    <div className="panel-3d rounded-xl overflow-hidden">
      <div className="login-card-topbar px-5 py-4 flex items-center gap-3">
        <CalendarDays className="w-5 h-5 text-accent" />
        <h2 className="text-primary font-black text-sm uppercase tracking-widest">{isReagendar ? "REMARCAR ATENDIMENTO" : "GERENCIAR AGENDA"}</h2>
      </div>
      <div className="p-5 space-y-4">
        {isReagendar && (
          <p className="text-accent text-xs bg-muted border border-border rounded-lg px-3 py-2">
            Atendimento atual: <strong>{brDate(reagendar!.scheduledDate)}</strong>. Escolha o novo local, data e horário.
          </p>
        )}
        <div>
          <label className="block text-primary text-xs font-black uppercase tracking-widest mb-1.5">LOCAL / TIPO</label>
          <select
            value={resourceId ?? ""}
            onChange={(e) => setResourceId(Number(e.target.value))}
            className="concave-3d w-full h-12 px-4 text-primary text-sm focus:outline-none focus:ring-2 focus:ring-ring rounded-lg appearance-none"
          >
            {recursos.map((r) => (
              <option key={r.id} value={r.id}>{r.name} · {MODALITY_PT[r.modality] ?? r.modality}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-primary text-xs font-black uppercase tracking-widest mb-1.5">DATA</label>
          <input
            type="date" min={isReagendar ? tomorrowISO() : todayISO()} value={date}
            onChange={(e) => setDate(e.target.value)}
            className="concave-3d w-full h-12 px-4 text-primary text-sm focus:outline-none focus:ring-2 focus:ring-ring rounded-lg"
          />
        </div>

        <div>
          <label className="block text-primary text-xs font-black uppercase tracking-widest mb-1.5">HORÁRIO DISPONÍVEL</label>
          {loadingSlots ? (
            <p className="text-muted-foreground text-sm py-2">Carregando horários…</p>
          ) : slots.length === 0 ? (
            <p className="text-muted-foreground text-sm py-2">Nenhum horário disponível neste dia. Tente outra data.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {slots.map((t) => (
                <Button variant="quiet"
                  key={t} type="button" onClick={() => setTime(t)}
                  className={`px-3 py-2 text-sm font-bold tabular-nums rounded-lg transition ${
                    time === t ? "bg-cyan-500 text-white ring-2 ring-cyan-300" : "concave-3d text-primary hover:text-primary"
                  }`}
                >
                  {t}
                </Button>
              ))}
            </div>
          )}
        </div>

        {error && <p className="text-red-500 text-xs font-semibold">{error}</p>}

        <div className="flex gap-2">
          <Button variant="quiet"
            onClick={() => { if (isReagendar) onClose?.(); else setOpen(false); }}
            className="flex-1 h-12 text-sm font-black uppercase tracking-wider text-accent rounded-lg border border-border"
          >
            CANCELAR
          </Button>
          <Button variant="quiet"
            onClick={confirmar}
            disabled={true}
            className="btn-3d flex-1 h-12 text-sm font-black uppercase tracking-wider disabled:opacity-50"
          >
            {saving ? (isReagendar ? "REMARCANDO…" : "AGENDANDO…") : (isReagendar ? "REMARCAR" : "CONFIRMAR")}
          </Button>
        </div>
      </div>
    </div>
  );
}

export function AgendaHistory() { return <div className="space-y-3"><SecLabel label="PRÓXIMOS ATENDIMENTOS" count={0} /><Empty msg="Sem atendimentos futuros agendados." /><SecLabel label="HISTÓRICO" count={0}/><p className="text-xs text-muted-foreground">Exemplo isolado sem agenda vinculada. Nenhum agendamento é realizado.</p></div>; }
export function CategorySection({ label, count, defaultOpen, children }: {
  label: string; count: number; defaultOpen?: boolean; children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen ?? true);
  return (
    <div className="panel-3d rounded-xl overflow-hidden">
      <Button variant="quiet"
        aria-expanded={open} onClick={() => setOpen((x) => !x)}
        className="login-card-topbar w-full flex items-center justify-between px-4 py-3"
      >
        <div className="flex items-center gap-2">
          <span className="text-primary text-xs font-black uppercase tracking-widest">{label}</span>
          <span className="concave-3d text-[9px] font-black text-accent px-2 py-0.5 rounded">{count}</span>
        </div>
        {open ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
      </Button>
      {open && <div className="p-3 space-y-2">{children}</div>}
    </div>
  );
}

export function DocumentosTab() {
 const d:{ras:Array<{id:number;serviceDate:string;unit:string;serviceType:string;professionalName:string}>;protocols:Array<{id:number;title:string;startDate:string;status:string}>}={ras:[],protocols:[]};
 const f:{totalPago:number;totalPendente:number;payments:Array<{id:number;amount:number;method:string;status:string;dueDate:string|null;paidAt:string|null;description:string|null;installments:number|null;cardLabel:string|null}>}={totalPago:0,totalPendente:0,payments:[]};
 const e:Array<{id:number;token:string;tipo:string;fileName:string;examCount:number;observacao:string|null;createdAt:string}>=[];
 const fin={error:""}; const BASE=""; const client={token:""}; const abrirPdfExame=(_token:string,_id:number)=>undefined;
  return (
    <div className="space-y-4">
      <PedidosMedicosCliente />
      <ExamesAvulsosCliente />
      {/* RAS */}
      {d && d.ras.length > 0 && (
        <CategorySection label="REGISTROS DE APLICAÇÃO (RASP)" count={d.ras.length} defaultOpen>
          {d.ras.map((r) => (
            <div key={r.id}
              className="flex items-center gap-3 panel-3d-sub rounded-lg p-3"
            >
              <FileText className="w-5 h-5 text-accent flex-shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-primary font-semibold text-sm">RASP — {brDate(r.serviceDate)}</p>
                <p className="text-muted-foreground text-xs truncate">{r.professionalName} · {r.unit}</p>
                <p className="text-muted-foreground text-xs">Peça a segunda via à clínica.</p>
              </div>
            </div>
          ))}
        </CategorySection>
      )}

      {/* Protocolos PDF */}
      {d && d.protocols.length > 0 && (
        <CategorySection label="PROTOCOLOS COMPLETOS (PDF)" count={d.protocols.length} defaultOpen>
          {d.protocols.map((p) => (
            <div key={p.id}
              className="flex items-center gap-3 panel-3d-sub rounded-lg p-3"
            >
              <FileText className="w-5 h-5 text-accent flex-shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-primary font-semibold text-sm truncate">{p.title}</p>
                <p className="text-muted-foreground text-xs">Documento completo · {brDate(p.startDate)}</p>
                <p className="text-muted-foreground text-xs">Peça a segunda via à clínica.</p>
              </div>
            </div>
          ))}
        </CategorySection>
      )}

      {/* Exames solicitados */}
      {e.length > 0 && (
        <CategorySection label="SOLICITAÇÕES DE EXAMES" count={e.length} defaultOpen={false}>
          {e.map((ex) => (
            <Button variant="quiet" key={ex.id} type="button"
              disabled={true}
              className="flex w-full text-left items-center gap-3 panel-3d-sub rounded-lg p-3 hover:bg-muted transition-colors"
            >
              <FlaskConical className="w-5 h-5 text-muted-foreground flex-shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-primary font-semibold text-sm truncate">{ex.tipo}</p>
                <p className="text-muted-foreground text-xs">{ex.examCount} exame(s) · {brDate(ex.createdAt)}</p>
              </div>
              <Download className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            </Button>
          ))}
        </CategorySection>
      )}

      {/* Contratos — slot permanente */}
      <CategorySection label="CONTRATOS E PAGAMENTOS" count={f?.payments.length ?? 0} defaultOpen={false}>
        {f ? (
          <>
            {/* Resumo financeiro */}
            <div className="grid grid-cols-2 gap-2 mb-2">
              <div className="concave-3d rounded-lg px-3 py-2">
                <p className="text-[9px] font-black text-accent uppercase tracking-widest">TOTAL PAGO</p>
                <p className="text-primary font-extrabold text-xl" style={{ fontFamily: "'EB Garamond', serif", fontVariantNumeric: "lining-nums tabular-nums", letterSpacing: "0.01em" }}>{brMoney(f.totalPago)}</p>
              </div>
              <div className="concave-3d rounded-lg px-3 py-2">
                <p className="text-[9px] font-black text-accent uppercase tracking-widest">PENDENTE</p>
                <p className="text-red-500 font-extrabold text-xl" style={{ fontFamily: "'EB Garamond', serif", fontVariantNumeric: "lining-nums tabular-nums", letterSpacing: "0.01em" }}>{brMoney(f.totalPendente)}</p>
              </div>
            </div>
            {f.payments.length === 0 && <p className="text-muted-foreground text-xs text-center py-2">Nenhum pagamento registrado.</p>}
            {f.payments.map((p) => (
              <div key={p.id} className="panel-3d-sub rounded-lg p-3 border-l-4 border-l-border/40">
                <div className="flex items-center justify-between gap-2">
                  <p
                    className="text-primary font-black text-lg"
                    style={{ fontFamily: "'EB Garamond', serif", fontVariantNumeric: "lining-nums tabular-nums", letterSpacing: "0.01em" }}
                  >
                    {brMoney(p.amount)}
                  </p>
                  {/* Badge largura fixa igual para todos os status — texto centralizado */}
                  <span
                    className={`inline-block border text-[9px] font-black uppercase tracking-wider py-0.5 rounded text-center flex-shrink-0 ${
                      p.status === "paid"
                        ? "bg-green-100 text-green-700 border-green-200"
                        : "bg-red-100 text-red-600 border-red-200"
                    }`}
                    style={{ width: 68, lineHeight: 1.6 }}
                  >
                    {STATUS_LABELS[p.status] ?? p.status}
                  </span>
                </div>
                <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground flex-wrap">
                  <span>{METHOD_LABELS[p.method] ?? p.method.toUpperCase()}</span>
                  {p.installments && p.installments > 1 && <span>{p.installments}x</span>}
                  {p.cardLabel && <span>{p.cardLabel}</span>}
                </div>
                {p.description && <p className="text-muted-foreground text-xs mt-1">{p.description}</p>}
                <p className="text-muted-foreground text-[11px] mt-1">
                  {p.status === "paid" ? `Pago em ${brDate(p.paidAt)}` : `Vence em ${brDate(p.dueDate)}`}
                </p>
              </div>
            ))}
          </>
        ) : fin.error ? (
          <p className="text-red-400 text-xs">{fin.error}</p>
        ) : (
          <p className="text-muted-foreground text-xs text-center py-2">—</p>
        )}
      </CategorySection>

      {(!d || (d.ras.length === 0 && d.protocols.length === 0)) && e.length === 0 && !f?.payments.length && (
        <Empty msg="Nenhum documento disponível ainda." />
      )}
    </div>
  );
}

