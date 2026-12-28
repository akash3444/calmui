import { AudioLines, Captions, Link2, NotebookPen } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/registry/bases/base/ui/button";
import { Call } from "./call";

const features = [
  {
    title: "Live captions",
    description: "Read along in 30 languages.",
    Icon: Captions,
  },
  {
    title: "Call notes",
    description: "A summary after every call.",
    Icon: NotebookPen,
  },
  {
    title: "Quiet sound",
    description: "No dogs, doors, or traffic.",
    Icon: AudioLines,
  },
  {
    title: "Join by link",
    description: "No app or account needed.",
    Icon: Link2,
  },
];

const Features = () => (
  <div className="px-6 py-20">
    <div className="mx-auto w-full max-w-(--breakpoint-lg)">
      <div className="text-center">
        <h2 className="text-balance font-medium text-4xl tracking-[-0.03em] md:text-5xl/[1.1]">
          Meetings that feel like one room
        </h2>
        <p className="mt-4 text-balance text-lg text-muted-foreground md:mt-5 md:text-xl">
          Clear video, clear sound, and nothing to install.
        </p>
      </div>
      <div className="mt-12 rounded-4xl bg-muted p-4 sm:p-8 md:mt-16 lg:p-10 dark:bg-card">
        <div className="flex flex-col items-start gap-5 px-2 pt-3 sm:flex-row sm:items-end sm:justify-between sm:p-0">
          <div>
            <h3 className="text-balance font-medium text-2xl tracking-[-0.02em] lg:text-[1.75rem]/[1.2]">
              See everyone, all the time
            </h3>
            <p className="mt-1.5 text-balance text-foreground/70 lg:text-lg">
              Whoever is talking moves to the front.
            </p>
          </div>
          <Link
            className={buttonVariants({
              size: "lg",
              className: "h-11 sm:h-10",
            })}
            href="#"
          >
            Start a meeting
          </Link>
        </div>
        <Call />
      </div>
      <ul className="mt-10 grid grid-cols-2 gap-x-2 gap-y-9 px-3 sm:gap-x-6 sm:px-4 md:mt-12 lg:grid-cols-4">
        {features.map(({ title, description, Icon }) => (
          <li key={title}>
            <Icon
              aria-hidden="true"
              className="-ml-0.5 size-6"
              strokeWidth={1.5}
            />
            <h3 className="mt-3 font-medium text-lg tracking-[-0.015em] sm:mt-4">
              {title}
            </h3>
            <p className="mt-1 max-w-36 text-balance text-[15px] text-muted-foreground sm:max-w-none sm:text-base">
              {description}
            </p>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export default Features;
