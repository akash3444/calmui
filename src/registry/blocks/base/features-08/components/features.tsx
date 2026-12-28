import { IconsPattern, ScallopsPattern, WavesPattern } from "./patterns";
import { BoardingPass, DayPlan, RouteMap } from "./pictures";

const features = [
  {
    title: "Plan day by day",
    description:
      "Add the places you want to see and put them in the order that works.",
    pictureLabel:
      "A day in Rome with five stops, from morning coffee to the hotel",
    Picture: DayPlan,
    Pattern: WavesPattern,
  },
  {
    title: "Find your way around",
    description: "See every stop on the map, with the best route between them.",
    pictureLabel:
      "A street map with a route through three stops, next the Colosseum in 12 minutes",
    Picture: RouteMap,
    Pattern: ScallopsPattern,
  },
  {
    title: "Keep bookings together",
    description:
      "Your flights, hotels, and tickets are ready when you need them, even offline.",
    pictureLabel: "A boarding pass from New York to Rome",
    Picture: BoardingPass,
    Pattern: IconsPattern,
  },
];

const Features = () => {
  return (
    <div className="px-6 py-20">
      <div className="mx-auto w-full max-w-(--breakpoint-lg)">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <h2 className="text-balance font-medium text-4xl tracking-[-0.03em] md:text-5xl/[1.1]">
            Plan the whole trip in one place
          </h2>
          <p className="mt-4 max-w-2xl text-pretty text-lg text-muted-foreground md:mt-5 md:text-xl">
            Fill your days, find your way around, and keep every booking close.
          </p>
        </div>

        <div className="mt-12 space-y-4 md:mt-16 md:space-y-6">
          {features.map(
            ({ title, description, pictureLabel, Picture, Pattern }) => (
              <div
                className="group relative grid overflow-hidden rounded-3xl bg-muted md:grid-cols-2 dark:bg-card"
                key={title}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 hidden h-[78%] w-1/2 [mask-image:radial-gradient(120%_105%_at_0_0,black_15%,transparent_78%)] group-odd:left-0 group-even:right-0 group-even:-scale-x-100 md:block"
                >
                  <Pattern />
                </div>
                <div className="relative px-7 pt-8 pb-2 md:self-end md:p-10 md:group-even:order-last lg:p-12">
                  <h3 className="text-balance font-medium text-2xl tracking-[-0.02em] lg:text-[1.75rem]/[1.2]">
                    {title}
                  </h3>
                  <p className="mt-2.5 max-w-lg text-pretty text-base text-foreground/70 md:max-w-sm lg:text-lg/relaxed">
                    {description}
                  </p>
                </div>
                <div
                  aria-label={pictureLabel}
                  className="@container/picture pointer-events-none relative h-100 min-w-0 select-none md:h-108 min-[35rem]:max-md:h-112"
                  role="img"
                >
                  <Picture />
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default Features;
