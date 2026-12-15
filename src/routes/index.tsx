import { Link, createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronRight,
  FileText,
  Heart,
  HeartHandshake,
  House,
  Menu,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Syringe,
  Users,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Brand, BrandArtwork, SharePaxmedInviteButton, ShareSiteButton } from "@/components/pax-care";
import { B2cSubdivisionStage, type AudienceProfile } from "@/components/b2c-switcher";
import { ExamsPreview, MriPreview, ProtocolPreview, RoutinePreview, SharingPreview } from "@/components/pax-previews";
import { ReportExplainer } from "@/components/report-explainer";
import { PaxterRasterGlow } from "@/components/pax-fx/PaxterRasterGlow";
import { CorporatePanel, TripleCSelector, type TripleCDoor } from "@/components/triple-c";
import { ManagerShowcase, PaxcareCommercialSections } from "@/components/manager-showcase";
import { MembershipPlans } from "@/components/membership-plans";
import { AutonomyPanel, PaxcareFaq } from "@/components/editorial-content";
import symbolComposite from "@/assets/paxcare-lockup-ouro-escovado.png.asset.json";
import heroRx from "@/assets/paxcare-simbolo-rx-ouro-escovado.png.asset.json";
import heroWord from "@/assets/paxcare-logo-ouro-do-simbolo.png.asset.json";
import consultaPhoto from "@/assets/consulta-dr-caio-marinho-real.png.asset.json";
import maoCelularPhoto from "@/assets/mao-celular-paxcare-header.png.asset.json";
import rotinaPhoto from "@/assets/rotina-homem-brasileiro.png.asset.json";
import consultaCinzaPhoto from "@/assets/consulta-dr-caio-terno-cinza-celular.png.asset.json";
import consultaVinhoPhoto from "@/assets/consulta-dr-caio-terno-vinho-notebook.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PAXCARE | Sua saúde tem uma história. Agora, tem um lugar." },
      { name: "description", content: "Organize exames, laudos e registros de saúde em um só ambiente, acompanhe sua evolução e compartilhe por escolha com médicos e clínicas." },
      { property: "og:title", content: "PAXCARE | Sua saúde tem uma história. Agora, tem um lugar." },
      { property: "og:description", content: "Autonomia para organizar sua saúde, continuidade para acompanhar sua evolução e conexão autorizada com médicos e clínicas." },
      { property: "og:url", content: "https://paxcare.com.br/" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://paxcare.com.br/" }],
  }),
  component: Index,
});

const PATIENT_AREA_URL = "https://paxmed.com.br/area";
const PAXMED_SITE_URL = "https://paxmed.com.br";

type NavLink = { label: string; href: string; externalHref?: string; internalTo?: "/medicos" };

