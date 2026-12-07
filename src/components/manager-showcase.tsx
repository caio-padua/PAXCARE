import { useState, type FormEvent, type KeyboardEvent } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Building2,
  CalendarDays,
  Camera,
  Check,
  Crown,
  FileText,
  FolderOpen,
  Home,
  House,
  Lock,
  MessageCircle,
  MessagesSquare,
  Plus,
  Send,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Stethoscope,
  Syringe,
  Trash2,
  TrendingUp,
  Upload,
  UserCog,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandArtwork } from "@/components/pax-care";
import { ExamsPreview, ProtocolPreview, RoutinePreview } from "@/components/pax-previews";
import {
  CLASSIFICATION_LABELS,
  DEVELOPMENT_TOOLS,
  DRAFT_PLANS,
  INSTITUTE_CATEGORIES,
  PORTAL_TABS,
  formatDraftPrice,
  type PortalTabKey,
} from "@/lib/paxcare-portal";

const DEFAULT_PORTAL_URL = "https://paxmed.com.br/area";

const TAB_ICONS: Record<PortalTabKey, LucideIcon> = {
  inicio: Home,
  protocolos: Syringe,
  agenda: CalendarDays,
  documentos: FileText,
  enviar: Upload,
  evolucao: TrendingUp,
  pulso: Activity,
  fotos: Camera,
  minhacategoria: Award,
  clubvip: Crown,
  comunicacao: MessageCircle,
  paxcare: ShieldCheck,
  vitrine: ShoppingBag,
  paxhome: House,
  paxprice: TrendingUp,
  premium: Lock,
  conta: UserCog,
};

function PortalLink({ url, children = "Abrir no portal existente" }: { url: string; children?: React.ReactNode }) {
  return <Button asChild variant="outline"><a href={url}>{children}<ArrowUpRight size={15} /></a></Button>;
}

function PanelHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <header className="manager-panel-heading">
      <span>{eyebrow}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </header>
  );
}

function InicioPanel({ onGo }: { onGo: (tab: PortalTabKey) => void }) {
  const shortcuts: Array<{ tab: PortalTabKey; title: string; detail: string; icon: LucideIcon }> = [
    { tab: "paxcare", title: "Meu cofre de saúde", detail: "Itens, clínicas e convites médicos", icon: ShieldCheck },
    { tab: "documentos", title: "Documentos", detail: "Laudos e arquivos em contexto", icon: FileText },
    { tab: "evolucao", title: "Evolução", detail: "Resultados organizados no tempo", icon: TrendingUp },
    { tab: "comunicacao", title: "Comunicação", detail: "Canais separados por clínica", icon: MessagesSquare },
  ];
  return (
    <div className="manager-panel-stack">
      <PanelHeading eyebrow="VISÃO GERAL" title="Sua história, com você." description="Atalhos da interface real do portal, apresentados sem identidade conectada ou informações de pacientes." />
      <div className="manager-shortcut-grid">
        {shortcuts.map(({ tab, title, detail, icon: Icon }) => (
          <Button key={tab} type="button" variant="quiet" className="manager-shortcut panel-3d" onClick={() => onGo(tab)}>
            <span className="bevel-3d"><Icon size={19} /></span>
            <span><strong>{title}</strong><small>{detail}</small></span>
            <ArrowRight size={16} />
          </Button>
        ))}
      </div>
    </div>
  );
}

function InfoPanel({ tab, portalUrl }: { tab: PortalTabKey; portalUrl: string }) {
  const item = PORTAL_TABS.find((candidate) => candidate.key === tab);
  if (!item) return null;
  const Icon = TAB_ICONS[tab];
  return (
    <div className="manager-panel-stack">
      <PanelHeading eyebrow={CLASSIFICATION_LABELS[item.classification]} title={item.label} description={item.description} />
      <section className="panel-3d manager-info-panel">
        <span className="bevel-3d"><Icon size={22} /></span>
        <div>
          <h4>Esta área permanece no portal existente.</h4>
          <p>Não recriamos uma tela sem contrato confirmado nem apresentamos dados fictícios como se fossem registros reais.</p>
        </div>
        <PortalLink url={portalUrl} />
      </section>
    </div>
  );
}

