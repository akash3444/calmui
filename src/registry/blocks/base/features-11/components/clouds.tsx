import { cn } from "@/lib/utils";

const cloudCircles = [
  { x: 17, y: 43, radius: 17 },
  { x: 83, y: 41, radius: 19 },
  { x: 36, y: 30, radius: 20 },
  { x: 62, y: 27, radius: 25 },
];

const backRow = [
  { x: -10, y: 130, radius: 100 },
  { x: 85, y: 165, radius: 70 },
  { x: 190, y: 190, radius: 78 },
  { x: 300, y: 180, radius: 74 },
  { x: 400, y: 165, radius: 84 },
  { x: 520, y: 170, radius: 80 },
  { x: 640, y: 168, radius: 84 },
  { x: 760, y: 160, radius: 80 },
  { x: 870, y: 182, radius: 82 },
  { x: 985, y: 186, radius: 84 },
  { x: 1085, y: 165, radius: 72 },
  { x: 1165, y: 125, radius: 100 },
];

const frontRow = [
  { x: 20, y: 205, radius: 80 },
  { x: 120, y: 215, radius: 60 },
  { x: 215, y: 228, radius: 66 },
  { x: 330, y: 222, radius: 70 },
  { x: 440, y: 215, radius: 64 },
  { x: 560, y: 228, radius: 70 },
  { x: 680, y: 222, radius: 72 },
  { x: 790, y: 218, radius: 66 },
  { x: 900, y: 230, radius: 68 },
  { x: 1010, y: 222, radius: 66 },
  { x: 1110, y: 205, radius: 76 },
];

const farFill = "fill-(--cloud-far)";
const nearFill = "fill-(--cloud-near)";
const edge = "stroke-(--cloud-edge)";
const softEdge = "stroke-(--cloud-soft-edge)";

const cloudColors = [
  "[--cloud-far:color-mix(in_oklab,var(--foreground)_3%,var(--background))]",
  "[--cloud-near:color-mix(in_oklab,var(--foreground)_1%,var(--background))]",
  "[--cloud-edge:color-mix(in_oklab,var(--foreground)_11%,var(--background))]",
  "[--cloud-soft-edge:color-mix(in_oklab,var(--foreground)_7%,var(--background))]",
  "dark:[--cloud-far:color-mix(in_oklab,var(--foreground)_12%,var(--background))]",
  "dark:[--cloud-near:color-mix(in_oklab,var(--foreground)_16%,var(--background))]",
  "dark:[--cloud-edge:color-mix(in_oklab,var(--foreground)_21%,var(--background))]",
  "dark:[--cloud-soft-edge:color-mix(in_oklab,var(--foreground)_18%,var(--background))]",
];

const floatingClouds = [
  {
    id: "top-right",
    className:
      "top-16 -right-16 w-52 max-sm:hidden lg:top-14 lg:right-14 lg:w-48 xl:right-28 xl:w-60",
    fill: farFill,
  },
  {
    id: "far-right",
    className: "top-35 right-6 hidden w-28 lg:block xl:right-14 xl:w-32",
    fill: nearFill,
  },
  {
    id: "top-left",
    className:
      "top-8 -left-10 w-36 max-sm:hidden lg:top-7 lg:left-8 xl:left-12",
    fill: farFill,
  },
  {
    id: "left",
    className:
      "top-72 -left-12 w-44 max-sm:hidden lg:top-70 lg:left-6 xl:left-10 xl:w-48",
    fill: nearFill,
  },
];

interface CloudShapeProps {
  circles: { x: number; y: number; radius: number }[];
  fill: string;
  hasFlatBase?: boolean;
  stroke: string;
}

const CloudShape = ({
  circles,
  fill,
  hasFlatBase,
  stroke,
}: CloudShapeProps) => {
  const shape = (
    <>
      {hasFlatBase && (
        <rect
          height="20"
          vectorEffect="non-scaling-stroke"
          width="66"
          x="17"
          y="40"
        />
      )}
      {circles.map(({ x, y, radius }) => (
        <circle
          cx={x}
          cy={y}
          key={x}
          r={radius}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </>
  );

  return (
    <>
      <g className={stroke} fill="none" strokeWidth="2">
        {shape}
      </g>
      <g className={fill}>{shape}</g>
    </>
  );
};

export const Clouds = () => (
  <div
    aria-hidden="true"
    className={cn("pointer-events-none absolute inset-0", cloudColors)}
  >
    {floatingClouds.map(({ id, className, fill }) => (
      <svg
        aria-hidden="true"
        className={cn("absolute overflow-visible", className)}
        key={id}
        viewBox="0 0 102 60"
      >
        <CloudShape
          circles={cloudCircles}
          fill={fill}
          hasFlatBase
          stroke={edge}
        />
      </svg>
    ))}
    <svg
      aria-hidden="true"
      className="absolute bottom-0 left-1/2 w-288 max-w-none -translate-x-1/2 overflow-visible"
      viewBox="0 0 1152 220"
    >
      <CloudShape circles={backRow} fill={farFill} stroke={edge} />
      <CloudShape circles={frontRow} fill={nearFill} stroke={softEdge} />
    </svg>
    <div className="absolute inset-0 rounded-3xl ring-1 ring-foreground/6 ring-inset" />
  </div>
);
