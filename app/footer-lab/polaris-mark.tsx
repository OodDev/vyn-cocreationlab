import type { JSX } from "react";

/**
 * Static, simplified cut of the splash logo (PolarisBreathe, see
 * components/brand/vyn-constellation.tsx): the same 8 edges and 11 node
 * positions with the white→cyan→azure gradient, but no fly-in, no marching
 * dashes, no pencil trails and no backdrop glints — just the drawing itself,
 * with a slightly wider dash rhythm so it reads at footer size.
 */
const EDGES: Array<string> = [
  "M52 45.6 L98 146.4 L144 45.6",
  "M144 45.6 L188 45.6 L232 98.4 L276 45.6",
  "M232 98.4 L232 146.4",
  "M276 45.6 L318 45.6",
  "M318 146.4 L318 45.6",
  "M318 45.6 L361 96",
  "M361 96 L404 146.4",
  "M404 146.4 L404 45.6",
];

const NODES: Array<{ x: number; y: number; r: number; key?: boolean }> = [
  { x: 52, y: 45.6, r: 4.4 },
  { x: 98, y: 146.4, r: 3.2 },
  { x: 144, y: 45.6, r: 2.6 },
  { x: 188, y: 45.6, r: 3.2 },
  { x: 276, y: 45.6, r: 3.2 },
  { x: 318, y: 45.6, r: 3.2 },
  { x: 318, y: 146.4, r: 2.6 },
  { x: 232, y: 146.4, r: 3.2 },
  { x: 404, y: 45.6, r: 3.2 },
  { x: 404, y: 146.4, r: 3.2 },
  { x: 361, y: 96, r: 4.4, key: true },
];

const GRAD = "lab-polaris-grad";

export function PolarisMark({ className }: { className?: string }): JSX.Element {
  return (
    <svg
      viewBox="0 0 480 168"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ filter: "drop-shadow(0 0 14px rgba(75, 225, 236, 0.22))" }}
    >
      <defs>
        <linearGradient id={GRAD} x1="0" y1="0" x2="480" y2="168" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.5" stopColor="#4be1ec" />
          <stop offset="1" stopColor="#4da3ff" />
        </linearGradient>
      </defs>

      {/* edges — dotted like the splash (1 5 there); a touch denser so the
       * drawing still reads when the mark sits at footer size */}
      <g
        stroke={`url(#${GRAD})`}
        strokeWidth={2.2}
        strokeDasharray="2.4 7"
        strokeLinecap="round"
        opacity={0.95}
      >
        {EDGES.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      {/* constellation nodes, keystone drawn last (on top) */}
      <g fill={`url(#${GRAD})`}>
        {NODES.map((n) => (
          <circle key={`${n.x}-${n.y}`} cx={n.x} cy={n.y} r={n.r} />
        ))}
      </g>
    </svg>
  );
}