type TestFile = { id: number; name: string; kind: string };

function UploadPanel() {
  const [files, setFiles] = useState<TestFile[]>([]);
  const [selectedName, setSelectedName] = useState("");

  function addFile(event: FormEvent) {
    event.preventDefault();
    if (!selectedName) return;
    setFiles((current) => [...current, { id: Date.now(), name: selectedName, kind: "Arquivo de teste" }]);
    setSelectedName("");
    const input = document.getElementById("manager-test-file") as HTMLInputElement | null;
    if (input) input.value = "";
  }

  return (
    <div className="manager-panel-stack">
      <PanelHeading eyebrow="B2C PRÓPRIO" title="Upload Exames" description="A estrutura de entrada foi isolada: somente o nome do arquivo escolhido aparece nesta prévia." />
      <section className="panel-3d manager-form-panel" aria-label="Seleção local de exame de teste">
        <div className="manager-section-title"><Upload size={18} /><h4>Selecionar arquivo de teste</h4></div>
        <p>Use somente arquivos fictícios. A seleção fica na memória, sem leitura do conteúdo, upload ou gravação.</p>
        <form onSubmit={addFile} className="manager-form-grid">
          <input id="manager-test-file" aria-label="Arquivo fictício de exame" type="file" accept="application/pdf,image/jpeg,image/png" onChange={(event) => setSelectedName(event.target.files?.[0]?.name ?? "")} />
          <Button type="submit" variant="care" disabled={!selectedName}>Adicionar à prévia<Plus size={15} /></Button>
        </form>
      </section>
      <section className="panel-3d manager-list-panel" aria-label="Arquivos de teste selecionados">
        <h4>Arquivos nesta prévia</h4>
        {files.length === 0 && <p>Quando você adicionar um arquivo fictício, o nome dele aparecerá aqui somente nesta sessão.</p>}
        {files.map((file) => (
          <div className="concave-3d manager-list-row" key={file.id}>
            <FileText size={17} /><span><strong>{file.name}</strong><small>{file.kind} · não enviado</small></span>
            <Button type="button" variant="quiet" size="icon" aria-label={`Remover ${file.name}`} onClick={() => setFiles((current) => current.filter((item) => item.id !== file.id))}><Trash2 size={16} /></Button>
          </div>
        ))}
      </section>
    </div>
  );
}

function CategoryPanel() {
  return (
    <div className="manager-panel-stack" data-testid="institute-category-panel">
      <PanelHeading eyebrow="INSTITUTO PÁDUA" title="Minha Categoria" description="Uma relação institucional independente. Nenhuma categoria é atribuída nesta demonstração." />
      <section className="panel-3d manager-category-panel">
        <div className="manager-category-grid">
          {INSTITUTE_CATEGORIES.map((category) => <span className="concave-3d" key={category}><Award size={16} />{category}</span>)}
        </div>
        <p><strong>Não é plano PAXCARE.</strong> Prata, Ouro, Platinum e Diamond não representam Essencial, Integral, Premium ou Exclusive, não incluem benefícios comerciais automáticos e não dependem do Grupo VIP.</p>
      </section>
    </div>
  );
}

type ShareCategories = { historico: boolean; exames: boolean; documentos: boolean };
type Invite = { id: number; name: string; email: string; accessDays: number; categories: ShareCategories };
type VaultItem = { id: number; title: string; kind: string; fileName?: string };

const SHARE_LABELS: Array<{ key: keyof ShareCategories; label: string }> = [
  { key: "historico", label: "Histórico" },
  { key: "exames", label: "Exames" },
  { key: "documentos", label: "Documentos" },
];

