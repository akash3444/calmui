import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const ISO_MATRIX = "matrix(0.866 0.5 -0.866 0.5 0 0)";

export const isoMotion =
  "transition-transform duration-(--iso-duration) ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export const shade = (percent: number) =>
  `color-mix(in oklab, var(--foreground) ${percent}%, var(--iso-surface))`;

export const IsoStage = ({
  viewBox,
  children,
  className,
}: {
  viewBox: string;
  children: ReactNode;
  className?: string;
}) => (
  <svg
    aria-hidden="true"
    className={cn(
      "size-full select-none [--iso-duration:700ms] [--iso-surface:var(--card)] dark:[--iso-surface:color-mix(in_oklab,var(--foreground)_14%,var(--card))]",
      className
    )}
    viewBox={viewBox}
  >
    {children}
  </svg>
);

export const IsoPlane = ({ children }: { children: ReactNode }) => (
  <g transform={ISO_MATRIX}>{children}</g>
);

export const IsoBlock = ({
  x = 0,
  y = 0,
  elevation = 0,
  width,
  depth,
  height = 7,
  radius = 12,
  top = 0,
  side = 22,
  edge = 24,
  children,
}: {
  x?: number;
  y?: number;
  elevation?: number;
  width: number;
  depth: number;
  height?: number;
  radius?: number;
  top?: number;
  side?: number;
  edge?: number;
  children?: ReactNode;
}) => {
  const left = (x - y) * 0.866;
  const up = (x + y) * 0.5 - elevation - height;
  const inset = radius * (1 - Math.SQRT1_2);
  const right = width - inset;
  const front = depth - inset;

  return (
    <g
      className={isoMotion}
      style={{ transform: `translate(${left}px, ${up}px)` }}
    >
      <IsoPlane>
        <path
          d={`M${right} ${inset}l${height} ${height}L${inset + height} ${front + height}l${-height} ${-height}Z`}
          fill={shade(side)}
        />
        <rect
          fill={shade(side)}
          height={depth}
          rx={radius}
          width={width}
          x={height}
          y={height}
        />
        <rect
          fill={shade(top)}
          height={depth}
          rx={radius}
          stroke={shade(edge)}
          width={width}
        />
        {children}
      </IsoPlane>
    </g>
  );
};

export const IsoTile = ({
  x,
  y,
  width,
  height,
  tone,
  radius = Math.min(6, height / 2),
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  tone: number;
  radius?: number;
}) => (
  <rect
    fill={shade(tone)}
    height={height}
    rx={radius}
    width={width}
    x={x}
    y={y}
  />
);