const NAV_LINKS: NavLink[] = [
  { label: "Visão", href: "#visao" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Laudo", href: "#laudo" },
  { label: "Rotina", href: "#rotina" },
  { label: "Área do Médico", href: "/medicos", internalTo: "/medicos" },
  { label: "PAXMED", href: "#paxmed", externalHref: PAXMED_SITE_URL },
  { label: "Planos", href: "#planos" },
];

const HERO_FUNCTIONS = [
  { key: "exames", tag: "EXAMES", title: "A evolução em contexto", Icon: FileText },
  { key: "laudos", tag: "LAUDOS DE IMAGEM", title: "Comparativo pronto para a consulta", Icon: ScanLine },
  { key: "entenda", tag: "ENTENDA O LAUDO", title: "Palavras técnicas traduzidas", Icon: Sparkles },
  { key: "rotina", tag: "ROTINA", title: "O cuidado no seu tempo", Icon: CalendarDays },
  { key: "protocolos", tag: "PROTOCOLOS", title: "Injetáveis em linha do tempo", Icon: Syringe },
  { key: "cofre", tag: "COFRE DE SAÚDE", title: "Tudo seu, guardado com intenção", Icon: ShieldCheck },
  { key: "medico", tag: "ÁREA DO MÉDICO", title: "O contexto inteiro na consulta", Icon: Stethoscope },
] as const;

export function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [audience, setAudience] = useState<AudienceProfile>("paciente");
  const [door, setDoor] = useState<TripleCDoor>("cliente");
  const [paxhomeOpen, setPaxhomeOpen] = useState(false);
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0);
  const [featurePaused, setFeaturePaused] = useState(false);

  useEffect(() => {
    if (featurePaused) return;
    const timer = window.setInterval(() => {
      setActiveFeatureIndex((prev) => (prev + 1) % HERO_FUNCTIONS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [featurePaused]);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    document.documentElement.classList.add("reveal-enabled");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    elements.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("reveal-enabled");
    };
  }, []);

  return (
    <div id="inicio" className="site-shell">
      <a href="#conteudo-principal" className="skip-link">Pular para o conteúdo principal</a>
      <header className="site-header">
        <div className="page-width header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Menu principal">
            {NAV_LINKS.map((item) =>
              item.internalTo ? (
                <Link key={item.href} to={item.internalTo}>{item.label}</Link>
              ) : item.externalHref ? (
                <a key={item.href} href={item.externalHref} target="_blank" rel="noopener noreferrer">{item.label}</a>
              ) : (
                <a key={item.href} href={item.href}>{item.label}</a>
              ),
            )}
          </nav>
          <div className="header-access">
            <Button asChild variant="champagne"><a href={PATIENT_AREA_URL}>Portal do paciente <ArrowUpRight size={15} /></a></Button>
          </div>
          <Button type="button" variant="ghost" size="icon" className="mobile-menu" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Menu do celular">
            {NAV_LINKS.map((item) =>
              item.internalTo ? (
                <Link key={item.href} to={item.internalTo} onClick={() => setMenuOpen(false)}>{item.label}<ChevronRight size={16} /></Link>
              ) : item.externalHref ? (
                <a key={item.href} href={item.externalHref} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>{item.label}<ChevronRight size={16} /></a>
              ) : (
                <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}<ChevronRight size={16} /></a>
              ),
            )}
            <Button asChild variant="champagne"><a href={PATIENT_AREA_URL} onClick={() => setMenuOpen(false)}>Portal do paciente <ArrowUpRight size={15} /></a></Button>
          </nav>
        )}
      </header>

      <main id="conteudo-principal">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-light" aria-hidden="true" />
          <div className="hero-texture" aria-hidden="true" />
          <div className="page-width hero-inner">
            <div className="hero-copy">
              <TripleCSelector active={door} onSelect={setDoor} />
              <div id="door-panel-cliente" role="tabpanel" aria-labelledby="door-cliente" hidden={door !== "cliente"}>
              <span className="eyebrow hero-eyebrow"><span /> PARA PACIENTES E MÉDICOS, EM PERFEITA CONTINUIDADE</span>
              <h1 id="hero-title">Sua saúde tem uma história.<br /><em>Agora, ela tem um lugar.</em></h1>
              <p>Organize exames, laudos e registros de saúde em um só ambiente. Acompanhe sua evolução e compartilhe o que você escolher com quem cuida de você.</p>
              <div className="hero-actions">
                <Button asChild variant="champagne"><a href="#visao">Conhecer o PAXCARE <ArrowDown size={16} /></a></Button>
                <Button asChild variant="quiet"><a href={PATIENT_AREA_URL}>Explorar o portal <ArrowRight size={16} /></a></Button>
              </div>
              <div className="hero-human-note"><Heart size={15} /><span>Comece pelos documentos que já são seus. Conecte médicos e clínicas somente quando fizer sentido.</span></div>
              </div>
              <div id="door-panel-clinica" role="tabpanel" aria-labelledby="door-clinica" hidden={door !== "clinica"} className="triple-c-clinic">
                <span className="eyebrow hero-eyebrow"><span /> CLÍNICAS, CONSULTÓRIOS E EMPRESAS DE SAÚDE</span>
                <h2>Clínica.<br /><em>O cuidado em conexão.</em></h2>
                <p>O ecossistema PAXMED conecta a experiência institucional das clínicas à história pessoal de cuidado no PAXCARE.</p>
                <div className="triple-c-specialties"><span>PAXMED Medical</span><span>PAXMED Odonto</span><span>PAXMED Físio</span><span>PAXMED Estética</span></div>
                <p className="triple-c-clinic-future">Uma visão para estas e outras categorias profissionais.</p>
                <div className="hero-actions"><Button asChild variant="champagne"><a href={PAXMED_SITE_URL} target="_blank" rel="noopener noreferrer">Conhecer o PAXMED <ArrowUpRight size={16} /></a></Button><Button asChild variant="quiet"><a href="#paxmed">Explorar a conexão <ArrowDown size={16} /></a></Button></div>
              </div>
              <div id="door-panel-corporate" role="tabpanel" aria-labelledby="door-corporate" hidden={door !== "corporate"}>
                {door === "corporate" && <CorporatePanel />}
              </div>
            </div>
            <figure className="hero-art">
              <div className="hero-symbol-stage">
                <div className="halo-orbit halo-orbit-one" aria-hidden="true" />
                <div className="halo-orbit halo-orbit-two" aria-hidden="true" />
                <ParxisMonogram />
              </div>
              <div
                className="hero-feature-stage"
                aria-label="Funções do PAXCARE em destaque"
                onMouseEnter={() => setFeaturePaused(true)}
                onMouseLeave={() => setFeaturePaused(false)}
              >
                {HERO_FUNCTIONS.map((item, idx) => {
                  const isActive = idx === activeFeatureIndex;
                  const Icon = item.Icon;
                  return (
                    <div
                      key={item.key}
                      className={`hero-health-card hero-feature-card ${isActive ? "is-active" : ""}`}
                      aria-hidden={!isActive}
                    >
                      <span className="hero-health-icon"><Icon size={17} /></span>
                      <span className="hero-health-copy">
                        <small>{item.tag}</small>
                        <strong>{item.title}</strong>
                      </span>
                      <span className="hero-feature-index">{String(idx + 1).padStart(2, "0")}/{String(HERO_FUNCTIONS.length).padStart(2, "0")}</span>
                    </div>
                  );
                })}
              </div>
              <figcaption className="hero-art-caption"><span>Uma história.</span><span>Infinitas formas de cuidar.</span></figcaption>
            </figure>
          </div>
          <div className="page-width hero-footer-line">
            <span>EXAMES</span><i /><span>ROTINA</span><i /><span>PROTOCOLOS</span><i /><span>RELAÇÕES DE CUIDADO</span>
          </div>
        </section>

        <section id="visao" className="section vision-section" aria-labelledby="vision-title">
          <div className="page-width">
            <div className="editorial-heading" data-reveal>
              <div><span className="eyebrow">POR QUE O PAXCARE EXISTE</span><h2 id="vision-title">O cuidado é contínuo.<br /><em>A sua experiência também deveria ser.</em></h2></div>
              <p>A saúde não acontece em capítulos separados. Ela atravessa consultas, escolhas, fases e encontros. Quando cada pedaço fica em um lugar, você precisa recomeçar a mesma história muitas vezes.</p>
            </div>
            <div className="vision-photo-story" data-reveal>
              <figure className="editorial-photo-card editorial-photo-primary">
                <img
                  key={door}
                  src={door === "clinica" ? consultaVinhoPhoto.url : door === "cliente" ? consultaCinzaPhoto.url : consultaPhoto.url}
                  alt={door === "clinica"
                    ? "Dr. Caio Pádua, sem óculos e de terno vinho, acompanha um paciente na tela de um notebook à mesa de consulta, com o quadro do camelo dourado ao fundo"
                    : door === "cliente"
                      ? "Dr. Caio Pádua, sem óculos e de terno cinza, mostra o celular a uma paciente à mesa de consulta, com o quadro do camelo dourado ao fundo"
                      : "Dr. Caio Pádua, sem óculos e de terno azul-marinho, e o paciente à mesa de consulta enquanto o médico aponta para o celular, com o quadro do camelo dourado sobre fundo vermelho"}
                  width={door === "corporate" ? 1536 : 1920}
                  height={door === "corporate" ? 1024 : 1080}
                  loading="lazy"
                />
                <figcaption>
                  <span>NA CONSULTA</span>
                  <strong>O médico encontra o histórico autorizado na tela, com contexto para conduzir a avaliação.</strong>
                </figcaption>
              </figure>
              <figure className="editorial-photo-card editorial-photo-secondary">
                <img src={maoCelularPhoto.url} alt="Mão segurando o celular com a tela de evolução de exames do PAXCARE, mostrando o gráfico da Testosterona Total" width={1312} height={1200} loading="lazy" />
                <figcaption>
                  <span>NA PALMA DA MÃO</span>
                  <strong>Exames e rotina organizados, sem pacotes nem múltiplos logins.</strong>
                </figcaption>
              </figure>
            </div>
            <div className="fragment-grid" data-reveal>
              <article><span className="fragment-number">01</span><FileText size={22} /><h3>Adeus pacotes, envelopes e sacolinhas</h3><p>Chega de carregar exames misturados, datas desorganizadas, resultados perdidos ou procurar laudos em pastas espalhadas pelo celular.</p></article>
              <article><span className="fragment-number">02</span><CalendarDays size={22} /><h3>Sem logins e senhas de vários laboratórios</h3><p>Você não precisa mais lembrar acessos diferentes em cada empresa de exames — nem perder de vista medicamentos, creatina e whey no dia a dia.</p></article>
              <article><span className="fragment-number">03</span><Stethoscope size={22} /><h3>O médico de outra clínica vê o que você autorizou</h3><p>Em vez de reunir resultados em diferentes portais, você compartilha as categorias escolhidas e apresenta uma sequência organizada para a avaliação profissional.</p></article>
            </div>
            <div className="continuity-statement" data-reveal><HeartHandshake size={30} /><p>O PAXCARE aproxima esses fragmentos para que a sua história possa, enfim, <strong>caminhar junto com você.</strong></p></div>
            <AutonomyPanel />
          </div>
        </section>

        <section id="experiencia" className="section experience-section" aria-labelledby="experience-title">
          <div className="page-width">
            <div className="feature-layout" data-reveal>
              <div className="feature-copy">
                <span className="eyebrow">EXAMES, LAUDOS E EVOLUÇÃO</span>
                <h2 id="experience-title">Cada exame conta uma parte. <em>O PAXCARE revela a história.</em></h2>
                <p>Veja seus resultados organizados por categoria, compare diferentes momentos e transforme informações soltas em uma conversa muito mais clara com quem cuida de você.</p>
                <div className="feature-notes">
                  <span><Check size={15} /> Histórico e comparativo de exames</span>
                  <span><Check size={15} /> PDF de evolução para a consulta</span>
                  <span><Check size={15} /> Laudos e arquivos pessoais organizados</span>
                </div>
              </div>
              <ExamsPreview />
            </div>
          </div>
        </section>

        <section className="section mri-section" aria-labelledby="mri-title">
          <div className="page-width">
            <div className="mri-heading" data-reveal>
              <div><span className="eyebrow">RESSONÂNCIAS EM CONTEXTO</span><h2 id="mri-title">Duas leituras.<br /><em>Uma conversa mais esclarecida.</em></h2></div>
              <p>Aproxime laudos de ressonância de coluna de diferentes momentos e apresente a sequência ao seu médico com organização, contexto e tranquilidade.</p>
            </div>
            <div data-reveal><MriPreview /></div>
          </div>
        </section>

        <section id="laudo" className="section explainer-section" aria-labelledby="explainer-title">
          <div className="page-width">
            <div className="editorial-heading" data-reveal>
              <div><span className="eyebrow">ENTENDA O SEU LAUDO</span><h2 id="explainer-title">Palavras técnicas traduzidas.<br /><em>Perguntas prontas para a consulta.</em></h2></div>
              <p>Cole o texto de um laudo ou resultado de exame para compreender cada termo em linguagem clara e levar perguntas objetivas para a conversa com seu médico.</p>
            </div>
            <div data-reveal><ReportExplainer /></div>
          </div>
        </section>

        <section id="rotina" className="section routine-section" aria-labelledby="routine-title">
          <div className="page-width">
            <div className="feature-layout routine-layout" data-reveal>
              <RoutinePreview />
              <div className="feature-copy">
                <span className="eyebrow">MEDICAMENTOS, SUPLEMENTOS E LEMBRETES</span>
                <h2 id="routine-title">O cuidado cabe na vida real. <em>E não o contrário.</em></h2>
                <p>Crie uma rotina que respeita o seu ritmo. Reúna medicamentos, creatina, whey e os pequenos lembretes que ajudam a transformar intenção em constância.</p>
                <figure className="routine-photo-frame">
                  <img src={rotinaPhoto.url} alt="Paciente brasileiro entre 45 e 50 anos em casa pela manhã segurando e acompanhando sua rotina de cuidados pelo celular" width={1264} height={848} loading="lazy" />
                  <figcaption>No seu ritmo, todos os dias — sem depender de memória ou papéis soltos.</figcaption>
                </figure>
                <blockquote>“A constância fica mais possível quando o cuidado encontra um lugar natural no seu dia.”</blockquote>
              </div>
            </div>
            <div className="protocols-block" data-reveal>
              <div className="editorial-heading compact">
                <div><span className="eyebrow">PROTOCOLOS INJETÁVEIS</span><h2>Da clínica integrada às outras clínicas, <em>nada precisa ficar de fora.</em></h2></div>
                <p>Acompanhe os protocolos realizados com a sua clínica, registre cuidados feitos em outros espaços e conserve cada etapa como parte da mesma história.</p>
              </div>
              <ProtocolPreview />
            </div>
          </div>
        </section>

        <section className="section sharing-section vault-section" aria-labelledby="sharing-title">
          <div className="page-width sharing-layout">
            <div className="feature-copy" data-reveal>
              <span className="eyebrow">O SEU COFRE DE SAÚDE</span>
              <h2 id="sharing-title">Tudo o que é seu, <em>guardado com intenção.</em></h2>
              <p>Exames, laudos, arquivos pessoais, protocolos e registros encontram o seu lugar em um cofre organizado por gavetas. Ao compartilhar, você escolhe as categorias, o momento e com quem cada parte da história faz sentido.</p>
              <div className="sharing-values"><span><Users size={17} /> Família por perto</span><span><Stethoscope size={17} /> Profissionais em contexto</span><span><HeartHandshake size={17} /> Escolhas nas suas mãos</span></div>
            </div>
            <div data-reveal><SharingPreview /></div>
          </div>
        </section>

        <ManagerShowcase portalUrl={PATIENT_AREA_URL} />

        <section id="para-voce" className="section b2c-section" aria-labelledby="b2c-title">
          <div className="page-width">
            <div className="editorial-heading b2c-centered-heading" data-reveal>
              <div>
                <span className="eyebrow">PAXCARE · B2C</span>
                <h2 id="b2c-title">Duas pessoas. Uma história compartilhada <em>com permissão.</em></h2>
              </div>
              <p>B2C significa uma plataforma que atende você diretamente. No PAXCARE, o paciente reúne sua história de saúde e escolhe com quais médicos compartilhá-la.</p>
            </div>
            <div data-reveal>
              <B2cSubdivisionStage active={audience} onSelect={setAudience} />
            </div>
          </div>
        </section>

        <section id="paxmed" className="section paxmed-section" aria-labelledby="paxmed-title">
          <div className="paxmed-watermark" aria-hidden="true">PAXMED</div>
          <div className="page-width paxmed-grid">
            <div className="paxmed-copy" data-reveal>
              <span className="eyebrow">PAXCARE · B2C × PAXMED · B2B</span>
              <h2 id="paxmed-title">PAXCARE para pessoas.<br /><em>PAXMED para clínicas e empresas.</em></h2>
              <p>Dois produtos, papéis complementares: o PAXCARE acompanha o paciente; o PAXMED organiza o trabalho de médicos, clínicas e empresas de saúde.</p>
              <p>Apresente essa visão ao seu profissional e abra uma nova conversa sobre continuidade, contexto e uma relação mais próxima com a sua saúde.</p>
              <div className="paxmed-actions-stack">
                <SharePaxmedInviteButton />
                <Button asChild variant="quiet">
                  <Link to="/medicos"><Stethoscope size={16} /> Abrir Área do Médico · PAXCARE Medical Members <ArrowRight size={15} /></Link>
                </Button>
              </div>
            </div>
            <div className="ecosystem-visual" data-reveal>
              <article className="ecosystem-card care-ecosystem">
                <BrandArtwork compact className="ecosystem-brand" />
                <span>B2C · PARA O PACIENTE</span>
                <ul className="b2c-info-floors">
                  <li><strong>Sua história, com você</strong><p>Prontuário pessoal portátil no celular, inclusive em viagens internacionais.</p></li>
                  <li><strong>Você escolhe com quem compartilhar</strong><p>Convide seu médico, inclusive da rede pública ou do exterior, para consultar o histórico autorizado.</p></li>
                  <li><strong>Acesso individual do médico</strong><p>O profissional convidado acompanha os registros liberados pelo paciente, com identificação por CPF e CRM.</p></li>
                </ul>
              </article>
              <div className="ecosystem-connection"><i /><HeartHandshake size={25} /><i /></div>
              <article className="ecosystem-card med-ecosystem">
                <h3>PAXMED</h3><span>B2B · PARA MÉDICOS E CLÍNICAS</span>
                <ul className="b2c-info-floors">
                  <li><strong>Tecnologia para a operação clínica</strong><p>B2B é uma solução voltada ao trabalho de profissionais e organizações de saúde.</p></li>
                  <li><strong>Ferramentas para o atendimento</strong><p>Prontuário eletrônico, prescrições, protocolos, pedidos, encaminhamentos e atestados.</p></li>
                  <li><strong>Conexão com a história do paciente</strong><p>A rotina clínica se conecta ao PAXCARE mediante autorização do paciente.</p></li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="benefits-band" aria-label="Benefícios da experiência">
          <div className="page-width benefits-grid">
            <article data-reveal><span>01</span><h3>Menos repetição.<br />Mais presença.</h3><p>Sua história pronta para cada nova conversa.</p></article>
            <article data-reveal><span>02</span><h3>Menos ruído.<br />Mais clareza.</h3><p>O essencial visível no momento em que importa.</p></article>
            <article data-reveal><span>03</span><h3>Menos fragmentos.<br />Mais você.</h3><p>Uma experiência que acompanha a sua vida inteira.</p></article>
          </div>
        </section>

        <section id="planos" className="section plans-section" aria-labelledby="plans-title">
          <div className="page-width">
            <div className="section-intro" data-reveal>
              <span className="eyebrow">PAXCARE MEMBERSHIP</span>
              <h2 id="plans-title">Sua história no centro.<br /><em>A experiência no seu ritmo.</em></h2>
              <p>Silver, Gold, Platinum e Diamond. Compare cada detalhe com clareza e escolha a experiência que acompanha o seu momento.</p>
            </div>
            <div data-reveal><MembershipPlans portalUrl={PATIENT_AREA_URL} /></div>
          </div>
        </section>

        <PaxcareCommercialSections />
        <PaxcareFaq />

        <section id="acesso" className="section access-section" aria-labelledby="access-title">
          <div className="access-glow" aria-hidden="true" />
          <div className="page-width access-grid">
            <div className="access-copy" data-reveal>
              <span className="eyebrow">O SEU ESPAÇO. A SUA HISTÓRIA.</span>
              <h2 id="access-title">Um portal para<br /><em>chamar de seu.</em></h2>
              <p>Entre em uma experiência criada para acolher a sua rotina, aproximar quem importa e dar à sua saúde a continuidade que ela merece.</p>
              <ShareSiteButton variant="quiet" />
            </div>
            <div className="portal-frame" data-reveal>
              <div className="portal-frame-line"><BrandArtwork compact /><span>PORTAL DO PACIENTE</span></div>
              <div className="portal-symbol"><img src={symbolComposite.url} alt="PAXCARE" width={934} height={682} /></div>
              <div className="portal-welcome"><span>BEM-VINDO AO SEU ESPAÇO</span><h3>A sua história continua aqui.</h3><p>Uma experiência pessoal, inteira e feita para acompanhar você.</p></div>
              <Button asChild variant="champagne"><a href={PATIENT_AREA_URL}>Entrar na experiência <ArrowUpRight size={16} /></a></Button>
              <div className="relative mt-4 w-full border-t border-primary-foreground/15 pt-2 text-center">
                <Button
                  type="button"
                  variant="quiet"
                  className="max-w-full whitespace-normal"
                  aria-expanded={paxhomeOpen}
                  aria-controls="paxhome-details"
                  onClick={() => setPaxhomeOpen((open) => !open)}
                >
                  <House size={15} aria-hidden="true" />
                  <span>PAXHOME</span>
                </Button>
                <p className="m-0 text-xs text-primary-foreground/80">Uma proposta de cuidado em casa.</p>
                <div id="paxhome-details" hidden={!paxhomeOpen} className="mx-auto mt-3 max-w-xs text-xs leading-relaxed text-primary-foreground/80">
                  Conheça a proposta de cuidados domiciliares em conexão com o ecossistema PAXMED. Este acesso é informativo e não realiza agendamentos.
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-main">
          <div>
            <Brand footer />
            <p>Sua saúde, com você.</p>
            <nav className="footer-resource-links" aria-label="Recursos PAXCARE">
              <span>EXPLORAR O PAXCARE</span>
              <div><a href="#autonomia">Autonomia</a><a href="#demonstracao">Portal</a><a href="#ferramentas">Ferramentas</a><a href="#creditos">Créditos</a><a href="#seguranca">Segurança</a><a href="#faq">Dúvidas</a></div>
            </nav>
          </div>
          <nav className="footer-links" aria-label="Links do rodapé">
            {NAV_LINKS.map((item) =>
              item.internalTo ? (
                <Link key={item.href} to={item.internalTo}>{item.label}</Link>
              ) : (
                <a key={item.href} href={item.href}>{item.label}</a>
              ),
            )}
          </nav>
          <div className="footer-cta"><span>Compartilhe essa visão</span><ShareSiteButton label="Enviar para um familiar" variant="quiet" /></div>
        </div>
        <div className="page-width footer-bottom"><span>© 2026 PAXCARE · Ecossistema PADCON.</span><span className="footer-ecosystem"><BrandArtwork compact /><span>× PAXMED</span></span></div>
      </footer>
    </div>
  );
}

