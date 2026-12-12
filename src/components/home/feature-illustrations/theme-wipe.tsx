import { MoonIcon, SunIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  BlockShot,
  FADE_BOTTOM,
  PAUSE_OFFSCREEN,
  SURFACE_RING,
} from "./block-shot";
import { OffscreenPause } from "./offscreen-pause";

const SIZES = "(min-width: 1024px) 30vw, 90vw";

export function ThemeWipe() {
  return (
    <OffscreenPause
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative min-h-0 flex-1 select-none px-6 pt-6 sm:px-8 sm:pt-8",
        FADE_BOTTOM
      )}
    >
      <div
        className={cn(
          "relative h-full overflow-hidden rounded-t-xl",
          SURFACE_RING
        )}
      >
        <BlockShot
          className="h-full object-cover object-top outline-0"
          name="features-13"
          sizes={SIZES}
          theme="light"
        />
        <div
          className={cn(
            "absolute inset-0 animate-theme-wipe-clip motion-reduce:animate-none motion-reduce:[clip-path:inset(0_0_0_50%)]",
            PAUSE_OFFSCREEN
          )}
        >
          <BlockShot
            className="h-full object-cover object-top outline-0"
            name="features-13"
            sizes={SIZES}
            theme="dark"
          />
        </div>
        <div
          className={cn(
            "absolute inset-0 animate-theme-wipe-handle motion-reduce:translate-x-1/2 motion-reduce:animate-none",
            PAUSE_OFFSCREEN
          )}
        >
          <div className="absolute inset-y-0 left-0 w-px -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgb(0_0_0/0.15)]" />
          <div className="absolute top-1/2 left-0 flex h-8 -translate-x-1/2 -translate-y-1/2 items-center gap-1 rounded-full bg-white px-2 text-neutral-900 shadow-[0_2px_8px_rgb(0_0_0/0.25)]">
            <SunIcon className="size-3.5" />
            <span className="h-3 w-px bg-neutral-300" />
            <MoonIcon className="size-3.5" />
          </div>
        </div>
      </div>
    </OffscreenPause>
  );
}
