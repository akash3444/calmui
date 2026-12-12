"use client";

import { type RefObject, useEffect, useRef, useState } from "react";

const IN_VIEW_THRESHOLD = 0.25;

export type Sleep = (ms: number) => Promise<void>;

export function useInView(ref: RefObject<Element | null>) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: IN_VIEW_THRESHOLD }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);
  return inView;
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  return reduced;
}

export function useDemo<T extends Element = HTMLDivElement>() {
  const root = useRef<T>(null);
  const inView = useInView(root);
  const reduced = useReducedMotion();
  return { root, inView, play: inView && !reduced, reduced };
}

export function useDemoScript(
  enabled: boolean,
  script: (sleep: Sleep) => Promise<void>
) {
  const scriptRef = useRef(script);
  useEffect(() => {
    scriptRef.current = script;
  });

  useEffect(() => {
    if (!enabled) {
      return;
    }
    let alive = true;
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const sleep: Sleep = (ms) =>
      new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
          timers.delete(timer);
          if (alive) {
            resolve();
          } else {
            reject(new Error("Demo stopped"));
          }
        }, ms);
        timers.add(timer);
      });
    const loop = async () => {
      while (alive) {
        await scriptRef.current(sleep);
      }
    };
    loop().catch(() => undefined);
    return () => {
      alive = false;
      for (const timer of timers) {
        clearTimeout(timer);
      }
    };
  }, [enabled]);
}
