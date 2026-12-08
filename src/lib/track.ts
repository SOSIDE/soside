// Envoie un événement de conversion à Google Analytics / Google Ads s'ils sont chargés (sinon ne fait rien).
type Gtag = (...args: unknown[]) => void;

export function track(event: string, params: Record<string, string | number> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (!gtag) return;
  gtag("event", event, params);
  // Conversion Google Ads, si l'étiquette est configurée (ex. AW-123456789/AbCdEfGh)
  const label = process.env.NEXT_PUBLIC_GADS_CONVERSION;
  if (label) gtag("event", "conversion", { send_to: label, ...params });
}
