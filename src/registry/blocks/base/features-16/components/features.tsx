import { Bell, Globe, Snowflake, UsersRound } from "lucide-react";
import {
  AbroadScreen,
  BillsScreen,
  FreezeScreen,
  SavingScreen,
  SpendingScreen,
  SplitScreen,
} from "./screens";

const mainFeatures = [
  {
    title: "See every purchase",
    description: "Each one is sorted for you the moment you pay.",
    Screen: SpendingScreen,
  },
  {
    title: "Save for what matters",
    description: "Set a goal, pick an amount, and watch it fill up.",
    Screen: SavingScreen,
  },
];

const moreFeatures = [
  {
    title: "Split the bill",
    description: "Share any cost and see who has paid.",
    Icon: UsersRound,
    Screen: SplitScreen,
  },
  {
    title: "Never miss a bill",
    description: "Get a reminder before each one is due.",
    Icon: Bell,
    Screen: BillsScreen,
  },
  {
    title: "Freeze your card",
    description: "Lost it? Lock it in one tap and unlock it any time.",
    Icon: Snowflake,
    Screen: FreezeScreen,
  },
  {
    title: "Send money abroad",
    description: "See the exact rate before you send.",
    Icon: Globe,
    Screen: AbroadScreen,
  },
];

const Features = () => (
  <div className="px-6 py-20">
    <div className="mx-auto w-full max-w-(--breakpoint-lg)">
      <div className="sm:text-center">
        <h2 className="text-balance font-medium text-4xl tracking-[-0.03em] md:text-5xl/[1.1]">
          Know where your money goes
        </h2>
        <p className="mt-4 max-w-2xl text-pretty text-lg text-muted-foreground sm:mx-auto md:mt-5 md:text-xl">
          Track spending, save for what matters, and stay ahead of bills.
        </p>
      </div>
      <ul className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2">
        {mainFeatures.map(({ title, description, Screen }) => (
          <li
            className="overflow-hidden rounded-3xl bg-muted dark:bg-card"
            key={title}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none relative h-72 select-none lg:h-84"
            >
              <Screen />
            </div>
            <div className="px-6 pt-5 pb-6 lg:px-8 lg:pb-8">
              <h3 className="font-medium text-lg tracking-[-0.015em]">
                {title}
              </h3>
              <p className="mt-1 text-pretty text-foreground/70">
                {description}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <ul className="mt-4 grid gap-4 lg:grid-cols-2">
        {moreFeatures.map(({ title, description, Icon, Screen }) => (
          <li
            className="overflow-hidden rounded-3xl bg-muted sm:grid sm:grid-cols-2 dark:bg-card"
            key={title}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none relative h-60 select-none sm:order-1"
            >
              <Screen />
            </div>
            <div className="relative p-6 sm:self-end sm:pr-4 lg:pb-8 lg:pl-8">
              <Icon
                aria-hidden="true"
                className="-ml-0.5 size-6"
                strokeWidth={1.5}
              />
              <h3 className="mt-5 font-medium text-lg tracking-[-0.015em]">
                {title}
              </h3>
              <p className="mt-1 text-pretty text-foreground/70">
                {description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export default Features;
