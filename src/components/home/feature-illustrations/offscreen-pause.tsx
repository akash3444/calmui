"use client";

import { type ComponentProps, useRef } from "react";
import { cn } from "@/lib/utils";
import { useInView } from "./use-demo";

export function OffscreenPause({ className, ...props }: ComponentProps<"div">) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  return (
    <div
      {...props}
      className={cn("group/offscreen", className)}
      data-offscreen={inView ? undefined : ""}
      ref={ref}
    />
  );
}