function InvitePanel() {
  const [form, setForm] = useState({ name: "", email: "", crm: "", uf: "", validDays: 7, accessDays: 30 });
  const [categories, setCategories] = useState<ShareCategories>({ historico: false, exames: false, documentos: false });
  const [confirmedTestData, setConfirmedTestData] = useState(false);
  const [invites, setInvites] = useState<Invite[]>([]);
  const [revoking, setRevoking] = useState<number | null>(null);
  const anyCategory = Object.values(categories).some(Boolean);
  const ready = form.name.trim().length >= 3 && form.email.endsWith(".invalid") && /^\d{3,8}$/.test(form.crm) && form.uf.length === 2 && anyCategory && confirmedTestData;

  function fillTestData() {
    setForm({ name: "Médico de Teste", email: "medico.teste@example.invalid", crm: "000000", uf: "SP", validDays: 7, accessDays: 30 });
    setCategories({ historico: true, exames: true, documentos: false });
    setConfirmedTestData(true);
  }

  function createInvite(event: FormEvent) {
    event.preventDefault();
    if (!ready) return;
    setInvites((current) => [...current, { id: Date.now(), name: form.name, email: form.email, accessDays: form.accessDays, categories }]);
    setForm({ name: "", email: "", crm: "", uf: "", validDays: 7, accessDays: 30 });
    setCategories({ historico: false, exames: false, documentos: false });
    setConfirmedTestData(false);
  }

  return (
    <section className="panel-3d manager-form-panel" aria-label="Convidar um médico" data-testid="convite-medico-paciente">
      <div className="manager-section-title"><Stethoscope size={18} /><h4>Convidar um médico</h4></div>
      <p>A interface real limita categorias e prazos. Aqui, nenhum convite, link ou mensagem é gerado.</p>
      <Button type="button" variant="outline" onClick={fillTestData}>Preencher com dados fictícios<Sparkles size={15} /></Button>
      <form onSubmit={createInvite} className="concave-3d manager-invite-form">
        <div className="manager-field-grid">
          <input aria-label="Nome fictício do médico" placeholder="Nome do médico de teste" value={form.name} maxLength={120} onChange={(event) => setForm({ ...form, name: event.target.value })} />
          <input aria-label="E-mail fictício do médico" type="email" placeholder="medico.teste@example.invalid" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
          <input aria-label="CRM fictício" inputMode="numeric" placeholder="CRM fictício" value={form.crm} onChange={(event) => setForm({ ...form, crm: event.target.value.replace(/\D/g, "").slice(0, 8) })} />
          <input aria-label="UF fictícia do CRM" placeholder="UF" maxLength={2} value={form.uf} onChange={(event) => setForm({ ...form, uf: event.target.value.replace(/[^a-zA-Z]/g, "").toUpperCase() })} />
        </div>
        <fieldset className="manager-check-row"><legend>Categorias da prévia</legend>{SHARE_LABELS.map(({ key, label }) => <label key={key}><input type="checkbox" checked={categories[key]} onChange={() => setCategories({ ...categories, [key]: !categories[key] })} />{label}</label>)}</fieldset>
        <div className="manager-field-grid manager-duration-grid">
          <label>Convite vale (dias)<input aria-label="Validade do convite em dias" type="number" min={1} max={30} value={form.validDays} onChange={(event) => setForm({ ...form, validDays: Math.min(30, Math.max(1, Number(event.target.value) || 1)) })} /></label>
          <label>Acesso dura (dias)<input aria-label="Duração do acesso em dias" type="number" min={1} max={365} value={form.accessDays} onChange={(event) => setForm({ ...form, accessDays: Math.min(365, Math.max(1, Number(event.target.value) || 1)) })} /></label>
        </div>
        <label className="manager-test-confirmation"><input type="checkbox" checked={confirmedTestData} onChange={(event) => setConfirmedTestData(event.target.checked)} />Confirmo que estou usando apenas dados de teste.</label>
        <Button type="submit" variant="care" disabled={!ready}>Criar prévia do convite<ArrowRight size={15} /></Button>
      </form>
      <div className="manager-invite-list" aria-live="polite">
        {invites.length === 0 && <p>Comece com “Preencher com dados fictícios”. O convite de teste aparecerá aqui, sem gerar link ou envio.</p>}
        {invites.map((invite) => (
          <article className="concave-3d manager-invite-card" key={invite.id}>
            <div><strong>{invite.name}</strong><small>{invite.email} · acesso fictício de {invite.accessDays} dias</small><small>{SHARE_LABELS.filter(({ key }) => invite.categories[key]).map(({ label }) => label).join(" · ")}</small></div>
            {revoking === invite.id ? (
              <div className="manager-revoke-actions"><span>Revogar nesta prévia?</span><Button type="button" variant="care" onClick={() => { setInvites((current) => current.filter((item) => item.id !== invite.id)); setRevoking(null); }}>Sim, revogar</Button><Button type="button" variant="quiet" onClick={() => setRevoking(null)}>Cancelar</Button></div>
            ) : <Button type="button" variant="quiet" onClick={() => setRevoking(invite.id)}>Revogar acesso local</Button>}
          </article>
        ))}
      </div>
    </section>
  );
}

