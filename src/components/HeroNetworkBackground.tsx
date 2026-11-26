const PALETTE = [
  "var(--primary)",
  "var(--primary-dark)",
  "var(--accent-strong)",
  "var(--accent-soft)",
] as const;

type NetworkNode = { x: number; y: number; r: number; color: string };

const NODES: NetworkNode[] = [
  // Costado izquierdo
  { x: 55, y: 70, r: 7, color: "var(--primary)" },
  { x: 150, y: 140, r: 5, color: "var(--accent-strong)" },
  { x: 40, y: 220, r: 9, color: "var(--primary-dark)" },
  { x: 190, y: 270, r: 6, color: "var(--accent-soft)" },
  { x: 105, y: 350, r: 8, color: "var(--primary)" },
  { x: 250, y: 90, r: 6, color: "var(--accent-strong)" },
  { x: 300, y: 190, r: 5, color: "var(--primary-dark)" },
  { x: 65, y: 430, r: 6, color: "var(--accent-soft)" },
  { x: 205, y: 400, r: 7, color: "var(--accent-strong)" },
  { x: 330, y: 320, r: 5, color: "var(--primary)" },
  { x: 160, y: 30, r: 5, color: "var(--accent-soft)" },
  { x: 20, y: 130, r: 5, color: "var(--accent-strong)" },
  { x: 275, y: 455, r: 6, color: "var(--primary-dark)" },
  { x: 350, y: 55, r: 7, color: "var(--accent-soft)" },
];

const LINES: Array<[number, number]> = [
  // Malla izquierda
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 7],
  [7, 8],
  [8, 12],
  [4, 8],
  [1, 5],
  [5, 6],
  [6, 3],
  [6, 9],
  [9, 8],
  [0, 10],
  [10, 5],
  [0, 11],
  [11, 2],
  [13, 5],
  [9, 12],
  [13, 6],
  [3, 9],
];

/** Independent edge networks retain their nodes on narrow screens instead of cropping the center of a desktop SVG. */
export function HeroNetworkBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {(["left", "right"] as const).map((side) => (
        <svg
          key={side}
          focusable="false"
          className={
            side === "left" ? "hero-network-edge left-0" : "hero-network-edge right-0 -scale-x-100"
          }
          viewBox="0 0 360 480"
          preserveAspectRatio="xMinYMid slice"
        >
          <g opacity={0.35}>
            {LINES.map(([from, to]) => {
              const a = NODES[from];
              const b = NODES[to];
              if (!a || !b) return null;
              return (
                <line
                  key={`${from}-${to}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={PALETTE[(from + to) % PALETTE.length]}
                  strokeWidth={1.5}
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
            {NODES.map((node, index) => (
              <circle key={index} cx={node.x} cy={node.y} r={node.r} fill={node.color} />
            ))}
          </g>
        </svg>
      ))}
      <div className="hero-network-fade absolute inset-0" />
    </div>
  );
}
