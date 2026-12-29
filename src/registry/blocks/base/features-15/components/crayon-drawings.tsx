import type { CSSProperties, ReactNode } from "react";

export const DRAWING_COUNT = 4;
export const STILL_TICK = 18;
export const TICK_MS = 140;
const GUST_START = 9;
const GUST_CYCLE = 20;
const GUST_REST = 6;
const DASH_PERIOD = 2.1;
const CHARGE_TICKS = 26;
const CHARGE_REST = 8;
const WAVE_COLORS = ["#2f8fd8", "#59b8e8", "#2f8fd8"];
const RAYS = Array.from({ length: 10 }, (_, index) => ({
  angle: (index * Math.PI) / 5 + 0.15,
  color: index % 2 ? "#f58a07" : "#ffb000",
  index,
}));

const round = (value: number) => Number(value.toFixed(2));

const random = (x: number, y: number) => {
  const value = Math.sin(x * 127.1 + y * 311.7) * 43_758.5453;
  return value - Math.floor(value);
};

const point = (x: number, y: number) => `${round(x)} ${round(y)}`;

const rotate = (degrees: number, x: number, y: number) =>
  `rotate(${round(degrees)} ${x} ${y})`;

const scale = (amount: number, x: number, y: number) =>
  `translate(${x} ${y}) scale(${round(amount)}) translate(${-x} ${-y})`;

const sway = (tick: number) => round(Math.sin(tick * 0.31) * 4.5);

interface HatchOptions {
  bottom: number;
  gap: number;
  lean: number;
  left: number;
  right: number;
  top: number;
}

const createHatches = ({ left, top, right, bottom, gap, lean }: HatchOptions) =>
  Array.from({ length: DRAWING_COUNT }, (_, drawing) => {
    const points = [point(left, top + random(drawing, 1) * gap)];

    for (let y = top, row = 0; y <= bottom; y += gap, row++) {
      const shake = (random(row + 1, drawing + 2) - 0.5) * gap * 0.9;

      points.push(
        row % 2
          ? point(left - random(row, drawing) * 4, y + shake)
          : point(right + random(drawing, row) * 4, y - lean + shake)
      );
    }

    return `M${points.join("L")}`;
  });

const sunHatches = createHatches({
  left: 88,
  top: 72,
  right: 192,
  bottom: 184,
  gap: 9,
  lean: 18,
});
const hullHatches = createHatches({
  left: 64,
  top: 160,
  right: 218,
  bottom: 214,
  gap: 9,
  lean: 8,
});
const sailHatches = createHatches({
  left: 140,
  top: 56,
  right: 220,
  bottom: 160,
  gap: 10,
  lean: 12,
});
const chargeHatches = createHatches({
  left: 86,
  top: 78,
  right: 196,
  bottom: 268,
  gap: 9,
  lean: 14,
});

interface CrayonLineProps {
  color: string;
  d: string;
  delay?: number;
  duration?: number;
  gustTick?: number;
  width?: number;
}

const getGustStyle = (tick: number): CSSProperties | undefined => {
  if (tick < GUST_START) {
    return;
  }

  const elapsed = tick - GUST_START;
  const cycle = Math.floor(elapsed / GUST_CYCLE);
  const travelled =
    Math.max(0, (elapsed % GUST_CYCLE) - GUST_REST) / (GUST_CYCLE - GUST_REST);

  return {
    strokeDashoffset: round(-DASH_PERIOD * (cycle + travelled)),
    transition: `stroke-dashoffset ${TICK_MS}ms linear, opacity 200ms`,
  };
};

const CrayonLine = ({
  d,
  color,
  width = 6,
  delay = 0,
  duration = 0.5,
  gustTick = 0,
}: CrayonLineProps) => (
  <path
    className="opacity-0 transition-opacity duration-200 [stroke-dasharray:1_1.1] group-data-active:opacity-100 motion-safe:[stroke-dashoffset:1.05] motion-safe:[transition:stroke-dashoffset_250ms_ease-out,opacity_200ms] motion-safe:group-data-active:[stroke-dashoffset:0] motion-safe:group-data-active:[transition:stroke-dashoffset_var(--draw-duration)_cubic-bezier(0.45,0.05,0.35,1)_var(--draw-delay),opacity_10ms_var(--draw-delay)]"
    d={d}
    pathLength={1}
    stroke={color}
    strokeWidth={width}
    style={
      {
        "--draw-delay": `${delay}s`,
        "--draw-duration": `${duration}s`,
        ...getGustStyle(gustTick),
      } as CSSProperties
    }
  />
);