function VaultPanel() {
  const [items, setItems] = useState<VaultItem[]>([
    { id: 1, title: "Exame laboratorial de teste", kind: "Exame de outro lugar" },
    { id: 2, title: "Documento fictício para navegação", kind: "Documento" },
  ]);
  const [title, setTitle] = useState("");
  const [kind, setKind] = useState("Histórico de saúde");
  const [fileName, setFileName] = useState("");
  const [sharing, setSharing] = useState<ShareCategories>({ historico: true, exames: true, documentos: false });
  const [revoked, setRevoked] = useState(false);
  const [confirmRevoke, setConfirmRevoke] = useState(false);

  function addItem(event: FormEvent) {
    event.preventDefault();
    if (title.trim().length < 2) return;
    const item: VaultItem = { id: Date.now(), title: title.trim(), kind };
    if (fileName) item.fileName = fileName;
    setItems((current) => [...current, item]);
    setTitle("");
    setFileName("");
    const input = document.getElementById("vault-test-file") as HTMLInputElement | null;
    if (input) input.value = "";
  }

  return (
    <div className="manager-panel-stack" data-testid="paxcare-cofre">
      <PanelHeading eyebrow="PAXCARE · B2C PRÓPRIO" title="Meu cofre de saúde" description="Seus dados são seus. Cada clínica só vê o que você escolher compartilhar, e você pode retirar o acesso a qualquer momento." />
      <section className="panel-3d manager-sharing-panel" aria-label="Clínicas vinculadas">
        <div className="manager-section-title"><Building2 size={18} /><h4>Clínicas vinculadas</h4></div>
        <div className="concave-3d manager-clinic-card">
          <div><strong>Clínica de teste</strong><small>Vínculo fictício, somente nesta prévia</small></div>
          {revoked ? (
            <div className="manager-revoked-state"><span>Acesso local revogado.</span><Button type="button" variant="outline" onClick={() => setRevoked(false)}>Restaurar exemplo</Button></div>
          ) : (
            <>
              <fieldset className="manager-check-row"><legend>Compartilhamento fictício por categoria</legend>{SHARE_LABELS.map(({ key, label }) => <label key={key}><input type="checkbox" checked={sharing[key]} onChange={() => setSharing({ ...sharing, [key]: !sharing[key] })} />{label}</label>)}</fieldset>
              {confirmRevoke ? <div className="manager-revoke-actions"><span>Retirar todo o acesso nesta prévia?</span><Button type="button" variant="care" onClick={() => { setRevoked(true); setConfirmRevoke(false); }}>Sim, retirar</Button><Button type="button" variant="quiet" onClick={() => setConfirmRevoke(false)}>Cancelar</Button></div> : <Button type="button" variant="quiet" onClick={() => setConfirmRevoke(true)}>Revogar acesso local</Button>}
            </>
          )}
        </div>
      </section>
      <InvitePanel />
      <section className="panel-3d manager-form-panel" aria-label="Guardar item de teste no cofre">
        <div className="manager-section-title"><ShieldCheck size={18} /><h4>Guardar no cofre</h4></div>
        <p>Registro temporário para navegação. Não informe dados pessoais nem envie arquivos reais.</p>
        <form onSubmit={addItem} className="manager-form-grid">
          <select aria-label="Tipo de item de teste" value={kind} onChange={(event) => setKind(event.target.value)}><option>Histórico de saúde</option><option>Exame de outro lugar</option><option>Documento</option></select>
          <input aria-label="Título do item de teste" placeholder="Título do item de teste" value={title} maxLength={160} onChange={(event) => setTitle(event.target.value)} />
          <input id="vault-test-file" aria-label="Arquivo fictício para o cofre" type="file" accept="application/pdf,image/jpeg,image/png" onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")} />
          <small>Somente o nome do arquivo é mantido; o conteúdo não é lido nem enviado.</small>
          <Button type="submit" variant="care" disabled={title.trim().length < 2}>Adicionar item de teste<Plus size={15} /></Button>
        </form>
      </section>
      <section className="panel-3d manager-list-panel" aria-label="Itens do cofre de teste">
        <h4>Meus itens de teste</h4>
        {items.map((item) => (
          <div className="concave-3d manager-list-row" key={item.id}>
            <FileText size={17} /><span><strong>{item.title}</strong><small>{item.kind}{item.fileName ? ` · ${item.fileName}` : ""}</small></span>
            <Button type="button" variant="quiet" size="icon" aria-label={`Remover ${item.title}`} onClick={() => setItems((current) => current.filter((candidate) => candidate.id !== item.id))}><Trash2 size={16} /></Button>
          </div>
        ))}
      </section>
    </div>
  );
}

