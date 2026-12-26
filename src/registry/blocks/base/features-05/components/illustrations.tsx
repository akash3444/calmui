import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const CENTER_X = 164;
const CENTER_Y = 144;

const pointAt = (radius: number, degrees: number) => {
  const angle = ((degrees - 90) * Math.PI) / 180;
  return [
    Number((CENTER_X + radius * Math.cos(angle)).toFixed(2)),
    Number((CENTER_Y + radius * Math.sin(angle)).toFixed(2)),
  ];
};

const spoke = (inner: number, outer: number, degrees: number) =>
  `M${pointAt(inner, degrees).join(" ")}L${pointAt(outer, degrees).join(" ")}`;

const arc = (radius: number, from: number, to: number) =>
  `M${pointAt(radius, from).join(" ")}A${radius} ${radius} 0 ${to - from > 180 ? 1 : 0} 1 ${pointAt(radius, to).join(" ")}`;

const range = (count: number) => Array.from({ length: count }, (_, i) => i);

const BADGE_LOBES = 8;
const BADGE_SCALE = 0.7;
const LOBE = { distance: 29, radius: 12 };
const DIP = { distance: 41, radius: 6 };

const lobeEdge = (lobeAngle: number, dipAngle: number) => {
  const [lobeX, lobeY] = pointAt(LOBE.distance, lobeAngle);
  const [dipX, dipY] = pointAt(DIP.distance, dipAngle);
  const ratio = LOBE.radius / (LOBE.radius + DIP.radius);
  const x = lobeX + (dipX - lobeX) * ratio;
  const y = lobeY + (dipY - lobeY) * ratio;
  return `${x.toFixed(2)} ${y.toFixed(2)}`;
};

const badgeOutline = () => {
  const step = 360 / BADGE_LOBES;
  const edges = range(BADGE_LOBES).map((i) => {
    const angle = i * step;
    const lobe = `A${LOBE.radius} ${LOBE.radius} 0 0 1 ${lobeEdge(angle, angle + step / 2)}`;
    const dip = `A${DIP.radius} ${DIP.radius} 0 0 0 ${lobeEdge(angle + step, angle + step / 2)}`;
    return lobe + dip;
  });
  return `M${lobeEdge(0, -step / 2)}${edges.join("")}Z`;
};

const Illustration = ({ children }: { children: ReactNode }) => (
  <svg
    aria-hidden="true"
    className="size-full fill-none"
    strokeLinecap="round"
    viewBox="-41 -36 410 360"
  >
    {children}
  </svg>
);

const KEYS = range(9).map((i) => ({
  id: i,
  x: 62 + (i % 3) * 72,
  y: 42 + Math.floor(i / 3) * 72,
}));
const ACTIVE_KEY = 5;

export const Keypad = () => (
  <Illustration>
    {KEYS.map(({ id, x, y }) => (
      <g key={id}>
        <rect
          className={
            id === ACTIVE_KEY ? "fill-foreground" : "fill-foreground/8"
          }
          height="60"
          rx="16"
          width="60"
          x={x}
          y={y}
        />
        <circle
          className={
            id === ACTIVE_KEY ? "fill-background" : "fill-foreground/20"
          }
          cx={x + 30}
          cy={y + 30}
          r={id === ACTIVE_KEY ? 9 : 5}
        />
      </g>
    ))}
  </Illustration>
);

const LEAF_ANGLES = range(6).map((i) => 206 + i * 22);

const Branch = () => (
  <>
    <path className="stroke-[4] stroke-foreground/20" d={arc(88, 190, 322)} />
    {LEAF_ANGLES.map((angle) => (
      <g key={angle}>
        <ellipse
          className="fill-foreground/10"
          rx="8"
          ry="18"
          transform={`translate(${pointAt(73, angle + 5).join(" ")}) rotate(${angle + 124})`}
        />
        <ellipse
          className="fill-foreground/18"
          rx="8"
          ry="18"
          transform={`translate(${pointAt(103, angle + 5).join(" ")}) rotate(${angle + 56})`}
        />
      </g>
    ))}
    <ellipse
      className="fill-foreground/18"
      rx="8"
      ry="18"
      transform={`translate(${pointAt(90, 334).join(" ")}) rotate(62)`}
    />
  </>
);

