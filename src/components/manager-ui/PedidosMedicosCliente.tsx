// JSX extracted from Manager 7192c5e3; transactions disabled.
import { Button } from "@/components/ui/button";
import {useState} from "react"; import {FileText,Loader2} from "lucide-react";
type Kind="receita"|"pedido_exames";
export default function PedidosMedicosCliente() { const [open,setOpen]=useState(false);const [kind,setKind]=useState<Kind>("receita");const [details,setDetails]=useState("");const busy=false,error="",list:unknown[]=[];const create=()=>undefined;
  return (
    <section className="panel-3d-sub rounded-lg p-4 space-y-3" aria-labelledby="pm-titulo">
      <div className="source-form-heading">
        <FileText className="w-5 h-5 text-accent" />
        <h2 id="pm-titulo" className="text-primary font-black uppercase tracking-wider text-sm flex-1">
          Pedir receita ou exames
        </h2>
        {!open && (
          <Button variant="quiet" type="button" onClick={() => setOpen(true)} className="btn-3d px-4 h-10 text-xs font-black uppercase tracking-wider">
            Novo pedido
          </Button>
        )}
      </div>

      {error && <p role="alert" className="text-destructive text-sm">{error}</p>}

      {open && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Tipo de pedido">
            {(["receita", "pedido_exames"] as Kind[]).map((k) => (
              <Button variant="quiet" key={k} type="button" role="radio" aria-checked={kind === k} onClick={() => setKind(k)}
                className={`${kind === k ? "btn-3d" : "btn-3d-soft"} h-11 text-xs font-black uppercase tracking-wider`}>
                {k === "receita" ? "Receita" : "Pedido de exames"}
              </Button>
            ))}
          </div>
          <textarea value={details} onChange={(e) => setDetails(e.target.value)} maxLength={2000} rows={4}
            placeholder="Descreva o que você precisa. Exemplo: renovar a receita da minha fórmula atual."
            className="w-full rounded-md border border-border bg-background p-3 text-sm" aria-label="O que você precisa" />
          <p className="text-muted-foreground text-xs">
            O médico decide o conteúdo do documento. O valor é mostrado ao gerar a cobrança.
          </p>
          <div className="flex gap-2">
            <Button variant="quiet" type="button" disabled={true} onClick={create}
              className="btn-3d flex-1 h-11 text-xs font-black uppercase tracking-wider disabled:opacity-40">
              {busy ? <Loader2 className="w-4 h-4 animate-spin mx-auto" /> : "Enviar pedido"}
            </Button>
            <Button variant="quiet" type="button" onClick={() => setOpen(false)} className="btn-3d-soft px-4 h-11 text-xs font-black uppercase tracking-wider">
              Fechar
            </Button>
          </div>
        </div>
      )}

      {list === null && !error && <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />}
      {list?.length === 0 && !open && <p className="text-muted-foreground text-sm">Você ainda não fez pedidos.</p>}

<p className="text-xs text-muted-foreground">Exemplo de formulário: nenhum pedido ou cobrança é enviado.</p></section>);}
