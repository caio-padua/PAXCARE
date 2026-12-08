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

export const MEMBERSHIP_FEATURES = [
  { key: "cofre", label: "Cofre pessoal de saúde" },
  { key: "documentos", label: "Organização de exames e documentos" },
  { key: "evolucao", label: "Acompanhamento de evolução" },
  { key: "compartilhamento", label: "Compartilhamento com profissionais" },
  { key: "comunicacao", label: "Recursos de comunicação" },
  { key: "creditos", label: "Benefícios em créditos e consumo" },
  { key: "vantagens", label: "Vantagens e prioridade" },
  { key: "descontos", label: "Descontos progressivos" },
] as const;

export type MembershipPlanKey = "silver" | "gold" | "platinum" | "diamond";
export type MembershipFeatureKey = (typeof MEMBERSHIP_FEATURES)[number]["key"];
export type MembershipFeatureStatus = "included" | "not-included" | "conditional";
export type MembershipFeatureValue = {
  status: MembershipFeatureStatus;
  label: string;
};
export type MembershipPlan = {
  key: MembershipPlanKey;
  name: "Silver" | "Gold" | "Platinum" | "Diamond";
  priceCents: number;
  tagline: string;
  description: string;
  benefits: readonly string[];
  featured: boolean;
  features: Readonly<Record<MembershipFeatureKey, MembershipFeatureValue>>;
};

const INCLUDED: MembershipFeatureValue = { status: "included", label: "Incluído" };
const NOT_INCLUDED: MembershipFeatureValue = { status: "not-included", label: "Não incluído" };
const CONDITIONAL: MembershipFeatureValue = { status: "conditional", label: "Sob condições" };
const PROGRESSIVE: MembershipFeatureValue = { status: "conditional", label: "Progressivos*" };

export const PAXCARE_PLANS: readonly MembershipPlan[] = [
  {
    key: "silver",
    name: "Silver",
    priceCents: 990,
    tagline: "Entrada elegante para a organização da sua saúde.",
    description: "Um começo organizado para reunir sua história de saúde e manter o essencial sempre à mão.",
    benefits: ["Cofre pessoal de saúde", "Exames e documentos organizados", "Evolução e compartilhamento"],
    featured: false,
    features: {
      cofre: INCLUDED,
      documentos: INCLUDED,
      evolucao: INCLUDED,
      compartilhamento: INCLUDED,
      comunicacao: NOT_INCLUDED,
      creditos: CONDITIONAL,
      vantagens: NOT_INCLUDED,
      descontos: NOT_INCLUDED,
    },
  },
  {
    key: "gold",
    name: "Gold",
    priceCents: 1990,
    tagline: "Mais recursos, mais continuidade, mais autonomia.",
    description: "Continuidade para acompanhar sua rotina e ampliar as conexões que fazem sentido para você.",
    benefits: ["Toda a organização Silver", "Recursos de comunicação", "Condições progressivas de consumo"],
    featured: true,
    features: {
      cofre: INCLUDED,
      documentos: INCLUDED,
      evolucao: INCLUDED,
      compartilhamento: INCLUDED,
      comunicacao: INCLUDED,
      creditos: CONDITIONAL,
      vantagens: NOT_INCLUDED,
      descontos: PROGRESSIVE,
    },
  },
  {
    key: "platinum",
    name: "Platinum",
    priceCents: 3990,
    tagline: "Uma experiência mais completa, inteligente e conectada.",
    description: "Mais contexto para seus exames, consultas e escolhas, com uma jornada ampliada de cuidado.",
    benefits: ["Toda a experiência Gold", "Recursos adicionais de contexto", "Vantagens e condições ampliadas"],
    featured: false,
    features: {
      cofre: INCLUDED,
      documentos: INCLUDED,
      evolucao: INCLUDED,
      compartilhamento: INCLUDED,
      comunicacao: INCLUDED,
      creditos: CONDITIONAL,
      vantagens: { status: "included", label: "Vantagens Platinum" },
      descontos: PROGRESSIVE,
    },
  },
  {
    key: "diamond",
    name: "Diamond",
    priceCents: 7990,
    tagline: "O máximo da experiência PAXCARE, com amplitude, prioridade e sofisticação.",
    description: "A visão mais ampla do PAXCARE, com prioridade e possibilidades para acompanhar cada fase.",
    benefits: ["Toda a experiência Platinum", "Máxima amplitude da experiência", "Prioridade e condições Diamond"],
    featured: false,
    features: {
      cofre: INCLUDED,
      documentos: INCLUDED,
      evolucao: INCLUDED,
      compartilhamento: INCLUDED,
      comunicacao: INCLUDED,
      creditos: CONDITIONAL,
      vantagens: { status: "included", label: "Prioridade Diamond" },
      descontos: PROGRESSIVE,
    },
  },
] as const;

export const DEVELOPMENT_TOOLS = [
  { name: "Exames & Comparativo com IA", plan: "Recursos adicionais", detail: "Comparação dos exames ao longo do tempo com apoio de IA." },
  { name: "Preparador de Consulta", plan: "Recursos adicionais", detail: "Resumo organizado para levar à consulta." },
  { name: "Guardião Família", plan: "Família", detail: "Cofre e acompanhamento compartilhados com familiares." },
  { name: "Créditos de IA", plan: "Créditos IA", detail: "Quantidades de uso de inteligência artificial, separadas do plano e das categorias." },
  { name: "CAM Voice", plan: "Voz", detail: "Proposta de interação por voz para aproximar tecnologia e cuidado." },
  { name: "Plus", plan: "Recursos adicionais", detail: "Proposta de ampliação da experiência pessoal de cuidado." },
] as const;

export function formatPlanPrice(cents: number) {
  return (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
