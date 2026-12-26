import { DotMatrix, type DotPattern } from "./dot-matrix";

const features: { title: string; description: string; pattern: DotPattern }[] =
  [
    {
      title: "Identify Opportunities",
      description: "Find untapped areas to explore effortlessly.",
      pattern: "ripple",
    },
    {
      title: "Build Authority",
      description: "Craft content that resonates and inspires trust.",
      pattern: "rise",
    },
    {
      title: "Instant Insights",
      description: "Get actionable insights instantly at a glance.",
      pattern: "wave",
    },
  ];

const Features = () => {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto w-full max-w-(--breakpoint-lg)">
        <h2 className="mx-auto max-w-3xl text-balance text-center font-medium text-4xl tracking-[-0.03em] md:text-5xl/[1.1]">
          Where ideas take shape
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-pretty text-center text-lg text-muted-foreground md:mt-5 md:text-xl">
          No complex configs. Just copy, paste, and start building
        </p>
        <div className="mt-10 grid w-full gap-x-4 gap-y-12 sm:mt-16 sm:grid-cols-3 lg:gap-x-6">
          {features.map((feature) => (
            <div
              className="flex w-full flex-col text-start"
              data-slot="feature"
              key={feature.title}
            >
              <div
                aria-hidden="true"
                className="mb-5 flex aspect-4/5 w-full items-center rounded-xl bg-muted px-[6%] text-foreground sm:mb-6"
              >
                <DotMatrix pattern={feature.pattern} />
              </div>
              <div className="px-1">
                <h3 className="font-medium text-xl tracking-[-0.015em]">
                  {feature.title}
                </h3>
                <p className="mt-1 max-w-[25ch] text-base text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
