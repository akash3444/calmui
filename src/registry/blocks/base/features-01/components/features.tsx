import {
  AiVisual,
  AnalyticsVisual,
  CollaborationVisual,
  LayoutsVisual,
  MediaVisual,
  WidgetsVisual,
} from "./feature-visuals";

const features = [
  {
    visual: LayoutsVisual,
    title: "Customizable Layouts",
    description: "Drag and drop blocks into grids, lists, or galleries.",
  },
  {
    visual: WidgetsVisual,
    title: "Interactive Widgets",
    description: "Add polls, quizzes, and forms that keep people engaged.",
  },
  {
    visual: AiVisual,
    title: "AI-Powered Tools",
    description: "Summarize, format, and translate content in one click.",
  },
  {
    visual: MediaVisual,
    title: "Media Integrations",
    description: "Bring in Spotify, Instagram, or your own media library.",
  },
  {
    visual: AnalyticsVisual,
    title: "Advanced Analytics",
    description: "Track clicks, engagement, and activity in clear charts.",
  },
  {
    visual: CollaborationVisual,
    title: "Team Collaboration",
    description: "Comment, tag, and assign tasks right in your documents.",
  },
];

const Features = () => {
  return (
    <section className="px-6 py-20">
      <h2 className="mx-auto max-w-3xl text-balance text-center font-medium text-4xl tracking-[-0.03em] md:text-5xl/[1.1]">
        Ready out of the box
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-pretty text-center text-lg text-muted-foreground md:mt-5 md:text-xl">
        Simple, customizable, and easy to drop into your workflow
      </p>
      <div className="mx-auto mt-10 grid max-w-(--breakpoint-lg) gap-6 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <div
            className="rounded-2xl border bg-card p-1.5 text-card-foreground"
            key={feature.title}
          >
            <div className="aspect-8/5 rounded-[10px] bg-muted dark:bg-background">
              <feature.visual />
            </div>
            <div className="px-4 pt-5 pb-4">
              <h3 className="font-medium text-lg">{feature.title}</h3>
              <p className="mt-1 text-pretty text-base">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
