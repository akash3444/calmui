"use client";

import { ChevronDownIcon, FileIcon, FolderIcon } from "lucide-react";
import { type CSSProperties, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { FADE_BOTTOM_RIGHT } from "./block-shot";
import {
  CURSOR_HIDDEN,
  type CursorState,
  DemoCursor,
  pointIn,
} from "./demo-cursor";
import { useDemo, useDemoScript } from "./use-demo";

export interface CodeToken {
  content: string;
  dark: string;
  light: string;
}

export interface ExplorerFile {
  lines: CodeToken[][];
  path: string;
}

type TreeRow =
  | { depth: number; kind: "folder"; name: string }
  | { depth: number; file: number; kind: "file"; name: string };

interface FolderNode {
  files: { index: number; name: string }[];
  folders: Map<string, FolderNode>;
}

const INDENT_PX = 16;
const ROW_START_PX = 8;
const ICON_SIZE_PX = 12;
const GUIDE_WIDTH_PX = 1;

const columnStart = (depth: number) => ROW_START_PX + depth * INDENT_PX;
const guideLeft = (depth: number) =>
  columnStart(depth) + (ICON_SIZE_PX - GUIDE_WIDTH_PX) / 2;

function buildTree(files: ExplorerFile[]) {
  const root: FolderNode = { files: [], folders: new Map() };
  for (const [index, file] of files.entries()) {
    const parts = file.path.split("/");
    const name = parts.pop() ?? file.path;
    let node = root;
    for (const part of parts) {
      const next = node.folders.get(part) ?? { files: [], folders: new Map() };
      node.folders.set(part, next);
      node = next;
    }
    node.files.push({ index, name });
  }

  const rows: TreeRow[] = [];
  const walk = (node: FolderNode, depth: number) => {
    for (const [name, child] of [...node.folders].sort(([a], [b]) =>
      a.localeCompare(b)
    )) {
      rows.push({ depth, kind: "folder", name });
      walk(child, depth + 1);
    }
    for (const file of [...node.files].sort((a, b) =>
      a.name.localeCompare(b.name)
    )) {
      rows.push({ depth, file: file.index, kind: "file", name: file.name });
    }
  };
  walk(root, 0);
  return rows;
}

function CodeLines({ lines }: { lines: CodeToken[][] }) {
  return (
    <code className="grid">
      {lines.map((line, lineIndex) => (
        <span className="flex" key={`${lineIndex}-${line.length}`}>
          <span className="w-7 shrink-0 select-none pe-3 text-end text-muted-foreground/50 tabular-nums">
            {lineIndex + 1}
          </span>
          <span className="whitespace-pre">
            {line.map((token, tokenIndex) => (
              <span
                className="text-(--code-light) dark:text-(--code-dark)"
                key={`${tokenIndex}-${token.content}`}
                style={
                  {
                    "--code-dark": token.dark,
                    "--code-light": token.light,
                  } as CSSProperties
                }
              >
                {token.content}
              </span>
            ))}
          </span>
        </span>
      ))}
    </code>
  );
}

export function CodeExplorerDemo({
  files,
  initialFile,
}: {
  files: ExplorerFile[];
  initialFile: number;
}) {
  const { root, play } = useDemo();
  const rows = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(initialFile);
  const [cursor, setCursor] = useState<CursorState>(CURSOR_HIDDEN);
  const tree = buildTree(files);
  const fileRows = tree.filter((row) => row.kind === "file");
  const startRow = fileRows.findIndex((row) => row.file === initialFile);
  const order = [
    ...fileRows.slice(startRow + 1),
    ...fileRows.slice(0, startRow + 1),
  ].map((row) => row.file);

  useDemoScript(play, async (sleep) => {
    for (const index of order) {
      await sleep(1600);
      setCursor((c) => ({
        ...c,
        ...pointIn(root.current, rows.current[index], 0.6, 0.55),
        visible: true,
      }));
      await sleep(850);
      setCursor((c) => ({ ...c, clicks: c.clicks + 1, pressed: true }));
      setActive(index);
      await sleep(140);
      setCursor((c) => ({ ...c, pressed: false }));
    }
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
      <div
        className={cn(
          "grid h-full grid-cols-[10rem_minmax(0,1fr)] overflow-hidden rounded-tl-xl border-t border-l bg-background"
        )}
      >
        <div className="flex flex-col gap-0.5 border-e p-1.5 text-[11px]">
          {tree.map((row) => {
            const isActive = row.kind === "file" && row.file === active;
            return (
              <div
                className={cn(
                  "relative flex h-6 shrink-0 items-center gap-1.5 rounded-md pe-2 transition-colors duration-200",
                  isActive
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground"
                )}
                key={`${row.depth}-${row.name}`}
                ref={(element) => {
                  if (row.kind === "file") {
                    rows.current[row.file] = element;
                  }
                }}
                style={{
                  paddingInlineStart: columnStart(row.depth),
                }}
              >
                {Array.from({ length: row.depth }, (_, level) =>
                  guideLeft(level)
                ).map((left) => (
                  <span
                    className="absolute -top-px -bottom-px w-px bg-border"
                    key={left}
                    style={{ left }}
                  />
                ))}
                {row.kind === "folder" ? (
                  <>
                    <ChevronDownIcon className="size-3 shrink-0" />
                    <FolderIcon className="size-3 shrink-0" />
                  </>
                ) : (
                  <FileIcon className="size-3 shrink-0" />
                )}
                <span className="truncate">{row.name}</span>
              </div>
            );
          })}
        </div>
        <div className="relative flex min-w-0 flex-col">
          <div className="flex h-8 shrink-0 items-center gap-1 overflow-hidden whitespace-nowrap border-b px-3 text-[11px] text-muted-foreground">
            {files[active].path.split("/").map((part, index, parts) => (
              <span
                className="flex items-center gap-1"
                key={`${index}-${part}`}
              >
                {index > 0 && (
                  <span className="text-muted-foreground/50">/</span>
                )}
                <span
                  className={cn(
                    index === parts.length - 1 && "text-foreground"
                  )}
                >
                  {part}
                </span>
              </span>
            ))}
          </div>
          <div className="relative min-h-0 flex-1">
            {files.map((file, index) => (
              <pre
                className={cn(
                  "absolute inset-0 overflow-hidden py-3 font-mono text-[11px] leading-[18px] transition-[opacity,filter] duration-300",
                  index === active
                    ? "opacity-100 blur-0"
                    : "opacity-0 blur-[2px]"
                )}
                key={file.path}
              >
                <CodeLines lines={file.lines} />
              </pre>
            ))}
          </div>
        </div>
      </div>
      <DemoCursor state={cursor} />
    </div>
  );
}