export interface DrawingProps {
  id: string;
  tick: number;
}

export const SunDrawing = ({ id, tick }: DrawingProps): ReactNode => (
  <>
    <clipPath id={`${id}-sun`}>
      <circle cx="140" cy="118" r="50" />
    </clipPath>
    <g transform={scale(1.025 + Math.sin(tick * 0.5) * 0.025, 140, 118)}>
      <g clipPath={`url(#${id}-sun)`}>
        <CrayonLine
          color="#ffc21a"
          d={sunHatches[tick % DRAWING_COUNT]}
          duration={0.8}
          width={10}
        />
      </g>
      <CrayonLine
        color="#f58a07"
        d="M140 66c30-1 53 22 53 51 1 30-23 53-52 53-30 0-54-23-53-52 0-29 22-51 54-52"
        delay={0.1}
      />
    </g>
    <g transform={rotate(tick * 2.3, 140, 118)}>
      {RAYS.map(({ angle, color, index }) => {
        const length = 88.5 + Math.sin(tick * 0.55 + index * Math.PI) * 8.5;
        const start = point(
          140 + Math.cos(angle) * 65,
          118 + Math.sin(angle) * 65
        );
        const end = point(
          140 + Math.cos(angle + 0.05) * length,
          118 + Math.sin(angle + 0.05) * length
        );

        return (
          <CrayonLine
            color={color}
            d={`M${start}L${end}`}
            delay={0.45 + index * 0.05}
            duration={0.18}
            key={angle}
            width={7}
          />
        );
      })}
    </g>
    <g transform={`translate(${sway(tick)} 0)`}>
      <CrayonLine
        color="#4c9f38"
        d="M4 252c38-30 82-36 128-18 48 18 96 14 144-14"
        delay={0.65}
        width={8}
      />
    </g>
    <g transform={`translate(${-sway(tick)} 0)`}>
      <CrayonLine
        color="#7cc04b"
        d="M10 268c40-22 78-24 122-10 50 15 94 10 140-14"
        delay={0.8}
        width={8}
      />
    </g>
  </>
);

export const WindDrawing = ({ tick }: DrawingProps): ReactNode => (
  <>
    <CrayonLine
      color="#59a7e8"
      d="M12 66c34-14 58 10 88-2 26-10 20-38 2-34-14 3-10 20 2 20"
      duration={0.6}
      gustTick={tick}
    />
    <CrayonLine
      color="#8cc8f5"
      d="M178 210c26-12 42 6 62-2 22-8 18-30 3-28"
      delay={0.15}
      gustTick={tick - 5}
    />
    <CrayonLine
      color="#8cc8f5"
      d="M22 170c22-10 36 6 58-2"
      delay={0.25}
      gustTick={tick - 9}
    />
    <CrayonLine
      color="#4a5568"
      d="M150 122l-9 132M152 122l11 132"
      delay={0.2}
    />
    <g transform={rotate(tick * 14, 151, 116)}>
      {[0, 120, 240].map((angle, index) => (
        <g key={angle} transform={rotate(angle, 151, 116)}>
          <CrayonLine
            color="#e5533d"
            d="M151 112c10-18 11-50 3-84-10 28-14 58-4 82M151 104l3-58"
            delay={0.4 + index * 0.1}
            duration={0.3}
          />
        </g>
      ))}
    </g>
    <CrayonLine
      color="#4a5568"
      d="M146 116c0-7 10-7 10 0s-10 7-10 0"
      delay={0.4}
      duration={0.2}
    />
    <g transform={`translate(${sway(tick)} 0)`}>
      <CrayonLine
        color="#7cc04b"
        d="M6 262c44-20 86-22 130-12 48 11 90 8 138-10"
        delay={0.75}
        width={9}
      />
    </g>
  </>
);

