// Presentation extraction: Manager 7192c5e3. No production operations.
import { Button } from "@/components/ui/button";
import {useState,useRef} from "react";import {FileUp,Upload,Loader2,CheckCircle,AlertCircle} from "lucide-react";

const formatDateInput=(value:string)=>value.replace(/\D/g, "").slice(0,8).replace(/^(\d{2})(\d)/,"$1/$2").replace(/^(\d{2}\/\d{2})(\d)/,"$1/$2");
const FILE_TYPES = [
  { value: "exame_sangue", label: "EXAME DE SANGUE / BIOQUÍMICA" },
  { value: "ultrassom", label: "ULTRASSOM" },
  { value: "tomografia", label: "TOMOGRAFIA" },
  { value: "ressonancia", label: "RESSONÂNCIA" },
  { value: "densitometria", label: "DENSITOMETRIA" },
  { value: "laudo", label: "LAUDO" },
  { value: "comprovante_pagamento", label: "COMPROVANTE DE PAGAMENTO" },
  { value: "foto", label: "FOTO / IMAGEM" },
  { value: "receita", label: "RECEITA MÉDICA" },
  { value: "atestado", label: "ATESTADO" },
  { value: "outro", label: "OUTRO" },
];
const BODY_REGIONS = [
  "ABDOME", "CABECA", "COLUNA", "FACE", "FIGADO", "JOELHO", "MAMAS", "MAO",
  "OMBRO", "PELVE", "PESCOCO", "RINS", "TIREOIDE", "TORAX", "QUADRIL",
];
const TYPES_WITH_BODY = ["ultrassom", "tomografia", "ressonancia", "densitometria"];
export default function EnviarTabForm() {
 const [fileType,setFileType]=useState(""),[bodyRegion,setBodyRegion]=useState(""),[description,setDescription]=useState(""),[examDate,setExamDate]=useState("");
 const [error,setError]=useState("");const [file,setFile]=useState<{name:string;size:number}|null>(null);const inputRef=useRef<HTMLInputElement>(null);
 const uploading=false;const needsDate=["exame_sangue","ultrassom","tomografia","ressonancia","densitometria","laudo"].includes(fileType),showBodyRegion=TYPES_WITH_BODY.includes(fileType);
 const handleUpload=()=>undefined;const submit=()=>undefined;
  return (
    <div id="formulario-upload-exame" className="panel-3d rounded-xl overflow-hidden">
      {/* TOP BAR */}
      <div className="login-card-topbar px-5 py-4 flex items-center gap-3">
        <FileUp className="w-5 h-5 text-accent" />
        <h2 className="text-primary font-black text-sm uppercase tracking-widest">UPLOAD DE EXAMES</h2>
      </div>
      <div className="p-5 space-y-4">
        <div>
          <label className="block text-primary text-xs font-black uppercase tracking-widest mb-1.5">TIPO DO ARQUIVO</label>
          <select aria-label="Tipo do arquivo"
            value={fileType}
            onChange={(e) => { setFileType(e.target.value); setBodyRegion(""); setError(""); }}
            className="concave-3d w-full h-12 px-4 text-primary text-sm focus:outline-none focus:ring-2 focus:ring-ring rounded-lg appearance-none"
          >
            <option value="" disabled>Selecione o tipo...</option>
            {FILE_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </div>

        {needsDate && (
          <div>
            <label className="block text-primary text-xs font-black uppercase tracking-widest mb-1.5">
              DATA DO EXAME <span className="text-accent">(DD/MM/AAAA)</span>
            </label>
            <input
              aria-label="Data do exame" type="tel"
              inputMode="numeric"
              placeholder="Ex: 26/06/2026"
              value={examDate}
              onChange={(e) => setExamDate(formatDateInput(e.target.value))}
              className="concave-3d w-full h-12 px-4 text-primary text-lg font-mono placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring rounded-lg"
            />
            <p className="text-muted-foreground text-[10px] mt-1">
              Se o sistema encontrar uma data diferente no arquivo, usará a data extraída.
            </p>
          </div>
        )}

        {showBodyRegion && (
          <div>
            <label className="block text-primary text-xs font-black uppercase tracking-widest mb-1.5">REGIÃO DO CORPO <span className="text-muted-foreground">(OPCIONAL)</span></label>
            <select aria-label="Região do corpo"
              value={bodyRegion}
              onChange={(e) => setBodyRegion(e.target.value)}
              className="concave-3d w-full h-12 px-4 text-primary text-sm focus:outline-none focus:ring-2 focus:ring-ring rounded-lg appearance-none"
            >
              <option value="">Selecione a região...</option>
              {BODY_REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
        )}

        <div>
          <label className="block text-primary text-xs font-black uppercase tracking-widest mb-1.5">DESCRIÇÃO <span className="text-muted-foreground">(OPCIONAL)</span></label>
          <input
            type="text" placeholder="Ex: hemograma completo, raio-x do joelho..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="concave-3d w-full h-12 px-4 text-primary text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring rounded-lg"
          />
        </div>

        <div>
          <label className="block text-primary text-xs font-black uppercase tracking-widest mb-1.5">ARQUIVO</label>
          <input
            ref={inputRef} type="file"
            accept=".pdf,.jpg,.jpeg,.png,.heic,.heif,.doc,.docx"
            onChange={(e) => { const selected=e.target.files?.[0]; setFile(selected ? {name:selected.name,size:selected.size}:null); setError(""); }}
            className="hidden"
          />
          <Button variant="quiet"
            onClick={() => inputRef.current?.click()}
            className="concave-3d w-full h-24 rounded-xl flex flex-col items-center justify-center gap-2 border-2 border-dashed border-border hover:border-accent transition-colors"
          >
            {file ? (
              <>
                <CheckCircle className="w-6 h-6 text-green-500" />
                <span className="text-primary text-sm font-semibold truncate max-w-[90%]">{file.name}</span>
                <span className="text-muted-foreground text-xs">{(file.size / 1024 / 1024).toFixed(1)} MB — toque para trocar</span>
              </>
            ) : (
              <>
                <Upload className="w-6 h-6 text-muted-foreground" />
                <span className="text-accent text-sm">Toque para selecionar arquivo</span>
              </>
            )}
          </Button>
        </div>

        {error && <p role="alert">{error}</p>}

        <Button variant="quiet"
          onClick={handleUpload}
          disabled={true}
          className="btn-3d w-full h-12 flex items-center justify-center gap-2 text-sm font-black uppercase tracking-wider disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {uploading ? <><Loader2 className="w-5 h-5 animate-spin" /> ENVIANDO...</> : <><Upload className="w-5 h-5" /> ENVIAR ARQUIVO</>}
        </Button>
      </div>
    </div>
  );
}
