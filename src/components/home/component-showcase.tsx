"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import {
  type ComponentType,
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
} from "react";
import { Button } from "@/components/ui/button";
import { componentsMap } from "@/description/app-sidebar";
import { customizedComponents } from "@/description/customized-components";
import { cn } from "@/lib/utils";
import { TooltipProvider } from "@/registry/ui/tooltip";

const COLLAPSED_HEIGHT = "calc(24rem * 2.5 + 1rem * 2)";

const components = Object.entries(customizedComponents).map(
  ([slug, patterns]) => ({
    slug,
    title: componentsMap[slug]?.title ?? slug,
    url: componentsMap[slug]?.url ?? `/components/${slug}`,
    patternCount: patterns.length,
    defaultPattern: patterns[0],
  })
);

const totalPatterns = components.reduce(
  (sum, component) => sum + component.patternCount,
  0
);

const formatPatternCount = (count: number) =>
  `${count} ${count === 1 ? "pattern" : "patterns"}`;

const patternCache = new Map<string, ComponentType>();

const getPattern = (type: string, name: string) => {
  const cached = patternCache.get(name);
  if (cached) {
    return cached;
  }
  const Pattern = lazy(
    () => import(`@/components/customized/${type}/${name}.tsx`)
  );
  patternCache.set(name, Pattern);
  return Pattern;
};

function ComponentCard({
  component,
}: {
  component: (typeof components)[number];
}) {
  const { type, name } = component.defaultPattern;
  const Pattern = getPattern(type, name);

  return (
    <article className="flex h-[24rem] flex-col overflow-hidden rounded-3xl bg-muted">
      <div className="m-2 mb-0 min-h-0 flex-1 overflow-hidden rounded-2xl bg-background">
        <div className="items-center-safe flex size-full justify-center overflow-hidden p-6 [mask-image:linear-gradient(to_bottom,black_85%,transparent)]">
          <div className="flex w-full max-w-sm justify-center">
            <Suspense fallback={null}>
              <Pattern />
            </Suspense>
          </div>
        </div>
      </div>
      <Link
        className="group flex items-center justify-between gap-4 rounded-b-3xl px-6 py-5 outline-none focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2 sm:px-8"
        href={component.url}
      >
        <span className="font-medium text-base leading-6">
          {component.title}
        </span>
        <span className="flex items-center gap-1.5 text-foreground/60 text-sm tabular-nums transition-colors duration-150 group-hover:text-foreground dark:text-muted-foreground">
          {formatPatternCount(component.patternCount)}
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </span>
      </Link>
    </article>
  );
}

export function ComponentShowcase() {
  const [maxHeight, setMaxHeight] = useState(COLLAPSED_HEIGHT);
  const expanded = maxHeight !== COLLAPSED_HEIGHT;
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) {
      return;
    }
    const hideClippedCards = () => {
      const visibleHeight = grid.clientHeight;
      for (const card of grid.querySelectorAll("article")) {
        card.inert =
          !expanded && card.offsetTop + card.offsetHeight > visibleHeight;
      }
    };
    hideClippedCards();
    window.addEventListener("resize", hideClippedCards);
    return () => window.removeEventListener("resize", hideClippedCards);
  }, [expanded]);

  const expand = () => {
    const grid = gridRef.current;
    if (!grid) {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setMaxHeight("none");
      return;
    }
    const onTransitionEnd = (event: TransitionEvent) => {
      if (event.target !== grid || event.propertyName !== "max-height") {
        return;
      }
      grid.removeEventListener("transitionend", onTransitionEnd);
      setMaxHeight("none");
    };
    grid.addEventListener("transitionend", onTransitionEnd);
    setMaxHeight(`${grid.scrollHeight}px`);
  };

  return (
    <TooltipProvider>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-4">
          <h2 className="max-w-[24ch] text-balance font-heading font-medium text-3xl leading-[1.12] tracking-[-0.025em] sm:text-[44px]">
            Patterns for the components you already use
          </h2>
          <p className="max-w-[48ch] text-pretty text-muted-foreground leading-relaxed">
            {totalPatterns} variations of {components.length} shadcn/ui
            components, from a password input to a sortable table.
          </p>
        </div>
        <Button
          className="-ml-2.5 w-fit lg:ml-0"
          nativeButton={false}
          render={<Link href="/components/accordion" />}
          variant="ghost"
        >
          Browse components
          <ArrowRight data-icon="inline-end" />
        </Button>
      </div>

      <div className="relative mt-12 lg:mt-16">
        <div
          className="overflow-clip transition-[max-height] duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] motion-reduce:transition-none"
          ref={gridRef}
          style={{ maxHeight }}
        >
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {components.map((component) => (
              <ComponentCard component={component} key={component.slug} />
            ))}
          </div>
        </div>
        <div
          className={cn(
            "absolute inset-x-0 -bottom-1 z-10 flex h-48 items-end justify-center bg-linear-to-t from-30% from-background to-transparent pb-6 transition-opacity duration-300",
            expanded && "pointer-events-none opacity-0"
          )}
        >
          {!expanded && (
            <Button onClick={expand} variant="outline">
              View more
              <ChevronDown data-icon="inline-end" />
            </Button>
          )}
        </div>
      </div>
    </TooltipProvider>
  );
}