const CHANNELS = [
  { key: "telegram", number: 1, label: "Telegram", note: "Canal da clínica", icon: Send },
  { key: "celular", number: 2, label: "Celular", note: "Atalho", icon: Smartphone },
  { key: "whatsapp", number: 3, label: "WhatsApp", note: "Em preparação", icon: MessageCircle },
  { key: "conversa", number: 5, label: "Conversa", note: "Aqui no app", icon: MessagesSquare },
  { key: "manual", number: 4, label: "Manual", note: "Ajuda", icon: BookOpen },
] as const;

type ChannelKey = (typeof CHANNELS)[number]["key"];

function CommunicationPanel({ portalUrl }: { portalUrl: string }) {
  const [channel, setChannel] = useState<ChannelKey>("telegram");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<string[]>([]);

  function sendLocalMessage(event: FormEvent) {
    event.preventDefault();
    if (!message.trim()) return;
    setMessages((current) => [...current, message.trim()]);
    setMessage("");
  }

  return (
    <div className="manager-panel-stack">
      <PanelHeading eyebrow="DEPENDENTE DE CLÍNICA" title="Comunicação" description="Os cinco painéis da interface real foram preservados. Nenhum canal é ativado e nenhuma mensagem sai desta prévia." />
      <div className="manager-channel-grid" aria-label="Canais de comunicação">
        {CHANNELS.map(({ key, number, label, note, icon: Icon }) => (
          <Button key={key} type="button" variant="quiet" aria-pressed={channel === key} className={`manager-channel ${channel === key ? "concave-3d is-active" : "bevel-3d"}`} onClick={() => setChannel(key)}>
            <span className="manager-channel-number">{number}</span><Icon size={20} /><strong>{label}</strong><small>{note}</small>
          </Button>
        ))}
      </div>
      <section className="panel-3d manager-channel-detail" data-testid={`comm-painel-${channel}`} aria-live="polite">
        {channel === "telegram" && <><h4>Telegram</h4><ol><li><span>1</span><div><strong>Gerar o link individual no portal</strong><small>O link real não é criado nesta vitrine.</small></div></li><li><span>2</span><div><strong>Abrir o Telegram e ativar</strong><small>A ativação pertence ao portal autenticado.</small></div></li><li><span>3</span><div><strong>Tocar em Iniciar</strong><small>O robô não inicia a conversa.</small></div></li></ol><PortalLink url={portalUrl}>Configurar no portal</PortalLink></>}
        {channel === "celular" && <><h4>PAXCARE no seu celular</h4><p>O acesso ao atalho e as orientações do aparelho permanecem no portal existente.</p><PortalLink url={portalUrl} /></>}
        {channel === "whatsapp" && <><h4>WhatsApp</h4><p><strong>Em preparação.</strong> A interface de origem ainda não apresenta este canal como ativo.</p></>}
        {channel === "manual" && <><h4>Manual e ajuda</h4><p>Consulte o manual disponibilizado no portal. Nenhum endereço externo novo foi inventado para esta prévia.</p><PortalLink url={portalUrl}>Abrir portal e consultar ajuda</PortalLink></>}
        {channel === "conversa" && (
          <div className="manager-conversation" data-testid="conversa-paxcare">
            <h4>Conversa com a clínica</h4>
            <p>As mensagens de cada clínica ficam separadas no portal. Aqui, o texto digitado aparece apenas nesta memória temporária.</p>
            <div className="concave-3d manager-message-history" aria-live="polite">
              {messages.length === 0 && <span>Escreva uma mensagem fictícia para ver como a conversa se organiza. Nada será enviado.</span>}
              {messages.map((text, index) => <div className="bevel-3d" key={`${index}-${text}`}><span>Você · mensagem de teste não enviada</span><p>{text}</p></div>)}
            </div>
            <form onSubmit={sendLocalMessage} className="manager-message-form"><input aria-label="Mensagem de teste" value={message} maxLength={1000} onChange={(event) => setMessage(event.target.value)} placeholder="Escreva uma mensagem fictícia" /><Button type="submit" variant="care" size="icon" aria-label="Exibir mensagem de teste" disabled={!message.trim()}><Send size={16} /></Button></form>
          </div>
        )}
      </section>
      <p className="manager-emergency-note">Este canal não é emergência nem consulta imediata. Em urgência, ligue 192 (SAMU) ou procure o pronto atendimento.</p>
    </div>
  );
}

