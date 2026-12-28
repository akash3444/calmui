"use client";

import { Tabs } from "@base-ui/react/tabs";
import {
  BoardsScreen,
  CandidatesScreen,
  FinalistsScreen,
  OfferScreen,
  Sheet,
} from "./screens";

const features = [
  {
    title: "Post a job everywhere",
    description: "Write it once and share it on every board you use.",
    pictureLabel:
      "Four places to post a job, with careers page, job boards and referrals selected",
    Screen: BoardsScreen,
  },
  {
    title: "Keep track of everyone",
    description: "See who applied and where each person stands.",
    pictureLabel: "Candidates sorted into New, Interview and Offer",
    Screen: CandidatesScreen,
  },
  {
    title: "Decide as a team",
    description: "Hear from everyone who was in the interview.",
    pictureLabel:
      "Two finalists side by side, with Amara chosen by 2 of 3 votes",
    Screen: FinalistsScreen,
  },
  {
    title: "Send the offer",
    description: "Get it signed online, often on the same day.",
    pictureLabel: "A job offer signed by Clara and Amara",
    Screen: OfferScreen,
  },
];

const FeatureCards = () => (
  <ul className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:hidden">
    {features.map(({ title, description, Screen }) => (
      <li
        className="overflow-hidden rounded-3xl bg-muted dark:bg-card"
        key={title}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none h-76 select-none overflow-hidden px-5 pt-6 [mask-image:linear-gradient(black_88%,transparent_99%)] min-[33.5rem]:max-sm:h-110"
        >
          <Sheet>
            <Screen />
          </Sheet>
        </div>
        <div className="px-6 pt-5 pb-6">
          <h3 className="font-medium text-lg tracking-[-0.015em]">{title}</h3>
          <p className="mt-1 text-pretty text-foreground/70">{description}</p>
        </div>
      </li>
    ))}
  </ul>
);

const FeatureTabs = () => (
  <Tabs.Root
    className="mt-14 hidden grid-cols-[21rem_1fr] gap-8 lg:grid"
    defaultValue={features[0].title}
    orientation="vertical"
  >
    <Tabs.List
      activateOnFocus
      aria-label="Features"
      className="relative isolate flex flex-col"
    >
      <Tabs.Indicator
        className="absolute inset-x-0 top-0 -z-1 h-(--active-tab-height) translate-y-(--active-tab-top) rounded-2xl bg-muted transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none dark:bg-card forced-colors:border"
        renderBeforeHydration
      />
      {features.map(({ title, description }) => (
        <Tabs.Tab
          className="group flex-1 cursor-pointer content-center rounded-2xl px-6 text-left focus-visible:outline-2 focus-visible:outline-ring"
          key={title}
          value={title}
        >
          <span className="block font-medium text-lg text-muted-foreground tracking-[-0.015em] transition-colors duration-200 group-hover:text-foreground group-data-active:text-foreground">
            {title}
          </span>
          <span className="mt-1 block text-pretty text-muted-foreground transition-colors duration-200 group-hover:text-foreground/70 group-data-active:text-foreground/70">
            {description}
          </span>
        </Tabs.Tab>
      ))}
    </Tabs.List>
    <div className="pointer-events-none h-120 select-none rounded-3xl bg-muted dark:bg-card">
      <div className="h-full overflow-hidden px-12 pt-12 [mask-image:linear-gradient(black_88%,transparent_99%)]">
        <Sheet>
          <div className="grid">
            {features.map(({ title, pictureLabel, Screen }) => (
              <Tabs.Panel
                className="col-start-1 row-start-1 min-w-0 transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] data-starting-style:data-[activation-direction=up]:-translate-y-3 data-starting-style:translate-y-3 data-ending-style:opacity-0 data-starting-style:opacity-0 data-ending-style:duration-150 motion-reduce:translate-y-0!"
                keepMounted
                key={title}
                tabIndex={-1}
                value={title}
              >
                <div aria-label={pictureLabel} role="img">
                  <Screen />
                </div>
              </Tabs.Panel>
            ))}
          </div>
        </Sheet>
      </div>
    </div>
  </Tabs.Root>
);

const Features = () => (
  <div className="px-6 py-20">
    <div className="mx-auto w-full max-w-(--breakpoint-lg)">
      <h2 className="text-balance font-medium text-4xl tracking-[-0.03em] md:text-5xl/[1.1]">
        Hire the right people
      </h2>
      <p className="mt-4 max-w-2xl text-pretty text-lg text-muted-foreground md:mt-5 md:text-xl">
        Post a job, meet great candidates, and agree on who to hire.
      </p>
      <FeatureCards />
      <FeatureTabs />
    </div>
  </div>
);

export default Features;
