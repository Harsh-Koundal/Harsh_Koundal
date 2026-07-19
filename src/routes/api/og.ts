import { createFileRoute } from "@tanstack/react-router";

// Palette matches the portfolio (dark, violet accent)
const BG = "#0f0e13";
const FG = "#f4f4f5";
const MUTED = "#a1a1aa";
const ACCENT = "#8b5cf6";

type Variant = {
  eyebrow: string;
  title: string;
  subtitle: string;
  stats: Array<{ value: string; label: string }>;
};

const VARIANTS: Record<string, Variant> = {
  home: {
    eyebrow: "Backend-focused Full Stack Engineer",
    title: "Harsh Koundal",
    subtitle:
      "Shipping production systems in Node.js, TypeScript, PostgreSQL, Redis, Docker & AWS.",
    stats: [
      { value: "30+", label: "REST APIs in prod" },
      { value: "72%", label: "latency reduction" },
      { value: "100%", label: "uptime" },
    ],
  },
  projects: {
    eyebrow: "Selected work",
    title: "Projects",
    subtitle:
      "Backend systems, APIs and infrastructure — problem framing, trade-offs, measurable wins.",
    stats: [
      { value: "REST", label: "API design" },
      { value: "SQL", label: "Postgres + Redis" },
      { value: "AWS", label: "Docker · CI/CD" },
    ],
  },
  experience: {
    eyebrow: "Experience",
    title: "Where I've shipped",
    subtitle:
      "Backend & full-stack internships building real production systems at Zenlynx and Printzet.",
    stats: [
      { value: "2×", label: "internships" },
      { value: "Prod", label: "code shipped" },
      { value: "OSS", label: "collaboration" },
    ],
  },
  skills: {
    eyebrow: "Stack",
    title: "Skills & tooling",
    subtitle:
      "Node.js · TypeScript · PostgreSQL · MongoDB · Redis · Docker · AWS · System design.",
    stats: [
      { value: "Backend", label: "APIs · DBs · queues" },
      { value: "Cloud", label: "AWS · Docker" },
      { value: "DX", label: "TS · testing · CI" },
    ],
  },
  contact: {
    eyebrow: "Get in touch",
    title: "Let's build something.",
    subtitle:
      "Available for backend & full-stack roles. aharsh3039@gmail.com · +91 97360 54697",
    stats: [
      { value: "Email", label: "aharsh3039@gmail.com" },
      { value: "GitHub", label: "Harsh-Koundal" },
      { value: "India", label: "remote-friendly" },
    ],
  },
};

function escape(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const w of words) {
    if ((current + " " + w).trim().length > maxChars) {
      if (current) lines.push(current);
      current = w;
    } else {
      current = (current ? current + " " : "") + w;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function renderSvg(v: Variant): string {
  const subtitleLines = wrapText(v.subtitle, 60).slice(0, 3);
  const statsX = [80, 380, 680];
  const statsSvg = v.stats
    .map(
      (s, i) => `
        <text x="${statsX[i]}" y="540" font-family="Inter, sans-serif" font-size="44" font-weight="700" fill="${FG}">${escape(s.value)}</text>
        <text x="${statsX[i]}" y="575" font-family="Inter, sans-serif" font-size="18" fill="${MUTED}" letter-spacing="1.5">${escape(s.label.toUpperCase())}</text>`,
    )
    .join("");

  const subtitleSvg = subtitleLines
    .map(
      (line, i) =>
        `<text x="80" y="${400 + i * 42}" font-family="Inter, sans-serif" font-size="30" fill="${MUTED}">${escape(line)}</text>`,
    )
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="g1" cx="90%" cy="0%" r="60%">
      <stop offset="0%" stop-color="${ACCENT}" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="${ACCENT}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g2" cx="0%" cy="100%" r="50%">
      <stop offset="0%" stop-color="${ACCENT}" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="${ACCENT}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="${BG}"/>
  <rect width="1200" height="630" fill="url(#g1)"/>
  <rect width="1200" height="630" fill="url(#g2)"/>
  <circle cx="87" cy="80" r="7" fill="${ACCENT}"/>
  <text x="106" y="87" font-family="'JetBrains Mono', monospace" font-size="20" fill="${MUTED}">harshkoundal.dev</text>
  <text x="1120" y="87" text-anchor="end" font-family="Inter, sans-serif" font-size="18" fill="${MUTED}" letter-spacing="2">${escape(v.eyebrow.toUpperCase())}</text>
  <text x="80" y="300" font-family="'Space Grotesk', Inter, sans-serif" font-size="96" font-weight="700" fill="${FG}" letter-spacing="-3">${escape(v.title)}</text>
  ${subtitleSvg}
  ${statsSvg}
  <text x="1120" y="555" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="18" fill="${MUTED}">$ whoami</text>
  <text x="1120" y="585" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="22" fill="${FG}">harsh.koundal</text>
</svg>`;
}

export const Route = createFileRoute("/api/og")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const key = (url.searchParams.get("v") ?? "home").toLowerCase();
        const base = VARIANTS[key] ?? VARIANTS.home;

        const variant: Variant = {
          eyebrow: url.searchParams.get("eyebrow") ?? base.eyebrow,
          title: url.searchParams.get("title") ?? base.title,
          subtitle: url.searchParams.get("subtitle") ?? base.subtitle,
          stats: base.stats,
        };

        return new Response(renderSvg(variant), {
          headers: {
            "content-type": "image/svg+xml; charset=utf-8",
            "cache-control": "public, max-age=3600, s-maxage=86400",
          },
        });
      },
    },
  },
});
