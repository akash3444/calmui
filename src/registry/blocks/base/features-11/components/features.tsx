import { cn } from "@/lib/utils";
import { Clouds } from "./clouds";
import { Phone } from "./phone";

const features = [
  {
    title: "Give it an owner",
    description: "Everyone can see who is answering.",
    side: "left",
    position: "lg:top-[80px]",
  },
  {
    title: "Talk in private",
    description: "Ask your team right under the email. Customers never see it.",
    side: "right",
    position: "lg:top-[278px]",
  },
  {
    title: "See what’s done",
    description: "Answered emails get a check, so nobody replies twice.",
    side: "left",
    position: "lg:top-[430px]",
  },
  {
    title: "Send it later",
    description: "Write now and let it go out in the morning.",
    side: "right",
    position: "lg:top-[430px]",
  },
];

const PlanePointer = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={cn("pointer-events-none overflow-visible", className)}
    fill="none"
    height="80"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 124 80"
    width="124"
  >
    <path
      d="M12 14C46 9 86 20 77 42C70 58 45 54 50 38C55 23 70 58 90 58"
      strokeDasharray="1 5.5"
      strokeWidth="2"
    />
    <path
      className="fill-foreground"
      d="m114 58-25-10 6 10-6 10z"
      strokeWidth="1.5"
    />
    <path className="stroke-background" d="M96 58h11" strokeWidth="1.25" />
  </svg>
);

const Features = () => {
  return (
    <div className="px-6 py-20">
      <div className="mx-auto w-full max-w-6xl">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <h2 className="text-balance font-medium text-4xl tracking-[-0.03em] md:text-5xl/[1.1]">
            Answer every email as a team
          </h2>
          <p className="mt-4 max-w-2xl text-pretty text-lg text-muted-foreground md:mt-5 md:text-xl">
            Share one inbox, split the work, and never reply twice.
          </p>
        </div>

        <div className="relative mt-12 overflow-hidden rounded-3xl bg-[color-mix(in_oklab,var(--foreground)_8%,var(--background))] px-4 pt-6 pb-40 sm:px-8 sm:pt-10 sm:pb-44 md:mt-16 lg:pt-12 lg:pb-24 dark:bg-card">
          <Clouds />

          <div className="relative mx-auto lg:max-w-[320px]">
            <div
              aria-label="A shared inbox on a phone. Mia is answering Harbor Coffee, with a private team note above the reply and buttons to mark it done or send it at 8:00."
              className="pointer-events-none mx-auto h-[448px] max-w-[256px] select-none sm:h-auto sm:max-w-[320px]"
              role="img"
            >
              <div className="w-[125%] origin-top-left scale-80 sm:w-auto sm:scale-100">
                <Phone />
              </div>
            </div>

            <ul className="mx-auto mt-9 grid max-w-2xl grid-cols-[repeat(auto-fit,minmax(max(7.5rem,40%),1fr))] gap-x-5 gap-y-6 px-1 sm:gap-x-8 sm:px-2 lg:m-0 lg:block lg:max-w-none lg:p-0">
              {features.map(({ title, description, side, position }) => {
                const isLeft = side === "left";

                return (
                  <li
                    className={cn(
                      "lg:absolute lg:w-48 xl:w-52",
                      isLeft
                        ? "lg:right-full lg:mr-[124px] lg:text-right"
                        : "lg:left-full lg:ml-[124px]",
                      position
                    )}
                    key={title}
                  >
                    <h3 className="font-medium text-base/6 tracking-[-0.01em] sm:text-lg/7">
                      {title}
                    </h3>
                    <p className="mt-1 text-pretty text-foreground/75 text-sm/normal sm:text-[0.9375rem]/relaxed lg:text-balance">
                      {description}
                    </p>
                    <PlanePointer
                      className={cn(
                        "absolute top-0 hidden lg:block",
                        isLeft ? "left-full" : "right-full -scale-x-100"
                      )}
                    />
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
