import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { AccessStatusModal } from "@/components/pax-care";
import { ExamsPreview, RoutinePreview, SpineMriFutureCard } from "@/components/pax-previews";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});

describe("PAX CARE commercial transparency rules", () => {
  it("labels spine MRI report comparison as future vision under study, never as in development, with no automated diagnosis or improvement guarantee", () => {
    render(<SpineMriFutureCard />);

    const badge = screen.getByText(/visão futura · em estudo/i, { selector: ".status-badge" });
    expect(badge.className).toContain("status-estudo");
    expect(screen.queryByText(/em desenvolvimento/i)).not.toBeInTheDocument();
    expect(screen.getByText(/não realiza diagnóstico automático/i)).toBeInTheDocument();
    expect(screen.getByText(/garantia de identificar melhora ou piora/i)).toBeInTheDocument();
  });

  it("marks clinic exams preview as available via PAXMED clinic and illustrative and switches categories", () => {
    render(<ExamsPreview />);

    expect(screen.getByText(/disponível via clínica paxmed/i)).toBeInTheDocument();
    expect(screen.getByText(/valores fictícios — não representa dados reais/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "Metabólico" }));
    expect(screen.getByText("Glicemia em jejum")).toBeInTheDocument();
  });

  it("distinguishes clinic-managed reminders from future user-created creatine and whey entries", () => {
    render(<RoutinePreview />);

    expect(screen.getByText(/lembrete gerido pela clínica paxmed/i)).toBeInTheDocument();
    expect(screen.getByText(/Creatina/i)).toBeInTheDocument();
    expect(screen.getByText(/Whey protein/i)).toBeInTheDocument();
    expect(screen.getByText(/visão futura · em estudo/i)).toBeInTheDocument();
    expect(screen.getByText(/nenhuma ação aqui salva dados/i)).toBeInTheDocument();
  });

  it("keeps patient access pending secure confirmation and states clinic-invite requirement without simulating login", () => {
    render(<AccessStatusModal open={true} onClose={() => {}} />);

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText(/acesso pendente de confirmação/i)).toBeInTheDocument();
    expect(screen.getByText(/convite pela clínica/i)).toBeInTheDocument();
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
  });
});
