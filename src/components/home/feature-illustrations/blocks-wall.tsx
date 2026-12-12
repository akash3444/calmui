import { cn } from "@/lib/utils";
import {
  BlockShot,
  PAUSE_OFFSCREEN,
  type ScreenshotName,
  SURFACE_RING,
} from "./block-shot";
import { OffscreenPause } from "./offscreen-pause";

const COLUMNS: {
  duration: number;
  reverse: boolean;
  shots: ScreenshotName[];
}[] = [
  {
    duration: 40,
    reverse: false,
    shots: ["hero-02", "stats-07", "faq-08", "pricing-04"],
  },
  {
    duration: 46,
    reverse: true,
    shots: ["pricing-04", "features-13", "testimonials-04", "cta-02"],
  },
  {
    duration: 42,
    reverse: false,
    shots: ["testimonials-04", "login-02", "cta-02", "hero-02"],
  },
];

const LOOP_COPIES = [0, 1];

export function BlocksWall() {
  return (
    <OffscreenPause
      aria-hidden="true"
      className="pointer-events-none relative min-h-0 flex-1 select-none overflow-hidden [mask-composite:intersect] [mask-image:linear-gradient(to_bottom,transparent,#000_30%,#000_65%,transparent),linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] [perspective:1400px]"
    >
      <div className="absolute inset-[-45%_-8%_-30%_-8%] grid grid-cols-3 gap-4 [transform:rotateX(28deg)_rotateZ(-10deg)_rotateY(6deg)]">
        {COLUMNS.map((column) => (
          <div className="overflow-y-clip" key={column.shots.join()}>
            <div
              className={cn(
                "flex animate-hero-scroll flex-col motion-reduce:animate-none",
                PAUSE_OFFSCREEN,
                column.reverse && "[animation-direction:reverse]"
              )}
              style={{ animationDuration: `${column.duration}s` }}
            >
              {LOOP_COPIES.map((copy) => (
                <div className="flex flex-col gap-4 pb-4" key={copy}>
                  {column.shots.map((name) => (
                    <div
                      className={cn("overflow-hidden rounded-xl", SURFACE_RING)}
                      key={name}
                    >
                      <BlockShot
                        className="outline-0"
                        name={name}
                        sizes="(min-width: 1024px) 20vw, 33vw"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </OffscreenPause>
  );
}
