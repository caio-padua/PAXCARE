// Presentation extracted from Manager 7192c5e3; no service calls, tokens or persistence.
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { CalendarDays, Clock3, Dices, Eraser, Heart, Loader2, Plus, ShieldAlert, Trash2, X } from "lucide-react";
import Volante from "./Volante";
import Pedidos from "./Pedidos";
import Resultados from "./Resultados";
import {
  brData, brDataHora, brl, dz, 
  type Catalogo, type Favorito, type Modalidade, type PedidoVisto, type ResultadosModalidade,
} from "./tipos";

// MEUS JOGOS (Area do Cliente): jogos INDIVIDUAIS, separados da Conexao Milionaria (boloes).
// A tela monta e precifica pelo catalogo do servidor (fonte oficial CAIXA); nunca inventa preco, resultado ou estado.
// Sem canal de registro conectado, o pedido NAO pode ser confirmado e a tela diz isso com clareza.

type Aba = "jogar" | "pedidos" | "resultados";
const ABAS: { k: Aba; t: string }[] = [{ k: "jogar", t: "Jogar" }, { k: "pedidos", t: "Pedidos" }, { k: "resultados", t: "Resultados" }];
const ORDEM: Modalidade[] = ["megasena", "lotofacil", "quina", "lotomania"];
const vazio = <T,>(v: T): Record<Modalidade, T> => ({ megasena: v, lotofacil: v, quina: v, lotomania: v });
const EM_ANDAMENTO = new Set(["aguardando_pagamento", "pago_na_fila", "processando"]);
const titulo = { fontFamily: "'EB Garamond', serif" } as const;


