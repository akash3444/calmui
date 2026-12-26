import {
  ArrowRight,
  ChartNoAxesColumn,
  LayoutGrid,
  ListChecks,
  Move,
  Shuffle,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/registry/bases/base/ui/button";
import { AudienceIllustration } from "./audience-illustration";
import { LayersIllustration } from "./layers-illustration";

const features = [
  {
    title: "Design your space",
    illustration: LayersIllustration,
    points: [
      {
        icon: LayoutGrid,
        text: "Arrange your blocks in a grid, list, or gallery.",
      },
      {
        icon: Move,
        text: "Drag and drop any block to put it where you want.",
      },
      {
        icon: Shuffle,
        text: "Switch layouts at any time and keep your content.",
      },
    ],
    action: "Start designing",
  },
  {
    title: "Engage your audience",
    illustration: AudienceIllustration,
    points: [
      {
        icon: ListChecks,
        text: "Add a poll, quiz, or form to any page.",
      },
      {
        icon: Users,
        text: "Collect answers from everyone in your audience.",
      },
      {
        icon: ChartNoAxesColumn,
        text: "Watch the results update as answers come in.",
      },
    ],
    action: "Create a poll",
  },
];

const Features = () => {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto w-full max-w-(--breakpoint-lg)">
        <h2 className="max-w-3xl text-balance font-medium text-4xl tracking-[-0.03em] md:text-5xl/[1.1]">
          Build pages people respond to
        </h2>
        <p className="mt-4 max-w-2xl text-pretty text-lg text-muted-foreground md:mt-5 md:text-xl">
          Lay out your content your way, then ask your audience what they think
        </p>
        <div className="mt-10 grid gap-12 sm:mt-14 md:gap-6">
          {features.map((feature, index) => (
            <div
              className="grid gap-6 md:grid-cols-5 lg:grid-cols-3"
              key={feature.title}
            >
              <div
                className={cn(
                  "relative h-72 overflow-hidden rounded-2xl bg-muted sm:h-90 md:col-span-3 md:h-auto md:min-h-90 lg:col-span-2 dark:bg-card",
                  index % 2 === 0 && "md:order-last"
                )}
              >
                <feature.illustration />
              </div>
              <div className="flex flex-col rounded-2xl md:col-span-2 md:bg-muted md:p-6 lg:col-span-1 dark:md:bg-card">
                <h3 className="font-medium text-xl tracking-[-0.015em]">
                  {feature.title}
                </h3>
                <ul className="mt-5 space-y-4">
                  {feature.points.map((point) => (
                    <li className="flex items-start gap-3" key={point.text}>
                      <point.icon
                        aria-hidden="true"
                        className="mt-0.5 size-5 shrink-0 text-muted-foreground"
                        strokeWidth={1.75}
                      />
                      <p className="text-pretty">{point.text}</p>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <Button
                    className="h-10 pointer-coarse:h-11 w-full"
                    variant="outline"
                  >
                    {feature.action} <ArrowRight />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
