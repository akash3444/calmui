import { Notebook } from "./notebook";
import { Updates } from "./updates";

const comparison = [
  {
    title: "Before",
    description: "A notebook only you can read.",
    pictureLabel:
      "A notebook page of messy rent notes with crossed out days and question marks",
    Picture: Notebook,
  },
  {
    title: "After",
    description: "Every update comes to you.",
    pictureLabel:
      "Three updates: Theo paid rent, Paul fixed the sink, and Anna replied",
    Picture: Updates,
  },
];

const features = [
  {
    title: "Rent that tracks itself",
    description: "See who has paid and remind the rest with one tap.",
  },
  {
    title: "Repairs without the calls",
    description: "Tenants report it, you pick a time, and everyone knows.",
  },
  {
    title: "One place to talk",
    description: "Every message and receipt stays with the right home.",
  },
];

const Features = () => {
  return (
    <div className="px-6 py-20">
      <div className="mx-auto w-full max-w-(--breakpoint-lg)">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <h2 className="text-balance font-medium text-4xl tracking-[-0.03em] md:text-5xl/[1.1]">
            Run your rentals without the mess
          </h2>
          <p className="mt-4 max-w-2xl text-pretty text-lg text-muted-foreground md:mt-5 md:text-xl">
            The rent, the repairs, and the messages, all in one place.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 md:gap-6">
          {comparison.map(({ title, description, pictureLabel, Picture }) => (
            <div
              className="flex flex-col overflow-hidden rounded-3xl bg-muted px-6 pt-7 sm:px-8 lg:pt-9 dark:bg-card"
              key={title}
            >
              <h3 className="font-medium text-2xl tracking-[-0.02em]">
                {title}
              </h3>
              <p className="mt-1.5 text-pretty text-foreground/70 lg:text-lg">
                {description}
              </p>
              <div
                aria-label={pictureLabel}
                className="pointer-events-none flex flex-1 select-none flex-col justify-end pt-7"
                role="img"
              >
                <Picture />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-8 px-1 md:mt-12 md:grid-cols-3 md:gap-6 lg:gap-10">
          {features.map(({ title, description }) => (
            <div key={title}>
              <h3 className="text-balance font-medium text-lg tracking-[-0.01em]">
                {title}
              </h3>
              <p className="mt-1.5 text-pretty text-muted-foreground">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
