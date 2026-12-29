"use client";

import { ArrowRight } from "lucide-react";
import {
  type ComponentProps,
  type ReactNode,
  useEffect,
  useState,
} from "react";
import {
  BatteryDrawing,
  DRAWING_COUNT,
  STILL_TICK,
  SunDrawing,
  TICK_MS,
  WaterDrawing,
  WindDrawing,
} from "./crayon-drawings";

const drawings = {
  sun: SunDrawing,
  wind: WindDrawing,
  water: WaterDrawing,
  battery: BatteryDrawing,
};

const wobbles = Array.from({ length: DRAWING_COUNT }, (_, index) => index);

const useDrawingTick = (isActive: boolean) => {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!isActive) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTick(STILL_TICK);
      return;
    }

    setTick(0);
    const timer = setInterval(() => setTick((value) => value + 1), TICK_MS);

    return () => clearInterval(timer);
  }, [isActive]);

  return tick;
};

export interface CrayonCardContent {
  description: string;
  drawing: keyof typeof drawings;
  href: string;
  icon: ReactNode;
  title: string;
}

type CrayonCardProps = CrayonCardContent &
  Omit<ComponentProps<"a">, keyof CrayonCardContent | "children"> & {
    isActive: boolean;
  };

export const CrayonCard = ({
  title,
  description,
  href,
  icon,
  drawing,
  isActive,
  ...props
}: CrayonCardProps) => {
  const tick = useDrawingTick(isActive);
  const id = `crayon-${drawing}`;
  const Drawing = drawings[drawing];

  return (
    <a
      className="group relative isolate flex min-h-96 flex-col overflow-hidden rounded-2xl bg-[color-mix(in_oklab,var(--foreground)_5%,var(--background))] p-6 text-foreground outline-offset-4 transition-colors duration-300 data-active:text-black lg:min-h-[28rem] dark:bg-[color-mix(in_oklab,var(--foreground)_10%,var(--background))]"
      data-active={isActive ? "" : undefined}
      href={href}
      {...props}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 inset-ring inset-ring-black/7 -z-10 rounded-[inherit] bg-[#fffaf0] opacity-0 transition-opacity duration-300 group-data-active:opacity-100"
      />
      {icon}

      <svg
        aria-hidden="true"
        className="pointer-events-none -mx-2 mt-1 mb-2 h-0 min-h-44 grow overflow-visible"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 280 290"
      >
        {wobbles.map((wobble) => (
          <filter
            filterUnits="userSpaceOnUse"
            height="330"
            id={`${id}-${wobble}`}
            key={wobble}
            width="320"
            x="-20"
            y="-20"
          >
            <feTurbulence
              baseFrequency="0.03"
              numOctaves="2"
              result="wobble"
              seed={2 + wobble * 7}
              type="fractalNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="wobble"
              result="line"
              scale="11"
              xChannelSelector="R"
              yChannelSelector="G"
            />
            <feTurbulence
              baseFrequency="0.55 0.7"
              numOctaves="2"
              result="grain"
              seed={6 + wobble}
              type="fractalNoise"
            />
            <feColorMatrix
              in="grain"
              result="wax"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -9 5.6"
            />
            <feComposite in="line" in2="wax" operator="in" />
          </filter>
        ))}
        <g filter={`url(#${id}-${tick % DRAWING_COUNT})`}>
          <Drawing id={id} tick={tick} />
        </g>
      </svg>

      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0 break-words">
          <h3 className="font-medium text-xl tracking-[-0.02em]">{title}</h3>
          <p className="mt-1 min-h-[2lh] text-pretty text-foreground/70 transition-colors duration-300 group-data-active:text-black/75 lg:max-xl:min-h-[3lh]">
            {description}
          </p>
        </div>
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-foreground/8 transition-[color,background-color,scale] duration-150 ease-out group-active:scale-95 group-data-active:bg-black group-data-active:text-white">
          <ArrowRight aria-hidden="true" className="size-5 stroke-[1.6]" />
        </span>
      </div>
    </a>
  );
};
