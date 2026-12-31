import { type GrainFeature, GrainFeatures } from "./grain-features";

const features: GrainFeature[] = [
  {
    drawing: "drives",
    title: "Saved as you go",
    description: "Every photo and file is copied the moment it changes.",
  },
  {
    drawing: "lock",
    title: "Locked to everyone else",
    description: "Only you hold the key. We couldn’t look if we tried.",
  },
  {
    drawing: "clock",
    title: "Turn back the clock",
    description: "Bring back any file the way it was last Tuesday.",
  },
];

const Features = () => {
  return (
    <div className="overflow-hidden px-6 py-20 md:py-24">
      <div className="mx-auto w-full max-w-(--breakpoint-lg)">
        <h2 className="mx-auto max-w-2xl text-balance text-center font-medium text-4xl tracking-[-0.03em] md:text-5xl/[1.1]">
          Lose the laptop, keep everything on it
        </h2>

        <GrainFeatures features={features} />
      </div>
    </div>
  );
};

export default Features;
