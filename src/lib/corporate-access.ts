/** Public destination configuration only; never put credentials here. */
export function secureCorporateUrl(value: unknown): string | null {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.username || url.password) return null;
    return url.href;
  } catch {
    return null;
  }
}

export function corporateAccessConfig() {
  return {
    accessUrl: secureCorporateUrl(import.meta.env["VITE_PAXCARE_CORPORATE_URL"]),
    recoveryUrl: secureCorporateUrl(import.meta.env["VITE_PAXCARE_CORPORATE_RECOVERY_URL"]),
  };
}