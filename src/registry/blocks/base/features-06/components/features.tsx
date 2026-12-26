import { cn } from "@/lib/utils";
import {
  LeadFunnel,
  SupportHub,
  TeamNetwork,
  WorkflowSteps,
} from "./illustrations";

const features = [
  {
    title: "Collect and enrich leads",
    description:
      "Bring in contacts from anywhere and fill in the missing details.",
    Illustration: LeadFunnel,
    isWide: true,
  },
  {
    title: "Streamline your workflows",
    description: "Move work from one step to the next without chasing updates.",
    Illustration: WorkflowSteps,
    isWide: false,
  },
  {
    title: "Support every customer",
    description: "Answer questions from a single queue, most urgent first.",
    Illustration: SupportHub,
    isWide: false,
  },
  {
    title: "Stay connected with your team",
    description: "Work on the same board and see changes as they happen.",
    Illustration: TeamNetwork,
    isWide: true,
  },
];

const Features = () => (
  <div className="px-6 py-20">
    <div className="mx-auto w-full max-w-(--breakpoint-lg)">
      <h2 className="mx-auto max-w-3xl text-balance text-center font-medium text-4xl tracking-[-0.03em] md:text-5xl/[1.1]">
        Less setup, more building
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-pretty text-center text-lg text-muted-foreground md:mt-5 md:text-xl">
        Simple, customizable, and easy to drop into your workflow
      </p>
      <ul className="mt-10 grid gap-4 sm:mt-16 md:grid-cols-5 lg:gap-6">
        {features.map(({ title, description, Illustration, isWide }) => (
          <li
            className={cn(
              "flex flex-col rounded-3xl bg-muted p-6 dark:bg-card",
              isWide ? "md:col-span-3" : "md:col-span-2"
            )}
            key={title}
          >
            <div
              className={cn(
                "pointer-events-none select-none sm:h-72 md:h-60 lg:h-72",
                isWide ? "h-40" : "h-56"
              )}
            >
              <Illustration />
            </div>
            <h3 className="mt-6 text-balance font-medium text-xl tracking-[-0.015em]">
              {title}
            </h3>
            <p className="mt-1.5 max-w-sm text-pretty text-base text-foreground/70">
              {description}
            </p>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export default Features;
