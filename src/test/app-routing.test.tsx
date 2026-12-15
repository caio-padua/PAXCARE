import { QueryClient } from "@tanstack/react-query";
import { RouterProvider, createMemoryHistory, createRouter, rootRouteId } from "@tanstack/react-router";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { Index } from "@/routes/index";
import { ExamsPreview, MriPreview, RoutinePreview, SharingPreview } from "@/components/pax-previews";
import { DoctorAdhesionPreview, validateDoctorAdhesion } from "@/components/doctor-area";
import { ReportExplainer } from "@/components/report-explainer";
import { validateReportText } from "@/lib/report-explainer";

async function renderRoute(initialPath: "/" | "/medicos" = "/") {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [initialPath] }),
    context: { queryClient: new QueryClient() },
  });
  await router.load();
  return render(<RouterProvider router={router} />);
}

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes("/");
    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches the dedicated doctor area route /medicos", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes("/medicos");
    expect(matches.at(-1)?.routeId).toBe("/medicos");
  });
});

describe("PAXCARE private concept presentation", () => {
  it("shows the four approved monthly prices without pending-access modals", async () => {
    const { container } = await renderRoute("/");
    expect(screen.queryByText(/acesso pendente/i)).not.toBeInTheDocument();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    const currentPlans = container.querySelector("#planos") as HTMLElement;
    for (const [key, price] of [["silver", "R$ 9,90"], ["gold", "R$ 19,90"], ["platinum", "R$ 39,90"], ["diamond", "R$ 79,90"]] as const) {
      const card = within(currentPlans).getByTestId(`commercial-plan-${key}`);
      expect(within(card).getByText(price)).toBeInTheDocument();
      expect(within(card).getByText("por mês")).toBeInTheDocument();
    }
    expect(within(currentPlans).getByRole("heading", { name: "Silver" })).toBeInTheDocument();
    expect(within(currentPlans).getByRole("heading", { name: "Gold" })).toBeInTheDocument();
    expect(within(currentPlans).queryByText("Essencial")).not.toBeInTheDocument();
    expect(within(currentPlans).queryByText("Exclusive")).not.toBeInTheDocument();
  });

  it("switches exam categories and opens the consultation PDF presentation", () => {
    render(<ExamsPreview />);
    fireEvent.click(screen.getByRole("tab", { name: "Metabólico" }));
    expect(screen.getByText("Glicemia em jejum")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /PDF de evolução/i }));
    expect(screen.getByRole("heading", { name: /pronta para entrar na conversa/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Voltar ao histórico/i }));
    expect(screen.getByText("Glicemia em jejum")).toBeInTheDocument();
  });

  it("includes creatine and whey and marks routine interactions locally", () => {
    render(<RoutinePreview />);
    expect(screen.getByText(/Creatina · 5 g/i)).toBeInTheDocument();
    expect(screen.getByText(/Whey protein · 1 dose/i)).toBeInTheDocument();
    const creatine = screen.getByRole("button", { name: /Creatina · 5 g/i });
    fireEvent.click(creatine);
    expect(creatine).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(/1 de 3 lembretes/i)).toBeInTheDocument();
  });

  it("compares MRI reports and prepares their presentation for the doctor without automated diagnosis claims", () => {
    render(<MriPreview />);
    expect(screen.getByText("Laudo · Fevereiro")).toBeInTheDocument();
    expect(screen.getByText("Laudo · Agosto")).toBeInTheDocument();
    expect(screen.queryByText(/diagnóstico automático|melhora ou piora/i)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Preparar para a consulta/i }));
    const presentation = screen.getByText(/APRESENTAÇÃO PARA O MÉDICO/i).parentElement;
    expect(presentation).not.toBeNull();
    expect(within(presentation as HTMLElement).getByText(/Dois momentos/i)).toBeInTheDocument();
  });

  it("opens each vault drawer without losing the selected sharing state", () => {
    render(<SharingPreview />);
    const exams = screen.getByRole("tab", { name: /Exames e laudos/i });
    const files = screen.getByRole("tab", { name: /Arquivos pessoais/i });
    expect(exams).toHaveAttribute("aria-selected", "true");
    fireEvent.click(files);
    expect(files).toHaveAttribute("aria-selected", "true");
    expect(exams).toHaveAttribute("aria-selected", "false");
    expect(screen.getByRole("button", { name: "Exames" })).toHaveAttribute("aria-pressed", "true");
  });

  it("uses portal navigation instead of simulating authentication", async () => {
    const { container } = await renderRoute("/");
    const hero = container.querySelector(".hero") as HTMLElement;
    expect(within(hero).queryByLabelText(/e-mail|senha|cpf/i)).not.toBeInTheDocument();
    const entry = screen.getByRole("link", { name: /Entrar na experiência/i });
    expect(entry).toHaveAttribute("href", "https://paxmed.com.br/area");
  });

  it("keeps the PAXHOME preview local without network requests or persistent writes", async () => {
    const { container } = await renderRoute("/");
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const storageSpy = vi.spyOn(Storage.prototype, "setItem");
    try {
      const access = screen.getByRole("button", { name: "PAXHOME" });
      const details = document.getElementById("paxhome-details");
      expect(details).not.toBeNull();
      expect(details).not.toBeVisible();
      const locationBefore = window.location.href;
      fireEvent.click(access);
      expect(access).toHaveAttribute("aria-expanded", "true");
      expect(details).toBeVisible();
      expect(container.querySelectorAll('a[href*="paxhome"]')).toHaveLength(0);
      expect(window.location.href).toBe(locationBefore);
      expect(fetchSpy).not.toHaveBeenCalled();
      expect(storageSpy).not.toHaveBeenCalled();
      fireEvent.click(access);
      expect(details).not.toBeVisible();
    } finally {
      fetchSpy.mockRestore();
      storageSpy.mockRestore();
    }
  });

  it("sends every patient-access call to action to the patient area and the PAXMED menu item to the PAXMED site in a new tab", async () => {
    const { container } = await renderRoute("/");
    const area = "https://paxmed.com.br/area";
    const site = "https://paxmed.com.br";

    for (const name of [/Portal do paciente/i, /Explorar o portal/i, /Conhecer Silver/i, /Conhecer Gold/i]) {
      expect(screen.getByRole("link", { name })).toHaveAttribute("href", area);
    }
    expect(screen.getByRole("link", { name: /Conhecer o PAXCARE/i })).toHaveAttribute("href", "#visao");
    expect(container.querySelectorAll('a[href="#acesso"]')).toHaveLength(0);

    const headerNav = within(container.querySelector(".desktop-nav") as HTMLElement);
    const headerPaxmed = headerNav.getByRole("link", { name: "PAXMED" });
    expect(headerPaxmed).toHaveAttribute("href", site);
    expect(headerPaxmed).toHaveAttribute("target", "_blank");
    expect(headerPaxmed).toHaveAttribute("rel", "noopener noreferrer");

    fireEvent.click(screen.getByRole("button", { name: "Abrir menu" }));
    const mobileNav = within(screen.getByRole("navigation", { name: "Menu do celular" }));
    expect(mobileNav.getByRole("link", { name: /Portal do paciente/i })).toHaveAttribute("href", area);
    const mobilePaxmed = mobileNav.getByRole("link", { name: "PAXMED" });
    expect(mobilePaxmed).toHaveAttribute("href", site);
    expect(mobilePaxmed).toHaveAttribute("target", "_blank");

    const footerNav = within(container.querySelector(".site-footer") as HTMLElement);
    expect(footerNav.getByRole("link", { name: "PAXMED" })).toHaveAttribute("href", "#paxmed");
  });

  it("applies the glass medallion with trace-flash only to the header and footer brand lockups, keeping the original floating hero symbol", async () => {
    const { container } = await renderRoute("/");
    expect(container.querySelectorAll(".pax-medallion")).toHaveLength(2);
    expect(container.querySelector(".site-header .pax-medallion")).not.toBeNull();
    expect(container.querySelector(".site-footer .pax-medallion")).not.toBeNull();
    expect(container.querySelectorAll(".site-header .tf-flash").length).toBeGreaterThan(0);
    expect(container.querySelectorAll(".site-footer .tf-flash").length).toBeGreaterThan(0);
    expect(container.querySelector(".hero-symbol .pax-medallion")).toBeNull();
    const heroPhoto = container.querySelector(".editorial-photo-primary img") as HTMLImageElement;
    expect(heroPhoto).not.toBeNull();
    expect(heroPhoto.getAttribute("src")).toContain("consulta-dr-caio-terno-cinza-celular.png");
    expect(container.querySelector(".hero-symbol-stage .parxis-symbol-img")).not.toBeNull();
    const heroLettering = container.querySelector(".hero-symbol-stage .parxis-wordmark-glow img") as HTMLImageElement;
    expect(heroLettering).not.toBeNull();
    expect(heroLettering.getAttribute("src")).toContain("paxcare-logo-ouro-do-simbolo.png");
    expect(Index).toBeDefined();
  });

  it("links to the dedicated Doctor Area from the main page without losing patient CTAs", async () => {
    const { container } = await renderRoute("/");
    const doctorLinks = screen.getAllByRole("link", { name: /Área do Médico/i });
    expect(doctorLinks.length).toBeGreaterThanOrEqual(2);
    expect(doctorLinks[0]).toHaveAttribute("href", "/medicos");
    expect(screen.getAllByText(/PAXCARE Medical Members/i).length).toBeGreaterThanOrEqual(2);
    expect(screen.queryByText(/Médicos Renomados/i)).toBeNull();
    expect(screen.getByAltText(/Dr\. Caio Pádua, sem óculos e de terno cinza/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Mão segurando o celular/i)).toBeInTheDocument();

    const visionSection = container.querySelector("#visao") as HTMLElement;
    expect(within(visionSection).queryByRole("link", { name: /Área do Médico/i })).toBeNull();
  });

  it("switches between the patient and doctor profiles while preserving their destinations", async () => {
    const { container } = await renderRoute("/");
    const b2cSection = container.querySelector("#para-voce") as HTMLElement;
    expect(b2cSection).not.toBeNull();

    const doctorTab = within(b2cSection).getByRole("tab", { name: /^Cliente Médico$/i });
    fireEvent.click(doctorTab);
    expect(doctorTab).toHaveAttribute("aria-selected", "true");
    expect(within(b2cSection).getByRole("link", { name: /Entrar na Área do Médico/i })).toHaveAttribute("href", "/medicos");

    const patientTab = within(b2cSection).getByRole("tab", { name: /Cliente Paciente/i });
    fireEvent.click(patientTab);
    expect(patientTab).toHaveAttribute("aria-selected", "true");
    expect(within(b2cSection).getByRole("link", { name: /Entrar como paciente/i })).toHaveAttribute("href", "https://paxmed.com.br/area");
  });

  it("uses PAXCARE Medical Members on the /medicos page without the old phrase", async () => {
    await renderRoute("/medicos");
    expect(screen.getByText(/^PAXCARE MEDICAL MEMBERS$/i)).toBeInTheDocument();
    expect(screen.queryByText(/Médicos Renomados/i)).toBeNull();
    expect(screen.getByRole("link", { name: /Cliente Paciente/i })).toHaveAttribute("href", "/");
  });
});

