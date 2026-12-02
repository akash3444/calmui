import type { RegistryItemCatalogEntry } from "./schema";

export const otherItems = [
  {
    name: "dot-pattern",
    type: "registry:ui",
    title: "Dot Pattern",
    description: "A simple dot pattern",
    files: [
      {
        path: "src/components/ui/dot-pattern.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "particles",
    type: "registry:ui",
    title: "Particles",
    description: "A simple particles",
    files: [
      {
        path: "src/components/ui/particles.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "animated-grid-pattern",
    type: "registry:ui",
    title: "Animated Grid Pattern",
    description: "A simple animated grid pattern",
    files: [
      {
        path: "src/components/ui/animated-grid-pattern.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "marquee",
    type: "registry:ui",
    title: "Marquee",
    description: "A simple marquee",
    files: [
      {
        path: "src/components/ui/marquee.tsx",
        type: "registry:ui",
      },
    ],
    tailwind: {
      config: {
        theme: {
          extend: {
            animation: {
              marquee: "marquee var(--duration) linear infinite",
              "marquee-vertical":
                "marquee-vertical var(--duration) linear infinite",
            },
            keyframes: {
              marquee: {
                from: {
                  transform: "translateX(0)",
                },
                to: {
                  transform: "translateX(calc(-100% - var(--gap)))",
                },
              },
              "marquee-vertical": {
                from: {
                  transform: "translateY(0)",
                },
                to: {
                  transform: "translateY(calc(-100% - var(--gap)))",
                },
              },
            },
          },
        },
      },
    },
  },
] as const satisfies readonly RegistryItemCatalogEntry[];
