import { createFileRoute } from "@tanstack/react-router";
import { handleExplainReport } from "@/lib/ai/report-explainer.server";

export const Route = createFileRoute("/api/explain-report")({
  server: {
    handlers: {
      POST: ({ request }) => handleExplainReport(request),
    },
  },
});