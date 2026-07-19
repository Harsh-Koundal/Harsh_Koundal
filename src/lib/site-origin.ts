// Absolute site origin used for OG/canonical URLs. Kept dependency-free so it
// is safe to import from route files that render on both server and client.
const DEFAULT_ORIGIN = "https://harshkoundal.dev";

export function getSiteOrigin(): string {
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }
  return DEFAULT_ORIGIN;
}

export type OgVariant = "home" | "projects" | "experience" | "skills" | "contact";

export function buildOgImageUrl(origin: string, variant: OgVariant): string {
  const base = origin || DEFAULT_ORIGIN;
  return `${base}/api/og?v=${variant}`;
}
