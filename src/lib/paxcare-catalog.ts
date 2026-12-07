import { z } from "zod";

const publicPlanSchema = z.object({
  id: z.union([z.string(), z.number()]),
  nome: z.string().min(1),
  descricao: z.string().nullable(),
  gratuito: z.boolean(),
  precoCentavos: z.number().int().nonnegative().nullable(),
  periodicidade: z.string().nullable(),
  franquiaQtd: z.number().int().nonnegative().nullable(),
  franquiaUnidade: z.string().nullable(),
  franquiaPeriodo: z.string().nullable(),
  precoExcedenteCentavos: z.number().int().nonnegative().nullable(),
  descontoExcedentePct: z.number().min(0).max(100).nullable(),
  beneficios: z.array(z.string()),
});

const publicCatalogSchema = z.object({
  planos: z.array(publicPlanSchema),
});

export type PublicPaxcareCatalog = z.infer<typeof publicCatalogSchema>;

export function publicCatalogEndpoint(value: string | undefined = import.meta.env["VITE_PAXCARE_PUBLIC_CATALOG_URL"]) {
  const candidate = value?.trim();
  if (!candidate) return null;
  try {
    const url = new URL(candidate);
    if (url.protocol !== "https:" || url.username || url.password) return null;
    if (url.pathname.includes("/area-paciente/")) return null;
    return url.toString();
  } catch {
    return null;
  }
}

/**
 * Future Corporate-owned, public and read-only catalog boundary.
 * Nothing invokes this function during rendering: the showcase uses its identified draft instead.
 */
export async function readPublicPaxcareCatalog(
  endpoint: string | undefined,
  fetcher: typeof fetch = fetch,
): Promise<PublicPaxcareCatalog> {
  const url = publicCatalogEndpoint(endpoint);
  if (!url) throw new Error("Endpoint público do catálogo Corporate não configurado ou não permitido.");
  const response = await fetcher(url, {
    method: "GET",
    headers: { Accept: "application/json" },
    credentials: "omit",
  });
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Catálogo Corporate indisponível [${response.status}]: ${detail}`);
  }
  return publicCatalogSchema.parse(await response.json());
}
