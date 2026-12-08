// Manager 7192c5e3 presentation extraction; local examples only.
import { Button } from "@/components/ui/button";
import { useMemo, useState } from "react";
import { Activity, Moon, Sun, Sunrise } from "lucide-react";
import { GraficoZonas } from "./GraficoZonas";
import { PainelPulso } from "./PainelPulso";
import { type ReactNode } from "react";
type Periodo = "manha" | "tarde" | "noite";
type CampoNota = "sono" | "energia" | "libido";
type Reg = { data: string; periodo: Periodo; energia: number | null; libido: number | null; sono: number | null; pressaoSistolica: number | null; pressaoDiastolica: number | null; frequenciaCardiaca: number | null; glicemia: number | null };
const PERIODOS = [{id:"manha",nome:"Manhã",Icone:Sunrise},{id:"tarde",nome:"Tarde",Icone:Sun},{id:"noite",nome:"Noite",Icone:Moon}] as const;
const JANELAS = [7,15,30,60] as const;
const ROTULO_NOTA = {sono:"Sono",energia:"Energia",libido:"Libido"};
const Numeral = ({children}:{children:ReactNode;peso?:number}) => <>{children}</>;
const PressaoTexto = ({texto}:{texto:string}) => <>{texto}</>;
const Medida = ({v}:{v:string|null;nivel?:null}) => <span className="pn-medida">{v ?? "—"}</span>;
const AjudaPainelDialog = ({children,titulo}:{children:ReactNode;titulo:string;escuro?:boolean}) => <details><summary className="pn-ajuda" aria-label={`Ajuda: ${titulo}`}>?</summary>{children}</details>;
const BotaoAjudaComJanela = ({rotulo}:{tipo:string;rotulo:string;escuro:boolean}) => <details><summary className="pn-ajuda" aria-label={`Ajuda: ${rotulo}`}>?</summary><p>Exemplo visual de registro. A avaliação clínica pertence ao profissional no portal.</p></details>;
const BotaoAjuda = ({rotulo}:{aberto:boolean;onClick:()=>void;rotulo:string}) => <details><summary className="pn-ajuda" aria-label={`Ajuda: ${rotulo}`}>?</summary><p>Escolha uma nota de 0 a 10. Responder é opcional.</p></details>;
export function mediaExemplo(valores: Array<number|null>): number|null { const v=valores.filter((n):n is number=>n!==null); return v.length ? v.reduce((a,b)=>a+b,0)/v.length : null; }
export default function MeuPulsoCliente() {
 const consultorio=false, escuro=false; const [escala,setEscala]=useState<string|null>(null);
 const [dias,setDias]=useState<(typeof JANELAS)[number]>(7); const [periodo,setPeriodo]=useState<Periodo>("manha");
 const [f,setF]=useState({sis:"",dia:"",fc:"",gli:""}); const [notas,setNotas]=useState<Record<CampoNota,number|null>>({sono:null,energia:null,libido:null});
 const [registros,setRegistros]=useState<Reg[]>([]); const [resultado,setResultado]=useState<string|null>(null);
 const dados={hoje:"2026-12-07",registros}; const enunciado={sono:"Como foi o seu sono na noite passada? Dê uma nota de 0 a 10.",energia:"Como está a sua energia hoje à tarde? Dê uma nota de 0 a 10.",libido:"Como está a sua libido hoje? Dê uma nota de 0 a 10. Responder é opcional."};
 const k:CampoNota=periodo==="manha"?"sono":periodo==="tarde"?"energia":"libido";
 const perguntas=[{k,pendente:null,enunciado:enunciado[k]}]; const SIGNIFICADO:Record<CampoNota,{apelido:string}>={sono:{apelido:"A fase de reparação do corpo"},energia:{apelido:"O combustível do seu dia"},libido:{apelido:"O Termômetro de saúde"}};
 const valores=useMemo(()=>({sono:mediaExemplo(registros.map(r=>r.sono)),energia:mediaExemplo(registros.map(r=>r.energia)),libido:mediaExemplo(registros.map(r=>r.libido)),sis:mediaExemplo(registros.map(r=>r.pressaoSistolica)),dia:mediaExemplo(registros.map(r=>r.pressaoDiastolica)),fc:mediaExemplo(registros.map(r=>r.frequenciaCardiaca)),gli:mediaExemplo(registros.map(r=>r.glicemia))}),[registros]);
 const mostrar=(v:number|null)=>v===null?null:v.toLocaleString("pt-BR",{maximumFractionDigits:1});
 const cartoes:Array<[string,string,string|null,null]>=[["Energia","0 a 10",mostrar(valores.energia),null],["Libido","0 a 10",mostrar(valores.libido),null],["Sono","0 a 10",mostrar(valores.sono),null],["Pressão","mmHg",valores.sis!==null&&valores.dia!==null?`${Math.round(valores.sis)} / ${Math.round(valores.dia)}`:null,null],["Freq. card.","bpm",mostrar(valores.fc),null],["Glicemia","mg/dL",mostrar(valores.gli),null]];
 const historico=registros.length?[{dia:dados.hoje,reg:registros}]:[];
 const dataBr=(d:string)=>d.split("-").reverse().join("/"); const diaSemana=(_d:string)=>"exemplo";
 const enviar=()=>{ const num=(s:string)=>s===""?null:Number(s); const r:Reg={data:dados.hoje,periodo,pressaoSistolica:num(f.sis),pressaoDiastolica:num(f.dia),frequenciaCardiaca:num(f.fc),glicemia:num(f.gli),sono:notas.sono,energia:notas.energia,libido:notas.libido}; setRegistros(v=>{const previous=v.find(x=>x.periodo===periodo); const merged=previous ? {...r, pressaoSistolica:r.pressaoSistolica??previous.pressaoSistolica,pressaoDiastolica:r.pressaoDiastolica??previous.pressaoDiastolica,frequenciaCardiaca:r.frequenciaCardiaca??previous.frequenciaCardiaca,glicemia:r.glicemia??previous.glicemia,sono:r.sono??previous.sono,energia:r.energia??previous.energia,libido:r.libido??previous.libido} : r; return [...v.filter(x=>x.periodo!==periodo),merged];});setResultado("Registro de exemplo nesta sessão, sem envio."); };
  return (
    <div className={`pn-escopo pn-pagina space-y-7${escuro ? " dark" : ""}`} data-testid="meu-pulso">
      {!consultorio && <header className="panel-3d-sub pn-painel flex items-center gap-3">
        <span className="btn-3d-soft pn-mini !h-11 !w-11 shrink-0"><Activity className="h-5 w-5" aria-hidden="true" /></span>
        <div className="min-w-0">
          <h2 className="text-lg font-black uppercase leading-tight tracking-wide">Meu pulso</h2>
          <p className="text-xs" style={{ color: "var(--pn-mudo)" }}>Seu dia a dia em números. Registre como você está e veja em que nível cada medida se encontra.</p>
        </div>
      </header>}

      {/* Painel congelado: acompanha a rolagem logo abaixo da faixa superior */}
      <PainelPulso className={consultorio ? "" : "sticky z-20"} style={{ top: "calc(var(--paxter-topbar-h, 0px) + 8px)" }}
        titulo={`Média dos últimos ${dias} dias`} rotulo={`Médias dos últimos ${dias} dias`}
        canto={<AjudaPainelDialog titulo="Média dos últimos dias" escuro={escuro}>
          <p>Cada quadro apresenta a média dos registros de exemplo desta sessão.</p>
          <p>Os indicadores clínicos são avaliados no portal; nenhum diagnóstico é calculado aqui.</p>
          <p>Energia, Libido e Sono são notas de 0 a 10. Pressão, frequência e glicemia são medidas.</p>
        </AjudaPainelDialog>}>
        <div role="radiogroup" aria-label="Período da média" className="mb-3 flex gap-1.5">
          {JANELAS.map((j) => (
            <Button variant="quiet" key={j} type="button" role="radio" aria-checked={dias === j} onClick={() => setDias(j)}
              className={`pn-sel ${dias === j ? "concave-3d text-primary" : "bevel-3d text-muted-foreground/95"} h-[26px] flex-1 text-[10px] font-black uppercase tracking-widest`}>{j} dias</Button>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-x-2 gap-y-3 sm:grid-cols-6">
          {cartoes.map(([rot, un, val, nivel]) => (
            <div key={rot} className="text-center">
              <p className="whitespace-nowrap text-[9px] font-extrabold uppercase tracking-[.08em]">{rot}</p>
              <p className="mb-1 text-[8px] font-semibold uppercase tracking-wider" style={{ color: "var(--pn-mudo)" }}>{un}</p>
              <p className="pn-medida !block w-full py-1 text-base font-bold">{val ?? "—"}</p>
            </div>
          ))}
        </div>
      </PainelPulso>

      {!consultorio && (
      <PainelPulso titulo="Registrar agora" rotulo="Registrar agora">
        <div role="radiogroup" aria-label="Período do dia" className="mb-3 flex gap-2">
          {PERIODOS.map(({ id, nome, Icone }) => (
            <Button variant="quiet" key={id} type="button" role="radio" aria-checked={periodo === id} onClick={() => setPeriodo(id)}
              className={`pn-sel ${periodo === id ? "concave-3d text-primary" : "bevel-3d text-muted-foreground/95"} inline-flex h-[34px] flex-1 items-center justify-center gap-1.5 text-[10px] font-black uppercase tracking-widest`}>
              <Icone className="h-3.5 w-3.5" aria-hidden="true" />{nome}
            </Button>
          ))}
        </div>

        <div className="pn-linha">
          <div className="pn-linha-rotulo"><b>Pressão arterial</b><small>Os dois números do aparelho: o de cima (máxima) e o de baixo (mínima).</small></div>
          <div className="pn-campos dois">
            <input className="pn-campo" inputMode="numeric" pattern="[0-9]*" maxLength={3} placeholder="120" aria-label="Pressão máxima" value={f.sis}
              onChange={(e) => setF((p) => ({ ...p, sis: e.target.value.replace(/\D/g, "") }))} />
            <span className="barra" aria-hidden="true">/</span>
            <input className="pn-campo" inputMode="numeric" pattern="[0-9]*" maxLength={3} placeholder="80" aria-label="Pressão mínima" value={f.dia}
              onChange={(e) => setF((p) => ({ ...p, dia: e.target.value.replace(/\D/g, "") }))} />
          </div>
          <BotaoAjudaComJanela tipo="pressao" rotulo="Pressão arterial" escuro={escuro} />
        </div>
        <div className="pn-linha">
          <div className="pn-linha-rotulo"><b>Frequência cardíaca</b><small>Batimentos por minuto (bpm).</small></div>
          <div className="pn-campos um">
            <input className="pn-campo" inputMode="numeric" pattern="[0-9]*" maxLength={3} placeholder="70" aria-label="Frequência cardíaca" value={f.fc}
              onChange={(e) => setF((p) => ({ ...p, fc: e.target.value.replace(/\D/g, "") }))} />
          </div>
          <BotaoAjudaComJanela tipo="frequencia" rotulo="Frequência cardíaca" escuro={escuro} />
        </div>
        <div className="pn-linha">
          <div className="pn-linha-rotulo"><b>Glicemia</b><small>Em mg/dL, de preferência em jejum.</small></div>
          <div className="pn-campos um">
            <input className="pn-campo" inputMode="numeric" pattern="[0-9]*" maxLength={3} placeholder="92" aria-label="Glicemia" value={f.gli}
              onChange={(e) => setF((p) => ({ ...p, gli: e.target.value.replace(/\D/g, "") }))} />
          </div>
          <BotaoAjudaComJanela tipo="glicemia" rotulo="Glicemia" escuro={escuro} />
        </div>

        {perguntas.map(({ k, pendente, enunciado }) => { const rot = ROTULO_NOTA[k]; return (
          <div key={k} className="pn-grupo-notas">
            <div className="pn-notas-cab">
              <span className="pn-notas-tit"><b>{rot}</b><i className="pn-apelido">{SIGNIFICADO[k]!.apelido}</i></span>
              <span className="ml-auto text-[11px]" style={{ color: "var(--pn-mudo)" }}>{notas[k] == null ? "toque na nota" : <>nota <Numeral peso={700}>{String(notas[k])}</Numeral></>}</span>
              <BotaoAjuda aberto={escala === k} onClick={() => setEscala((e) => (e === k ? null : k))} rotulo={rot} />
            </div>
            <p className="pn-texto mb-1" style={{ color: "var(--pn-mudo)" }}>{pendente ? <><b>{pendente}</b><br />{enunciado}</> : enunciado}</p>
            <div role="radiogroup" aria-label={rot} className="pn-nota">
              {Array.from({ length: 11 }, (_, i) => (
                <Button variant="quiet" key={i} type="button" role="radio" aria-checked={notas[k] === i} onClick={() => setNotas((p) => ({ ...p, [k]: p[k] === i ? null : i }))}>{i}</Button>
              ))}
            </div>
          </div>
        ); })}

        <Button variant="quiet" type="button" onClick={() => void enviar()} disabled={!periodo}
          className="btn-3d mt-6 flex h-11 w-full items-center justify-center gap-2 text-[11px] font-black uppercase tracking-widest disabled:opacity-60">
          Registrar exemplo
        </Button>
        {resultado && <p role="status">{resultado}</p>}
        <p className="mt-3 text-[11px]" style={{ color: "var(--pn-mudo)" }}>Use somente números de teste. Dados ficam nesta sessão; não use informações pessoais ou clínicas reais.</p>
      </PainelPulso>
      )}

      <div className="grid gap-4 sm:grid-cols-2" aria-label="Histórico gráfico do Meu Pulso">{([
        ["Pressão máxima (sistólica)","mmHg","pressaoSistolica"], ["Pressão mínima (diastólica)","mmHg","pressaoDiastolica"], ["Glicemia","mg/dL","glicemia"], ["Frequência cardíaca","bpm","frequenciaCardiaca"], ["Energia","0 a 10","energia"], ["Libido","0 a 10","libido"], ["Sono","0 a 10","sono"]
      ] as const).map(([t,u,k])=><GraficoZonas key={t} titulo={t} unidade={u} zonas={null} pontos={registros.flatMap((r)=>r[k]===null?[]:[{iso:r.data,data:r.periodo,valor:r[k]}])} vazio="Sem registros de exemplo para desenhar este gráfico." semSituacao="EXEMPLO" />)}</div>
      <PainelPulso titulo={consultorio ? "Registros do cliente" : "Meus registros"} rotulo="Registros"
        canto={<AjudaPainelDialog titulo="Registros" escuro={escuro}>
          <p>Cada dia mostra três linhas: manhã, tarde e noite.</p>
          <p>Em "Sinais vitais" ficam a pressão, a glicemia e a frequência cardíaca. Em "Qualidade de vida" ficam as notas de energia, libido e sono.</p>
          <p>O contorno colorido de um valor indica o nível dele. Traço significa que nada foi registrado naquele período.</p>
        </AjudaPainelDialog>}>
        {historico.length === 0 ? (
          <p className="py-3 text-center text-xs" style={{ color: "var(--pn-mudo)" }}>{consultorio ? "Nenhum registro neste período." : "Nenhum registro neste período. Use \"Registrar agora\" acima."}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="pn-tab">
              <colgroup><col style={{ width: "11%" }} /><col style={{ width: "15%" }} /><col style={{ width: "17.5%" }} /><col style={{ width: "12%" }} /><col style={{ width: "12%" }} /><col style={{ width: "10.5%" }} /><col style={{ width: "10.5%" }} /><col style={{ width: "10.5%" }} /></colgroup>
              <thead>
                <tr className="grupo">
                  <th rowSpan={2} className="cab-dia">Dia</th><th rowSpan={2} className="cab-per">Período</th>
                  <th colSpan={3}><span className="bevel-3d pn-grupo-rot">Sinais vitais</span></th>
                  <th colSpan={3}><span className="bevel-3d pn-grupo-rot">Qualidade de vida</span></th>
                </tr>
                <tr className="sub"><th>Pressão</th><th>Glic.</th><th>FC</th><th>Ener.</th><th>Lib.</th><th>Sono</th></tr>
              </thead>
              <tbody>
                {historico.map(({ dia, reg }) => PERIODOS.map(({ id, nome, Icone }, idx) => {
                  const r = reg.find((x) => x.periodo === id);
                  const nota = (v: number | null | undefined) => (v == null ? <span className="vazio">—</span> : <Medida v={String(v)} nivel={null} />);
                  return (
                    <tr key={`${dia}-${id}`} className={idx === 2 ? "fim" : undefined}>
                      {idx === 0 && (
                        <td className="dia" rowSpan={3}>
                          <div className="pn-cal" data-hoje={dia === dados.hoje}>
                            <span className="pn-cal-faixa">{diaSemana(dia)}</span>
                            <b><Numeral peso={800}>{dia.slice(8)}</Numeral></b>
                            <i>{dia.slice(5, 7)}/{dia.slice(2, 4)}</i>
                          </div>
                        </td>
                      )}
                      <td className="per"><span className="pn-per"><Icone size={12} aria-hidden="true" />{nome}</span></td>
                      <td>{r && r.pressaoSistolica != null && r.pressaoDiastolica != null
                        ? <Medida v={`${r.pressaoSistolica} / ${r.pressaoDiastolica}`} nivel={null} /> : <span className="vazio">—</span>}</td>
                      <td>{r && r.glicemia != null ? <Medida v={String(r.glicemia)} nivel={null} /> : <span className="vazio">—</span>}</td>
                      <td>{r && r.frequenciaCardiaca != null ? <Medida v={String(r.frequenciaCardiaca)} nivel={null} /> : <span className="vazio">—</span>}</td>
                      <td>{nota(r?.energia)}</td>
                      <td>{nota(r?.libido)}</td>
                      <td>{nota(r?.sono)}</td>
                    </tr>
                  );
                }))}
              </tbody>
            </table>
          </div>
        )}
      </PainelPulso>
    </div>
  );
}
