"use client";

import { Check, LoaderCircleIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { registryItemAlias } from "@/config/site";
import { packageManagers } from "@/description/package-managers";
import { cn } from "@/lib/utils";
import { usePackageManager } from "@/providers/package-manager-provider";
import { FADE_BOTTOM_RIGHT } from "./block-shot";
import { WindowDots } from "./demo-cursor";
import { useDemo, useDemoScript } from "./use-demo";

type StepState = "pending" | "done";

interface TerminalState {
  files: number;
  steps: StepState[];
  typed: number;
}

const IDLE_TERMINAL: TerminalState = { files: 0, steps: [], typed: 0 };

const STEPS = [
  "Checking registry.",
  "Installing dependencies.",
  "Created {count} files:",
];
const TYPE_MS = 28;
const STEP_RUN_MS = [500, 900, 350];
const FILE_STAGGER_MS = 110;
const FADE_SAFE_RATIO = 0.72;
const BODY_PADDING_PX = 12;

function StepLine({ text, state }: { text: string; state: StepState }) {
  const done = state === "done";
  return (
    <p className="flex items-center gap-2">
      {done ? (
        <Check className="size-3 shrink-0 text-green-600 dark:text-green-400" />
      ) : (
        <LoaderCircleIcon className="size-3 shrink-0 animate-spin text-muted-foreground" />
      )}
      <span className={done ? "text-foreground" : "text-muted-foreground"}>
        {text}
      </span>
    </p>
  );
}

export function InstallDemo({
  block,
  files,
}: {
  block: string;
  files: string[];
}) {
  const { root, play, reduced } = useDemo();
  const { selectedPackageManager } = usePackageManager();
  const command = packageManagers[selectedPackageManager].command(
    registryItemAlias(block)
  );
  const [terminal, setTerminal] = useState<TerminalState>(IDLE_TERMINAL);
  const view = reduced
    ? {
        files: files.length,
        steps: STEPS.map(() => "done" as const),
        typed: command.length,
      }
    : terminal;
  const running = view.steps.length > 0;
  const bodyRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [scroll, setScroll] = useState({ animate: true, offset: 0 });

  useEffect(() => {
    const content = contentRef.current;
    if (!content) {
      return;
    }
    const measure = () => {
      const area = root.current?.getBoundingClientRect();
      const body = bodyRef.current?.getBoundingClientRect();
      if (!(area && body)) {
        return;
      }
      const safeBottom = area.top + area.height * FADE_SAFE_RATIO;
      const room = safeBottom - (body.top + BODY_PADDING_PX);
      const offset = Math.max(0, content.offsetHeight - room);
      setScroll((current) =>
        current.offset === offset ? current : { animate: true, offset }
      );
    };
    const observer = new ResizeObserver(measure);
    observer.observe(content);
    return () => observer.disconnect();
  }, [root]);

  useDemoScript(play, async (sleep) => {
    setTerminal(IDLE_TERMINAL);
    setScroll({ animate: false, offset: 0 });
    await sleep(900);
    for (let typed = 1; typed <= command.length; typed++) {
      setTerminal((t) => ({ ...t, typed }));
      await sleep(TYPE_MS);
    }
    await sleep(450);

    for (const [index, runMs] of STEP_RUN_MS.entries()) {
      setTerminal((t) => ({ ...t, steps: [...t.steps, "pending"] }));
      await sleep(runMs);
      setTerminal((t) => ({
        ...t,
        steps: t.steps.map((step, i) => (i === index ? "done" : step)),
      }));
      await sleep(120);
    }
    for (let count = 1; count <= files.length; count++) {
      await sleep(FILE_STAGGER_MS);
      setTerminal((t) => ({ ...t, files: count }));
    }
    await sleep(3200);
  });

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative min-h-0 flex-1 select-none ps-6 pt-6 sm:ps-8 sm:pt-8",
        FADE_BOTTOM_RIGHT
      )}
      ref={root}
    >
      <div className="flex h-full flex-col overflow-hidden rounded-tl-xl border-t border-l bg-background">
        <div className="flex h-8 shrink-0 items-center gap-3 border-b px-3">
          <WindowDots />
          <span className="text-[11px] text-muted-foreground">my-app</span>
        </div>
        <div
          className="min-h-0 flex-1 overflow-hidden p-3 font-mono text-[11px] leading-[18px]"
          ref={bodyRef}
        >
          <div
            className={cn(
              "motion-reduce:transition-none",
              scroll.animate && "transition-transform duration-300 ease-out"
            )}
            ref={contentRef}
            style={{ transform: `translateY(${-scroll.offset}px)` }}
          >
            <p className="break-words text-foreground">
              <span className="text-green-600 dark:text-green-400">
                ~/my-app
              </span>
              <span className="text-muted-foreground"> $ </span>
              {command.slice(0, view.typed)}
              {!running && (
                <span className="ms-px inline-block h-3 w-1.5 translate-y-0.5 animate-pulse bg-foreground/70" />
              )}
            </p>
            {view.steps.map((state, index) => (
              <StepLine
                key={STEPS[index]}
                state={state}
                text={STEPS[index].replace("{count}", String(files.length))}
              />
            ))}
            {files.slice(0, view.files).map((file) => (
              <p className="ps-5 text-muted-foreground" key={file}>
                - {file}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
