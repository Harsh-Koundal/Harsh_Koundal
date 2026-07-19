import { motion } from "framer-motion";

/**
 * Subtle animated system-architecture visual: request flows
 * Client → API → Cache → DB, with animated dashed lines and pulsing nodes.
 * Purely SVG, respects reduced motion via CSS.
 */
export function BackendFlow() {
  const nodes = [
    { x: 40, y: 90, label: "client" },
    { x: 200, y: 90, label: "api" },
    { x: 340, y: 40, label: "redis" },
    { x: 340, y: 140, label: "postgres" },
  ];

  return (
    <svg
      viewBox="0 0 420 200"
      className="w-full h-auto"
      role="img"
      aria-label="Request flowing client to API to Redis and Postgres"
    >
      <defs>
        <linearGradient id="edge" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="var(--primary)" stopOpacity="0.1" />
          <stop offset="0.5" stopColor="var(--primary)" stopOpacity="0.9" />
          <stop offset="1" stopColor="var(--primary)" stopOpacity="0.1" />
        </linearGradient>
        <radialGradient id="halo">
          <stop offset="0" stopColor="var(--primary)" stopOpacity="0.4" />
          <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* edges */}
      <path d="M 52 90 L 188 90" stroke="url(#edge)" strokeWidth="1.5" className="flow-line" />
      <path d="M 212 90 C 260 90, 280 55, 328 45" stroke="url(#edge)" strokeWidth="1.5" fill="none" className="flow-line" />
      <path d="M 212 90 C 260 90, 280 130, 328 140" stroke="url(#edge)" strokeWidth="1.5" fill="none" className="flow-line" />

      {/* halos + nodes */}
      {nodes.map((n, i) => (
        <g key={n.label}>
          <circle cx={n.x} cy={n.y} r="20" fill="url(#halo)" />
          <motion.circle
            cx={n.x}
            cy={n.y}
            r="4"
            fill="var(--primary)"
            className="pulse-node"
            style={{ animationDelay: `${i * 0.35}s` } as any}
          />
          <text
            x={n.x}
            y={n.y + 34}
            textAnchor="middle"
            className="fill-muted-foreground"
            style={{ font: "500 10px var(--font-mono)" }}
          >
            {n.label}
          </text>
        </g>
      ))}

      {/* latency label */}
      <g>
        <rect x="112" y="72" width="60" height="20" rx="4" fill="var(--surface-2)" stroke="var(--hairline)" />
        <text x="142" y="86" textAnchor="middle" className="fill-foreground" style={{ font: "500 10px var(--font-mono)" }}>
          250ms
        </text>
      </g>
    </svg>
  );
}
