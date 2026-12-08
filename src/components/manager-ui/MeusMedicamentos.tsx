// JSX from Manager 7192c5e3, isolated prescription form.
import {Button} from "@/components/ui/button";
import {useState,useRef} from "react";import {Plus} from "lucide-react";
type Periodo = "jejum" | "manha" | "meio_manha" | "almoco" | "tarde" | "meio_tarde" | "noite" | "final_noite" | "ceia";
type Refeicao = "antes" | "com" | "apos" | "indiferente";
type Estado = "nao_validada" | "validada" | "recusada" | "encerrada";

// Espelho do motor de lembretes (MAPA_PERIODO): mesma ordem, mesma sigla, mesmo horário de início.
const REGUA: { k: Periodo; sigla: string; nome: string; hora: string }[] = [
  { k: "jejum", sigla: "JE", nome: "Jejum", hora: "05:00" },
  { k: "manha", sigla: "IM", nome: "Início da manhã", hora: "07:00" },
  { k: "meio_manha", sigla: "MM", nome: "Meio da manhã", hora: "09:00" },
  { k: "almoco", sigla: "AL", nome: "Almoço", hora: "11:00" },
  { k: "tarde", sigla: "IT", nome: "Início da tarde", hora: "13:30" },
  { k: "meio_tarde", sigla: "MT", nome: "Meio da tarde", hora: "16:00" },
  { k: "noite", sigla: "NO", nome: "Noite", hora: "18:00" },
  { k: "final_noite", sigla: "FN", nome: "Final da noite", hora: "20:00" },
  { k: "ceia", sigla: "CE", nome: "Ceia", hora: "22:30" },
];
const NOME_PERIODO = Object.fromEntries(REGUA.map((r) => [r.k, r.nome])) as Record<Periodo, string>;

const UNIDADES: { v: string; l: string }[] = [
  { v: "mg", l: "mg" }, { v: "mcg", l: "mcg" }, { v: "g", l: "g" }, { v: "mL", l: "mL" }, { v: "UI", l: "UI" },
  { v: "gotas", l: "gotas" }, { v: "comprimido", l: "comprimido(s)" }, { v: "capsula", l: "cápsula(s)" },
  { v: "sache", l: "sachê(s)" }, { v: "ampola", l: "ampola(s)" }, { v: "aplicacao", l: "aplicação(ões)" },
];
const REFEICOES: { v: Refeicao; l: string }[] = [
  { v: "antes", l: "Antes da refeição" }, { v: "com", l: "Junto com a refeição" },
  { v: "apos", l: "Após a refeição" }, { v: "indiferente", l: "Tanto faz" },
];
const ROTULO_UNIDADE = Object.fromEntries(UNIDADES.map((u) => [u.v, u.l])) as Record<string, string>;
const ROTULO_REFEICAO = Object.fromEntries(REFEICOES.map((r) => [r.v, r.l])) as Record<string, string>;

type Tomada = { qtd: number; via: string; periodo: Periodo; orientacao: string | null };
type TomadaForm = { qtd: string; via: string; periodo: Periodo | ""; orientacao: string };
const TOMADA_VAZIA: TomadaForm = { qtd: "1", via: "VO", periodo: "", orientacao: "" };
type Sinaleiro = { sigla: string; nome: string };
type Prescrita = {
  nome: string; ativos?: string | null; tomadas?: string[]; dose: string | null; via?: string | null; orientacao?: string | null;
  dataPrescricao?: string | null; sinaleiros?: Sinaleiro[]; observacao: string | null; periodos: string[];
  empresaId?: number | null; empresaNome?: string | null;
};
const VIAS: { v: string; l: string }[] = [
  { v: "VO", l: "VO — pela boca" }, { v: "SL", l: "SL — debaixo da língua" }, { v: "IM", l: "IM — injeção no músculo" },
  { v: "SC", l: "SC — injeção sob a pele" }, { v: "IV", l: "IV — na veia" }, { v: "Tópica", l: "Tópica — na pele" }, { v: "Nasal", l: "Nasal" },
];
type Propria = {
  id: number; nome: string; estado: Estado; pausada: boolean; doseValor: number | null; doseUnidade: string | null;
  refeicao: Refeicao | null; observacao: string | null; periodos: Periodo[]; motivoRecusa: string | null; via?: string | null; tomadas?: Tomada[];
};
type Clinica = { empresaId: number; nome: string; cidade: string | null; estado: string | null; consentido: boolean };
type Dados = { lembretePendente?: boolean; prescritas: Prescrita[]; proprias: Propria[]; clinicas: Clinica[]; consentimento: { versao: string; texto: string; hash: string } };

