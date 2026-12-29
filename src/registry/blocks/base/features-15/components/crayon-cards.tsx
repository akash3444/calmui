"use client";

import { type RefObject, useEffect, useRef, useState } from "react";
import { CrayonCard, type CrayonCardContent } from "./crayon-card";

const getCenteredIndex = (container: HTMLElement) => {
  const middle = window.innerHeight / 2;
  const row = Array.from(container.children, (card, index) => ({
    index,
    rect: card.getBoundingClientRect(),
  })).filter(({ rect }) => rect.top <= middle && rect.bottom > middle);

  if (row.length === 0) {
    return null;
  }

  const { top, height } = row[0].rect;
  const progress = (middle - top) / height;
  const position = Math.min(row.length - 1, Math.floor(progress * row.length));

  return row[position].index;
};

const useCenteredIndex = (ref: RefObject<HTMLElement | null>) => {
  const [centeredIndex, setCenteredIndex] = useState<number | null>(null);

  useEffect(() => {
    const touchOnly = window.matchMedia("(hover: none)");
    const controller = new AbortController();
    const { signal } = controller;

    const update = () => {
      setCenteredIndex(
        touchOnly.matches && ref.current ? getCenteredIndex(ref.current) : null
      );
    };

    update();
    window.addEventListener("scroll", update, { passive: true, signal });
    window.addEventListener("resize", update, { signal });
    touchOnly.addEventListener("change", update, { signal });

    return () => controller.abort();
  }, [ref]);

  return centeredIndex;
};

export const CrayonCards = ({ cards }: { cards: CrayonCardContent[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const centeredIndex = useCenteredIndex(ref);
  const activeIndex = hoveredIndex ?? focusedIndex ?? centeredIndex;

  return (
    <div
      className="mt-12 grid gap-5 sm:grid-cols-2 md:mt-16 lg:grid-cols-4"
      ref={ref}
    >
      {cards.map((card, index) => (
        <CrayonCard
          {...card}
          isActive={index === activeIndex}
          key={card.title}
          onBlur={() => setFocusedIndex(null)}
          onFocus={(event) => {
            if (event.currentTarget.matches(":focus-visible")) {
              setFocusedIndex(index);
            }
          }}
          onPointerEnter={(event) => {
            if (event.pointerType !== "touch") {
              setHoveredIndex(index);
            }
          }}
          onPointerLeave={() => setHoveredIndex(null)}
        />
      ))}
    </div>
  );
};
