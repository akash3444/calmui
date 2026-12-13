import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { HeroActions } from "@/components/home/hero-actions";
import { cn } from "@/lib/utils";

// Matches the capture viewport so next/image gets the true aspect ratio.
const SCREENSHOT_WIDTH = 1280;
const COLUMN_STAGGER_MS = 70;

interface Shot {
  height: number;
  label: string;
  name: string;
  width?: number;
}

// Strongest previews go in columns 2 and 3 because column 1 sits under the headline.
const COLUMNS: {
  duration: number;
  reverse: boolean;
  shots: Shot[];
}[] = [
  {
    duration: 70,
    reverse: false,
    shots: [
      { name: "faq-08", label: "FAQ", height: 562 },
      { name: "cta-02", label: "Call to action", height: 425 },
      { name: "team-01", label: "Team", height: 633 },
      {
        name: "setup-guide-01",
        label: "Setup guide",
        height: 520,
        width: 1024,
      },
    ],
  },
  {
    duration: 85,
    reverse: true,
    shots: [
      { name: "pricing-04", label: "Pricing", height: 774 },
      { name: "features-13", label: "Features", height: 820 },
      { name: "login-02", label: "Login", height: 820 },
      { name: "integrations-05", label: "Integrations", height: 575 },
    ],
  },
  {
    duration: 75,
    reverse: false,
    shots: [
      { name: "hero-02", label: "Hero", height: 565 },
      { name: "testimonials-04", label: "Testimonials", height: 710 },
      { name: "stats-07", label: "Stats", height: 534 },
      { name: "profile-02", label: "Profile", height: 820 },
    ],
  },
];

const BLOCK_NUMBER = /\d+$/;
const BLOCK_NUMBER_SUFFIX = /-\d+$/;
// Two copies so scrolling by half the track loops without a seam.
const MARQUEE_COPIES = [0, 1];
// Above-the-fold shots skip lazy loading so the hero isn't empty on first paint.
const EAGER_SHOTS_PER_COLUMN = 3;
const IMAGE_SIZES =
  "(min-width: 1536px) 500px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

// Keeps the headline readable over the moving screenshots.
const textBackdrop: CSSProperties = {
  maskImage: [
    "linear-gradient(to right, #000 calc(100% - 320px), transparent)",
    "linear-gradient(to bottom, #000 calc(100% - 280px), transparent)",
  ].join(", "),
  maskComposite: "intersect",
};

type ShotLoading = "lazy" | "eager" | "first";

// Not focusable: cards drift off-screen and under the headline, and Explore Blocks reaches the same pages.
function ShotCard({ shot, loading }: { shot: Shot; loading: ShotLoading }) {
  const number = shot.name.match(BLOCK_NUMBER)?.[0];
  const category = shot.name.replace(BLOCK_NUMBER_SUFFIX, "");
  const imageProps = {
    alt: "",
    fetchPriority: loading === "first" ? "high" : undefined,
    height: shot.height,
    loading: loading === "lazy" ? "lazy" : "eager",
    sizes: IMAGE_SIZES,
    width: shot.width ?? SCREENSHOT_WIDTH,
  } as const;

  return (
    <Link
      className="relative block overflow-hidden rounded-xl border bg-muted bg-clip-padding shadow-xs/5 transition-[border-color] duration-150 hover:border-foreground/25"
      href={`/blocks/categories/${category}`}
      tabIndex={-1}
    >
      <Image
        {...imageProps}
        className="w-full dark:hidden"
        src={`/images/hero/${shot.name}-light.webp`}
      />
      <Image
        {...imageProps}
        className="hidden w-full dark:block"
        src={`/images/hero/${shot.name}-dark.webp`}
      />
      <span className="pointer-events-none absolute start-3 bottom-3 flex items-center gap-1.5 rounded-md border bg-background/95 px-2 py-1 font-medium text-xs shadow-xs max-sm:hidden">
        {shot.label}
        <span className="text-muted-foreground">{number}</span>
      </span>
    </Link>
  );
}

function shotLoading(
  copy: number,
  visibleCopy: number,
  shotIndex: number
): ShotLoading {
  if (copy !== visibleCopy || shotIndex >= EAGER_SHOTS_PER_COLUMN) {
    return "lazy";
  }
  return shotIndex === 0 ? "first" : "eager";
}

export function Hero() {
  return (
    <section className="relative overflow-hidden lg:h-[calc(100svh-3.5rem)] lg:max-h-[960px] lg:min-h-[720px]">
      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-(--breakpoint-2xl) px-6 pt-14 lg:pt-24">
        <div className="pointer-events-auto relative isolate flex max-w-[44rem] flex-col items-start xl:w-1/2 xl:max-w-none">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-40 -right-80 -bottom-80 -left-6 -z-10 bg-background max-lg:hidden"
            style={textBackdrop}
          />
          <h1 className="max-w-[18ch] text-balance font-heading font-medium text-4xl leading-[1.06] tracking-[-0.045em] sm:text-5xl lg:text-[60px] xl:text-[64px]">
            A running start for whatever you're building
          </h1>
          <p className="mt-5 max-w-[46ch] text-pretty text-base text-muted-foreground leading-relaxed sm:text-lg">
            Explore ready-to-use page blocks and components. Find a section you
            like, copy the code, and make it your own.
          </p>
          <div className="mt-8">
            <HeroActions />
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="relative mt-12 max-h-[480px] overflow-hidden sm:max-h-[720px] lg:absolute lg:inset-0 lg:mt-0 lg:max-h-none"
      >
        <div className="mx-auto grid w-full max-w-(--breakpoint-2xl) grid-cols-1 items-start gap-4 px-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5 lg:pt-6">
          {COLUMNS.map((column, index) => (
            <div
              className={cn(
                "animate-hero-rise motion-reduce:animate-none",
                index === 0 && "max-lg:hidden",
                index === 1 && "max-sm:hidden"
              )}
              key={column.shots[0].name}
              style={{ animationDelay: `${index * COLUMN_STAGGER_MS}ms` }}
            >
              <div
                className={cn(
                  "flex animate-hero-scroll flex-col motion-reduce:animate-none hover:[animation-play-state:paused]",
                  column.reverse && "[animation-direction:reverse]"
                )}
                style={{ animationDuration: `${column.duration}s` }}
              >
                {MARQUEE_COPIES.map((copy) => (
                  <div
                    className="flex flex-col gap-4 pb-4 lg:gap-5 lg:pb-5"
                    key={copy}
                  >
                    {column.shots.map((shot, shotIndex) => (
                      <ShotCard
                        key={shot.name}
                        loading={shotLoading(
                          copy,
                          column.reverse ? 1 : 0,
                          shotIndex
                        )}
                        shot={shot}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-linear-to-t from-transparent to-background lg:h-32"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-linear-to-b from-transparent to-background"
        />
      </div>
    </section>
  );
}