const ESTADO_TEXTO: Record<Estado, string> = {
  nao_validada: "Aguardando conferência da clínica",
  validada: "Conferido pela clínica",
  recusada: "Recusado pela clínica",
  encerrada: "Encerrado",
};

const horaDoPeriodo=(_p:Periodo|"")=>"Consulte a prescrição no portal";
const VAZIO={nome:"",doseValor:"",doseUnidade:"mg",tomadas:[{...TOMADA_VAZIA}],observacao:""};
export default function MeusMedicamentos(){const [form,setForm]=useState(VAZIO);const formRef=useRef<HTMLDivElement>(null);const dados={proprias:[]};const editando=false,ocupado=false,formOk=false;const salvar=()=>undefined;const cancelarEdicao=()=>setForm(VAZIO);
return <section className="space-y-4" data-testid="meus-medicamentos"><header className="login-card-topbar rounded-xl p-4"><h2>Meus medicamentos &amp; rotina</h2></header><p className="source-disclosure">Formulário de exemplo, sem prescrição, lembrete, gravação ou envio. Use somente dados de teste.</p>
          <div ref={formRef} className="panel-3d rounded-xl p-4 space-y-3" aria-label="Cadastro de prescrição" data-testid="cadastro-prescricao">
            <h4 className="text-primary font-black text-xs uppercase tracking-widest">Cadastro de prescrição</h4>
            <p className="text-accent text-sm font-black" aria-live="polite">
              {editando ? "Editando a substância escolhida" : `Substância ${dados.proprias.length + 1}`}
            </p>
            <p className="text-[11px] text-muted-foreground">Preencha uma substância por vez e toque em Salvar. Ela sobe para a lista acima e o painel fica pronto para a próxima.</p>
            <label className="block text-[10px] font-black uppercase tracking-widest text-primary" htmlFor="mm-nome">Nome do remédio ou fórmula</label>
            <input id="mm-nome" value={form.nome} maxLength={200} onChange={(e) => setForm({ ...form, nome: e.target.value })}
              placeholder="Ex.: Ômega 3 comprado na farmácia" className="field-engraved w-full min-h-[44px] rounded-md border bg-background px-3 text-sm" />
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-primary" htmlFor="mm-dose">Dosagem do produto</label>
                <input id="mm-dose" inputMode="decimal" value={form.doseValor} onChange={(e) => setForm({ ...form, doseValor: e.target.value.replace(/[^0-9,.]/g, "") })}
                  placeholder="Ex.: 1000" className="field-engraved w-full min-h-[44px] rounded-md border bg-background px-3 text-sm" />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-primary" htmlFor="mm-un">Unidade</label>
                <select id="mm-un" value={form.doseUnidade} onChange={(e) => setForm({ ...form, doseUnidade: e.target.value })} className="field-engraved w-full min-h-[44px] rounded-md border bg-background px-2 text-sm">
                  {UNIDADES.map((u) => <option key={u.v} value={u.v}>{u.l}</option>)}
                </select>
              </div>
            </div>
            <p className="block text-[10px] font-black uppercase tracking-widest text-primary">Como tomar</p>
            <p className="text-[11px] text-muted-foreground">Uma tomada por linha, igual à prescrição do médico: Qtd, Via, Período, Orientação e Sugestão de horário. Cada período também é um aviso do lembrete.</p>
            {form.tomadas.map((t, i) => {
              const set = (campo: Partial<TomadaForm>) => setForm({ ...form, tomadas: form.tomadas.map((x, j) => (j === i ? { ...x, ...campo } : x)) });
              return (
                <div key={i} className="bevel-3d rounded-md p-2 space-y-2" data-testid="tomada-form">
                  <p className="text-[10px] font-black uppercase tracking-widest text-accent">Tomada {i + 1}</p>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-primary" htmlFor={`mm-qtd-${i}`}>Qtd</label>
                      <select id={`mm-qtd-${i}`} value={t.qtd} onChange={(e) => set({ qtd: e.target.value })} className="field-engraved w-full min-h-[44px] rounded-md border bg-background px-2 text-sm">
                        {Array.from({ length: 10 }, (_, n) => n + 1).map((n) => <option key={n} value={String(n)}>{n}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-primary" htmlFor={`mm-via-${i}`}>Via</label>
                      <select id={`mm-via-${i}`} value={t.via} onChange={(e) => set({ via: e.target.value })} className="field-engraved w-full min-h-[44px] rounded-md border bg-background px-2 text-sm">
                        {VIAS.map((v) => <option key={v.v} value={v.v}>{v.l}</option>)}
                      </select>
                    </div>
                  </div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-primary" htmlFor={`mm-per-${i}`}>Período</label>
                  <select id={`mm-per-${i}`} value={t.periodo} onChange={(e) => set({ periodo: e.target.value as Periodo | "" })} className="field-engraved w-full min-h-[44px] rounded-md border bg-background px-2 text-sm">
                    <option value="">Período...</option>
                    {REGUA.map((r) => <option key={r.k} value={r.k} disabled={form.tomadas.some((x, j) => j !== i && x.periodo === r.k)}>{r.nome}</option>)}
                  </select>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-primary" htmlFor={`mm-ori-${i}`}>Orientação</label>
                  <input id={`mm-ori-${i}`} value={t.orientacao} maxLength={120} onChange={(e) => set({ orientacao: e.target.value })}
                    placeholder="Ex.: 10 minutos antes do almoço" className="field-engraved w-full min-h-[44px] rounded-md border bg-background px-3 text-sm" />
                  <p className="block text-[10px] font-black uppercase tracking-widest text-primary">Sugestão de horário</p>
                  <p className="field-engraved w-full min-h-[44px] rounded-md border bg-background px-3 text-sm flex items-center" data-testid="sugestao-horario">{horaDoPeriodo(t.periodo)}</p>
                  <Button variant="quiet" type="button" disabled={ocupado || form.tomadas.length === 1} onClick={() => setForm({ ...form, tomadas: form.tomadas.filter((_, j) => j !== i) })}
                    className="btn-3d-soft px-3 min-h-[44px] text-[10px] font-black uppercase tracking-widest disabled:opacity-40">Remover tomada {i + 1}</Button>
                </div>
              );
            })}
            <Button variant="quiet" type="button" disabled={ocupado || form.tomadas.length >= 9} onClick={() => setForm({ ...form, tomadas: [...form.tomadas, { ...TOMADA_VAZIA }] })}
              className="btn-3d-soft w-full min-h-[44px] text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-1 disabled:opacity-40"><Plus className="w-3 h-3" />Adicionar tomada</Button>
            <label className="block text-[10px] font-black uppercase tracking-widest text-primary" htmlFor="mm-obs">Observação (opcional)</label>
            <textarea id="mm-obs" value={form.observacao} maxLength={300} rows={2} onChange={(e) => setForm({ ...form, observacao: e.target.value })}
              className="field-engraved w-full rounded-md border bg-background px-3 py-2 text-sm" />
            <div className="flex gap-2">
              <Button variant="quiet" type="button" disabled={true} onClick={() => void salvar()}
                className="btn-3d flex-1 min-h-[44px] text-xs font-black uppercase tracking-widest disabled:opacity-40">{ocupado ? "Salvando…" : "Salvar"}</Button>
              <Button variant="quiet" type="button" disabled={ocupado || (!editando && form === VAZIO)} onClick={cancelarEdicao}
                className="btn-3d-soft px-4 min-h-[44px] text-xs font-black uppercase tracking-widest disabled:opacity-40">Limpar</Button>
            </div>
          </div>
</section>;}
