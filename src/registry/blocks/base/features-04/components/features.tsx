import { type Drawing, LineDrawing } from "./line-drawing";

const features: { title: string; description: string; drawing: Drawing }[] = [
  {
    title: "Identify Opportunities",
    description: "Find the gaps others missed and act on the best ones.",
    drawing: "cone",
  },
  {
    title: "Engage Your Audience",
    description: "Ask with polls, quizzes, and forms, and hear back fast.",
    drawing: "rays",
  },
  {
    title: "Automate Your Workflow",
    description: "Hand repetitive tasks to rules that run themselves.",
    drawing: "loops",
  },
  {
    title: "Work as a Team",
    description: "Plan, comment, and decide together in one shared place.",
    drawing: "knot",
  },
  {
    title: "Protect Your Data",
    description: "Choose who sees what, with safe defaults from day one.",
    drawing: "twist",
  },
  {
    title: "Reach Everyone",
    description: "Show up in every language and time zone you serve.",
    drawing: "globe",
  },
];

const Features = () => {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto w-full max-w-(--breakpoint-lg)">
        <h2 className="text-balance font-medium text-4xl tracking-[-0.03em] md:text-5xl/[1.1]">
          Bring your best ideas to life.{" "}
          <span className="block text-muted-foreground">
            We’ll handle the rest.
          </span>
        </h2>
        <div className="mt-10 grid gap-3 sm:mt-14 md:grid-cols-3 md:gap-4 lg:gap-6">
          {features.map(({ title, description, drawing }) => (
            <div
              className="flex items-center gap-5 rounded-2xl bg-muted p-5 md:flex-col md:items-stretch md:gap-8 lg:p-6 dark:bg-card"
              key={title}
            >
              <LineDrawing
                className="w-24 shrink-0 sm:w-32 md:mx-auto md:w-full md:max-w-56"
                drawing={drawing}
              />
              <div>
                <h3 className="font-medium text-lg tracking-[-0.015em] lg:text-xl">
                  {title}
                </h3>
                <p className="mt-1 text-pretty text-base text-foreground/70">
                  {description}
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
