import {
  Chat,
  Clipboard,
  Coupon,
  OpenSign,
  RouteMap,
  Wallet,
} from "./illustrations";

const features = [
  {
    title: "Open your storefront",
    description: "Pick a theme, add your products, and go live today.",
    Illustration: OpenSign,
  },
  {
    title: "Take any payment",
    description: "Cards, wallets, and bank transfers in one checkout.",
    Illustration: Wallet,
  },
  {
    title: "Keep stock in check",
    description: "Counts update with every sale, online or in person.",
    Illustration: Clipboard,
  },
  {
    title: "Ship anywhere",
    description: "Compare rates and print labels for any carrier.",
    Illustration: RouteMap,
  },
  {
    title: "Reward your regulars",
    description: "Send gift cards and offers people come back for.",
    Illustration: Coupon,
  },
  {
    title: "Help every customer",
    description: "Answer chat and email from one shared inbox.",
    Illustration: Chat,
  },
];

const Features = () => {
  return (
    <div className="px-6 py-20">
      <div className="mx-auto max-w-(--breakpoint-lg)">
        <div className="sm:text-center">
          <h2 className="text-balance font-medium text-4xl tracking-[-0.03em] md:text-5xl/[1.1]">
            Everything your shop needs
          </h2>
          <p className="mt-4 max-w-2xl text-pretty text-lg text-muted-foreground sm:mx-auto md:mt-5 md:text-xl">
            Sell, ship, and look after customers from one place.
          </p>
        </div>
        <ul className="mt-10 grid gap-x-10 gap-y-10 sm:mt-14 sm:gap-y-6 lg:grid-cols-2 lg:gap-y-8">
          {features.map(({ title, description, Illustration }) => (
            <li
              className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6"
              key={title}
            >
              <div className="pointer-events-none relative flex h-42 shrink-0 select-none items-center justify-center overflow-hidden rounded-3xl bg-muted sm:w-50 dark:bg-card">
                <div className="absolute inset-0 bg-[repeating-linear-gradient(-45deg,var(--line)_0_1px,transparent_1px_8px)] [--line:color-mix(in_srgb,var(--foreground)_11%,transparent)] [mask-image:radial-gradient(black_20%,transparent_75%)]" />
                <Illustration />
              </div>
              <div>
                <h3 className="font-medium text-lg tracking-[-0.015em]">
                  {title}
                </h3>
                <p className="mt-1 text-pretty text-base text-foreground/70">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Features;
