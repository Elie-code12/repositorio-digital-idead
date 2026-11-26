const PALETTE = ["#B30000", "#7D0000", "#FF8080", "#FFBFBF"] as const;

type NetworkNode = {
  x: number;
  y: number;
  r: number;
  color: (typeof PALETTE)[number];
};

/**
 * Nodos de la red de conocimiento: mayor presencia en los costados
 * izquierdo y derecho, y una franja central casi vacía.
 */
const NODES: NetworkNode[] = [
  // Costado izquierdo
  { x: 55, y: 70, r: 5, color: "#B30000" },
  { x: 150, y: 140, r: 3, color: "#FF8080" },
  { x: 40, y: 220, r: 7, color: "#7D0000" },
  { x: 190, y: 270, r: 4, color: "#FFBFBF" },
  { x: 105, y: 350, r: 6, color: "#B30000" },
  { x: 250, y: 90, r: 4, color: "#FF8080" },
  { x: 300, y: 190, r: 3, color: "#7D0000" },
  { x: 65, y: 430, r: 4, color: "#FFBFBF" },
  { x: 205, y: 400, r: 5, color: "#FF8080" },
  { x: 330, y: 320, r: 3, color: "#B30000" },
  { x: 160, y: 30, r: 3, color: "#FFBFBF" },
  { x: 20, y: 130, r: 3, color: "#FF8080" },
  { x: 275, y: 455, r: 4, color: "#7D0000" },
  { x: 350, y: 55, r: 5, color: "#FFBFBF" },
  // Costado derecho
  { x: 1385, y: 85, r: 6, color: "#B30000" },
  { x: 1300, y: 170, r: 4, color: "#FF8080" },
  { x: 1405, y: 250, r: 5, color: "#7D0000" },
  { x: 1250, y: 300, r: 3, color: "#FFBFBF" },
  { x: 1345, y: 380, r: 7, color: "#B30000" },
  { x: 1180, y: 115, r: 3, color: "#FF8080" },
  { x: 1120, y: 215, r: 4, color: "#7D0000" },
  { x: 1420, y: 455, r: 4, color: "#FFBFBF" },
  { x: 1235, y: 420, r: 5, color: "#FF8080" },
  { x: 1100, y: 350, r: 3, color: "#B30000" },
  { x: 1290, y: 40, r: 3, color: "#FFBFBF" },
  { x: 1420, y: 155, r: 3, color: "#FF8080" },
  { x: 1160, y: 465, r: 4, color: "#7D0000" },
  { x: 1080, y: 70, r: 5, color: "#FFBFBF" },
  // Franja central: nodos pequeños y tenues
  { x: 470, y: 60, r: 2.5, color: "#FFBFBF" },
  { x: 620, y: 120, r: 2, color: "#FF8080" },
  { x: 800, y: 95, r: 2.5, color: "#FFBFBF" },
  { x: 960, y: 55, r: 2, color: "#FF8080" },
  { x: 520, y: 400, r: 2, color: "#FF8080" },
  { x: 700, y: 445, r: 2.5, color: "#FFBFBF" },
  { x: 880, y: 410, r: 2, color: "#FF8080" },
  { x: 1010, y: 440, r: 2.5, color: "#FFBFBF" },
];

/** Aristas de la red, expresadas como pares de índices de NODES. */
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
  // Malla derecha
  [14, 15],
  [15, 16],
  [16, 17],
  [17, 18],
  [18, 22],
  [22, 26],
  [22, 21],
  [18, 21],
  [15, 19],
  [19, 20],
  [20, 17],
  [20, 23],
  [23, 22],
  [14, 24],
  [24, 19],
  [14, 25],
  [25, 16],
  [27, 19],
  [23, 26],
  [27, 20],
  [17, 23],
  // Diagonales largas que entran hacia el centro
  [6, 28],
  [13, 28],
  [9, 32],
  [20, 31],
  [27, 31],
  [23, 35],
  // Enlaces cortos de la franja central
  [28, 29],
  [29, 30],
  [30, 31],
  [32, 33],
  [33, 34],
  [34, 35],
];

function lineColor(index: number): string {
  return PALETTE[index % PALETTE.length] ?? PALETTE[0] ?? "#B30000";
}

export function HeroNetworkBackground() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1440 480"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id="hero-center-fade" cx="50%" cy="50%" r="62%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="38%" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="68%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g opacity={0.3}>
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
              stroke={lineColor(from + to)}
              strokeWidth={1}
            />
          );
        })}
        {NODES.map((node, index) => (
          <circle key={index} cx={node.x} cy={node.y} r={node.r} fill={node.color} />
        ))}
      </g>

      <rect x={0} y={0} width={1440} height={480} fill="url(#hero-center-fade)" />
    </svg>
  );
}
