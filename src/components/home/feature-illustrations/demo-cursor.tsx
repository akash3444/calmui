import { cn } from "@/lib/utils";

const CURSOR_MOVE_MS = 800;
const CURSOR_FADE_MS = 200;

export interface CursorState {
  clicks: number;
  pressed: boolean;
  visible: boolean;
  x: number;
  y: number;
}

export const CURSOR_HIDDEN: CursorState = {
  clicks: 0,
  pressed: false,
  visible: false,
  x: 0,
  y: 0,
};

export function pointIn(
  container: Element | null,
  target: Element | null,
  fractionX = 0.5,
  fractionY = 0.5
) {
  if (!(container && target)) {
    return { x: 0, y: 0 };
  }
  const outer = container.getBoundingClientRect();
  const inner = target.getBoundingClientRect();
  return {
    x: inner.left - outer.left + inner.width * fractionX,
    y: inner.top - outer.top + inner.height * fractionY,
  };
}

export function DemoCursor({ state }: { state: CursorState }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 z-10 transition-[transform,opacity] ease-[cubic-bezier(0.645,0.045,0.355,1)]"
      style={{
        opacity: state.visible ? 1 : 0,
        transform: `translate3d(${state.x}px, ${state.y}px, 0)`,
        transitionDuration: `${CURSOR_MOVE_MS}ms, ${CURSOR_FADE_MS}ms`,
      }}
    >
      {state.clicks > 0 && (
        <span
          className="absolute -top-3 -left-3 size-6 animate-click-ring rounded-full border-2 border-primary"
          key={state.clicks}
        />
      )}
      <svg
        aria-hidden="true"
        className={cn(
          "-translate-x-[3px] -translate-y-[2px] drop-shadow-[0_2px_3px_rgb(0_0_0/0.25)] transition-transform duration-150 ease-out",
          state.pressed ? "scale-[0.85]" : "scale-100"
        )}
        fill="none"
        height="22"
        viewBox="0 0 18 22"
        width="18"
      >
        <path
          d="M1.5 1.5v16.2l4.1-3.9 2.7 6.4 2.9-1.2-2.7-6.3h5.9L1.5 1.5Z"
          fill="#0a0a0a"
          stroke="#fff"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}

export function WindowDots() {
  return (
    <div aria-hidden="true" className="flex gap-1">
      <span className="size-2 rounded-full bg-foreground/12" />
      <span className="size-2 rounded-full bg-foreground/12" />
      <span className="size-2 rounded-full bg-foreground/12" />
    </div>
  );
}
