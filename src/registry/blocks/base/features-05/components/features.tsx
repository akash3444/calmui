"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/registry/bases/base/ui/button";
import {
  Gauge,
  Keypad,
  Knob,
  Laurel,
  Overview,
  Sliders,
} from "./illustrations";

const EDGE_TOLERANCE = 8;
const SCROLL_SETTLE_MS = 150;

const features = [
  {
    title: "Identify Opportunities",
    description: "See what people search for that nobody covers yet.",
    Illustration: Keypad,
  },
  {
    title: "Build Authority",
    description: "Publish work that shows what you know, all in one place.",
    Illustration: Laurel,
  },
  {
    title: "Instant Insights",
    description: "Open one page and know what changed since yesterday.",
    Illustration: Overview,
  },
  {
    title: "Engage with Your Audience",
    description: "Run polls and quizzes, and watch the answers come in.",
    Illustration: Sliders,
  },
  {
    title: "Automate Your Workflow",
    description: "Set a rule once and let it handle the repeat work.",
    Illustration: Knob,
  },
  {
    title: "Accelerate Growth",
    description: "Find what’s working, then put more behind it.",
    Illustration: Gauge,
  },
];

const Features = () => {
  const trackRef = useRef<HTMLUListElement>(null);
  const targetRef = useRef<number | null>(null);
  const settleTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateEdges = useCallback(() => {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    const start = track.scrollLeft < EDGE_TOLERANCE;
    const end =
      track.scrollLeft > track.scrollWidth - track.clientWidth - EDGE_TOLERANCE;
    setEdges((current) =>
      current.start === start && current.end === end ? current : { start, end }
    );
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => {
      window.removeEventListener("resize", updateEdges);
      clearTimeout(settleTimerRef.current);
    };
  }, [updateEdges]);

  const clearTargetOnceSettled = () => {
    clearTimeout(settleTimerRef.current);
    settleTimerRef.current = setTimeout(() => {
      targetRef.current = null;
    }, SCROLL_SETTLE_MS);
  };

  const handleScroll = () => {
    updateEdges();
    clearTargetOnceSettled();
  };

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    const cards = Array.from(track.querySelectorAll("li"));
    const stops = cards.map((card) => card.offsetLeft - cards[0].offsetLeft);
    const maxScroll = track.scrollWidth - track.clientWidth;
    const from = targetRef.current ?? track.scrollLeft;
    const nextStop =
      direction === 1
        ? stops.find((stop) => stop > from + EDGE_TOLERANCE)
        : stops.filter((stop) => stop < from - EDGE_TOLERANCE).at(-1);
    const fallback = direction === 1 ? maxScroll : 0;
    const left = Math.min(nextStop ?? fallback, maxScroll);
    targetRef.current = left;
    track.scrollTo({ left });
    clearTargetOnceSettled();
  };

  return (
    <div className="overflow-hidden py-20">
      <div className="px-6">
        <div className="mx-auto flex max-w-(--breakpoint-lg) items-end justify-between gap-6">
          <div>
            <h2 className="max-w-2xl text-balance font-medium text-4xl tracking-[-0.03em] md:text-5xl/[1.1]">
              What makes it different
            </h2>
            <p className="mt-4 max-w-2xl text-pretty text-lg text-muted-foreground md:mt-5 md:text-xl">
              Find what to write, publish it, and see what works.
            </p>
          </div>
          <div className="hidden gap-2 sm:flex">
            <Button
              aria-label="Previous feature"
              className="size-11 rounded-full aria-disabled:pointer-events-none aria-disabled:opacity-50"
              disabled={edges.start}
              focusableWhenDisabled
              onClick={() => scrollByCard(-1)}
              size="icon"
              variant="secondary"
            >
              <ArrowLeft className="size-5" />
            </Button>
            <Button
              aria-label="Next feature"
              className="size-11 rounded-full aria-disabled:pointer-events-none aria-disabled:opacity-50"
              disabled={edges.end}
              focusableWhenDisabled
              onClick={() => scrollByCard(1)}
              size="icon"
              variant="secondary"
            >
              <ArrowRight className="size-5" />
            </Button>
          </div>
        </div>
      </div>
      <ul
        aria-label="Features"
        className="mt-8 flex snap-x snap-mandatory scroll-px-[max(1.5rem,calc((100%-64rem)/2))] gap-4 overflow-x-auto overscroll-x-contain px-[max(1.5rem,calc((100%-64rem)/2))] py-2 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2 motion-safe:scroll-smooth sm:mt-12"
        onScroll={handleScroll}
        ref={trackRef}
        tabIndex={0}
      >
        {features.map(({ title, description, Illustration }) => (
          <li
            className="flex w-[82%] max-w-[calc((64rem-2rem)/3)] shrink-0 snap-start flex-col rounded-3xl bg-muted p-2 dark:bg-card"
            key={title}
          >
            <div className="pointer-events-none aspect-41/36 select-none overflow-hidden rounded-xl bg-background ring-1 ring-foreground/8">
              <Illustration />
            </div>
            <div className="px-4 pt-6 pb-5">
              <h3 className="font-medium text-xl tracking-[-0.015em]">
                {title}
              </h3>
              <p className="mt-1.5 text-pretty text-base text-foreground/70">
                {description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Features;