const getWavePath = (row: number, tick: number) => {
  const direction = row % 2 ? -1 : 1;
  const points = Array.from({ length: 45 }, (_, index) =>
    point(
      4 + index * 6,
      206 +
        row * 24 +
        Math.sin(index * 0.43 + tick * 0.26 * direction + row) * 7.5
    )
  );

  return `M${points.join("L")}`;
};

export const WaterDrawing = ({ id, tick }: DrawingProps): ReactNode => {
  const rock = Math.sin(tick * 0.37);

  return (
    <>
      <clipPath id={`${id}-hull`}>
        <path d="M66 154h150l-24 42H92Z" />
      </clipPath>
      <clipPath id={`${id}-sail`}>
        <path d="M146 40v98h70Z" />
      </clipPath>
      <g
        transform={`translate(0 ${round(rock * 3.5)}) ${rotate(rock * 3, 140, 190)}`}
      >
        <g clipPath={`url(#${id}-hull)`}>
          <CrayonLine
            color="#e5533d"
            d={hullHatches[tick % DRAWING_COUNT]}
            duration={0.6}
            width={10}
          />
        </g>
        <CrayonLine color="#b83222" d="M66 154h150l-24 42H92Z" />
        <CrayonLine
          color="#7a4b2a"
          d="M140 152V32"
          delay={0.25}
          duration={0.25}
        />
        <g clipPath={`url(#${id}-sail)`}>
          <CrayonLine
            color="#ffc21a"
            d={sailHatches[tick % DRAWING_COUNT]}
            delay={0.35}
            width={9}
          />
        </g>
        <CrayonLine
          color="#f58a07"
          d="M148 40l66 98h-66Z"
          delay={0.4}
          width={5}
        />
      </g>
      {WAVE_COLORS.map((color, row) => (
        <CrayonLine
          color={color}
          d={getWavePath(row, tick)}
          delay={0.5 + row * 0.15}
          duration={0.6}
          key={`wave-${row + 1}`}
          width={8}
        />
      ))}
    </>
  );
};

export const BatteryDrawing = ({ id, tick }: DrawingProps): ReactNode => {
  const charge = Math.min(
    1,
    (tick % (CHARGE_TICKS + CHARGE_REST)) / CHARGE_TICKS
  );
  const chargeTop = 206 - charge * 130;
  const tilt = Math.sin(tick) * 3;
  const spread = round((Math.sin(tick * 0.7) + 1) * 3.5);

  return (
    <>
      <clipPath id={`${id}-charge`}>
        <path
          d={`M${point(88, chargeTop + tilt)}L${point(192, chargeTop - tilt)}V246H88Z`}
        />
      </clipPath>
      <g clipPath={`url(#${id}-charge)`}>
        <CrayonLine
          color="#7cc04b"
          d={chargeHatches[tick % DRAWING_COUNT]}
          duration={0.3}
          width={11}
        />
      </g>
      <CrayonLine
        color="#2f6b2a"
        d="M82 62c38-3 78-3 116 0 3 64 3 126 0 188-38 3-78 3-116 0-3-62-3-126 0-190"
        delay={0.1}
        duration={0.7}
        width={7}
      />
      <CrayonLine
        color="#2f6b2a"
        d="M116 58l1-20h46l1 20"
        delay={0.5}
        duration={0.25}
        width={7}
      />
      <g transform={scale(1.045 + Math.sin(tick * 0.8) * 0.045, 142, 155)}>
        <CrayonLine
          color="#ffb000"
          d="M150 88l-36 72h26l-10 62 40-82h-28l12-50"
          delay={0.65}
          width={9}
        />
      </g>
      <g transform={`translate(${-spread} 0)`}>
        <CrayonLine
          color="#f58a07"
          d="M42 108l18 9M36 154h20M44 202l17-9"
          delay={0.9}
        />
      </g>
      <g transform={`translate(${spread} 0)`}>
        <CrayonLine
          color="#f58a07"
          d="M238 108l-18 9M244 154h-20M236 202l-17-9"
          delay={0.9}
        />
      </g>
    </>
  );
};
