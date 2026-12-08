export type PortalClassification = "b2c" | "clinica" | "externa" | "desenvolvimento";

export type PortalTabKey =
  | "inicio"
  | "protocolos"
  | "agenda"
  | "documentos"
  | "enviar"
  | "evolucao"
  | "pulso"
  | "fotos"
  | "minhacategoria"
  | "clubvip"
  | "comunicacao"
  | "paxcare"
  | "vitrine"
  | "paxhome"
  | "paxprice"
  | "premium"
  | "conta";

export type PortalSubtabKey = "boloes" | "meusjogos";
export type PortalDestination = PortalTabKey | PortalSubtabKey;
export const PORTAL_SUBTABS = [
  { key: "boloes", label: "Meus Bolões", parent: "clubvip" },
  { key: "meusjogos", label: "Meus Jogos", parent: "clubvip" },
] as const;

export const CLASSIFICATION_LABELS: Record<PortalClassification, string> = {
  b2c: "B2C próprio",
  clinica: "Dependente de clínica",
  externa: "Integração externa",
  desenvolvimento: "Em desenvolvimento",
};

export const PORTAL_TABS: ReadonlyArray<{
  key: PortalTabKey;
  label: string;
  classification: PortalClassification;
  description: string;
  priority: boolean;
}> = [
  { key: "inicio", label: "Início", classification: "b2c", description: "Entrada para a experiência pessoal e os atalhos de cuidado.", priority: false },
  { key: "protocolos", label: "Protocolos", classification: "clinica", description: "Etapas acompanhadas pela clínica e registros organizados na mesma jornada.", priority: false },
  { key: "agenda", label: "Agenda", classification: "clinica", description: "Compromissos e retornos dependem dos dados e das regras da clínica vinculada.", priority: false },
  { key: "documentos", label: "Documentos", classification: "b2c", description: "Documentos e laudos reunidos para consulta e compartilhamento pelo paciente.", priority: true },
  { key: "enviar", label: "Upload Exames", classification: "b2c", description: "Exames de diferentes origens reunidos em uma lista organizada.", priority: true },
  { key: "evolucao", label: "Evolução", classification: "b2c", description: "Resultados organizados em linha do tempo para uma conversa com mais contexto.", priority: true },
  { key: "pulso", label: "Meu Pulso", classification: "b2c", description: "Rotina e acompanhamento pessoal de lembretes, sem substituir orientações profissionais.", priority: true },
  { key: "fotos", label: "Minhas Fotos", classification: "clinica", description: "Registros visuais vinculados ao acompanhamento da sua clínica.", priority: false },
  { key: "minhacategoria", label: "Minha Categoria", classification: "externa", description: "Relacionamento com o Instituto Pádua, independente dos planos PAXCARE e do Grupo VIP.", priority: false },
  { key: "clubvip", label: "Grupo VIP", classification: "externa", description: "Experiência de relacionamento com regras próprias, sem vínculo automático com planos ou categorias.", priority: false },
  { key: "comunicacao", label: "Comunicação", classification: "clinica", description: "Canais e conversas separados por clínica, com acesso controlado pelo vínculo do paciente.", priority: true },
  { key: "paxcare", label: "PAXCARE", classification: "b2c", description: "Cofre pessoal, permissões por categoria e convites médicos com acesso revogável.", priority: true },
  { key: "vitrine", label: "PAXSTORE", classification: "externa", description: "Produtos e experiências do ecossistema para conhecer no portal.", priority: false },
  { key: "paxhome", label: "PAXHOME", classification: "desenvolvimento", description: "Conheça a proposta PAXHOME de cuidados domiciliares em conexão com o ecossistema PAXMED.", priority: false },
  { key: "paxprice", label: "PAXPRICE", classification: "externa", description: "Uma visão do ecossistema PAXPRICE, com acesso pelo portal.", priority: false },
  { key: "premium", label: "Premium", classification: "desenvolvimento", description: "Ferramentas para ampliar o contexto dos exames e preparar suas consultas.", priority: false },
  { key: "conta", label: "Meu Plano / Conta", classification: "b2c", description: "Planos PAXCARE e conta do paciente, separados das categorias do Instituto Pádua.", priority: true },
] as const;

export const INSTITUTE_CATEGORIES = ["Prata", "Ouro", "Platinum", "Diamond"] as const;

export type DraftPlan = {
  key: "essencial" | "integral" | "premium" | "exclusive";
  name: string;
  priceCents: number;
  excessDiscountPct: number;
  origin: "atual" | "rascunho-adicional";
  description: string;
  benefits: readonly string[];
};

export const DRAFT_PLANS: readonly DraftPlan[] = [
  {
    key: "essencial",
    name: "Essencial",
    priceCents: 0,
    excessDiscountPct: 0,
    origin: "atual",
    description: "Organização da história de saúde e das rotinas essenciais.",
    benefits: ["Exames, evolução e arquivos", "Medicamentos, suplementos e lembretes", "Registros e compartilhamento"],
  },
  {
    key: "integral",
    name: "Integral",
    priceCents: 1990,
    excessDiscountPct: 10,
    origin: "atual",
    description: "A experiência atual apresentada com recursos de continuidade e conexão.",
    benefits: ["Toda a experiência Essencial", "Comparativo de laudos e protocolos", "Conexão com o universo PAXMED"],
  },
  {
    key: "premium",
    name: "Premium",
    priceCents: 3990,
    excessDiscountPct: 20,
    origin: "rascunho-adicional",
    description: "Mais contexto para acompanhar exames e preparar suas consultas.",
    benefits: ["Exames e comparativo com IA", "Preparador de consulta", "Consulte composição e limites no portal"],
  },
  {
    key: "exclusive",
    name: "Exclusive",
    priceCents: 7990,
    excessDiscountPct: 40,
    origin: "rascunho-adicional",
    description: "Uma visão ampliada de cuidado, com foco em continuidade e relacionamento.",
    benefits: ["Visão ampliada de cuidado", "Proposta de recursos adicionais", "Consulte composição e limites no portal"],
  },
] as const;

export const DEVELOPMENT_TOOLS = [
  { name: "Exames & Comparativo com IA", plan: "Premium", detail: "Comparação dos exames ao longo do tempo com apoio de IA." },
  { name: "Preparador de Consulta", plan: "Premium", detail: "Resumo organizado para levar à consulta." },
  { name: "Guardião Família", plan: "Família", detail: "Cofre e acompanhamento compartilhados com familiares." },
  { name: "Créditos de IA", plan: "Créditos IA", detail: "Quantidades de uso de inteligência artificial, separadas do plano e das categorias." },
  { name: "CAM Voice", plan: "Voz", detail: "Proposta de interação por voz para aproximar tecnologia e cuidado." },
  { name: "Plus", plan: "Recursos adicionais", detail: "Proposta de ampliação da experiência pessoal de cuidado." },
] as const;

export function formatDraftPrice(cents: number) {
  return (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