function PremiumPanel({ onGo }: { onGo: (tab: PortalTabKey) => void }) {
  return (
    <div className="manager-panel-stack">
      <PanelHeading eyebrow="EM DESENVOLVIMENTO" title="Recursos Premium" description="Ferramentas conhecidas do Manager e novas frentes em definição. Nada é contratado, consumido ou cobrado." />
      <div className="manager-tool-list">
        {DEVELOPMENT_TOOLS.map((tool) => (
          <Button key={tool.name} type="button" variant="quiet" className="panel-3d manager-tool-row" onClick={() => onGo("conta")}>
            <span className="bevel-3d"><Lock size={17} /></span><span><strong>{tool.name}</strong><small>{tool.plan} · {tool.detail}</small></span><ArrowRight size={15} />
          </Button>
        ))}
      </div>
    </div>
  );
}

function PlansPanel({ portalUrl }: { portalUrl: string }) {
  return (
    <div className="manager-panel-stack" data-testid="paxcare-planos-rascunho">
      <PanelHeading eyebrow="CATÁLOGO CORPORATE · PRÉVIA DE RASCUNHO" title="Meu Plano / Conta" description="Essencial e Integral são preservados. Premium e Exclusive são propostas adicionais; todos os valores abaixo são referências de rascunho, não ofertas." />
      <div className="manager-draft-notice"><Wallet size={17} /><p>Preços mensais e descontos sobre excedente em rascunho. Não há cobrança, contratação ou endpoint público ativo nesta vitrine.</p></div>
      <div className="manager-plan-grid">
        {DRAFT_PLANS.map((plan) => (
          <article className="concave-3d manager-plan-draft" key={plan.key} data-plan={plan.key}>
            <span>{plan.origin === "atual" ? "Plano atual · valor em rascunho" : "Rascunho adicional"}</span>
            <h4>{plan.name}</h4>
            <p>{plan.description}</p>
            <div className="manager-plan-price"><strong>{formatDraftPrice(plan.priceCents)}</strong><small>/mês · referência de prévia</small></div>
            <small>Desconto sobre excedente em rascunho: {plan.excessDiscountPct}%.</small>
            <ul>{plan.benefits.map((benefit) => <li key={benefit}><Check size={13} />{benefit}</li>)}</ul>
          </article>
        ))}
      </div>
      <p className="manager-catalog-note">No futuro, um endpoint público HTTPS e somente leitura poderá fornecer o catálogo Corporate. A rota privada de pacientes não é chamada aqui.</p>
      <PortalLink url={portalUrl}>Consultar conta no portal</PortalLink>
    </div>
  );
}