const precoDeFixture = (): number | null => null;
export default function MeusJogosCliente({ membro }: { membro: boolean }) {
  const [aba, setAba] = useState<Aba>("jogar"); const [mod, setMod] = useState<Modalidade>("megasena");
  const [marcadas, setMarcadas] = useState<Record<Modalidade, number[]>>(vazio<number[]>([]));
  const carrinho = vazio<number[][]>([]); const [concursoEscolhido, setConcursoEscolhido] = useState<number | null>(null);
  const [aviso, setAviso] = useState(""); const [revisando, setRevisando] = useState(false);
  const [qtdAleatoria, setQtdAleatoria] = useState<Record<Modalidade, number>>({ megasena: 6, lotofacil: 15, quina: 5, lotomania: 50 });
  const catalogo: Catalogo = {
    membro, execucao: { disponivel: false, motivo: "Exemplo isolado" }, tetoPedidoCentavos: 0, margemMinutos: 0, metaMinutos: 0,
    modalidades: ([ ["megasena", "Mega-Sena", 1, 60, 6, 20], ["lotofacil", "Lotofácil", 1, 25, 15, 20], ["quina", "Quina", 1, 80, 5, 15], ["lotomania", "Lotomania", 0, 99, 50, 50] ] as const).map(([chave,nome,dezenaMin,dezenaMax,dezenasMin,dezenasMax]) => ({ chave,nome,dezenaMin,dezenaMax,dezenasMin,dezenasMax,precos: [],sorteios: "Visualização do volante",fonteUrl: "",disponibilidade: { modalidade: chave,aberto: false,motivo: "execucao_indisponivel",mensagem: "Sem compra, PIX, envio ou registro na vitrine.",concurso: null,prazos: null,fonte:{desatualizado:false,motivo:null,verificadoEm:""},opcoesConcurso:[] } })),
    calendario: { estado: "indisponivel",extraidoEm:null,validoAte:null,impressoDigital:null,agendamento:{habilitado:false,diaSemana:0,hora:"",fuso:""},meses:[],fontes:[],erros:[],modalidades:[],ultimasExtracoes:[] }
  };
  const cat = catalogo.modalidades.find((m) => m.chave === mod)!;
  const d = cat.disponibilidade; const precoEstado = catalogo.calendario.modalidades.find((x) => x.modalidade === mod);
  const opcaoEscolhida = d.opcoesConcurso.find((o) => o.concurso === concursoEscolhido);
  const opcoesAbertas = d.opcoesConcurso; const prazoAtivo = false; const contagem = "—";
  const sel = marcadas[mod]; const jogos = carrinho[mod]; const favs: Favorito[] = [];
  const valido = false; const precoSel = precoDeFixture(); const total = 0; const podeCriarPedido = false;
  const faixaTexto = "Seleção visual apenas. Valores e validação pertencem ao serviço autorizado.";
  const precoDe = (_q: number): number | null => null;
  const alternar = (n: number) => setMarcadas((m) => ({ ...m, [mod]: m[mod].includes(n) ? m[mod].filter((x) => x !== n) : [...m[mod], n].sort((a,b) => a-b) }));
  const limpar = () => setMarcadas((m) => ({ ...m, [mod]: [] }));
  const aleatorio = () => undefined; const favoritar = () => undefined; const adicionar = () => undefined;
  const removerFavorito = (_id: number) => undefined; const removerDoPedido = (_id: number) => undefined; const confirmar = () => undefined;
  const enviando = false; const haAndamento = false;
  const pedidos: PedidoVisto[] = []; const erroPedidos = ""; const carregarPedidos = () => undefined;
  const resultados: ResultadosModalidade[] = [{modalidade:mod,nome:cat.nome,estado:"indisponivel",atualizadoEm:null,ultimaTentativaEm:null,erro:null,fonte:"",itens:[]}];
  const erroResultados = ""; const carregandoRes = false; const carregarResultados = () => undefined;
  return (
    <div className="space-y-4" data-testid="meus-jogos">
      <header className="panel-3d rounded-xl overflow-hidden">
        <div className="login-card-topbar px-5 py-4">
          <p className="text-accent text-[9px] font-black uppercase tracking-widest">Grupo VIP · jogos individuais</p>
          <h2 className="text-primary font-black text-2xl mt-0.5 tracking-wide" style={titulo}>Meus Jogos</h2>
          <p className="text-muted-foreground text-xs leading-snug mt-1">Exemplo isolado da interface de jogos individuais. Sem preços, concursos, resultados ou comprovantes reais. Separado da Conexão Milionária.</p>
        </div>
      </header>

      {!catalogo.membro ? (
        <section className="panel-3d rounded-xl p-4 flex gap-3" data-testid="mj-nao-membro">
          <ShieldAlert className="w-5 h-5 shrink-0 text-accent" aria-hidden="true" />
          <p className="text-xs leading-relaxed text-primary">Meus Jogos é exclusivo de quem participa do Grupo VIP. Aceite o convite na tela do Grupo VIP para liberar esta área.</p>
        </section>
      ) : (
        <>
          <div role="tablist" aria-label="Seções de Meus Jogos" className="grid grid-cols-3 gap-2">
            {ABAS.map((a) => (
              <Button variant="quiet" key={a.k} type="button" role="tab" id={`mj-tab-${a.k}`} aria-selected={aba === a.k} aria-controls="mj-painel" onClick={() => setAba(a.k)} data-testid={`mj-aba-${a.k}`}
                className={`min-h-[44px] rounded-lg text-[11px] font-black uppercase tracking-wider ${aba === a.k ? "bevel-3d text-primary" : "btn-3d-soft"}`}>
                {a.t}{a.k === "pedidos" && haAndamento ? " •" : ""}
              </Button>
            ))}
          </div>

          <div role="tabpanel" id="mj-painel" aria-labelledby={`mj-tab-${aba}`} className="space-y-4">
            {aba !== "pedidos" && (
              <div role="radiogroup" aria-label="Modalidade" className="grid grid-cols-2 gap-2">
                {ORDEM.map((k) => {
                  const m = catalogo.modalidades.find((x) => x.chave === k)!;
                  return (
                    <Button variant="quiet" key={k} type="button" role="radio" aria-checked={mod === k} onClick={() => { setMod(k); setConcursoEscolhido(null); setAviso(""); setRevisando(false); }} data-testid={`mj-mod-${k}`}
                      className={`min-h-[48px] rounded-lg px-2 text-xs font-black uppercase tracking-wide ${mod === k ? "bevel-3d text-primary" : "btn-3d-soft"}`}>
                      {m.nome}{carrinho[k].length > 0 ? ` (${carrinho[k].length})` : ""}
                    </Button>
                  );
                })}
              </div>
            )}

            {aba === "jogar" && (
              <>
                <section className="panel-3d rounded-xl overflow-hidden" aria-label={`Volante da ${cat.nome}`}>
                  <div className="login-card-topbar px-4 py-3">
                    <h3 className="text-primary font-black text-lg tracking-wide" style={titulo}>{cat.nome}</h3>
                    <p className="text-muted-foreground text-[11px] leading-snug">{cat.sorteios}. De {cat.dezenasMin === cat.dezenasMax ? `exatamente ${cat.dezenasMin}` : `${cat.dezenasMin} a ${cat.dezenasMax}`} dezenas, de {dz(cat.dezenaMin)} a {dz(cat.dezenaMax)}.</p>
                  </div>
                  <div className="p-3 space-y-3">
                    <section className="concave-3d rounded-lg px-3 py-2 space-y-1" aria-label="Estado do calendário oficial" data-testid="mj-calendario-oficial" data-estado={catalogo.calendario.estado}>
                      <p className="flex items-start gap-2 text-xs text-primary">
                        <CalendarDays className="w-4 h-4 shrink-0 text-accent" aria-hidden="true" />
                        <span><strong>Calendário oficial: {catalogo.calendario.estado === "verificado" ? "verificado" : catalogo.calendario.estado === "desatualizado" ? "vencido" : "indisponível"}.</strong>
                          {catalogo.calendario.extraidoEm ? ` Conferido em ${brDataHora(catalogo.calendario.extraidoEm)}.` : " Ainda não houve conferência."}
                          {catalogo.calendario.validoAte ? ` Válido até ${brDataHora(catalogo.calendario.validoAte)}.` : ""}
                        </span>
                      </p>
                      <p className="ml-6 text-[11px] text-muted-foreground">
                        Preço e regras de {cat.nome}: {precoEstado?.ok ? "fonte recente confirmada" : "sem confirmação recente"}.
                      </p>
                      {d.fonte.desatualizado && <p className="ml-6 text-[11px] text-amber-800 dark:text-amber-300">Preço e regras: {d.fonte.motivo ?? "precisam de nova conferência"}.</p>}
                    </section>
                    <details className="concave-3d rounded-lg px-3 py-2" data-testid="mj-ultimas-extracoes">
                      <summary className="min-h-[32px] cursor-pointer text-[11px] font-black text-primary">Últimas cinco leituras oficiais</summary>
                      {catalogo.calendario.ultimasExtracoes.length === 0
                        ? <p className="pt-1 text-[11px] text-muted-foreground">Nenhuma leitura foi registrada.</p>
                        : <ul className="space-y-1 pt-1">
                            {catalogo.calendario.ultimasExtracoes.slice(0, 5).map((x) => <li key={x.id} className="text-[10px] text-muted-foreground">
                              <strong className={x.ok ? "text-primary" : "text-amber-800 dark:text-amber-300"}>{x.ok ? "Válida" : "Não validada"}</strong> · {x.tipo} · {brDataHora(x.extraidoEm)}
                            </li>)}
                          </ul>}
                    </details>
                    <p role="status" data-testid="mj-disponibilidade" data-aberto={d.aberto ? "sim" : "nao"} data-motivo={d.motivo ?? ""}
                      className={`rounded-lg px-3 py-2 text-xs leading-snug ${d.aberto ? "concave-3d text-primary" : "concave-3d text-amber-800 dark:text-amber-300"}`}>
                      {d.aberto && d.concurso && d.prazos
                        ? <>Concurso atual: <strong>{d.concurso.numero}</strong>, em {brData(d.concurso.data)}. Prazo interno até {brDataHora(d.prazos.limiteInternoEm)}.</>
                        : <><strong>Pedidos indisponíveis agora.</strong> {d.mensagem}</>}
                    </p>
                    {d.motivo === "concurso_nao_selecionado" && (
                      <div className="space-y-1">
                        <label className="text-[11px] font-black uppercase tracking-wider text-primary" htmlFor="mj-concurso">Escolha explicitamente um concurso futuro</label>
                        <select id="mj-concurso" className="field-engraved min-h-[44px] w-full px-3 text-sm" value={concursoEscolhido ?? ""} onChange={(e) => { setConcursoEscolhido(e.target.value ? Number(e.target.value) : null); setRevisando(false); }}>
                          <option value="">Selecione um concurso</option>
                          {opcoesAbertas.map((o) => <option key={o.concurso} value={o.concurso}>Concurso {o.concurso} · {brData(o.data)} · prazo {brDataHora(o.canais.aposta_simples!.internoEm)}</option>)}
                        </select>
                        {opcoesAbertas.length === 0 && <p className="text-[11px] text-amber-800 dark:text-amber-300">Não há outro concurso aberto no calendário validado.</p>}
                      </div>
                    )}
                    {opcaoEscolhida && (
                      <p className="concave-3d rounded-lg px-3 py-2 text-xs text-primary" data-testid="mj-prazo-contagem">
                        <Clock3 className="mr-1 inline h-4 w-4 text-accent" aria-hidden="true" />
                        {prazoAtivo ? <>Prazo interno do concurso {opcaoEscolhida.concurso}: <strong>{contagem}</strong> restante(s).</> : <>Prazo interno encerrado para o concurso {opcaoEscolhida.concurso}.</>}
                      </p>
                    )}
                    {d.fonte.desatualizado && <p className="text-[11px] text-amber-800 dark:text-amber-300" data-testid="mj-fonte-desatualizada">Dados desatualizados: {d.fonte.motivo}</p>}

                    <Volante min={cat.dezenaMin} max={cat.dezenaMax} marcadas={sel} maximo={cat.dezenasMax} onAlternar={alternar} nome={cat.nome} />

                    {/* faixa: selecao, quantidade e preco oficial */}
                    <div className="panel-3d-sub rounded-xl p-3 sticky bottom-[76px] z-10" data-testid="mj-faixa" aria-live="polite">
                      <p className="text-primary text-xs font-black tabular-nums break-words" data-testid="mj-faixa-selecao">{sel.length ? sel.map(dz).join(" ") : "Nenhuma dezena marcada"}</p>
                      <div className="flex items-end justify-between gap-2 mt-1">
                        <p className="text-muted-foreground text-[11px] leading-snug" data-testid="mj-faixa-texto">{sel.length} marcada(s). {faixaTexto}</p>
                        <p className="text-primary font-black text-lg tabular-nums shrink-0" style={titulo} data-testid="mj-faixa-preco">{precoSel !== null ? brl(precoSel) : "—"}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="quiet" type="button" onClick={limpar} disabled={sel.length === 0} className="btn-3d-soft min-h-[44px] px-3 text-[11px] font-black uppercase tracking-wider inline-flex items-center justify-center gap-2 disabled:opacity-50" data-testid="mj-limpar"><Eraser className="w-4 h-4" aria-hidden="true" /> Limpar</Button>
                      <Button variant="quiet" type="button" disabled={true} onClick={aleatorio} className="btn-3d-soft min-h-[44px] px-3 text-[11px] font-black uppercase tracking-wider inline-flex items-center justify-center gap-2" data-testid="mj-aleatorio"><Dices className="w-4 h-4" aria-hidden="true" /> Aleatório</Button>
                    </div>
                    {cat.dezenasMin !== cat.dezenasMax && (
                      <div className="flex items-center gap-2">
                        <label htmlFor="mj-qtd" className="text-[11px] font-black uppercase tracking-wider text-primary">Dezenas no aleatório</label>
                        <select id="mj-qtd" className="field-engraved min-h-[44px] px-2 text-sm" value={qtdAleatoria[mod]} onChange={(e) => setQtdAleatoria((q) => ({ ...q, [mod]: Number(e.target.value) }))}>
                          {cat.precos.map((p) => <option key={p.quantidade} value={p.quantidade}>{p.quantidade} · {brl(p.precoCentavos)}</option>)}
                        </select>
                      </div>
                    )}
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="quiet" type="button" onClick={favoritar} disabled={!valido} className="btn-3d-soft min-h-[44px] px-3 text-[11px] font-black uppercase tracking-wider inline-flex items-center justify-center gap-2 disabled:opacity-50" data-testid="mj-favoritar"><Heart className="w-4 h-4" aria-hidden="true" /> Favorito</Button>
                      <Button variant="quiet" type="button" onClick={adicionar} disabled={!valido} className="btn-3d-soft min-h-[44px] px-3 text-[11px] font-black uppercase tracking-wider inline-flex items-center justify-center gap-2 disabled:opacity-50" data-testid="mj-adicionar"><Plus className="w-4 h-4" aria-hidden="true" /> Ao pedido</Button>
                    </div>
                    {aviso && <p role="status" className="text-xs text-primary" data-testid="mj-aviso">{aviso}</p>}
                  </div>
                </section>

                {favs.length > 0 && (
                  <section className="panel-3d rounded-xl p-3 space-y-2" aria-label="Favoritos" data-testid="mj-favoritos">
                    <h3 className="text-primary text-xs font-black uppercase tracking-widest">Favoritos · {cat.nome}</h3>
                    {favs.map((f) => (
                      <div key={f.id} className="concave-3d rounded-lg px-2 py-1 flex items-center gap-1">
                        <Button variant="quiet" type="button" className="flex-1 min-h-[44px] text-left text-xs text-primary font-black tabular-nums" onClick={() => { setMarcadas((m) => ({ ...m, [mod]: f.dezenas })); setAviso(""); }} aria-label={`Usar favorito ${f.apelido ?? ""} ${f.dezenas.map(dz).join(" ")}`}>
                          {f.apelido ? <span className="block text-accent text-[10px] uppercase tracking-wider">{f.apelido}</span> : null}{f.dezenas.map(dz).join(" ")}
                        </Button>
                        <Button variant="quiet" type="button" className="min-w-[44px] min-h-[44px] flex items-center justify-center text-muted-foreground" onClick={() => void removerFavorito(f.id)} aria-label="Remover favorito"><Trash2 className="w-4 h-4" aria-hidden="true" /></Button>
                      </div>
                    ))}
                  </section>
                )}

                <section className="panel-3d rounded-xl overflow-hidden" aria-label="Resumo do pedido" data-testid="mj-resumo">
                  <div className="login-card-topbar px-4 py-3"><h3 className="text-primary text-xs font-black uppercase tracking-widest">Resumo do pedido · {cat.nome}</h3></div>
                  <div className="p-3 space-y-2">
                    {jogos.length === 0 && <p className="concave-3d rounded-lg px-3 py-3 text-xs text-muted-foreground text-center">Nenhum jogo no pedido. Marque as dezenas e toque em “Ao pedido”.</p>}
                    {jogos.map((j, i) => (
                      <div key={j.join("-")} className="concave-3d rounded-lg pl-3 pr-1 flex items-center gap-1" data-testid="mj-resumo-jogo">
                        <p className="flex-1 py-2 text-xs text-primary font-black tabular-nums">Jogo {i + 1}: {j.map(dz).join(" ")} <span className="text-muted-foreground font-semibold">· {brl(precoDe(j.length) ?? 0)}</span></p>
                        <Button variant="quiet" type="button" className="min-w-[44px] min-h-[44px] flex items-center justify-center text-muted-foreground" onClick={() => removerDoPedido(i)} aria-label={`Remover jogo ${i + 1}`}><X className="w-4 h-4" aria-hidden="true" /></Button>
                      </div>
                    ))}
                    {jogos.length > 0 && (
                      <>
                        <p className="flex items-baseline justify-between text-primary"><span className="text-xs font-black uppercase tracking-wider">Total</span><span className="font-black text-xl tabular-nums" style={titulo} data-testid="mj-total">{brl(total)}</span></p>
                        {total > catalogo.tetoPedidoCentavos && <p role="alert" className="text-xs text-red-700 dark:text-red-300">O total passa do limite de {brl(catalogo.tetoPedidoCentavos)} por pedido. Remova algum jogo.</p>}
                        {!revisando ? (
                          <Button variant="quiet" type="button" className="btn-3d-soft w-full min-h-[48px] px-3 text-xs font-black uppercase tracking-wider disabled:opacity-60" disabled={!podeCriarPedido} onClick={() => setRevisando(true)} data-testid="mj-revisar">Revisar e confirmar</Button>
                        ) : (
                          <div className="panel-3d-sub rounded-xl p-3 space-y-2" data-testid="mj-confirmacao">
                            <p className="text-xs text-primary leading-relaxed">Você vai pedir {jogos.length} jogo(s) da {cat.nome} para o concurso {concursoEscolhido ?? d.concurso?.numero} por <strong>{brl(total)}</strong>. Depois de confirmar, você paga por PIX na aba Pedidos. O jogo só é considerado registrado quando o comprovante oficial estiver anexado. Se o prazo passar sem registro, o valor é devolvido.</p>
                            <div className="grid grid-cols-2 gap-2">
                              <Button variant="quiet" type="button" className="btn-3d-soft min-h-[48px] text-[11px] font-black uppercase tracking-wider" onClick={() => setRevisando(false)}>Voltar</Button>
                              <Button variant="quiet" type="button" className="btn-3d-soft min-h-[48px] text-[11px] font-black uppercase tracking-wider disabled:opacity-60 inline-flex items-center justify-center gap-2" disabled={enviando || !podeCriarPedido} onClick={() => void confirmar()} data-testid="mj-confirmar">{enviando && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />} Confirmar pedido</Button>
                            </div>
                          </div>
                        )}
                        {!d.aberto && <p className="text-[11px] text-amber-800 dark:text-amber-300 leading-snug" data-testid="mj-confirmar-bloqueado">Confirmação desativada: {d.mensagem}</p>}
                      </>
                    )}
                  </div>
                </section>
              </>
            )}

            {aba === "pedidos" && <Pedidos pedidos={pedidos} carregando={pedidos === null && !erroPedidos} erro={erroPedidos} onMudou={() => void carregarPedidos()} />}
            {aba === "resultados" && <Resultados dados={resultados?.find((r) => r.modalidade === mod)} carregando={carregandoRes} erro={erroResultados} onAtualizar={() => void carregarResultados()} />}
          </div>
        </>
      )}
    </div>
  );
}
