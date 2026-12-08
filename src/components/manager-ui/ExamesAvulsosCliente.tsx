// JSX extracted from Manager 7192c5e3; transactions disabled.
import { Button } from "@/components/ui/button";
import {useState} from "react";import {FlaskConical,Search,X,Loader2} from "lucide-react";
type Exame={codigo:string;nome:string;grupo:string|null};
const AVISO="A indicação depende de avaliação profissional. Escolher exames aqui não é prescrição.";
export default function ExamesAvulsosCliente() {const [open,setOpen]=useState(false),[q,setQ]=useState(""),[chosen,setChosen]=useState<Exame[]>([]),[notes,setNotes]=useState("");const found:Exame[]=[],list:unknown[]=[],busy=false,error="";const send=()=>undefined;
  return (
    <section className="panel-3d-sub rounded-lg p-4 space-y-3" aria-labelledby="ea-titulo">
      <div className="source-form-heading">
        <FlaskConical className="w-5 h-5 text-accent" />
        <h2 id="ea-titulo" className="text-primary font-black uppercase tracking-wider text-sm flex-1">Exames avulsos: informações e orçamento</h2>
        {!open && <Button variant="quiet" type="button" onClick={() => setOpen(true)} className="btn-3d px-4 h-10 text-xs font-black uppercase tracking-wider">Escolher exames</Button>}
      </div>
      <p className="text-muted-foreground text-xs">{AVISO}</p>
      {error && <p role="alert" className="text-destructive text-sm">{error}</p>}

      {open && (
        <div className="space-y-3">
          <label className="flex items-center gap-2 rounded-md border border-border bg-background px-3 h-11">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar exame pelo nome (mínimo 2 letras)" aria-label="Buscar exame"
              className="flex-1 bg-transparent text-sm outline-none" />
          </label>
          {found.length > 0 && (
            <ul className="max-h-56 overflow-auto space-y-1">
              {found.filter((f) => !chosen.some((c) => c.codigo === f.codigo)).map((f) => (
                <li key={f.codigo}>
                  <Button variant="quiet" type="button" disabled={chosen.length >= 20} onClick={() => setChosen((c) => [...c, f])}
                    className="w-full text-left rounded-md border border-border px-3 py-2 text-sm hover:bg-muted">
                    <span className="font-semibold">{f.nome}</span>
                    {f.grupo && <span className="text-muted-foreground text-xs"> · {f.grupo}</span>}
                  </Button>
                </li>
              ))}
            </ul>
          )}
          {chosen.length > 0 && (
            <ul className="flex flex-wrap gap-2" aria-label="Exames escolhidos">
              {chosen.map((c) => (
                <li key={c.codigo} className="bevel-3d inline-flex items-center gap-1 px-2 py-1 text-xs">
                  {c.nome}
                  <Button variant="quiet" type="button" aria-label={`Remover ${c.nome}`} onClick={() => setChosen((x) => x.filter((y) => y.codigo !== c.codigo))}><X className="w-3 h-3" /></Button>
                </li>
              ))}
            </ul>
          )}
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={1000} rows={3} aria-label="Dúvidas ou informações que deseja"
            placeholder="Opcional: dúvidas sobre preparo, prazo ou o que deseja saber."
            className="w-full rounded-md border border-border bg-background p-3 text-sm" />
          <div className="flex gap-2">
            <Button variant="quiet" type="button" disabled={true} onClick={send}
              className="btn-3d flex-1 h-11 text-xs font-black uppercase tracking-wider disabled:opacity-40">
              {busy ? <Loader2 className="w-4 h-4 animate-spin mx-auto" /> : `Pedir informações e orçamento (${chosen.length})`}
            </Button>
            <Button variant="quiet" type="button" onClick={() => setOpen(false)} className="btn-3d-soft px-4 h-11 text-xs font-black uppercase tracking-wider">Fechar</Button>
          </div>
        </div>
      )}

      {list === null && !error && <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />}
      {list?.length === 0 && !open && <p className="text-muted-foreground text-sm">Você ainda não pediu orçamento de exames.</p>}
<p className="text-xs text-muted-foreground">Catálogo não consultado. Nenhum orçamento é solicitado neste exemplo.</p></section>);}
