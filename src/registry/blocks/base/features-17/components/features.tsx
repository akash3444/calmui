import {
  BellRing,
  CalendarCheck,
  CalendarSync,
  ClipboardList,
  Hourglass,
  MapPin,
  NotebookPen,
  UsersRound,
  WalletCards,
} from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    title: "Online booking",
    description: "Clients pick a free time from your site, day or night.",
    icon: CalendarCheck,
  },
  {
    title: "Automatic reminders",
    description: "A text goes out the day before each visit.",
    icon: BellRing,
  },
  {
    title: "Deposits",
    description: "Take a small payment upfront to protect your time.",
    icon: WalletCards,
  },
  {
    title: "Staff schedules",
    description: "Set who works when, and bookings adapt to fit.",
    icon: ClipboardList,
  },
  {
    title: "Waitlist",
    description: "When a slot opens up, the next person hears first.",
    icon: Hourglass,
  },
  {
    title: "Group classes",
    description: "Sell places in a class and close it when it’s full.",
    icon: UsersRound,
  },
  {
    title: "Calendar sync",
    description: "Works with the calendar you already use every day.",
    icon: CalendarSync,
  },
  {
    title: "Client notes",
    description: "Keep each client’s preferences and past visits.",
    icon: NotebookPen,
  },
  {
    title: "Multiple locations",
    description: "Run each branch with its own hours and staff.",
    icon: MapPin,
  },
];

const corners = [
  "-top-1 -left-1",
  "-top-1 -right-1",
  "-bottom-1 -left-1",
  "-right-1 -bottom-1",
];

const Features = () => {
  return (
    <div className="overflow-hidden px-3 md:px-4">
      <div className="mx-auto box-content max-w-(--breakpoint-lg) border-foreground/12 border-x px-3 py-16 md:px-6 md:pt-20 md:pb-13">
        <div className="md:text-center">
          <h2 className="text-balance font-medium text-4xl tracking-[-0.03em] md:text-5xl/[1.1]">
            Keep your calendar full
          </h2>
          <p className="mt-4 max-w-2xl text-pretty text-lg text-muted-foreground md:mx-auto md:mt-5 md:text-xl">
            Take bookings, send reminders, and run your day from one place.
          </p>
        </div>
        <div className="relative isolate -mx-3 mt-16 before:pointer-events-none before:absolute before:bottom-full before:left-1/2 before:h-px before:w-screen before:-translate-x-1/2 before:bg-foreground/12 after:pointer-events-none after:absolute after:top-full after:left-1/2 after:h-px after:w-screen after:-translate-x-1/2 after:bg-foreground/12 md:-mx-6 md:mt-20">
          <ul className="grid md:grid-cols-3">
            {features.map((feature) => (
              <li
                className="flex gap-4 border-foreground/12 not-last:border-b px-3 py-4 md:block md:not-nth-[3n]:border-r md:nth-last-[-n+3]:border-b-0 md:px-6 md:py-7"
                key={feature.title}
              >
                <feature.icon
                  aria-hidden="true"
                  className="mt-0.5 size-6 shrink-0 md:mt-0 md:-ml-0.5"
                  strokeWidth={1.5}
                />
                <div className="md:mt-5">
                  <h3 className="font-medium text-lg tracking-[-0.015em]">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-pretty text-base text-foreground/70">
                    {feature.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          {corners.map((corner) => (
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute z-1 size-1.75 border border-foreground/35 bg-background",
                corner
              )}
              key={corner}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