export function ManagerShowcase({ portalUrl = DEFAULT_PORTAL_URL }: { portalUrl?: string }) {
  const [activeTab, setActiveTab] = useState<PortalTabKey>("paxcare");
  const active = PORTAL_TABS.find((tab) => tab.key === activeTab) ?? PORTAL_TABS[0];

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp" && event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1;
    const next = PORTAL_TABS[(index + direction + PORTAL_TABS.length) % PORTAL_TABS.length];
    if (!next) return;
    setActiveTab(next.key);
    document.getElementById(`manager-tab-${next.key}`)?.focus();
  }

  return (
    <section id="demonstracao" className="section manager-demo-section" aria-labelledby="manager-demo-title">
      <div className="page-width">
        <div className="editorial-heading" data-reveal>
          <div><span className="eyebrow">A EXPERIÊNCIA REAL, EM UM AMBIENTE ISOLADO</span><h2 id="manager-demo-title">Explore o portal.<br /><em>Sem tocar em dados reais.</em></h2></div>
          <p>Componentes visuais extraídos do Manager na versão auditada, adaptados para navegação local. As abas informam sua origem e suas dependências — sem transformar todo o ecossistema em produto independente.</p>
        </div>
        <div className="manager-demo-disclosure" data-reveal><ShieldCheck size={17} /><p><strong>Demonstração com dados de teste.</strong> Use apenas informações fictícias. Sem autenticação, envio, cobrança, persistência ou ações de produção.</p></div>
        <div className="manager-demo-legend" aria-label="Como interpretar a demonstração">
          <span><strong>Nesta vitrine</strong>Interações locais para conhecer a experiência.</span>
          <span><strong>No portal existente</strong>Fluxos reais conforme conta, vínculo e autorização.</span>
          <span><strong>Em desenvolvimento</strong>Recursos futuros, sem oferta ou cobrança.</span>
        </div>
        <div className="manager-demo-shell" data-reveal>
          <div className="manager-demo-sidebar">
            <div className="manager-demo-brand"><BrandArtwork compact /><span>PORTAL · PRÉVIA</span></div>
            <div className="manager-demo-tabs" role="tablist" aria-label="Abas da demonstração do portal" aria-orientation="vertical">
              {PORTAL_TABS.map((tab, index) => {
                const Icon = TAB_ICONS[tab.key];
                return (
                  <Button
                    id={`manager-tab-${tab.key}`}
                    key={tab.key}
                    type="button"
                    role="tab"
                    variant="quiet"
                    aria-selected={activeTab === tab.key}
                    aria-controls="manager-active-panel"
                    tabIndex={activeTab === tab.key ? 0 : -1}
                    className={`manager-demo-tab ${activeTab === tab.key ? "is-active" : ""}`}
                    onClick={() => setActiveTab(tab.key)}
                    onKeyDown={(event) => handleTabKey(event, index)}
                  >
                    <Icon size={16} /><span><strong>{tab.label}</strong><small>{CLASSIFICATION_LABELS[tab.classification]}</small></span>
                  </Button>
                );
              })}
            </div>
          </div>
          <div className="manager-demo-content">
            <div className="manager-active-context"><span>{active?.label}</span><small>{active ? CLASSIFICATION_LABELS[active.classification] : ""}</small></div>
            <div id="manager-active-panel" role="tabpanel" aria-labelledby={`manager-tab-${activeTab}`} key={activeTab}>
              {activeTab === "inicio" && <InicioPanel onGo={setActiveTab} />}
              {activeTab === "protocolos" && <div className="manager-embedded-preview"><ProtocolPreview /></div>}
              {activeTab === "documentos" && <div className="manager-embedded-preview"><ExamsPreview /></div>}
              {activeTab === "enviar" && <UploadPanel />}
              {activeTab === "evolucao" && <div className="manager-embedded-preview"><ExamsPreview /></div>}
              {activeTab === "pulso" && <div className="manager-embedded-preview"><RoutinePreview /></div>}
              {activeTab === "minhacategoria" && <CategoryPanel />}
              {activeTab === "comunicacao" && <CommunicationPanel portalUrl={portalUrl} />}
              {activeTab === "paxcare" && <VaultPanel />}
              {activeTab === "premium" && <PremiumPanel onGo={setActiveTab} />}
              {activeTab === "conta" && <PlansPanel portalUrl={portalUrl} />}
              {["agenda", "fotos", "clubvip", "vitrine", "paxhome", "paxprice"].includes(activeTab) && <InfoPanel tab={activeTab} portalUrl={portalUrl} />}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PaxcareCommercialSections() {
  return (
    <>
      <section id="ferramentas" className="section commercial-tools-section" aria-labelledby="tools-title">
        <div className="page-width">
          <div className="editorial-heading" data-reveal>
            <div><span className="eyebrow">COMPARATIVO DE FERRAMENTAS</span><h2 id="tools-title">Compare possibilidades.<br /><em>Entenda o que ainda está por vir.</em></h2></div>
            <p>Todas as ferramentas abaixo estão em desenvolvimento. O plano indicado é apenas a referência encontrada ou uma composição em estudo — não confirma inclusão, disponibilidade ou cobrança.</p>
          </div>
          <div className="commercial-tool-grid" data-reveal>
            {DEVELOPMENT_TOOLS.map((tool, index) => (
              <article key={tool.name}><span>{String(index + 1).padStart(2, "0")}</span><Lock size={18} /><h3>{tool.name}</h3><small>{tool.plan}</small><p>{tool.detail}</p></article>
            ))}
          </div>
        </div>
      </section>
      <section id="creditos" className="section credits-section" aria-labelledby="credits-title">
        <div className="page-width credits-layout">
          <div data-reveal><span className="eyebrow">CRÉDITOS, PLANOS E LIMITES</span><h2 id="credits-title">Uma coisa é o plano.<br /><em>Outra é o crédito de uso.</em></h2></div>
          <div className="credits-explanation" data-reveal>
            <article><Wallet size={21} /><h3>Plano</h3><p>Define a composição comercial cadastrada no Corporate, incluindo preço, periodicidade, franquia e condições quando existirem.</p></article>
            <article><Sparkles size={21} /><h3>Créditos de IA</h3><p>Representam uma quantidade de usos de inteligência artificial. Não são dinheiro, categoria do Instituto nem consumo disponível nesta prévia.</p></article>
            <article><TrendingUp size={21} /><h3>Franquia e excedente</h3><p>A franquia indica o limite incluído; o excedente depende de regra e preço cadastrados. Valores não confirmados permanecem nulos no catálogo real.</p></article>
          </div>
        </div>
      </section>
      <section id="seguranca" className="section demo-security-section" aria-labelledby="security-title">
        <div className="page-width">
          <div className="section-intro" data-reveal><span className="eyebrow">ESCOLHAS E LIMITES</span><h2 id="security-title">Compartilhar é uma decisão.<br /><em>Revogar também deve ser simples.</em></h2><p>Princípios presentes nos componentes reais de cofre, convites e comunicação, apresentados sem declarar uma nova camada de segurança nesta vitrine.</p></div>
          <div className="security-principle-grid" data-reveal>
            <article><FolderOpen size={20} /><h3>Por categoria</h3><p>Histórico, exames e documentos aparecem como escolhas separadas no cofre e no convite.</p></article>
            <article><ShieldCheck size={20} /><h3>Com prazo e revogação</h3><p>Convites têm validade e duração; os painéis reais preveem retirada de acesso.</p></article>
            <article><Building2 size={20} /><h3>Separado por clínica</h3><p>A conversa informa que mensagens de uma clínica não são compartilhadas automaticamente com outra.</p></article>
            <article><Lock size={20} /><h3>Prévia sem produção</h3><p>Os exemplos desta vitrine vivem somente no estado temporário da página e não executam operações reais.</p></article>
          </div>
        </div>
      </section>
    </>
  );
}
