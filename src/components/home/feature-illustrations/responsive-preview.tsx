"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { BlockShot, type ScreenshotName } from "./block-shot";
import { useDemo } from "./use-demo";

const STAGE_WIDTH = 448;
const STAGE_HEIGHT = 244;
const STAGE_MARGIN = 24;
const PHONE_SHOT = { height: 760, width: 375 };
const PHONE_SCREEN_WIDTH = 84;
const ENTER_STAGGER_MS = 120;
const DEVICE_EDGE = "dark:shadow-[0_0_0_1px_rgb(255_255_255/0.08)]";

function useStageScale() {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setScale(
        Math.min(
          1,
          (width - STAGE_MARGIN) / STAGE_WIDTH,
          (height - STAGE_MARGIN) / STAGE_HEIGHT
        )
      );
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return { ref, scale };
}

function Entrance({
  className,
  index,
  shown,
  children,
}: {
  className: string;
  index: number;
  shown: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "absolute transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] motion-reduce:transition-none",
        shown ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
        className
      )}
      style={{ transitionDelay: `${index * ENTER_STAGGER_MS}ms` }}
    >
      {children}
    </div>
  );
}

function Laptop({ block }: { block: ScreenshotName }) {
  return (
    <div className="flex w-[380px] flex-col items-center">
      <div
        className={cn(
          "relative w-[336px] rounded-t-[14px] bg-neutral-900 p-[7px] pb-[9px]",
          DEVICE_EDGE
        )}
      >
        <div className="absolute top-[7px] left-1/2 z-10 flex h-[7px] w-11 -translate-x-1/2 items-center justify-center rounded-b-[5px] bg-neutral-900">
          <span className="size-[3px] rounded-full bg-neutral-700" />
        </div>
        <div className="aspect-[16/10] overflow-hidden rounded-[4px] bg-background">
          <BlockShot
            className="h-full object-cover object-top outline-0"
            name={block}
            sizes="336px"
          />
        </div>
      </div>
      <div className="relative h-[11px] w-full rounded-t-[3px] rounded-b-[12px] bg-gradient-to-b from-neutral-500 via-neutral-700 to-neutral-800">
        <div className="absolute top-0 left-1/2 h-[4px] w-16 -translate-x-1/2 rounded-b-[5px] bg-neutral-800/80" />
      </div>
    </div>
  );
}

function Phone({ block }: { block: ScreenshotName }) {
  const imageProps = {
    alt: "",
    height: PHONE_SHOT.height,
    loading: "lazy",
    sizes: `${PHONE_SCREEN_WIDTH}px`,
    width: PHONE_SHOT.width,
  } as const;
  return (
    <div
      className={cn("relative rounded-[18px] bg-neutral-900 p-1", DEVICE_EDGE)}
    >
      <span className="absolute top-10 -left-[2px] h-4 w-[2px] rounded-l-sm bg-neutral-700" />
      <span className="absolute top-[66px] -left-[2px] h-6 w-[2px] rounded-l-sm bg-neutral-700" />
      <span className="absolute top-[52px] -right-[2px] h-8 w-[2px] rounded-r-sm bg-neutral-700" />
      <div
        className="relative overflow-hidden rounded-[14px] bg-background"
        style={{ width: PHONE_SCREEN_WIDTH }}
      >
        <span className="absolute top-1 left-1/2 z-10 h-[7px] w-6 -translate-x-1/2 rounded-full bg-black" />
        <Image
          {...imageProps}
          className="block w-full dark:hidden"
          src={`/images/hero/${block}-mobile-light.webp`}
        />
        <Image
          {...imageProps}
          className="hidden w-full dark:block"
          src={`/images/hero/${block}-mobile-dark.webp`}
        />
      </div>
    </div>
  );
}

export function ResponsivePreview({ block }: { block: ScreenshotName }) {
  const { root, inView, reduced } = useDemo();
  const { ref: stageRef, scale } = useStageScale();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (inView || reduced) {
      setShown(true);
    }
  }, [inView, reduced]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative min-h-0 flex-1 select-none overflow-hidden"
      ref={root}
    >
      <div
        className="absolute inset-0 flex items-center justify-center"
        ref={stageRef}
      >
        <div
          className="relative shrink-0"
          style={{ height: STAGE_HEIGHT * scale, width: STAGE_WIDTH * scale }}
        >
          <div
            className="absolute top-0 left-0 origin-top-left"
            style={{
              height: STAGE_HEIGHT,
              transform: `scale(${scale})`,
              width: STAGE_WIDTH,
            }}
          >
            <Entrance className="bottom-0 left-2" index={0} shown={shown}>
              <Laptop block={block} />
            </Entrance>
            <Entrance className="right-8 bottom-0" index={1} shown={shown}>
              <Phone block={block} />
            </Entrance>
          </div>
        </div>
      </div>
    </div>
  );
}
