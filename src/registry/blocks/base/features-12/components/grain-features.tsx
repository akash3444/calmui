"use client";

import { useEffect, useRef } from "react";
import {
  createGrainPlayer,
  type GrainDrawing,
  type GrainPlayer,
} from "./grain-player";
import { canDrawGrain } from "./grain-shader";

const FIRST_PAUSE = 600;
const PAUSE = 1500;
const HOVER_DELAY = 100;

export interface GrainFeature {
  description: string;
  drawing: GrainDrawing;
  title: string;
}

const playInOrder = (cards: HTMLElement[], drawings: GrainDrawing[]) => {
  const frames = cards.map(
    (card) => card.querySelector<HTMLElement>("[data-grain]") ?? card
  );
  const players = new Map<number, GrainPlayer>();
  const waiting: number[] = [];
  const visible = new Set<number>();
  const played = new Set<number>();
  const listeners = new AbortController();
  const { signal } = listeners;
  let drawTimer = 0;
  let introTimer = 0;
  let hoverTimer = 0;
  let isIntroPlaying = false;

  const findNext = () =>
    frames.findIndex(
      (_, index) =>
        players.has(index) && visible.has(index) && !played.has(index)
    );

  const playNext = () => {
    introTimer = 0;
    const next = findNext();
    const player = players.get(next);
    if (!player) {
      return;
    }
    played.add(next);
    isIntroPlaying = player.play(() => {
      isIntroPlaying = false;
      queueNext(PAUSE);
    });
  };

  const queueNext = (pause: number) => {
    if (introTimer || isIntroPlaying || findNext() === -1) {
      return;
    }
    introTimer = window.setTimeout(playNext, pause);
  };

  const replay = (index: number) => {
    if (players.get(index)?.play()) {
      played.add(index);
    }
  };

  const drawNext = () => {
    drawTimer = 0;
    const index = waiting.shift();
    if (index === undefined) {
      queueNext(FIRST_PAUSE);
      return;
    }
    if (canDrawGrain()) {
      players.set(index, createGrainPlayer(frames[index], drawings[index]));
    } else {
      frames[index].hidden = true;
    }
    drawTimer = window.setTimeout(drawNext);
  };

  const nearby = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) {
          nearby.unobserve(target);
          waiting.push(frames.indexOf(target as HTMLElement));
        }
      }
      if (waiting.length && !drawTimer) {
        drawTimer = window.setTimeout(drawNext);
      }
    },
    { rootMargin: "300px" }
  );

  const onScreen = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        const index = frames.indexOf(target as HTMLElement);
        if (isIntersecting) {
          visible.add(index);
        } else {
          visible.delete(index);
        }
      }
      queueNext(played.size ? PAUSE : FIRST_PAUSE);
    },
    { threshold: 0.6 }
  );

  for (const [index, card] of cards.entries()) {
    nearby.observe(frames[index]);
    onScreen.observe(frames[index]);
    card.addEventListener(
      "pointerenter",
      ({ pointerType }) => {
        if (pointerType === "mouse") {
          window.clearTimeout(hoverTimer);
          hoverTimer = window.setTimeout(replay, HOVER_DELAY, index);
        }
      },
      { signal }
    );
    card.addEventListener(
      "pointerleave",
      () => window.clearTimeout(hoverTimer),
      { signal }
    );
    card.addEventListener("click", () => replay(index), { signal });
  }

  return () => {
    window.clearTimeout(drawTimer);
    window.clearTimeout(introTimer);
    window.clearTimeout(hoverTimer);
    nearby.disconnect();
    onScreen.disconnect();
    listeners.abort();
    for (const player of players.values()) {
      player.destroy();
    }
  };
};

export const GrainFeatures = ({ features }: { features: GrainFeature[] }) => {
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!list.current) {
      return;
    }
    return playInOrder(
      [...list.current.children] as HTMLElement[],
      features.map(({ drawing }) => drawing)
    );
  }, [features]);

  return (
    <div
      className="mt-8 grid gap-12 md:mt-10 md:grid-cols-3 md:gap-6"
      ref={list}
    >
      {features.map(({ title, description }) => (
        <div className="text-center" key={title}>
          <div
            aria-hidden="true"
            className="pointer-events-none relative mx-auto aspect-square w-full max-w-88 text-foreground"
            data-grain
          >
            <canvas className="absolute max-w-none [image-rendering:pixelated]" />
          </div>
          <h3 className="mt-3 text-balance font-medium text-xl tracking-[-0.015em]">
            {title}
          </h3>
          <p className="mx-auto mt-1.5 max-w-72 text-balance text-muted-foreground">
            {description}
          </p>
        </div>
      ))}
    </div>
  );
};
