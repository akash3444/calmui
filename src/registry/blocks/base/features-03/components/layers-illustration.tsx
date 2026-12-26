"use client";

import { type PointerEvent, useEffect, useRef, useState } from "react";
import { IsoBlock, IsoStage, IsoTile, isoMotion, shade } from "./isometric";

const layers = [
  {
    name: "Gallery",
    tiles: [
      { x: 12, y: 12, width: 82, height: 126, tone: 30 },
      { x: 102, y: 12, width: 36, height: 58, tone: 14 },
      { x: 102, y: 78, width: 36, height: 60, tone: 60 },
    ],
  },
  {
    name: "List",
    tiles: [
      { x: 12, y: 12, width: 26, height: 26, tone: 60 },
      { x: 46, y: 16, width: 92, height: 7, tone: 26 },
      { x: 46, y: 28, width: 60, height: 6, tone: 12 },
      { x: 12, y: 62, width: 26, height: 26, tone: 30 },
      { x: 46, y: 66, width: 92, height: 7, tone: 26 },
      { x: 46, y: 78, width: 74, height: 6, tone: 12 },
      { x: 12, y: 112, width: 26, height: 26, tone: 14 },
      { x: 46, y: 116, width: 92, height: 7, tone: 26 },
      { x: 46, y: 128, width: 48, height: 6, tone: 12 },
    ],
  },
  {
    name: "Grid",
    tiles: [
      { x: 12, y: 12, width: 59, height: 59, tone: 88 },
      { x: 79, y: 12, width: 59, height: 59, tone: 14 },
      { x: 12, y: 79, width: 59, height: 59, tone: 14 },
      { x: 79, y: 79, width: 59, height: 59, tone: 40 },
    ],
  },
];

const CLOSED_GAP = 16;
const OPEN_GAP = 66;
const HOVERED_GAP = 74;

const getGap = (isOpen: boolean, isHovered: boolean) => {
  if (!isOpen) {
    return CLOSED_GAP;
  }
  return isHovered ? HOVERED_GAP : OPEN_GAP;
};

export const LayersIllustration = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hasBeenHovered, setHasBeenHovered] = useState(false);
  const gap = getGap(isInView, isHovered);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const handlePointerEnter = (event: PointerEvent) => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (event.pointerType === "touch" || prefersReducedMotion) {
      return;
    }
    setIsHovered(true);
    setHasBeenHovered(isInView);
  };

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={() => setIsHovered(false)}
      ref={containerRef}
    >
      <IsoStage
        className={hasBeenHovered ? "[--iso-duration:300ms]" : undefined}
        viewBox="120 0 400 360"
      >
        <g transform="translate(286 112)">
          {layers.map((layer, index) => (
            <IsoBlock
              depth={150}
              elevation={index * gap - gap}
              key={layer.name}
              width={150}
            >
              {layer.tiles.map((tile) => (
                <IsoTile key={`${tile.x}-${tile.y}`} {...tile} />
              ))}
            </IsoBlock>
          ))}
          <g
            className="transition-opacity duration-300 ease-out"
            opacity={isInView ? 1 : 0}
          >
            {layers.map((layer, index) => (
              <g
                className={isoMotion}
                key={layer.name}
                style={{ transform: `translateY(${gap - index * gap}px)` }}
              >
                <path d="M134 68h26" stroke={shade(40)} />
                <text
                  className="fill-foreground font-medium text-[16px] sm:text-[13px]"
                  dominantBaseline="central"
                  x="168"
                  y="68"
                >
                  {layer.name}
                </text>
              </g>
            ))}
          </g>
        </g>
      </IsoStage>
    </div>
  );
};
