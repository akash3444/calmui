import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const ISO_X = 0.866;
const ISO_Y = 0.5;
const CIRCLE_X = 1.2247;
const CIRCLE_Y = Math.SQRT1_2;
const CORNER_RATIO = 0.25;
const TRACK_HALF_WIDTH = 9;
const TRACK_HEIGHT = 8;

export const tones = {
  light:
    "[--face-left:6%] [--face-right:12%] [--face-top:0%] dark:[--face-left:16%] dark:[--face-right:11%] dark:[--face-top:23%]",
  grey: "[--face-left:16%] [--face-right:24%] [--face-top:10%] dark:[--face-left:36%] dark:[--face-right:28%] dark:[--face-top:46%]",
  recessed: "[--face-top:10%] dark:[--face-top:12%]",
  dark: "[--face-left:85%] [--face-right:70%] [--face-top:100%]",
  person: "[--face-top:0%] dark:[--face-top:36%]",
};

const edgeClassName = "stroke-foreground/12";

export interface Point {
  x: number;
  y: number;
}

const shade = (face: string) =>
  `color-mix(in srgb, var(--foreground) var(${face}), var(--background))`;

export const faces = {
  top: { fill: shade("--face-top") },
  left: { fill: shade("--face-left") },
  right: { fill: shade("--face-right") },
};

const getOutline = (size: number, radius: number) => {
  const straight = size - radius * 2;
  const curveX = radius * ISO_X;
  const curveY = radius * ISO_Y;
  const right = straight * ISO_X + radius * CIRCLE_X;
  const bottom = straight * ISO_Y + radius * CIRCLE_Y;
  const arc = `A${radius * CIRCLE_X} ${radius * CIRCLE_Y} 0 0`;
  const sideX = straight * ISO_X + curveX;
  const frontY = straight * ISO_Y + curveY;

  const getSide = (direction: 1 | -1, height: number) => {
    const outward = direction === 1 ? 1 : 0;
    const inward = direction === 1 ? 0 : 1;
    return [
      `M0 ${bottom}`,
      `${arc} ${inward} ${curveX * direction} ${frontY}`,
      `L${sideX * direction} ${curveY}`,
      `${arc} ${inward} ${right * direction} 0`,
      `v${height}`,
      `${arc} ${outward} ${sideX * direction} ${curveY + height}`,
      `L${curveX * direction} ${frontY + height}`,
      `${arc} ${outward} 0 ${bottom + height}Z`,
    ].join("");
  };

  const top = [
    `M${-right} 0`,
    `${arc} 0 ${-sideX} ${curveY}L${-curveX} ${frontY}`,
    `${arc} 0 ${curveX} ${frontY}L${sideX} ${curveY}`,
    `${arc} 0 ${sideX} ${-curveY}L${curveX} ${-frontY}`,
    `${arc} 0 ${-curveX} ${-frontY}L${-sideX} ${-curveY}`,
    `${arc} 0 ${-right} 0Z`,
  ].join("");

  const getRim = (height: number) =>
    [
      `M${-right} 0v${height}`,
      `${arc} 0 ${-sideX} ${curveY + height}L${-curveX} ${frontY + height}`,
      `${arc} 0 ${curveX} ${frontY + height}L${sideX} ${curveY + height}`,
      `${arc} 0 ${right} ${height}V0`,
    ].join("");

  return { top, getSide, getRim };
};

export const Block = ({
  x,
  y,
  size,
  height,
  radius = size * CORNER_RATIO,
  tone = "light",
  children,
}: Point & {
  size: number;
  height: number;
  radius?: number;
  tone?: keyof typeof tones;
  children?: ReactNode;
}) => {
  const { top, getSide, getRim } = getOutline(size, radius);

  return (
    <g className={tones[tone]} transform={`translate(${x} ${y - height})`}>
      <path d={getSide(-1, height)} style={faces.left} />
      <path d={getSide(1, height)} style={faces.right} />
      <path className={edgeClassName} d={getRim(height)} fill="none" />
      <path className={edgeClassName} d={top} style={faces.top} />
      {children && (
        <g transform={`scale(${CIRCLE_X} ${CIRCLE_Y})`}>{children}</g>
      )}
    </g>
  );
};

export const Track = ({
  back,
  front,
  inset,
}: {
  back: Point;
  front: Point;
  inset: number;
}) => {
  const direction = front.x > back.x ? 1 : -1;
  const startX = back.x + (inset / 2) * ISO_X * direction;
  const startY = back.y + (inset / 2) * ISO_Y;
  const offsetX = TRACK_HALF_WIDTH * ISO_X * -direction;
  const offsetY = TRACK_HALF_WIDTH * ISO_Y;
  const frontEdge = `M${startX + offsetX} ${startY - TRACK_HEIGHT + offsetY}L${front.x + offsetX} ${front.y - TRACK_HEIGHT + offsetY}`;

  return (
    <g className={cn(edgeClassName, tones.light)}>
      <path
        d={`${frontEdge}v${TRACK_HEIGHT}L${startX + offsetX} ${startY + offsetY}Z`}
        style={direction === 1 ? faces.left : faces.right}
      />
      <path
        d={`${frontEdge}L${front.x - offsetX} ${front.y - TRACK_HEIGHT - offsetY}L${startX - offsetX} ${startY - TRACK_HEIGHT - offsetY}Z`}
        style={faces.top}
      />
    </g>
  );
};

export const Person = ({
  x,
  y,
  scale,
  active,
}: Point & { scale: number; active?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {!active && (
      <ellipse
        className="fill-foreground/10 dark:fill-background/40"
        rx="20"
        ry="10"
      />
    )}
    <g className={cn("stroke-foreground/20", tones.person)} style={faces.top}>
      <path d="M-13 0V-7a13 13 0 0 1 26 0V0a13 6.5 0 0 1 -26 0Z" />
      <circle cy="-29" r="11" />
    </g>
  </g>
);

export const Stand = ({
  x,
  y,
  size,
  height = 14,
  scale,
  active,
}: Point & {
  size: number;
  height?: number;
  scale: number;
  active?: boolean;
}) => (
  <>
    <Block
      height={height}
      size={size}
      tone={active ? "dark" : "light"}
      x={x}
      y={y}
    />
    <Person active={active} scale={scale} x={x} y={y - height} />
  </>
);

export const DottedPath = ({ d }: { d: string }) => (
  <path
    className="stroke-foreground/35"
    d={d}
    fill="none"
    strokeDasharray="1 7"
    strokeLinecap="round"
    strokeWidth="2.5"
  />
);

export const Scene = ({
  width,
  children,
}: {
  width: number;
  children: ReactNode;
}) => (
  <svg
    aria-hidden="true"
    className="size-full"
    strokeLinejoin="round"
    viewBox={`0 0 ${width} 288`}
  >
    {children}
  </svg>
);
