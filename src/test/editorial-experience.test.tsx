import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PaxcareFaq } from "@/components/editorial-content";
import { ReportExplainer } from "@/components/report-explainer";

describe("Editorial accessibility and resilient states", () => {
  afterEach(() => vi.restoreAllMocks());

  it("allows progressive disclosure of independent FAQ answers", () => {
    render(<PaxcareFaq />);
    const details = document.querySelectorAll<HTMLDetailsElement>(".faq-item");
    expect(details).toHaveLength(7);
    expect(details[0]?.open).toBe(true);
    const secondSummary = details[1]?.querySelector("summary");
    expect(secondSummary).not.toBeNull();
    fireEvent.click(secondSummary as HTMLElement);
    expect(details[1]?.open).toBe(true);
    expect(details[0]?.open).toBe(true);
  });

  it("does not expose workspace billing instructions to visitors when the explanation service is unavailable", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({
      error: "Os créditos do espaço de trabalho estão esgotados em Settings → Plans & credits.",
    }), { status: 402, headers: { "Content-Type": "application/json" } })));
    render(<ReportExplainer />);
    fireEvent.click(screen.getByRole("button", { name: /Exemplo: Ressonância de coluna/i }));
    fireEvent.click(screen.getByRole("button", { name: /Explicar termos do laudo/i }));
    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent("O serviço de explicação está indisponível neste momento"));
    expect(screen.getByRole("alert")).not.toHaveTextContent("Settings");
    expect(screen.getByRole("alert")).not.toHaveTextContent("créditos do espaço de trabalho");
  });
});
