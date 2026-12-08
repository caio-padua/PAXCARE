// Presentation extracted from Manager 7192c5e3; no service calls, tokens or persistence.
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Camera, CheckCircle, ChevronDown, ChevronUp, Loader2, AlertCircle, ImagePlus } from "lucide-react";
import { Silhueta, dataBr, type AnguloChave, type AnguloInfo, type SerieFotos } from "./fotos-shared";

type Dados = { hoje: string; angulos: AnguloInfo[]; orientacoes: {titulo:string;itens:string[]}[]; series: SerieFotos[] };
export default function FotosCorpoCliente() {
  const dados: Dados = { hoje: "2026-12-07", angulos: [
    {chave:"frente",rotulo:"Frente",como:"Corpo inteiro, de frente."}, {chave:"costas",rotulo:"Costas",como:"Corpo inteiro, de costas."},
    {chave:"perfil_esquerdo",rotulo:"Perfil esquerdo",como:"Corpo inteiro, de lado."}, {chave:"perfil_direito",rotulo:"Perfil direito",como:"Corpo inteiro, de lado."}
  ], orientacoes: [{titulo:"Organização das fotos",itens:["Frente, costas, perfil esquerdo e perfil direito.","Associe cada conjunto à data em que as fotos foram tiradas."]}], series: [] };
  const [guiaAberto, setGuiaAberto] = useState(false); const [data, setData] = useState(dados.hoje);
  const [consentimento, setConsentimento] = useState(false);
  const [escolhidas, setEscolhidas] = useState<Partial<Record<AnguloChave, string>>>({});
  const enviando = false; const resultado: {ok:boolean;texto:string} | null = null;
  const escolher = (a: AnguloChave, f: File | undefined) => { if (f) setEscolhidas((p) => ({...p,[a]:f.name})); };
  const enviar = () => undefined;
  const jaEnviadasNaData = dados.series.find((s) => s.data === data);

  return (
    <div className="space-y-4">
      <div className="panel-3d rounded-xl overflow-hidden">
        <div className="flex items-center gap-2 border-b border-border/60 px-4 py-3">
          <Camera className="h-4 w-4 text-accent" />
          <h2 className="text-[11px] font-black uppercase tracking-widest">Minhas fotos de evolução</h2>
        </div>
        <p className="px-4 pt-3 text-xs text-muted-foreground">
          Envie 4 fotos do corpo inteiro (frente, costas, perfil esquerdo e perfil direito). A equipe compara as datas para acompanhar a sua evolução.
        </p>
        <Button variant="quiet" type="button" onClick={() => setGuiaAberto((v) => !v)} aria-expanded={guiaAberto}
          className="mx-4 mt-3 flex min-h-[44px] w-[calc(100%_-_2rem)] items-center justify-between rounded-md bevel-3d px-3 text-[10px] font-black uppercase tracking-widest text-accent">
          Como tirar as fotos {guiaAberto ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </Button>
        {guiaAberto && (
          <div className="space-y-3 px-4 pt-3">
            {dados.orientacoes.map((o) => (
              <div key={o.titulo} className="concave-3d p-3">
                <h3 className="mb-1 text-[10px] font-black uppercase tracking-widest text-accent">{o.titulo}</h3>
                <ul className="list-disc space-y-1 pl-4 text-xs text-foreground/90">{o.itens.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        )}

        <div className="space-y-3 p-4">
          <label className="block text-[10px] font-black uppercase tracking-widest text-muted-foreground">
            Data em que as fotos foram tiradas
            <input type="date" value={data} max={dados.hoje} min="2000-01-01" onChange={(e) => setData(e.target.value)}
              className="field-engraved mt-1 block min-h-[44px] w-full px-3 text-sm normal-case tracking-normal text-foreground" />
          </label>
          {jaEnviadasNaData && (
            <p className="text-[11px] text-muted-foreground">
              Já existem fotos nesta data. Se enviar o mesmo ângulo de novo, a nova foto substitui a anterior (a anterior fica guardada pela equipe).
            </p>
          )}
          <div className="grid grid-cols-2 gap-3">
            {dados.angulos.map((a) => (
              <div key={a.chave} className="concave-3d flex flex-col items-center gap-2 p-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-accent">{a.rotulo}</span>
                <div className="flex aspect-[3/4] w-full items-center justify-center overflow-hidden rounded bg-background/40 text-muted-foreground">
                  {<Silhueta angulo={a.chave} className="h-4/5" />}
                </div>
                <p className="text-[10px] leading-snug text-muted-foreground">{a.como}</p>
                <label className="btn-3d-soft flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 px-2 text-[10px] font-black uppercase tracking-widest">
                  <ImagePlus className="h-4 w-4" /> {escolhidas[a.chave] ? "Trocar foto" : "Escolher foto"}
                  <input type="file" accept="image/jpeg,image/png,image/*" className="sr-only"
                    onChange={(e) => { escolher(a.chave, e.target.files?.[0]); e.target.value = ""; }} />
                </label>
              </div>
            ))}
          </div>
          <label className="flex items-start gap-2 text-xs">
            <input type="checkbox" checked={consentimento} onChange={(e) => setConsentimento(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0" />
            <span>Exemplo de autorização. Nenhuma foto ou consentimento é enviado ou concedido nesta página.</span>
          </label>
          <Button variant="quiet" type="button" onClick={enviar} disabled={true}
            className="btn-3d flex min-h-[48px] w-full items-center justify-center gap-2 text-[11px] font-black uppercase tracking-widest disabled:opacity-60">
            {enviando ? <Loader2 className="h-4 w-4 animate-spin" /> : <Camera className="h-4 w-4" />}
            {enviando ? "Enviando…" : "Enviar fotos"}
          </Button>
        </div>
      </div>

      <div className="panel-3d rounded-xl overflow-hidden">
        <div className="border-b border-border/60 px-4 py-3 text-[11px] font-black uppercase tracking-widest">Fotos já enviadas</div>
        {dados.series.length === 0 ? (
          <p className="p-4 text-center text-xs text-muted-foreground">Você ainda não enviou fotos.</p>
        ) : (
          <div className="space-y-3 p-4">
            {[...dados.series].reverse().map((s) => (
              <div key={s.data} className="concave-3d p-2">
                <div className="mb-1.5 text-[10px] font-black uppercase tracking-widest text-accent">{dataBr(s.data)}</div>
                <div className="grid grid-cols-4 gap-1.5">
                  {dados.angulos.map((a) => {
                    const f = s.fotos[a.chave];
                    return (
                      <div key={a.chave} className="flex flex-col items-center gap-0.5">
                        <div className="aspect-[3/4] w-full overflow-hidden rounded bg-background/40">
                          {f
                            ? <Silhueta angulo={a.chave} className="h-4/5" />
                            : <div className="flex h-full items-center justify-center text-muted-foreground">—</div>}
                        </div>
                        <span className="text-[8px] font-bold uppercase text-muted-foreground">{a.rotulo.replace("Perfil ", "P. ")}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
