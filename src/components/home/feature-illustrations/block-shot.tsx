import Image from "next/image";
import { cn } from "@/lib/utils";

const SCREENSHOT_WIDTH = 1280;

export const SURFACE_RING =
  "shadow-[0_0_0_1px_rgb(0_0_0/0.06),0_1px_3px_rgb(0_0_0/0.05)] dark:shadow-[0_0_0_1px_rgb(255_255_255/0.09)]";

export const FADE_BOTTOM =
  "[mask-image:linear-gradient(to_bottom,#000_72%,transparent)]";

export const FADE_BOTTOM_RIGHT =
  "[mask-composite:intersect] [mask-image:linear-gradient(to_bottom,#000_72%,transparent),linear-gradient(to_right,#000_75%,transparent)]";

export const PAUSE_OFFSCREEN =
  "group-data-offscreen/offscreen:[animation-play-state:paused]";

export const SCREENSHOT_HEIGHTS = {
  "cta-02": 425,
  "faq-08": 562,
  "features-13": 820,
  "hero-02": 565,
  "login-02": 820,
  "pricing-04": 774,
  "stats-07": 534,
  "testimonials-04": 710,
} as const;

export type ScreenshotName = keyof typeof SCREENSHOT_HEIGHTS;

export function BlockShot({
  name,
  sizes,
  className,
  theme,
}: {
  name: ScreenshotName;
  sizes: string;
  className?: string;
  theme?: "light" | "dark";
}) {
  const imageProps = {
    alt: "",
    height: SCREENSHOT_HEIGHTS[name],
    loading: "lazy",
    sizes,
    width: SCREENSHOT_WIDTH,
  } as const;
  const base =
    "-outline-offset-1 block w-full outline-1 outline-black/10 dark:outline-white/10";

  if (theme) {
    return (
      <Image
        {...imageProps}
        className={cn(base, className)}
        src={`/images/hero/${name}-${theme}.webp`}
      />
    );
  }

  return (
    <>
      <Image
        {...imageProps}
        className={cn(base, "dark:hidden", className)}
        src={`/images/hero/${name}-light.webp`}
      />
      <Image
        {...imageProps}
        className={cn(base, "hidden dark:block", className)}
        src={`/images/hero/${name}-dark.webp`}
      />
    </>
  );
}
