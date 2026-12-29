import { BatteryCharging, Sun, Waves, Wind } from "lucide-react";
import type { CrayonCardContent } from "./crayon-card";
import { CrayonCards } from "./crayon-cards";

const sources: CrayonCardContent[] = [
  {
    title: "Solar",
    description: "Panels that fit the roof you have.",
    icon: <Sun aria-hidden="true" className="size-8 stroke-[1.4]" />,
    drawing: "sun",
    href: "#",
  },
  {
    title: "Wind",
    description: "A share in a turbine near you.",
    icon: <Wind aria-hidden="true" className="size-8 stroke-[1.4]" />,
    drawing: "wind",
    href: "#",
  },
  {
    title: "Water",
    description: "Steady power from local rivers.",
    icon: <Waves aria-hidden="true" className="size-8 stroke-[1.4]" />,
    drawing: "water",
    href: "#",
  },
  {
    title: "Storage",
    description: "Keep the extra for the evening.",
    icon: (
      <BatteryCharging aria-hidden="true" className="size-8 stroke-[1.4]" />
    ),
    drawing: "battery",
    href: "#",
  },
];

const Features = () => {
  return (
    <div className="mx-auto max-w-(--breakpoint-xl) px-6 py-20 md:py-24">
      <h2 className="max-w-2xl text-balance font-medium text-4xl tracking-[-0.03em] md:text-5xl/[1.1]">
        Clean power for every kind of home
      </h2>

      <CrayonCards cards={sources} />
    </div>
  );
};

export default Features;
