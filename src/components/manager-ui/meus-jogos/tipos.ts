// Presentation extracted from Manager 7192c5e3; no service calls, tokens or persistence.
// Tipos e utilitarios de Meus Jogos (portal do cliente). Preco e regra vem SEMPRE do catalogo do servidor.
export type Modalidade = "megasena" | "lotofacil" | "quina" | "lotomania";

export type MotivoIndisponivel = "execucao_indisponivel" | "regras_desatualizadas" | "concurso_desconhecido" | "fechamento_nao_informado" | "fora_do_prazo" | "calendario_indisponivel" | "calendario_desatualizado" | "dados_divergentes" | "proximo_indisponivel" | "precos_indisponiveis" | "precos_divergentes" | "concurso_nao_selecionado" | "concurso_especial";
export type OpcaoConcurso = {
  concurso: number; data: string; horaSorteio: string; sorteioEm: string;
  canais: { aposta_simples: { oficialEm: string; internoEm: string; regra: string } | null; bolao_caixa_digital: { oficialEm: string; regra: string } | null };
  aberto: boolean; motivo: string | null; mensagem: string | null; especial: boolean;
};
export type EstadoCalendario = {
  estado: "verificado" | "desatualizado" | "indisponivel"; extraidoEm: string | null; validoAte: string | null;
  impressoDigital: string | null; agendamento: { habilitado: boolean; diaSemana: number; hora: string; fuso: string };
  meses: string[]; fontes: { tipo: string; url: string; ok: boolean; detalhe: string }[]; erros: string[];
  modalidades: { modalidade: Modalidade; ok: boolean; divergencias: string[]; fonteUrl: string }[];
  ultimasExtracoes: { id: number; tipo: string; origem: string; ok: boolean; extraidoEm: string; validoAte: string | null; detalhe: unknown }[];
};
export type Disponibilidade = {
  modalidade: Modalidade; aberto: boolean; motivo: MotivoIndisponivel | null; mensagem: string | null;
  concurso: { numero: number; data: string } | null;
  prazos: { fechamentoOficialEm: string; limiteInternoEm: string } | null;
  fonte: { desatualizado: boolean; motivo: string | null; verificadoEm: string };
  opcoesConcurso: OpcaoConcurso[];
};
export type ModalidadeCatalogo = {
  chave: Modalidade; nome: string; dezenaMin: number; dezenaMax: number; dezenasMin: number; dezenasMax: number;
  precos: { quantidade: number; precoCentavos: number }[]; sorteios: string; fonteUrl: string; disponibilidade: Disponibilidade;
};
export type Catalogo = {
  membro: boolean; execucao: { disponivel: boolean; motivo: string };
  tetoPedidoCentavos: number; margemMinutos: number; metaMinutos: number; modalidades: ModalidadeCatalogo[];
  calendario: EstadoCalendario;
};

export type PassoLinha = { chave: "solicitado" | "pago" | "despachado" | "registro" | "comprovante"; rotulo: "Solicitado" | "Pago" | "Despachado" | "Registro" | "Comprovante"; estado: "feito" | "atual" | "pendente" | "falhou" | "em_conferencia" };
export type PedidoVisto = {
  id: number; modalidade: Modalidade; nome: string; concurso: number; dataSorteio: string; totalCentavos: number;
  status: string; rotulo: string; jogos: { ordem: number; dezenas: number[]; precoCentavos: number }[]; linhaDoTempo: PassoLinha[];
  prazos: { fechamentoOficialEm: string; limiteInternoEm: string; metaEfetivacaoEm: string | null };
  pagoEm: string | null; criadoEm: string; invoiceUrl: string | null;
  comprovante: { id: number; mime: string; bytes: number; codigo: string; criadoEm: string } | null;
  falha: { texto: string } | null; atrasadoNaMeta: boolean; podePagar: boolean; podeCancelar: boolean;
};
export type Favorito = { id: number; modalidade: Modalidade; dezenas: number[]; apelido: string | null; criadoEm: string };
export type ResultadosModalidade = {
  modalidade: Modalidade; nome: string; estado: "ok" | "desatualizado" | "indisponivel";
  atualizadoEm: string | null; ultimaTentativaEm: string | null; erro: string | null; fonte: string;
  itens: { concurso: number; data: string; dezenas: number[] }[];
};

export const brl = (c: number) => (c / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export const dz = (n: number) => String(n).padStart(2, "0");
export const brData = (iso: string) => { const [y, m, d] = iso.slice(0, 10).split("-"); return `${d}/${m}/${y}`; };
export const brDataHora = (iso: string) => new Date(iso).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" });