/* Monograma copiado do PAXMED (ParxisMonogram), com as artes PAXCARE. */
function ParxisMonogram() {
  const stageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    let raf = 0;
    let targetX = 0, targetY = 0, curX = 0, curY = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      targetX = ((e.clientX - r.left) / r.width - 0.5) * 2;
      targetY = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const onLeave = () => { targetX = 0; targetY = 0; };
    const tick = () => {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      el.style.setProperty("--mx", curX.toFixed(3));
      el.style.setProperty("--my", curY.toFixed(3));
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerleave", onLeave);
    tick();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  return (
    <div
      ref={stageRef}
      className="parxis-stage relative w-full flex items-center justify-center min-h-[560px] lg:min-h-[640px]"
      role="img"
      aria-label="Símbolo oficial PAXCARE dourado, com o nome PAX Care"
      style={{ ["--parxis-symbol-url" as string]: `url(${heroRx.url})` }}
    >
      <div className="parxis-halo-conic" aria-hidden />
      <div className="parxis-aura parxis-aura-1" aria-hidden />
      <div className="parxis-aura parxis-aura-2" aria-hidden />
      <div className="parxis-ring" aria-hidden />
      <div className="parxis-particles" aria-hidden>
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} style={{ ["--i" as string]: i }} />
        ))}
      </div>
      <div className="parxis-symbol-wrap" aria-hidden>
        <div className="parxis-symbol-tilt">
          <div className="parxis-symbol-levitate">
            <div className="parxis-symbol-img" />
            <div className="parxis-symbol-sheen" aria-hidden />
          </div>
          <div className="parxis-shadow" aria-hidden />
          <div className="parxis-surface" aria-hidden />
        </div>
      </div>
      <div className="parxis-wordmark">
        <PaxterRasterGlow
          facePng={heroWord.url}
          faceCleanPng={heroWord.url}
          width={410}
          tone="dark"
          className="parxis-wordmark-glow"
          alt=""
        />
      </div>
    </div>
  );
}
