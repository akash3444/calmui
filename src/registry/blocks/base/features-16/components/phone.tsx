import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const sizes = {
  large: {
    fade: "inset-0 pt-8 [mask-image:linear-gradient(black_86%,transparent_99%)] lg:pt-9",
    frame: "w-66 rounded-[2.75rem] p-2 lg:w-74",
    screen: "rounded-[2.25rem] px-5 pt-13",
    camera: "top-3 h-5.5 w-19",
  },
  small: {
    fade: "inset-0 pt-5 [mask-image:linear-gradient(black_88%,transparent_99%)] sm:-left-8 sm:justify-end sm:pr-6 lg:pr-4 xl:pr-6",
    frame: "w-56 rounded-[2.5rem] p-1.5",
    screen: "rounded-[2.125rem] px-4.5 pt-11",
    camera: "top-2.5 h-5 w-17",
  },
};

export const Phone = ({
  size,
  children,
}: {
  size: keyof typeof sizes;
  children: ReactNode;
}) => {
  const { fade, frame, screen, camera } = sizes[size];

  return (
    <div className={cn("absolute flex justify-center", fade)}>
      <div
        className={cn(
          "h-130 shrink-0 bg-background shadow-[0_24px_48px_-20px_rgb(0_0_0/0.22)] ring-1 ring-foreground/10 dark:bg-muted dark:shadow-none",
          frame
        )}
      >
        <div
          className={cn(
            "relative h-full bg-background ring-1 ring-foreground/8",
            screen
          )}
        >
          <span
            className={cn(
              "absolute left-1/2 -translate-x-1/2 rounded-full bg-foreground dark:bg-muted",
              camera
            )}
          />
          {children}
        </div>
      </div>
    </div>
  );
};
