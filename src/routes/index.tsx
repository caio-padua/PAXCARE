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
                O PAX CARE foi pensado para acompanhar você para além de uma única clínica ou especialidade — ajudando a reunir exames, rotinas e registros para apresentar sua história com clareza a qualquer profissional.
              </p>
              <div className="hero-actions">
                <Button asChild variant="care">
                  <a href="#jornada">
                    Descobrir o PAX CARE <ArrowDown size={16} />
                  </a>
                </Button>
                <TransparentAccessButton label="Entrar no aplicativo" champagne onOpen={() => setAccessOpen(true)} />
              </div>
              <div className="hero-share-row">
                <ShareSiteButton label="Compartilhar com familiares" variant="quiet" />
              </div>
              <div className="hero-notice">
                <Info size={15} />
                <span>
                  Esta é a página comercial informativa do PAX CARE, distinta do aplicativo real. Os exemplos abaixo são ilustrativos de recursos planejados ou em desenvolvimento.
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
                <StatusBadge kind="planejado" />
                <h2 id="resources-title">
                  Exames categorizados, relatórios e arquivos <span>prontos para qualquer consulta.</span>
                </h2>
                <p>
                  A visão do PAX CARE é reunir seus exames em categorias claras e comparativos por data, facilitando conversar com qualquer médico ou especialista sobre a sua trajetória.
                </p>
                <ul className="check-list">
                  <li>
                    <Check />
                    <span>
                      <strong>Exames categorizados e comparativos (planejado):</strong> visualize resultados organizados por grupo e ao longo do tempo.
                    </span>
                  </li>
                  <li>
                    <Check />
                    <span>
                      <strong>Relatórios para consultas (planejado):</strong> leve um resumo claro da sua história para novos profissionais.
                    </span>
                  </li>
                  <li>
                    <Check />
                    <span>
                      <strong>Arquivos de saúde (planejado):</strong> mantenha laudos, receitas e documentos reunidos em um só lugar.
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
                <StatusBadge kind="planejado" />
                <h2 id="protocols-title">
                  Sua rotina de cuidado, <span>do suplemento diário aos protocolos injetáveis.</span>
                </h2>
                <p>
                  Cuidar de si acontece nos detalhes de cada dia. O PAX CARE prevê um espaço único para registrar o que faz parte da sua rotina — mesmo quando prescrito fora de uma única clínica.
                </p>
                <ul className="check-list">
                  <li>
                    <Check />
                    <span>
                      <strong>Medicamentos e suplementos (planejado):</strong> cadastre itens do dia a dia, como creatina, whey protein e medicamentos contínuos.
                    </span>
                  </li>
                  <li>
                    <Check />
                    <span>
                      <strong>Lembretes de rotina (planejado):</strong> acompanhamento simples para lembrar horários e registrar sua constância.
                    </span>
                  </li>
                  <li>
                    <Check />
                    <span>
                      <strong>Protocolos injetáveis (planejado):</strong> reúna tanto protocolos acompanhados em clínica integrada quanto aplicações cadastradas por você em outras clínicas.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="injectables-block">
              <div className="injectables-intro">
                <span className="eyebrow">PROTOCOLOS INJETÁVEIS · VISÃO UNIFICADA</span>
                <h3>Na clínica integrada ou em outras clínicas, o histórico continua sendo seu.</h3>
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
                O <strong>PAXMED</strong> é a plataforma voltada para médicos e clínicas. O <strong>PAX CARE</strong> nasce dentro desse mesmo ecossistema para dar voz e continuidade ao lado de quem mais importa: você.
              </p>
              <p>
                Mesmo que seu médico ainda não utilize o PAXMED, a proposta do PAX CARE é permitir que você organize e apresente sua história de saúde a qualquer profissional. E, se quiser, você pode apresentar o PAXMED à sua clínica ou ao seu médico de confiança.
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
                  Sua história pessoal de saúde para levar entre consultas, especialidades e momentos da vida — sem ficar preso a uma única clínica.
                </p>
              </article>
              <article className="ecosystem-card ecosystem-card-dark">
                <span className="feature-icon">
                  <Stethoscope />
                </span>
                <h3>PAXMED · Para clínicas e médicos</h3>
                <p>
                  A plataforma profissional do ecossistema. A ponte entre clínica e paciente está planejada para dar mais continuidade ao acompanhamento quando confirmada.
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
                <span className="eyebrow">CONDIÇÕES EM DEFINIÇÃO</span>
                <h3>Acompanhamento com clínica PAXMED</h3>
                <p>
                  Para pacientes acompanhados por profissionais que utilizam o PAXMED, conforme recursos e condições comerciais a serem confirmados.
                </p>
                <div className="plan-action">
                  <TransparentAccessButton label="Ver situação do acesso" onOpen={() => setAccessOpen(true)} />
                </div>
              </article>
              <article className="plan-card personal-plan">
                <span className="eyebrow">PLANOS EM DEFINIÇÃO</span>
                <h3>Uso pessoal independente</h3>
                <p>
                  Para quem deseja manter sua história de saúde organizada por conta própria, com qualquer médico ou laboratório. Valores ainda não divulgados.
                </p>
                <div className="plan-action">
                  <TransparentAccessButton label="Entrar no aplicativo" champagne onOpen={() => setAccessOpen(true)} />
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
