import { Link, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  ChevronRight,
  Crown,
  HeartHandshake,
  Menu,
  Stethoscope,
  Users,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Brand, BrandArtwork, SharePaxmedInviteButton } from "@/components/pax-care";
import { AudienceCapsule } from "@/components/b2c-switcher";
import { CircleTiersGrid, DoctorAdhesionPreview, FOUNDER_CHAIRS } from "@/components/doctor-area";
import consultaPhoto from "@/assets/consulta-dr-caio-celular-grafite.png.asset.json";

export const Route = createFileRoute("/medicos")({
  head: () => ({
    meta: [
      { title: "PAXCARE para Médicos | Exames compartilhados pelo paciente" },
      { name: "description", content: "Veja como médicos pessoa física acessam somente os exames e documentos autorizados pelo paciente, com contexto para a consulta e conexão ao PAXMED." },
      { property: "og:title", content: "PAXCARE para Médicos | Acesso individual por convite" },
      { property: "og:description", content: "Uma jornada para médicos PF receberem exames autorizados de diferentes laboratórios, sem confundir acesso pessoal com a plataforma para clínicas." },
      { property: "og:url", content: "https://paxcare.com.br/medicos" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://paxcare.com.br/medicos" }],
  }),
  component: MedicosPage,
});

const PATIENT_AREA_URL = "https://paxmed.com.br/area";
const PAXMED_SITE_URL = "https://paxmed.com.br";

export function MedicosPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div id="inicio" className="site-shell">
      <a href="#conteudo-medico" className="skip-link">Pular para o conteúdo principal</a>
      <header className="site-header">
        <div className="page-width header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Menu principal">
            <Link to="/">PAXCARE</Link>
            <a href="#adesao">Aceitar convite</a>
            <a href="#circulo">Medical Members</a>
            <a href="#hierarquia">Convites</a>
            <a href={PAXMED_SITE_URL} target="_blank" rel="noopener noreferrer">PAXMED</a>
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
            <Link to="/" onClick={() => setMenuOpen(false)}>Voltar ao PAXCARE<ChevronRight size={16} /></Link>
            <a href="#adesao" onClick={() => setMenuOpen(false)}>Aceitar convite<ChevronRight size={16} /></a>
            <a href="#circulo" onClick={() => setMenuOpen(false)}>Medical Members<ChevronRight size={16} /></a>
            <a href="#hierarquia" onClick={() => setMenuOpen(false)}>Convites<ChevronRight size={16} /></a>
            <a href={PAXMED_SITE_URL} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>PAXMED<ChevronRight size={16} /></a>
            <Button asChild variant="champagne"><a href={PATIENT_AREA_URL} onClick={() => setMenuOpen(false)}>Portal do paciente <ArrowUpRight size={15} /></a></Button>
          </nav>
        )}
      </header>

      <main id="conteudo-medico">
        <section className="doctor-hero" aria-labelledby="doctor-hero-title">
          <div className="hero-light" aria-hidden="true" />
          <div className="page-width doctor-hero-inner">
            <div className="doctor-hero-topbar">
              <Link to="/" className="doctor-back-link"><ArrowLeft size={15} /> Voltar à página PAXCARE</Link>
              <AudienceCapsule active="medico" mode="navigate" />
            </div>
            <span className="eyebrow hero-eyebrow"><span /> PAXCARE B2C · CLIENTE MÉDICO (PESSOA FÍSICA)</span>
            <h1 id="doctor-hero-title">Os exames do seu paciente, de todos os laboratórios, <em>na palma da sua mão.</em></h1>
            <p className="doctor-hero-lead">
              Sem pacotes de papel, datas misturadas ou uma sequência de acessos a laboratórios para compreender o histórico compartilhado.
              No PAXCARE, a jornada do médico pessoa física usa identificação por CPF e CRM e respeita as categorias autorizadas pelo paciente. Para clínicas e pessoas jurídicas, a conexão acontece pelo PAXMED.
            </p>
            <div className="doctor-two-ways">
              <article>
                <span>01 · DESCOBERTA PELO PACIENTE</span>
                <h3>Um paciente preparado eleva o nível da consulta.</h3>
                <p>Quando o paciente chega com o PAXCARE, você percebe na hora: quem tem acesso a essa história organizada valoriza o seu tempo e o seu raciocínio clínico.</p>
              </article>
              <article>
                <span>02 · ADESÃO INDIVIDUAL E ACESSO AUTORIZADO</span>
                <h3>Nome, CRM e CPF. Você vê o que foi autorizado.</h3>
                <p>A jornada por convite reúne exames, laudos, rotina e protocolos somente nas categorias liberadas pelo paciente. A identificação e a validação de acesso são realizadas no portal.</p>
              </article>
            </div>
            <figure className="doctor-hero-photo">
              <img src={consultaPhoto.url} alt="Dr. Caio Pádua, sem óculos e de terno grafite com gravata vermelha, e o paciente à mesa de consulta olhando para a mesma tela de celular, com o quadro do camelo dourado sobre fundo vermelho" width={1536} height={1024} />
              <figcaption>
                <span>EXPERIÊNCIA EM CONSULTA</span>
                <strong>Toda a evolução do paciente organizada no seu computador, sem abrir vários portais de laboratórios.</strong>
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="adesao" className="section doctor-adhesion-section" aria-labelledby="adhesion-title">
          <div className="page-width">
            <div className="editorial-heading">
              <div>
                <span className="eyebrow">ADESÃO DO MÉDICO CONVIDADO</span>
                <h2 id="adhesion-title">Aceite o convite e veja os exames <em>liberados para você.</em></h2>
              </div>
              <p>Uma história reunida em uma única tela. Escolha as categorias compartilhadas e acompanhe exames, laudos, rotina e protocolos lado a lado.</p>
            </div>
            <DoctorAdhesionPreview />
          </div>
        </section>

        <section id="circulo" className="section doctor-circle-section" aria-labelledby="circle-title">
          <div className="page-width">
            <div className="editorial-heading">
              <div>
                <span className="eyebrow">PAXCARE MEDICAL MEMBERS</span>
                <h2 id="circle-title">Quem tem acesso não precisa explicar. <em>O padrão aparece na consulta.</em></h2>
              </div>
              <p>Um programa de relacionamento para médicos membros, apresentado com cadeiras numeradas e convites para colegas e pacientes. Regras, disponibilidade e condições de participação dependem de confirmação oficial.</p>
            </div>
            <div className="founder-chairs-grid">
              {FOUNDER_CHAIRS.map((chair) => (
                <article key={chair.seat} className="founder-chair-card">
                  <div className="founder-chair-top"><span>{chair.seat}</span><Crown size={16} /></div>
                  <div className="founder-chair-avatar" aria-hidden="true"><Stethoscope size={28} /></div>
                  <h3>{chair.tier}</h3>
                  <p>{chair.specialty}</p>
                  <small>{chair.status}</small>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="hierarquia" className="section doctor-hierarchy-section" aria-labelledby="hierarchy-title">
          <div className="page-width">
            <div className="editorial-heading">
              <div>
                <span className="eyebrow">REDE EXCLUSIVA POR CONVITE · PAXCARE ↔ PAXMED</span>
                <h2 id="hierarchy-title">Acesso por indicação, <em>relações que fortalecem o cuidado.</em></h2>
              </div>
              <p>O modelo apresenta médicos convidando colegas de confiança e formando uma rede conectada ao PAXCARE e ao PAXMED. Ferramentas, benefícios, descontos e créditos só são considerados oficiais quando publicados no catálogo responsável.</p>
            </div>
            <CircleTiersGrid />
            <div className="doctor-paxmed-bridge">
              <div>
                <span className="eyebrow">PESSOA FÍSICA (PAXCARE) × PESSOA JURÍDICA (PAXMED)</span>
                <h3>PAXMED: a plataforma PJ para clínicas conectada diretamente ao PAXCARE.</h3>
                <p>Enquanto você usa o PAXCARE como médico pessoa física para receber os exames dos pacientes, a sua clínica (PJ) pode adquirir o PAXMED para operar protocolos, anamnese e equipe em continuidade total.</p>
              </div>
              <div className="doctor-bridge-actions">
                <Button asChild variant="champagne">
                  <a href={PAXMED_SITE_URL} target="_blank" rel="noopener noreferrer">Conhecer o site PAXMED <ArrowUpRight size={15} /></a>
                </Button>
                <div className="doctor-bridge-notes">
                  <span><Award size={15} /> Programa Medical Members por convite</span>
                  <span><Users size={15} /> Convites numerados entre médicos</span>
                  <span><HeartHandshake size={15} /> Condições comerciais somente quando confirmadas</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-main">
          <div><Brand footer /><p>Sua saúde, com você.</p></div>
          <nav className="footer-links" aria-label="Links do rodapé">
            <Link to="/">PAXCARE</Link>
            <a href="#adesao">Aceitar convite</a>
            <a href="#circulo">Medical Members</a>
            <a href="#hierarquia">Convites</a>
            <a href={PAXMED_SITE_URL} target="_blank" rel="noopener noreferrer">PAXMED</a>
          </nav>
          <div className="footer-cta"><span>Conecte seu consultório</span><SharePaxmedInviteButton /></div>
        </div>
        <div className="page-width footer-bottom">
          <span>© 2026 PAXCARE · Ecossistema PADCON.</span>
          <span className="footer-ecosystem"><BrandArtwork compact /><span>× PAXMED</span></span>
        </div>
      </footer>
    </div>
  );
}