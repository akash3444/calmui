import {
  BedDouble,
  Camera,
  Coffee,
  Compass,
  Landmark,
  Luggage,
  MapPin,
  Palmtree,
  Plane,
  Sun,
  Ticket,
  TrainFront,
} from "lucide-react";
import { useId } from "react";

export const WavesPattern = () => {
  const id = useId();

  return (
    <svg aria-hidden="true" className="size-full">
      <defs>
        <pattern height="16" id={id} patternUnits="userSpaceOnUse" width="64">
          <path
            className="fill-none stroke-foreground/22"
            d="M-16 8C-8 8-8 3 0 3S24 13 32 13 56 3 64 3 72 8 80 8"
          />
        </pattern>
      </defs>
      <rect fill={`url(#${id})`} height="100%" width="100%" />
    </svg>
  );
};

const scallops = [
  { x: 0, y: 48 },
  { x: 48, y: 48 },
  { x: -24, y: 24 },
  { x: 24, y: 24 },
  { x: 72, y: 24 },
  { x: 0, y: 0 },
  { x: 48, y: 0 },
];

export const ScallopsPattern = () => {
  const id = useId();

  return (
    <svg aria-hidden="true" className="size-full">
      <defs>
        <pattern height="48" id={id} patternUnits="userSpaceOnUse" width="48">
          {scallops.map(({ x, y }) => (
            <g
              className="fill-muted stroke-foreground/14 dark:fill-card"
              key={`${x}-${y}`}
            >
              <circle cx={x} cy={y} r="24" />
              <circle cx={x} cy={y} r="16" />
              <circle cx={x} cy={y} r="8" />
            </g>
          ))}
        </pattern>
      </defs>
      <rect fill={`url(#${id})`} height="100%" width="100%" />
    </svg>
  );
};

const iconRows = [
  [TrainFront, MapPin, Sun, BedDouble, Compass, Palmtree, Coffee, Camera],
  [BedDouble, Compass, Palmtree, Coffee, Camera, Plane, Luggage],
  [Coffee, Camera, Plane, Luggage, Landmark, Ticket, TrainFront],
  [Luggage, Landmark, Ticket, TrainFront, MapPin],
  [TrainFront, MapPin, Sun, BedDouble],
];
const tilts = [-8, 0, 8, -16, 16];

const scatteredIcons = iconRows.flatMap((icons, row) =>
  icons.map((Icon, column) => ({
    Icon,
    x: column * 60 + (row % 2) * 30 + 14,
    y: row * 52 + 18,
    tilt: tilts[(column * 2 + row) % tilts.length],
  }))
);

export const IconsPattern = () => (
  <svg aria-hidden="true" className="size-full text-foreground/22">
    {scatteredIcons.map(({ Icon, x, y, tilt }) => (
      <g
        key={`${x}-${y}`}
        transform={`translate(${x} ${y}) rotate(${tilt} 11 11)`}
      >
        <Icon height="22" strokeWidth={1.5} width="22" />
      </g>
    ))}
  </svg>
);
