import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ManagerShowcase } from "@/components/manager-showcase";
import { DRAFT_PLANS, INSTITUTE_CATEGORIES, PORTAL_TABS, formatDraftPrice } from "@/lib/paxcare-portal";

describe("Manager-derived isolated showcase", () => {
  afterEach(() => vi.restoreAllMocks());

  it("keeps the exact 17 audited portal tabs with explicit classifications", () => {
    expect(PORTAL_TABS).toHaveLength(17);
    expect(PORTAL_TABS.map((tab) => tab.label)).toEqual([
      "Início", "Protocolos", "Agenda", "Documentos", "Upload Exames", "Evolução", "Meu Pulso",
      "Minhas Fotos", "Minha Categoria", "Grupo VIP", "Comunicação", "PAXCARE", "PAXSTORE",
      "PAXHOME", "PAXPRICE", "Premium", "Meu Plano / Conta",
    ]);
    expect(PORTAL_TABS.find((tab) => tab.key === "paxhome")?.classification).toBe("desenvolvimento");
    expect(PORTAL_TABS.find((tab) => tab.key === "comunicacao")?.classification).toBe("clinica");
  });

  it("shows all four draft prices and excess discounts without presenting an offer", () => {
    const { container } = render(<ManagerShowcase />);
    fireEvent.click(screen.getByRole("tab", { name: /Meu Plano \/ Conta/ }));
    for (const plan of DRAFT_PLANS) {
      const card = container.querySelector(`[data-plan="${plan.key}"]`) as HTMLElement;
      expect(card.querySelector(".manager-plan-price strong")?.textContent).toBe(formatDraftPrice(plan.priceCents));
      expect(within(card).getByText(`Desconto sobre excedente em rascunho: ${plan.excessDiscountPct}%.`)).toBeInTheDocument();
    }
    expect(screen.getByText(/não ofertas/i)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /contratar/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /pagamento|pagar/i })).not.toBeInTheDocument();
  });

  it("keeps Instituto Pádua categories independent from PAXCARE plans", () => {
    render(<ManagerShowcase />);
    fireEvent.click(screen.getByRole("tab", { name: /Minha Categoria/ }));
    const panel = screen.getByTestId("institute-category-panel");
    for (const category of INSTITUTE_CATEGORIES) expect(within(panel).getByText(category)).toBeInTheDocument();
    expect(within(panel).getByText("Não é plano PAXCARE.")).toBeInTheDocument();
    expect(within(panel).queryByText("Essencial")).not.toBeInTheDocument();
    expect(within(panel).queryByText("Exclusive")).not.toBeInTheDocument();
  });

  it("creates and revokes a fictitious doctor invitation without network or persistent writes", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const storageSpy = vi.spyOn(Storage.prototype, "setItem");
    render(<ManagerShowcase />);
    fireEvent.click(screen.getByRole("button", { name: /Preencher com dados fictícios/i }));
    fireEvent.click(screen.getByRole("button", { name: /Criar prévia do convite/i }));
    expect(screen.getByText("Médico de Teste")).toBeInTheDocument();
    expect(screen.getByText(/acesso fictício de 30 dias/i)).toBeInTheDocument();
    const inviteCard = screen.getByText("Médico de Teste").closest("article") as HTMLElement;
    fireEvent.click(within(inviteCard).getByRole("button", { name: "Revogar acesso local" }));
    fireEvent.click(within(inviteCard).getByRole("button", { name: "Sim, revogar" }));
    expect(screen.queryByText("Médico de Teste")).not.toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(storageSpy).not.toHaveBeenCalled();
  });

  it("keeps a composed message only in the visible temporary conversation", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    render(<ManagerShowcase />);
    fireEvent.click(screen.getByRole("tab", { name: /^Comunicação/ }));
    fireEvent.click(screen.getByRole("button", { name: /5 Conversa/ }));
    fireEvent.change(screen.getByLabelText("Mensagem de teste"), { target: { value: "Texto fictício para navegação" } });
    fireEvent.click(screen.getByRole("button", { name: "Exibir mensagem de teste" }));
    expect(screen.getByText("Texto fictício para navegação")).toBeInTheDocument();
    expect(screen.getByText("Você · mensagem de teste não enviada")).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("stores only a test file name in memory and never uploads its contents", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    render(<ManagerShowcase />);
    fireEvent.click(screen.getByRole("tab", { name: /Upload Exames/ }));
    const file = new File(["conteúdo fictício"], "exame-teste.pdf", { type: "application/pdf" });
    fireEvent.change(screen.getByLabelText("Arquivo fictício de exame"), { target: { files: [file] } });
    fireEvent.click(screen.getByRole("button", { name: /Adicionar à prévia/i }));
    expect(screen.getByText("exame-teste.pdf")).toBeInTheDocument();
    expect(screen.getByText(/Arquivo de teste · não enviado/i)).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
