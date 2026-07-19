import { getRequest } from "@tanstack/react-start/server";

export function getSiteOriginFromRequest(): string {
  try {
    const req = getRequest();
    if (req) {
      const url = new URL(req.url);
      const proto =
        req.headers.get("x-forwarded-proto") ?? url.protocol.replace(":", "");
      const host =
        req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? url.host;
      return `${proto}://${host}`;
    }
  } catch {
    // ignore
  }
  return "https://harshkoundal.dev";
}
