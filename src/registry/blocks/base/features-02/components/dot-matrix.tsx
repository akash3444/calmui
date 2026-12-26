"use client";

import { useEffect, useRef } from "react";

type Field = (x: number, y: number, time: number) => number;

const COLUMNS = 20;
const ROWS = 25;
const INTRO_MS = 3500;
const REST_TIME = 1.6;

const ripple: Field = (x, y, time) => {
  const distance = Math.hypot(x - 0.62, (y - 0.4) * 1.25);
  const wave = 0.5 + 0.5 * Math.cos(distance * 26 - time * 2.4);
  return wave * Math.exp(-distance * 2.6) + Math.exp(-distance * 16);
};

const rise: Field = (x, y, time) => {
  const step = Math.floor(x * 5);
  const top = 0.78 - step * 0.14 - Math.sin(time * 1.4 + step * 0.9) * 0.05;
  return y > top ? 0.28 + 0.72 * Math.max(0, 1 - (y - top) * 2.6) : 0.06;
};

const wave: Field = (x, y, time) => {
  const line =
    0.5 +
    Math.sin(x * 6.2 + time * 1.3) * 0.16 +
    Math.sin(x * 11 - time * 0.8) * 0.06;
  return Math.exp(-(((y - line) / 0.1) ** 2)) + (y > line ? 0.2 : 0.05);
};

const patterns = { ripple, rise, wave };

export type DotPattern = keyof typeof patterns;

export const DotMatrix = ({ pattern }: { pattern: DotPattern }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!(canvas && context)) {
      return;
    }

    const hoverTarget = canvas.closest("[data-slot=feature]") ?? canvas;

    const field = patterns[pattern];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
    let time = REST_TIME;
    let speed = 0;
    let hovered = false;
    let introUntil = 0;
    let previous = 0;
    let frame = 0;

    const draw = () => {
      const { width, height } = canvas;
      const cell = width / COLUMNS;
      context.clearRect(0, 0, width, height);
      context.fillStyle = getComputedStyle(canvas).color;
      context.beginPath();
      for (let row = 0; row < ROWS; row += 1) {
        for (let column = 0; column < COLUMNS; column += 1) {
          const value = field(
            (column + 0.5) / COLUMNS,
            (row + 0.5) / ROWS,
            time
          );
          const radius = cell * (0.06 + 0.36 * Math.min(1, value));
          const cx = (column + 0.5) * cell;
          const cy = (row + 0.5) * cell;
          context.moveTo(cx + radius, cy);
          context.arc(cx, cy, radius, 0, Math.PI * 2);
        }
      }
      context.fill();
    };

    const tick = (now: number) => {
      const elapsed = Math.min(0.05, (now - previous) / 1000);
      previous = now;
      const target = hovered || now < introUntil ? 1 : 0;
      speed += (target - speed) * Math.min(1, elapsed * 4);
      time += elapsed * speed;
      draw();
      frame = target === 0 && speed < 0.01 ? 0 : requestAnimationFrame(tick);
    };

    const start = () => {
      if (still.matches || frame) {
        return;
      }
      previous = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const enter = () => {
      hovered = true;
      start();
    };
    const leave = () => {
      hovered = false;
    };

    const resize = new ResizeObserver(() => {
      const ratio = window.devicePixelRatio || 1;
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      draw();
      canvas.dataset.ready = "";
    });
    resize.observe(canvas);

    const view = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          introUntil = performance.now() + INTRO_MS;
          start();
          view.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    view.observe(canvas);

    const theme = new MutationObserver(draw);
    theme.observe(document.documentElement, {
      attributeFilter: ["class", "data-theme", "style"],
    });
    systemTheme.addEventListener("change", draw);
    hoverTarget.addEventListener("pointerenter", enter);
    hoverTarget.addEventListener("pointerleave", leave);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      view.disconnect();
      theme.disconnect();
      systemTheme.removeEventListener("change", draw);
      hoverTarget.removeEventListener("pointerenter", enter);
      hoverTarget.removeEventListener("pointerleave", leave);
    };
  }, [pattern]);

  return (
    <canvas
      className="aspect-4/5 w-full opacity-0 transition-opacity duration-200 ease-out data-ready:opacity-100"
      ref={canvasRef}
    />
  );
};
