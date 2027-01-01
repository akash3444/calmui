"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  type FocusEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { Button } from "@/registry/bases/base/ui/button";

const EAGER_PHOTO_COUNT = 4;
const EDGE_TOLERANCE = 8;
const SCROLL_SETTLE_MS = 150;

const photo = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=900&h=1200&fit=crop`;

const stays = [
  {
    title: "A grass roof, a fjord, and nobody else",
    nights: "Three nights by the water",
    image: photo(2_581_922),
  },
  {
    title: "Snowed in, and happy about it",
    nights: "A long weekend in the forest",
    image: photo(754_268),
  },
  {
    title: "Breakfast outside with our coats on",
    nights: "Four nights in the hills",
    image: photo(2_360_673),
  },
  {
    title: "Waiting for dark on the dunes",
    nights: "Two nights by the sea",
    image: photo(731_082),
  },
  {
    title: "A log house with no phone signal",
    nights: "Five nights in the woods",
    image: photo(803_975),
  },
  {
    title: "White walls, open windows, warm evenings",
    nights: "A week in the south",
    image: photo(1_115_804),
  },
];

const getStops = (track: HTMLUListElement) => {
  const cards = Array.from(track.children) as HTMLElement[];
  return cards.map((card) => card.offsetLeft - cards[0].offsetLeft);
};

const Blog = () => {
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

  const scrollTrackTo = (track: HTMLUListElement, stop: number) => {
    const left = Math.min(stop, track.scrollWidth - track.clientWidth);
    targetRef.current = left;
    track.scrollTo({ left });
    clearTargetOnceSettled();
  };

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    const stops = getStops(track);
    const from = targetRef.current ?? track.scrollLeft;
    const nextStop =
      direction === 1
        ? stops.find((stop) => stop > from + EDGE_TOLERANCE)
        : stops.filter((stop) => stop < from - EDGE_TOLERANCE).at(-1);
    const fallback = direction === 1 ? track.scrollWidth : 0;
    scrollTrackTo(track, nextStop ?? fallback);
  };

  const revealFocusedCard = (event: FocusEvent<HTMLAnchorElement>) => {
    const link = event.currentTarget;
    const track = trackRef.current;
    const card = link.closest("li");
    if (!(track && card && link.matches(":focus-visible"))) {
      return;
    }
    const stops = getStops(track);
    const cardStart = stops[Array.from(track.children).indexOf(card)];
    const inset = Number.parseFloat(getComputedStyle(track).paddingLeft);
    const visibleWidth = track.clientWidth - inset * 2;
    const earliestStop = cardStart + card.offsetWidth - visibleWidth;
    const from = targetRef.current ?? track.scrollLeft;
    if (from > cardStart + EDGE_TOLERANCE) {
      scrollTrackTo(track, cardStart);
    } else if (from < earliestStop - EDGE_TOLERANCE) {
      const stop = stops.find((value) => value >= earliestStop);
      scrollTrackTo(track, Math.min(stop ?? cardStart, cardStart));
    }
  };

  return (
    <section className="overflow-hidden py-20">
      <div className="px-6">
        <div className="mx-auto flex max-w-(--breakpoint-xl) items-end justify-between gap-6">
          <div>
            <h2 className="text-balance font-medium text-4xl tracking-[-0.03em] md:text-5xl/[1.1]">
              Small houses, far away
            </h2>
            <p className="mt-4 text-pretty text-lg text-muted-foreground md:mt-5 md:text-xl">
              Stories from the quiet places our guests stayed this year.
            </p>
          </div>
          <div className="hidden gap-2 sm:flex">
            <Button
              aria-label="Previous stories"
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
              aria-label="Next stories"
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
        className="mt-9 flex snap-x snap-mandatory scroll-px-[max(1.5rem,calc((100%-80rem)/2))] gap-4 overflow-x-auto overscroll-x-contain px-[max(1.5rem,calc((100%-80rem)/2))] py-2 [scrollbar-width:none] motion-safe:scroll-smooth md:mt-13 md:gap-5"
        onScroll={handleScroll}
        ref={trackRef}
      >
        {stays.map(({ title, nights, image }, index) => (
          <li
            className="group relative aspect-3/4 w-[82%] max-w-92 shrink-0 snap-start overflow-hidden rounded-3xl bg-muted ring-ring ring-offset-4 ring-offset-background has-focus-visible:ring-2"
            key={title}
          >
            <Image
              alt=""
              className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:group-hover:scale-[1.02]"
              fill
              loading={index < EAGER_PHOTO_COUNT ? "eager" : "lazy"}
              sizes="(max-width: 640px) 82vw, 368px"
              src={image}
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-black/80 via-black/45 to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-black/40 to-black/10 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <h3 className="text-balance font-medium text-[1.375rem]/[1.2] tracking-[-0.02em] sm:text-2xl/[1.2]">
                <Link
                  className="outline-hidden after:absolute after:inset-0"
                  href="#"
                  onFocus={revealFocusedCard}
                >
                  {title}
                </Link>
              </h3>
              <p className="mt-2 text-white/85">{nights}</p>
            </div>
            <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-black/10 ring-inset dark:ring-white/10" />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Blog;
