// Presentation extraction: Manager 7192c5e3. No production operations.
import { Button } from "@/components/ui/button";
const getAviso = (): {removidos:string[];mantidos:string[];compartilhados?:string[];cobrancaExterna?:string;prazosLegais?:string;observacao:string}|null => null;
import {Trash2} from "lucide-react";
export default function ExcluirContaPaxCare(){const aviso:{removidos:string[];mantidos:string[];compartilhados?:string[];cobrancaExterna?:string;prazosLegais?:string;observacao:string}|null = getAviso();const erro="",somenteLeitura=true;const excluir=()=>undefined;
  return (
    <section className="panel-3d rounded-xl p-4 space-y-3" aria-label="Excluir minha conta" data-testid="excluir-conta">
      <h3 className="text-primary font-black text-xs uppercase tracking-widest flex items-center gap-2"><Trash2 className="w-4 h-4" />Excluir minha conta</h3>
      {aviso ? (
        <div className="concave-3d rounded-lg p-3 space-y-2 text-xs text-primary">
          <p className="font-black uppercase tracking-widest text-[10px]">O que será removido</p>
          <ul className="list-disc pl-4 space-y-1">{aviso.removidos.map((t) => <li key={t}>{t}</li>)}</ul>
          <p className="font-black uppercase tracking-widest text-[10px]">O que a lei obriga a clínica a manter</p>
          <ul className="list-disc pl-4 space-y-1">{aviso.mantidos.map((t) => <li key={t}>{t}</li>)}</ul>
          {aviso.compartilhados && <><p className="font-black uppercase tracking-widest text-[10px]">O que já foi compartilhado</p>
          <ul className="list-disc pl-4 space-y-1">{aviso.compartilhados.map((t) => <li key={t}>{t}</li>)}</ul></>}
          {aviso.cobrancaExterna && <p><strong>Cobrança:</strong> {aviso.cobrancaExterna}</p>}
          {aviso.prazosLegais && <p className="text-muted-foreground">{aviso.prazosLegais}</p>}
          <p className="text-muted-foreground">{aviso.observacao}</p>
        </div>
      ) : <p className="text-xs text-muted-foreground" role="status">Consulte no portal as informações de retenção e compartilhamento.</p>}
      <p className="text-xs text-muted-foreground">Identificação, retenção legal e confirmação de exclusão são conferidas no portal. Nenhuma senha ou exclusão é solicitada aqui.</p>
      <div className="min-h-[20px] text-xs text-red-600" role="alert">{erro}</div>
      <Button variant="quiet" type="button" onClick={() => void excluir()} disabled={true}
        className="btn-3d w-full min-h-[44px] text-[11px] font-black uppercase tracking-widest disabled:opacity-40" data-testid="excluir-conta-botao">
        Excluir minha conta
      </Button>
      {somenteLeitura && <p className="text-[10px] text-muted-foreground">Este acesso é informativo, sem exclusão de dados.</p>}
    </section>
  );
}
