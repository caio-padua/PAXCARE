import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowDown,
  Building2,
  CalendarClock,
  Check,
  ChevronRight,
  FileSearch,
  FileStack,
  HeartHandshake,
  Info,
  Menu,
  Stethoscope,
  Users,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AccessStatusModal,
  Brand,
  SharePaxmedInviteButton,
  ShareSiteButton,
  StatusBadge,
  TransparentAccessButton,
} from "@/components/pax-care";
import {
  ExamsPreview,
  InjectablesPreview,
  RoutinePreview,
  SpineMriFutureCard,
} from "@/components/pax-previews";
import symbolComposite from "@/assets/paxcare-symbol-composite.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PAX CARE | Sua história de saúde, com você em qualquer consulta" },
      {
        name: "description",
        content:
          "Conheça a proposta comercial do PAX CARE: exames categorizados, relatórios para consultas, rotina de medicamentos, suplementos e ponte com o ecossistema PAXMED.",
      },
      { property: "og:title", content: "PAX CARE | Sua saúde, com você" },
      {
        property: "og:description",
        content:
          "Acompanhe sua história de saúde para além de uma clínica ou especialidade e conheça a ponte com o ecossistema PAXMED.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV_LINKS = [
  { label: "Jornada", href: "#jornada" },
  { label: "Recursos", href: "#recursos" },
  { label: "Protocolos", href: "#protocolos" },
  { label: "PAXMED", href: "#paxmed" },
  { label: "Acesso", href: "#acesso" },
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [accessOpen, setAccessOpen] = useState(false);

  return (
    <div id="inicio">
      <a href="#conteudo-principal" className="skip-link">
        Pular para o conteúdo principal
      </a>

      <header className="site-header">
        <div className="page-width header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Menu principal">
            {NAV_LINKS.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="header-access">
            <TransparentAccessButton label="Entrar no app" onOpen={() => setAccessOpen(true)} />
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="mobile-menu"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Menu do celular">
            {NAV_LINKS.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
                <ChevronRight size={16} />
              </a>
            ))}
            <TransparentAccessButton
              label="Entrar no aplicativo"
              onOpen={() => {
                setMenuOpen(false);
                setAccessOpen(true);
              }}
            />
          </nav>
        )}
      </header>

      <main id="conteudo-principal">
        <section className="hero" aria-labelledby="hero-title">
          <div className="page-width hero-inner">
            <div className="hero-copy">
              <span className="eyebrow">
                <span className="small-line" /> PÁGINA COMERCIAL · ECOSSISTEMA PAXMED
              </span>
              <h1 id="hero-title">
                Sua história de saúde não deveria ficar espalhada.
                <br className="desktop-break" /> <span>Ela merece caminhar com você.</span>
              </h1>
              <p>
                Hoje, o PAX CARE já funciona como sua área e cofre pessoal dentro do ecossistema PAXMED, mediante convite da clínica. Nossa visão futura é levar essa história ainda mais longe — acompanhando você com autonomia entre diferentes clínicas, especialidades e fases da vida.
              </p>
              <div className="hero-actions">
                <Button asChild variant="care">
                  <a href="#jornada">
                    Descobrir o PAX CARE <ArrowDown size={16} />
                  </a>
                </Button>
                <TransparentAccessButton label="Acesso do paciente" champagne onOpen={() => setAccessOpen(true)} />
              </div>
              <div className="hero-share-row">
                <ShareSiteButton label="Compartilhar com familiares" variant="quiet" />
              </div>
              <div className="hero-notice">
                <Info size={15} />
                <span>
                  Esta é a página comercial informativa do PAX CARE, distinta do ambiente real do paciente. Sinalizamos claramente o que já existe hoje via clínica PAXMED e o que é visão futura em estudo.
                </span>
              </div>
            </div>
            <figure className="hero-symbol">
              <img
                src={symbolComposite.url}
                alt="Símbolo oficial PAX CARE em dourado sobre fundo escuro, com o nome PAXCARE abaixo"
                width={1024}
                height={1110}
                fetchPriority="high"
              />
            </figure>
          </div>
        </section>

        <section id="jornada" className="section journey-section" aria-labelledby="journey-title">
          <div className="page-width">
            <div className="section-intro">
              <span className="eyebrow">A JORNADA REAL DE QUEM CUIDA DE SI</span>
              <h2 id="journey-title">
                Cuidar da saúde cansa quando <span>sua história está em pedaços.</span>
              </h2>
              <p>
                Entre uma consulta e outra, o que mais pesa raramente é falta de vontade — é a dificuldade de juntar tudo o que você já viveu para tomar boas decisões hoje.
              </p>
            </div>
            <div className="pain-grid">
              <article className="pain-card">
                <span className="feature-icon">
                  <FileSearch />
                </span>
                <h3>Exames dispersos</h3>
                <p>
                  PDFs espalhados por portais de diferentes laboratórios, e-mails antigos e pastas no celular que nunca estão à mão na hora da consulta.
                </p>
              </article>
              <article className="pain-card">
                <span className="feature-icon">
                  <CalendarClock />
                </span>
                <h3>Rotinas esquecidas</h3>
                <p>
                  Medicamentos, creatina, whey e horários que se misturam na rotina corrida — dificultando saber o que foi seguido com constância.
                </p>
              </article>
              <article className="pain-card">
                <span className="feature-icon">
                  <Building2 />
                </span>
                <h3>Dados em várias clínicas</h3>
                <p>
                  Cada especialidade guarda apenas uma parte do seu histórico, obrigando você a recontar tudo de memória a cada novo profissional.
                </p>
              </article>
            </div>
            <div className="journey-bridge">
              <HeartHandshake size={22} />
              <p>
                <strong>A proposta do PAX CARE:</strong> devolver continuidade à sua história de saúde, para que ela acompanhe você em qualquer consultório, com mais clareza para você e para quem cuida de você.
              </p>
            </div>
          </div>
        </section>

        <section id="recursos" className="section exams-section" aria-labelledby="resources-title">
          <div className="page-width">
            <div className="feature-layout">
              <div className="feature-copy">
                <StatusBadge kind="disponivel" />
                <h2 id="resources-title">
                  Exames conferidos, PDF de evolução e cofre de arquivos <span>organizados com a sua clínica.</span>
                </h2>
                <p>
                  Na área pessoal dentro do PAXMED, você já conta com ferramentas concretas para acompanhar seus exames e documentos — com transparência sobre o que ainda está em estudo para uso fora das clínicas ativas.
                </p>
                <ul className="check-list">
                  <li>
                    <Check />
                    <span>
                      <strong>Disponível hoje via clínica PAXMED:</strong> histórico de exames laboratoriais conferidos da clínica, PDF de evolução, envio de exames, documentos da clínica e cofre para arquivos.
                    </span>
                  </li>
                  <li>
                    <Check />
                    <span>
                      <strong>Compartilhamento com controle (disponível com clínicas ativas):</strong> compartilhe por categoria com clínicas ativas no ecossistema e revogue quando desejar.
                    </span>
                  </li>
                  <li>
                    <Check />
                    <span>
                      <strong>Visão futura (em estudo):</strong> compartilhamento amplo com médicos avulsos fora do PAXMED e uso totalmente independente de clínica.
                    </span>
                  </li>
                </ul>
              </div>
              <ExamsPreview />
            </div>
            <SpineMriFutureCard />
          </div>
        </section>

        <section id="protocolos" className="section reminders-section" aria-labelledby="protocols-title">
          <div className="page-width">
            <div className="feature-layout">
              <RoutinePreview />
              <div className="feature-copy">
                <StatusBadge kind="futuro" />
                <h2 id="protocols-title">
                  Rotina de cuidado: <span>o que já existe na clínica e o que está em estudo para você.</span>
                </h2>
                <p>
                  Hoje, sua área vinculada à clínica PAXMED já reúne agenda, protocolos, registros e lembretes geridos pela equipe que acompanha você. A autonomia para criar sua própria rotina está em estudo.
                </p>
                <ul className="check-list">
                  <li>
                    <Check />
                    <span>
                      <strong>Disponível hoje via clínica PAXMED:</strong> agenda, protocolos, registros ligados à clínica e lembretes geridos pela própria clínica.
                    </span>
                  </li>
                  <li>
                    <Check />
                    <span>
                      <strong>Visão futura (em estudo):</strong> cadastro próprio de medicamentos e suplementos (como creatina e whey protein) e lembretes criados pelo próprio usuário.
                    </span>
                  </li>
                  <li>
                    <Check />
                    <span>
                      <strong>Protocolos externos (visão futura · em estudo):</strong> cadastrar protocolos injetáveis de outras clínicas e consolidar múltiplas clínicas de forma autônoma.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="injectables-block">
              <div className="injectables-intro">
                <span className="eyebrow">PROTOCOLOS E ACOMPANHAMENTO · HOJE E VISÃO FUTURA</span>
                <h3>O que você já acompanha com sua clínica PAXMED e para onde estamos evoluindo.</h3>
              </div>
              <InjectablesPreview />
            </div>
          </div>
        </section>

        <section id="paxmed" className="section paxmed-section" aria-labelledby="paxmed-title">
          <div className="page-width paxmed-grid">
            <div className="paxmed-copy">
              <span className="eyebrow">A PONTE COM O ECOSSISTEMA PAXMED</span>
              <h2 id="paxmed-title">
                PAX CARE para você. <span>PAXMED para clínicas e médicos.</span>
              </h2>
              <p>
                O <strong>PAXMED</strong> é a plataforma voltada para médicos e clínicas. Hoje, o <strong>PAX CARE</strong> opera como a área e o cofre pessoal do paciente dentro do PAXMED, mediante convite da clínica.
              </p>
              <p>
                Nossa visão futura é expandir o PAX CARE para um cuidado ainda mais autônomo entre diferentes clínicas e especialistas. Enquanto isso, você já pode apresentar o PAXMED ao seu médico ou clínica de confiança.
              </p>
              <SharePaxmedInviteButton />
            </div>
            <div className="paxmed-cards">
              <article className="ecosystem-card">
                <span className="feature-icon">
                  <FileStack />
                </span>
                <h3>PAX CARE · Para você</h3>
                <p>
                  Hoje disponível como área/cofre pessoal vinculada à clínica PAXMED (por convite). A independência B2C e o compartilhamento amplo com médicos avulsos estão em estudo.
                </p>
              </article>
              <article className="ecosystem-card ecosystem-card-dark">
                <span className="feature-icon">
                  <Stethoscope />
                </span>
                <h3>PAXMED · Para clínicas e médicos</h3>
                <p>
                  A plataforma profissional que conecta exames conferidos, documentos, protocolos, agenda e lembretes geridos pela equipe médica à área do paciente.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="acesso" className="section access-section" aria-labelledby="access-title">
          <div className="page-width">
            <div className="section-intro">
              <span className="eyebrow">TRANSPARÊNCIA ANTES DE TUDO</span>
              <h2 id="access-title">
                Como o acesso está sendo preparado — <span>sem promessas inventadas.</span>
              </h2>
              <p>
                Preferimos ser claros em cada detalhe: valores, condições comerciais e o endereço oficial de entrada no aplicativo serão exibidos aqui assim que confirmados.
              </p>
            </div>

            <div className="plans-grid">
              <article className="plan-card">
                <span className="eyebrow">MODELO ATUAL · MEDIANTE CONVITE</span>
                <h3>Acesso via clínica PAXMED</h3>
                <p>
                  O cadastramento atual do paciente depende de convite enviado por uma clínica que utiliza o PAXMED. O link direto de entrada está pendente de confirmação de conexão segura.
                </p>
                <div className="plan-action">
                  <TransparentAccessButton label="Ver situação do acesso" onOpen={() => setAccessOpen(true)} />
                </div>
              </article>
              <article className="plan-card personal-plan">
                <span className="eyebrow">VISÃO FUTURA · EM ESTUDO</span>
                <h3>Uso B2C independente</h3>
                <p>
                  Cadastro autônomo, assinatura independente, valores e aplicativo nas lojas ainda não existem no produto atual e permanecem em estudo.
                </p>
                <div className="plan-action">
                  <TransparentAccessButton label="Entender o status atual" champagne onOpen={() => setAccessOpen(true)} />
                </div>
              </article>
            </div>

            <div className="family-band">
              <div className="family-copy">
                <span className="eyebrow">
                  <Users size={13} /> COMPARTILHE COM QUEM VOCÊ CUIDA
                </span>
                <h3>Conhece um familiar que também guarda exames em vários lugares?</h3>
                <p>
                  Envie esta página para pais, filhos ou pessoas próximas para conhecerem a proposta do PAX CARE e acompanharem as novidades.
                </p>
              </div>
              <ShareSiteButton label="Compartilhar o site com familiares" variant="champagne" />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width">
          <div className="footer-main">
            <div>
              <Brand footer />
              <p>
                Página comercial informativa do PAX CARE, distinta do aplicativo real do paciente.
              </p>
            </div>
            <div className="footer-links">
              {NAV_LINKS.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </div>
            <div className="footer-access">
              <span>Acesso ao aplicativo</span>
              <button type="button" className="footer-access-btn" onClick={() => setAccessOpen(true)}>
                Endereço em confirmação — ver detalhes
              </button>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 PAX CARE. Ecossistema PAXMED / PADCON.</span>
            <span>Conteúdo comercial ilustrativo · recursos marcados conforme status real.</span>
          </div>
        </div>
      </footer>

      <AccessStatusModal open={accessOpen} onClose={() => setAccessOpen(false)} />
    </div>
  );
}