describe("Doctor area preview", () => {
  it("validates Name, CRM, and CPF before confirming adhesion", () => {
    expect(validateDoctorAdhesion({ name: "Ana", crm: "141444-SP", cpf: "32165498709" }).ok).toBe(false);
    expect(validateDoctorAdhesion({ name: "Dra. Ana Paula", crm: "abc", cpf: "32165498709" }).ok).toBe(false);
    expect(validateDoctorAdhesion({ name: "Dra. Ana Paula", crm: "141444-SP", cpf: "111.111.111-11" }).ok).toBe(false);
    expect(validateDoctorAdhesion({ name: "Dra. Ana Paula", crm: "141444-SP", cpf: "321.654.987-09" }).ok).toBe(true);
  });

  it("confirms doctor adhesion and reflects patient permission toggles live", () => {
    render(<DoctorAdhesionPreview />);
    fireEvent.click(screen.getByRole("button", { name: /Preencher exemplo/i }));
    fireEvent.click(screen.getByRole("button", { name: /Ver exames do convite/i }));
    expect(screen.getByText(/Bem-vindo\(a\), Dr\. Henrique Almeida/i)).toBeInTheDocument();
    expect(screen.getByText(/Vitamina D \(25-OH\)/i)).toBeInTheDocument();

    const examsSwitch = screen.getByRole("switch", { name: /Exames de múltiplos laboratórios/i });
    expect(examsSwitch).toHaveAttribute("aria-checked", "true");
    fireEvent.click(examsSwitch);
    expect(examsSwitch).toHaveAttribute("aria-checked", "false");
    expect(screen.getByText(/Exames laboratoriais ocultos pelo paciente/i)).toBeInTheDocument();
  });

  it("keeps identity entry and category changes local without sending or persisting data", () => {
    render(<DoctorAdhesionPreview />);
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const storageSpy = vi.spyOn(Storage.prototype, "setItem");
    try {
      fireEvent.click(screen.getByRole("button", { name: /Preencher exemplo/i }));
      fireEvent.click(screen.getByRole("button", { name: /Ver exames do convite/i }));
      fireEvent.click(screen.getByRole("switch", { name: /Protocolos injetáveis/i }));
      expect(screen.getByRole("switch", { name: /Protocolos injetáveis/i })).toHaveAttribute("aria-checked", "true");
      expect(fetchSpy).not.toHaveBeenCalled();
      expect(storageSpy).not.toHaveBeenCalled();
    } finally {
      fetchSpy.mockRestore();
      storageSpy.mockRestore();
    }
  });
});

describe("Report explainer", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("rejects empty or too-short report text before sending", () => {
    expect(validateReportText("   ").ok).toBe(false);
    expect(validateReportText("Laudo curto").ok).toBe(false);
    expect(validateReportText("Protrusão discal em L5-S1 sem compressão radicular.").ok).toBe(true);
  });

  it("renders explained terms and suggested doctor questions from the server response", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({
            explanation: {
              summary: "O exame avalia a região lombar e descreve desgaste leve nos discos.",
              terms: [
                { term: "Protrusão discal", explanation: "Pequeno abaulamento do disco entre duas vértebras." },
              ],
              questions: ["Esse achado explica os sintomas que estou sentindo?"],
            },
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        ),
      ),
    );

    render(<ReportExplainer />);
    fireEvent.click(screen.getByRole("button", { name: /Exemplo: Ressonância de coluna/i }));
    fireEvent.click(screen.getByRole("button", { name: /Explicar termos do laudo/i }));

    await waitFor(() => {
      expect(screen.getByText(/O exame avalia a região lombar/i)).toBeInTheDocument();
    });
    expect(screen.getByText("Protrusão discal")).toBeInTheDocument();
    expect(screen.getByText(/Esse achado explica os sintomas/i)).toBeInTheDocument();
  });
});
