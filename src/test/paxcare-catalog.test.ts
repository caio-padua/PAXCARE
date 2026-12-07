import { describe, expect, it, vi } from "vitest";
import { publicCatalogEndpoint, readPublicPaxcareCatalog } from "@/lib/paxcare-catalog";

describe("Future public Corporate catalog", () => {
  it("stays unconfigured until a public HTTPS endpoint is provided", () => {
    expect(publicCatalogEndpoint(undefined)).toBeNull();
    expect(publicCatalogEndpoint("")).toBeNull();
    expect(publicCatalogEndpoint("http://example.com/catalog")).toBeNull();
    expect(publicCatalogEndpoint("https://user:password@example.com/catalog")).toBeNull();
  });

  it("rejects the authenticated patient route as a public catalog source", () => {
    expect(publicCatalogEndpoint("https://paxmed.com.br/api/area-paciente/paxcare/planos")).toBeNull();
    expect(publicCatalogEndpoint("https://example.com/api/public/paxcare/catalog")).toBe("https://example.com/api/public/paxcare/catalog");
  });

  it("uses a credential-free GET and accepts null commercial values", async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response(JSON.stringify({
      planos: [{
        id: 1,
        nome: "Integral",
        descricao: null,
        gratuito: false,
        precoCentavos: null,
        periodicidade: null,
        franquiaQtd: null,
        franquiaUnidade: null,
        franquiaPeriodo: null,
        precoExcedenteCentavos: null,
        descontoExcedentePct: null,
        beneficios: [],
      }],
    }), { status: 200, headers: { "Content-Type": "application/json" } }));
    const catalog = await readPublicPaxcareCatalog("https://example.com/api/public/paxcare/catalog", fetcher);
    expect(catalog.planos[0]?.precoCentavos).toBeNull();
    expect(fetcher).toHaveBeenCalledWith("https://example.com/api/public/paxcare/catalog", {
      method: "GET",
      headers: { Accept: "application/json" },
      credentials: "omit",
    });
  });
});
