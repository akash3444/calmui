export const faqs = [
  {
    question: "Is Calm UI free to use?",
    answer:
      "Yes. Every block and component on this site is free and MIT licensed, so you can use them in personal and commercial projects. Keep the license notice if you copy large parts of the code.",
  },
  {
    question: "Do the blocks come with a backend?",
    answer:
      "No. Blocks are UI only. A login form, pricing table or dashboard gives you the layout and client-side state, and you connect it to your own auth, payments and data.",
  },
  {
    question: "Will the blocks match my theme?",
    answer:
      "Yes. Blocks use the shadcn/ui theme tokens, like primary, muted and border, instead of fixed colors, so they pick up your CSS variables in light and dark mode. A few status accents, such as a success green, use Tailwind colors you can swap out.",
  },
  {
    question: "What do I need in my project?",
    answer:
      "A Next.js project with Tailwind CSS v4 and shadcn/ui set up. Blocks are built on the Base UI version of shadcn/ui, not Radix. The install command adds the block and every shadcn component it uses.",
  },
  {
    question: "Do the blocks work outside Next.js?",
    answer:
      "Yes, with a small change. Some blocks import next/link or next/image. In Vite, Remix or another React setup, swap those for a plain a tag or your router's link, and an img tag.",
  },
];
