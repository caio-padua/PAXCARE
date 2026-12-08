import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MembershipPlans } from "@/components/membership-plans";
import { MEMBERSHIP_FEATURES, PAXCARE_PLANS, formatPlanPrice } from "@/lib/paxcare-portal";

describe("PAXCARE Membership", () => {
  afterEach(() => vi.restoreAllMocks());

  it("uses exactly the four new main plan names in commercial order", () => {
    expect(PAXCARE_PLANS.map((plan) => plan.name)).toEqual(["Silver", "Gold", "Platinum", "Diamond"]);
  });

  it.each([
    ["silver", "Silver", 990],
    ["gold", "Gold", 1990],
    ["platinum", "Platinum", 3990],
    ["diamond", "Diamond", 7990],
  ] as const)("presents the approved monthly price for %s", (key, _name, priceCents) => {
    render(<MembershipPlans portalUrl="https://paxmed.com.br/area" />);
    const card = screen.getByTestId(`commercial-plan-${key}`);
    expect(card.querySelector(".membership-price strong")?.textContent).toBe(formatPlanPrice(priceCents));
    expect(within(card).getByText("por mês")).toBeInTheDocument();
  });

  it("keeps every feature on one comparable row across all four plans", () => {
    const { container } = render(<MembershipPlans portalUrl="https://paxmed.com.br/area" />);
    expect(MEMBERSHIP_FEATURES).toHaveLength(8);
    for (const feature of MEMBERSHIP_FEATURES) {
      const row = container.querySelector(`tr[data-feature="${feature.key}"]`);
      expect(row?.querySelectorAll("th, td")).toHaveLength(5);
    }
    const communication = container.querySelector('tr[data-feature="comunicacao"]');
    expect(communication?.querySelectorAll("td")[0]?.textContent).toContain("Não incluído");
    expect(communication?.querySelectorAll("td")[3]?.textContent).toContain("Incluído");
  });

  it("changes only the visual selection and preserves the portal destination without network or storage", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const storageSpy = vi.spyOn(Storage.prototype, "setItem");
    render(<MembershipPlans portalUrl="https://paxmed.com.br/area" />);

    const gold = screen.getByRole("button", { name: "Gold selecionado" });
    const diamond = screen.getByRole("button", { name: "Selecionar Diamond para destacar" });
    expect(gold).toHaveAttribute("aria-pressed", "true");
    expect(diamond).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(diamond);
    expect(screen.getByRole("button", { name: "Diamond selecionado" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByTestId("commercial-plan-diamond")).toHaveAttribute("data-selected", "true");
    expect(screen.getByTestId("commercial-plan-gold")).toHaveAttribute("data-selected", "false");
    expect(screen.getByRole("link", { name: "Conhecer Diamond" })).toHaveAttribute("href", "https://paxmed.com.br/area");
    expect(screen.queryByRole("button", { name: /contratar|pagar|pagamento/i })).not.toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(storageSpy).not.toHaveBeenCalled();
  });
});
