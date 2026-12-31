import { type Breeze, paintBreeze, paintStill, planBreeze } from "./breeze";
import { type GrainShape, readGrain } from "./grain-shader";

export type GrainDrawing = GrainShape;

export interface GrainPlayer {
  destroy: () => void;
  play: (onEnd?: () => void) => boolean;
}

const MARGIN = 0.35;
const LONGEST_FRAME = 0.05;
const CLOCK_START = 10.02;

const details: Record<GrainDrawing, (step: number) => number> = {
  drives: (step) => (step === 0 ? 3 : 4),
  lock: (step) => step % 2,
  clock: (step) => (((CLOCK_START - step / 2) % 12) + 12) % 12,
};

const readInk = (element: Element): Uint8ClampedArray => {
  const pen = document.createElement("canvas").getContext("2d");
  if (!pen) {
    return new Uint8ClampedArray([0, 0, 0, 255]);
  }
  pen.fillStyle = getComputedStyle(element).color;
  pen.fillRect(0, 0, 1, 1);
  return pen.getImageData(0, 0, 1, 1).data;
};

export const createGrainPlayer = (
  frame: HTMLElement,
  drawing: GrainDrawing
): GrainPlayer => {
  const canvas = frame.querySelector("canvas");
  const pen = canvas?.getContext("2d");
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  const dark = window.matchMedia("(prefers-color-scheme: dark)");
  const detail = details[drawing];

  let step = calm.matches ? 1 : 0;
  let size = 0;
  let margin = 0;
  let ink: Uint8ClampedArray = new Uint8ClampedArray(4);
  let grains: Uint8Array = new Uint8Array();
  let breeze: Breeze | null = null;
  let time = 0;
  let last = 0;
  let request = 0;
  let finish: (() => void) | undefined;

  const read = (value: number) => readGrain(drawing, value, size, ink);

  const paint = () => {
    if (!(canvas && pen && size)) {
      return;
    }
    const image = pen.createImageData(canvas.width, canvas.height);
    const pixels = new Uint32Array(image.data.buffer);
    const [color] = new Uint32Array(new Uint8ClampedArray(ink).buffer);
    const put = (x: number, y: number) => {
      const column = Math.round(x) + margin;
      const row = Math.round(y) + margin;
      const isInside =
        column >= 0 && column < canvas.width && row >= 0 && row < canvas.height;
      if (isInside) {
        pixels[row * canvas.width + column] = color;
      }
    };
    if (breeze) {
      paintBreeze(breeze, time, size, put);
    } else {
      paintStill(grains, size, put);
    }
    pen.putImageData(image, 0, 0);
  };

  const stop = () => {
    cancelAnimationFrame(request);
    breeze = null;
    const done = finish;
    finish = undefined;
    done?.();
  };

  const tick = (now: number) => {
    if (!breeze) {
      return;
    }
    time += Math.min(LONGEST_FRAME, (now - last) / 1000);
    last = now;
    if (time >= breeze.end) {
      stop();
      paint();
      return;
    }
    paint();
    request = requestAnimationFrame(tick);
  };

  const redraw = () => {
    if (!(canvas && frame.clientWidth)) {
      return;
    }
    stop();
    size = frame.clientWidth;
    margin = Math.round(size * MARGIN);
    canvas.width = size + margin * 2;
    canvas.height = canvas.width;
    canvas.style.left = `${-margin}px`;
    canvas.style.top = `${-margin}px`;
    ink = readInk(frame);
    grains = read(detail(step));
    paint();
  };

  const play = (onEnd?: () => void) => {
    if (breeze || !size || calm.matches) {
      return false;
    }
    const from = detail(step);
    const to = detail(step + 1);
    const next = read(to);
    breeze = planBreeze({
      before: from === to ? read(detail(0)) : grains,
      after: next,
      size,
      isReplay: from === to,
      goesAround: drawing === "clock",
    });
    step += 1;
    grains = next;
    finish = onEnd;
    time = 0;
    last = performance.now();
    request = requestAnimationFrame(tick);
    return true;
  };

  redraw();

  const resize = new ResizeObserver(() => {
    if (frame.clientWidth !== size) {
      redraw();
    }
  });
  resize.observe(frame);
  const updateInk = () => {
    if (readInk(frame).join() !== ink.join()) {
      redraw();
    }
  };
  const theme = new MutationObserver(updateInk);
  theme.observe(document.documentElement, {
    attributeFilter: ["class", "data-theme", "style"],
  });
  dark.addEventListener("change", updateInk);

  return {
    play,
    destroy: () => {
      cancelAnimationFrame(request);
      resize.disconnect();
      theme.disconnect();
      dark.removeEventListener("change", updateInk);
    },
  };
};
