"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const CENTER = 200;
const FULL_TURN = Math.PI * 2;
const GLOBE_RADIUS = 172;
const GLOBE_TILT = 0.42;

const times = <T,>(count: number, create: (index: number) => T) =>
  Array.from({ length: count }, (_, index) => create(index));

const point = (x: number, y: number) => `${x.toFixed(2)} ${y.toFixed(2)}`;

const pointAround = (radius: number, angle: number) =>
  point(CENTER + radius * Math.cos(angle), CENTER + radius * Math.sin(angle));

const circle = (x: number, y: number, radius: number) =>
  `M${point(x - radius, y)}a${radius} ${radius} 0 1 1 ${radius * 2} 0a${radius} ${radius} 0 1 1 ${-radius * 2} 0`;

const line = (points: string[]) => `M${points.join("L")}`;

const cone = times(18, (index) => {
  const drift = (1 - index / 17) ** 1.4;
  return circle(CENTER + 52 * drift, CENTER - 46 * drift, 12 + index * 9.4);
});

const rays = times(56, (index) => {
  const angle = (index / 56) * FULL_TURN;
  const length = 112 + 36 * Math.sin(index * 2.4) + 28 * Math.cos(index * 0.9);
  return { start: pointAround(48, angle), end: pointAround(length, angle) };
});

const loops = times(20, (index) => {
  const angle = (index / 20) * FULL_TURN;
  return circle(
    CENTER + 80 * Math.cos(angle),
    CENTER + 80 * Math.sin(angle),
    92
  );
});

const knotPoint = (angle: number, offset: number) => {
  const x = Math.sin(angle) + 2 * Math.sin(2 * angle);
  const y = Math.cos(angle) - 2 * Math.cos(2 * angle);
  const slopeX = Math.cos(angle) + 4 * Math.cos(2 * angle);
  const slopeY = -Math.sin(angle) + 4 * Math.sin(2 * angle);
  const slope = Math.hypot(slopeX, slopeY);
  return point(
    CENTER + 50 * x - (offset * slopeY) / slope,
    CENTER + 14 + 50 * y + (offset * slopeX) / slope
  );
};

const knot = times(8, (strand) => {
  const offset = (strand - 3.5) * 7;
  const points = times(90, (step) =>
    knotPoint((step / 90) * FULL_TURN, offset)
  );
  return `${line(points)}Z`;
});

const twist = times(20, (index) => {
  const radius = 180 * 0.88 ** index;
  const corners = times(4, (corner) =>
    pointAround(radius, corner * (FULL_TURN / 4) + index * 0.13)
  );
  return `${line(corners)}Z`;
});

const globePoint = (latitude: number, longitude: number) => {
  const depth = Math.cos(latitude) * Math.cos(longitude);
  return point(
    CENTER + GLOBE_RADIUS * Math.cos(latitude) * Math.sin(longitude),
    CENTER -
      GLOBE_RADIUS *
        (Math.sin(latitude) * Math.cos(GLOBE_TILT) -
          depth * Math.sin(GLOBE_TILT))
  );
};

const globe = [
  circle(CENTER, CENTER, GLOBE_RADIUS),
  ...times(9, (index) =>
    line(
      times(61, (step) =>
        globePoint(((index - 4) * Math.PI) / 10, (step / 60) * FULL_TURN)
      )
    )
  ),
  ...times(9, (index) =>
    line(
      times(61, (step) =>
        globePoint((step / 60) * FULL_TURN, (index * Math.PI) / 9)
      )
    )
  ),
];

const drawings = {
  cone,
  rays: rays.map(({ start, end }) => line([start, end])),
  loops,
  knot,
  twist,
  globe,
};

export type Drawing = keyof typeof drawings;

const DRAW_SPREAD = 350;
const DOTS_DELAY = 700;

export const LineDrawing = ({
  drawing,
  className,
}: {
  drawing: Drawing;
  className?: string;
}) => {
  const ref = useRef<SVGSVGElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const paths = drawings[drawing];

  useEffect(() => {
    const svg = ref.current;
    if (!svg) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      aria-hidden="true"
      className={cn("select-none", className)}
      data-visible={isVisible ? "" : undefined}
      ref={ref}
      viewBox="0 0 400 400"
    >
      <g
        className="fill-none stroke-2 stroke-foreground/85 [stroke-dashoffset:1] in-data-visible:[stroke-dashoffset:0] *:transition-[stroke-dashoffset] *:duration-900 *:ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:*:transition-none motion-reduce:[stroke-dashoffset:0]"
        strokeDasharray="1 2"
      >
        {paths.map((path, index) => (
          <path
            d={path}
            key={path}
            pathLength={1}
            style={{
              transitionDelay: `${Math.round((index / paths.length) * DRAW_SPREAD)}ms`,
            }}
          />
        ))}
      </g>
      {drawing === "rays" && (
        <g className="fill-foreground *:opacity-0 in-data-visible:*:opacity-100 *:transition-opacity *:duration-300 *:ease-out motion-reduce:*:opacity-100 motion-reduce:*:transition-none">
          {rays.map(({ end }, index) => {
            const [x, y] = end.split(" ");
            return (
              <circle
                cx={x}
                cy={y}
                key={end}
                r={index % 7 === 0 ? 7 : 3.5}
                style={{ transitionDelay: `${DOTS_DELAY + index * 6}ms` }}
              />
            );
          })}
        </g>
      )}
    </svg>
  );
};
