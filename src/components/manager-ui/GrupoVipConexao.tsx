// Presentation extracted from Manager 7192c5e3; no service calls, tokens or persistence.
import { Button } from "@/components/ui/button";
import { Ticket, ShieldAlert } from "lucide-react";
import { UserCheck } from "lucide-react";
export type StatusMembro = "convidado" | "ativo" | "recusou" | "saiu" | null;
type Cobranca = { estado: "sem_cobranca" | "aguardando" | "confirmado" | "vencido" | "outro" | "indisponivel"; statusAsaas: string | null; brutoCentavos: number | null; dataPagamento: string | null; extratoConferido: boolean };
type Disponivel = {
  id: number; nome: string; concurso: string | null; dataSorteio: string | null; valorCotaCentavos: number | null; cotasRestantes: number | null;
  escolhaJogos: "clinica" | "participante"; modalidade: string | null; dezenasPorJogo: number | null; universoMax: number; jogosPorCota: number;
  regrasTexto: string | null; convite: "convidado" | "aceito" | "recusado" | null; participacaoId: number | null;
};
type Minha = {
  id: number; cotas: number; status: string; campanha: { nome: string };
  jogos?: { ordem: number; dezenas: number[]; origem: string }[];
  situacaoJogos?: "sem_jogos" | "escolhido_sem_comprovante" | "efetivado_com_comprovante";
  natureza?: "nominativo" | "cota_oficial_individual" | null;
  cobranca?: Cobranca; escolhaJogos?: "clinica" | "participante";
  regras?: { dezenasPorJogo: number | null; universoMax: number; jogosPorCota: number; esperado: number; bolaoAberto: boolean };
};
export type GrupoVipDados = { status: StatusMembro; boloes: Disponivel[]; participacoes: Minha[] };


export function GrupoVipAdesao({ status, onResponder }: { status: StatusMembro; onResponder: (acao: "aceitar" | "recusar" | "sair") => void }) {
  const texto: Record<string, string> = {
    none: "Você ainda não recebeu um convite para o Grupo VIP. Quando o Instituto convidar, ele aparecerá aqui e você decide se quer participar.",
    convidado: "O Instituto convidou você para o Grupo VIP. Participar é uma escolha sua: você pode aceitar ou recusar.",
    ativo: "Você participa do Grupo VIP por escolha própria. Pode sair quando quiser; o que já foi registrado continua guardado.",
    recusou: "Você recusou o convite. Se o Instituto convidar novamente, você poderá decidir de novo.",
    saiu: "Você saiu do Grupo VIP. Se o Instituto convidar novamente, você poderá decidir de novo.",
  };
  return (
    <section className="panel-3d rounded-xl overflow-hidden" aria-label="Minha participação" data-testid="grupo-vip-adesao">
      <div className="login-card-topbar flex items-center gap-2 px-4 py-3">
        <UserCheck className="w-4 h-4 text-accent" aria-hidden="true" />
        <h3 className="text-primary text-xs font-black uppercase tracking-widest">Minha participação</h3>
      </div>
      <div className="p-4 space-y-3">
        
        {<p className="text-muted-foreground text-xs leading-relaxed" data-testid="grupo-vip-situacao" data-status={status ?? "sem_convite"}>{texto[status ?? "none"]}</p>}
        {status === "convidado" && (
          <div className="grid grid-cols-2 gap-2">
            <Button variant="quiet" type="button" disabled={false} onClick={() => void onResponder("aceitar")} data-testid="grupo-vip-aceitar"
              className="btn-3d-soft min-h-[48px] px-3 text-xs font-black uppercase tracking-wider disabled:opacity-60">Aceitar convite</Button>
            <Button variant="quiet" type="button" disabled={false} onClick={() => void onResponder("recusar")} data-testid="grupo-vip-recusar"
              className="btn-3d-soft min-h-[48px] px-3 text-xs font-black uppercase tracking-wider disabled:opacity-60">Recusar</Button>
          </div>
        )}
        {status === "ativo" && (
          <Button variant="quiet" type="button" disabled={false} onClick={() => void onResponder("sair")} data-testid="grupo-vip-sair"
            className="btn-3d-soft w-full min-h-[48px] px-3 text-xs font-black uppercase tracking-wider disabled:opacity-60">Sair do Grupo VIP</Button>
        )}
        
      </div>
    </section>
  );
}


export function GrupoVipBoloes({membro}:{membro:boolean}) {
 return <section className="space-y-3" aria-label="Bolões do Grupo VIP" data-testid="grupo-vip-boloes"><div className="panel-3d rounded-xl overflow-hidden"><div className="login-card-topbar flex items-center gap-2 px-4 py-3"><Ticket className="w-4 h-4" aria-hidden="true"/><h2 className="text-xs font-black uppercase tracking-widest">Bolões disponíveis</h2></div><div className="p-4 space-y-3">{!membro ? <p className="concave-3d rounded-lg px-3 py-2 text-muted-foreground text-xs flex items-start gap-2" data-testid="boloes-so-membros"><ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true"/>Os bolões abertos aparecem aqui para quem participa do Grupo VIP. Aceite o convite na aba Grupo VIP, se quiser participar.</p>:<p className="text-muted-foreground text-xs" data-testid="boloes-nenhum-aberto">Nenhum bolão aberto no momento.</p>}</div></div></section>;
}