export const Laurel = () => (
  <Illustration>
    <Branch />
    <g transform={`translate(${CENTER_X * 2} 0) scale(-1 1)`}>
      <Branch />
    </g>
    <g
      transform={`translate(${CENTER_X} ${CENTER_Y}) scale(${BADGE_SCALE}) translate(${-CENTER_X} ${-CENTER_Y})`}
    >
      <path className="fill-foreground" d={badgeOutline()} />
      <path
        className="stroke-[6.5] stroke-background"
        d="M151 146L160 155L178 135"
        strokeLinejoin="round"
      />
    </g>
  </Illustration>
);

export const Overview = () => (
  <Illustration>
    <rect
      className="fill-foreground/7"
      height="208"
      rx="28"
      width="240"
      x="44"
      y="40"
    />
    <g className="fill-background">
      <rect height="80" rx="16" width="100" x="58" y="54" />
      <rect height="80" rx="16" width="100" x="170" y="54" />
      <rect height="88" rx="16" width="212" x="58" y="146" />
    </g>
    <circle className="stroke-8 stroke-foreground/12" cx="108" cy="94" r="21" />
    <path
      className="stroke-8 stroke-foreground"
      d="M108 73A21 21 0 0 1 108 115"
    />
    <path
      className="stroke-7 stroke-foreground/15"
      d="M190 80H232M190 98H250"
    />
    <path className="stroke-7 stroke-foreground/30" d="M190 116H216" />
    <path
      className="stroke-5 stroke-foreground"
      d="M78 208C98 208 104 188 122 190S146 204 164 196S196 168 212 172S238 170 248 166"
    />
  </Illustration>
);

const SLIDERS = [
  { x: 74, y: 150 },
  { x: 134, y: 84 },
  { x: 194, y: 186 },
  { x: 254, y: 118 },
];

export const Sliders = () => (
  <Illustration>
    {SLIDERS.map(({ x, y }) => (
      <g key={x}>
        <path className="stroke-8 stroke-foreground/12" d={`M${x} 44V244`} />
        <path className="stroke-8 stroke-foreground" d={`M${x} ${y}V244`} />
        <rect
          className="fill-foreground stroke-6 stroke-background"
          height="36"
          rx="10"
          width="50"
          x={x - 25}
          y={y - 18}
        />
        <path
          className="stroke-4 stroke-background"
          d={`M${x - 9} ${y}H${x + 9}`}
        />
      </g>
    ))}
  </Illustration>
);

const KNOB_TICKS = range(31);
const KNOB_LEVEL = 23;

export const Knob = () => (
  <Illustration>
    {KNOB_TICKS.map((tick) => (
      <path
        className={cn(
          "stroke-3",
          tick <= KNOB_LEVEL ? "stroke-foreground" : "stroke-foreground/20"
        )}
        d={spoke(98, tick % 5 === 0 ? 114 : 108, -135 + tick * 9)}
        key={tick}
      />
    ))}
    <circle className="fill-foreground" cx={CENTER_X} cy={CENTER_Y} r="78" />
    <path className="stroke-8 stroke-background" d={spoke(42, 62, 72)} />
    <text
      className="fill-foreground text-lg"
      textAnchor="middle"
      x={CENTER_X}
      y="262"
    >
      Auto
    </text>
  </Illustration>
);

const GAUGE_TICKS = range(11).map((i) => -100 + i * 20);

export const Gauge = () => (
  <Illustration>
    <g transform="translate(0 28)">
      <path
        className="stroke-16 stroke-foreground/12"
        d={arc(108, -100, 100)}
      />
      <path className="stroke-16 stroke-foreground" d={arc(108, -100, 58)} />
      {GAUGE_TICKS.map((angle) => (
        <path
          className="stroke-2 stroke-foreground/35"
          d={spoke(82, 90, angle)}
          key={angle}
        />
      ))}
      <path className="stroke-6 stroke-foreground" d={spoke(0, 72, 58)} />
      <circle className="fill-foreground" cx={CENTER_X} cy={CENTER_Y} r="13" />
      <circle className="fill-background" cx={CENTER_X} cy={CENTER_Y} r="5" />
    </g>
  </Illustration>
);
