import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CorporatePanel } from "@/components/triple-c";
import { secureCorporateUrl } from "@/lib/corporate-access";

describe("Corporate integration boundaries", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("keeps access unconfigured without inventing a destination", () => {
    expect(secureCorporateUrl(undefined)).toBeNull();
    expect(secureCorporateUrl("")).toBeNull();
  });

  it("allows only HTTPS destinations without embedded credentials", () => {
    expect(secureCorporateUrl("https://example.com/corporate")).toBe("https://example.com/corporate");
    expect(secureCorporateUrl("http://example.com")).toBeNull();
    expect(secureCorporateUrl("javascript:alert(1)")).toBeNull();
    expect(secureCorporateUrl("https://user:password@example.com")).toBeNull();
  });

  it("never accepts or submits credentials or stores a local session", () => {
    vi.stubEnv("VITE_PAXCARE_CORPORATE_URL", "");
    vi.stubEnv("VITE_PAXCARE_CORPORATE_RECOVERY_URL", "");
    render(<CorporatePanel />);
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const storageSpy = vi.spyOn(Storage.prototype, "setItem");
    try {
      expect(screen.getByLabelText("Identificação do usuário")).toBeDisabled();
      expect(screen.getByLabelText("Senha")).toBeDisabled();
      const access = screen.getByRole("button", { name: "Acesso seguro" });
      expect(access).toBeDisabled();
      expect(screen.getByRole("button", { name: "Recuperar acesso" })).toBeDisabled();
      fireEvent.click(access);
      expect(fetchSpy).not.toHaveBeenCalled();
      expect(storageSpy).not.toHaveBeenCalled();
    } finally { fetchSpy.mockRestore(); storageSpy.mockRestore(); }
  });

  it("uses configured external access without enabling local credential collection", () => {
    vi.stubEnv("VITE_PAXCARE_CORPORATE_URL", "https://example.com/corporate");
    vi.stubEnv("VITE_PAXCARE_CORPORATE_RECOVERY_URL", "https://example.com/recover");
    render(<CorporatePanel />);
    expect(screen.getByRole("link", { name: /Acesso seguro/ })).toHaveAttribute("href", "https://example.com/corporate");
    expect(screen.getByRole("link", { name: /Recuperar acesso/ })).toHaveAttribute("href", "https://example.com/recover");
    expect(screen.getByLabelText("Senha")).toBeDisabled();
  });
});