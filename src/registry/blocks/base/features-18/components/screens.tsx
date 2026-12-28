import {
  Briefcase,
  Check,
  Globe,
  GraduationCap,
  UsersRound,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const Sheet = ({ children }: { children: ReactNode }) => (
  <div className="@container h-full">
    <div className="h-[calc(100%+2rem)] @md:rounded-t-3xl rounded-t-2xl bg-background @md:px-8 px-5 @md:pt-7 pt-5 @md:text-[15px] text-sm shadow-[0_24px_48px_-20px_rgb(0_0_0/0.22)] ring-1 ring-foreground/8 dark:bg-muted dark:shadow-none dark:ring-foreground/12">
      {children}
    </div>
  </div>
);

const Title = ({ children }: { children: ReactNode }) => (
  <p className="font-medium @md:text-2xl text-xl tracking-[-0.02em]">
    {children}
  </p>
);

const Avatar = ({ name, className }: { name: string; className?: string }) => (
  <img
    alt=""
    className={cn("size-10 shrink-0 rounded-full object-cover", className)}
    height={160}
    src={`https://calmui.dev/images/avatars/${name.toLowerCase()}.webp`}
    width={160}
  />
);

const Tick = ({ className }: { className?: string }) => (
  <span
    className={cn(
      "flex size-5 shrink-0 items-center justify-center rounded-full bg-foreground text-background",
      className
    )}
  >
    <Check className="size-3/5" strokeWidth={3} />
  </span>
);

const Card = ({
  isSelected,
  className,
  children,
}: {
  isSelected: boolean;
  className?: string;
  children: ReactNode;
}) => (
  <div
    className={cn(
      "relative @md:rounded-2xl rounded-xl @md:p-5 p-3",
      isSelected ? "ring-[1.5px] ring-foreground" : "ring-1 ring-foreground/12",
      className
    )}
  >
    {children}
  </div>
);

const cornerTick = "absolute @md:top-5 top-3 @md:right-5 right-3 @md:size-6";

const boards = [
  { name: "Careers page", Icon: Globe, isSelected: true },
  { name: "Job boards", Icon: Briefcase, isSelected: true },
  { name: "Referrals", Icon: UsersRound, isSelected: true },
  { name: "Universities", Icon: GraduationCap, isSelected: false },
];

export const BoardsScreen = () => (
  <>
    <Title>Where to post</Title>
    <div className="@md:mt-6 mt-4 grid grid-cols-2 @md:gap-4 gap-2.5">
      {boards.map(({ name, Icon, isSelected }) => (
        <Card
          className={cn(
            "flex @md:h-34 h-20 flex-col justify-between",
            !isSelected && "text-muted-foreground"
          )}
          isSelected={isSelected}
          key={name}
        >
          <Icon className="@md:size-6 size-5" strokeWidth={1.5} />
          <span className="font-medium @md:text-base text-[13px]">{name}</span>
          {isSelected && <Tick className={cornerTick} />}
        </Card>
      ))}
    </div>
  </>
);

const stages = [
  {
    name: "New",
    people: [{ name: "Noah" }, { name: "Lin" }, { name: "Theo" }],
  },
  {
    name: "Interview",
    people: [{ name: "Kenji" }, { name: "Mia" }],
  },
  { name: "Offer", people: [{ name: "Amara" }] },
];

export const CandidatesScreen = () => (
  <>
    <Title>Candidates</Title>
    <div className="@md:mt-6 mt-4 grid grid-cols-3 @md:gap-4 gap-2">
      {stages.map((stage) => (
        <div key={stage.name}>
          <p className="@md:px-2 @md:text-left text-center font-medium @md:text-[15px] text-[13px]">
            {stage.name}
            <span className="@md:inline hidden font-normal text-muted-foreground tabular-nums">
              {" "}
              ({stage.people.length})
            </span>
          </p>
          <div className="@md:mt-3 mt-2.5 @md:space-y-3 space-y-2">
            {stage.people.map(({ name }) => (
              <div
                className="@md:nth-3:flex flex nth-3:hidden @md:flex-row flex-col items-center @md:gap-3 gap-1.5 @md:rounded-2xl rounded-xl bg-foreground/4 @md:p-3.5 py-2.5 font-medium @md:text-[15px] text-[13px]"
                key={name}
              >
                <Avatar className="@md:size-11 size-9" name={name} />
                {name}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </>
);

const finalists = [
  {
    name: "Amara",
    work: "7 years",
    votes: "2 of 3",
    isSelected: true,
  },
  {
    name: "Kenji",
    work: "4 years",
    votes: "1 of 3",
    isSelected: false,
  },
];

export const FinalistsScreen = () => (
  <>
    <Title>Final two</Title>
    <div className="@md:mt-6 mt-4 grid grid-cols-2 @md:gap-4 gap-2.5">
      {finalists.map(({ name, work, votes, isSelected }) => (
        <Card isSelected={isSelected} key={name}>
          <Avatar className="@md:size-20 size-12" name={name} />
          {isSelected && <Tick className={cornerTick} />}
          <p className="@md:mt-4 mt-2 font-medium @md:text-lg">{name}</p>
          <div className="@md:mt-3 mt-2 @md:space-y-2 space-y-1 @md:text-[15px] text-[13px]">
            <p className="flex justify-between">
              <span className="text-muted-foreground">Work</span>
              {work}
            </p>
            <p className="flex justify-between">
              <span className="text-muted-foreground">Votes</span>
              {votes}
            </p>
          </div>
        </Card>
      ))}
    </div>
  </>
);

const signatures = [
  {
    name: "Clara",
    path: "M42 15C32 4 8 20 9 38c1 14 20 13 32 1 9-9 16-26 11-31-5-3-9 14-8 27 0 9 6 9 13 2M74 33c-7-3-13 3-12 9 1 5 8 3 11-3l2-6c-1 6-1 12 3 12 5 0 7-13 9-14 1 4 6 2 8 3 2 2-3 10 1 11 4 0 6-5 8-8M118 34c-7-3-13 2-12 8 1 5 8 3 11-3l2-5c-1 6 0 11 4 10 5-1 8-5 13-8",
    isSelected: false,
  },
  {
    name: "Amara",
    path: "M6 50C18 42 30 14 38 6c3-3 5-1 4 4-2 12-5 26-3 38M16 34c10-3 22-5 32-5M50 46c1-8 4-14 7-14 3 0 1 9 1 13 2-8 6-14 9-13 3 0 1 9 2 13 2-8 6-13 9-12 4 1 0 12 5 12 4 0 6-5 8-9M103 33c-7-3-13 3-12 9 1 5 8 3 11-3l2-6c-1 6-1 12 3 12 5 0 7-13 9-14 1 4 6 2 8 3 2 2-3 10 1 11 4 0 6-5 8-8M147 34c-7-3-13 2-12 8 1 5 8 3 11-3l2-5c-1 6 0 11 4 10 5-1 8-5 13-8",
    isSelected: true,
  },
];

export const OfferScreen = () => (
  <>
    <Title>Job offer</Title>
    <p className="mt-1 text-muted-foreground">Product designer, from March 2</p>
    <div className="@md:mt-6 mt-4 grid grid-cols-2 @md:gap-4 gap-2.5">
      {signatures.map(({ name, path, isSelected }) => (
        <Card
          className="flex @md:h-60 h-36 flex-col justify-between"
          isSelected={isSelected}
          key={name}
        >
          <Avatar className="@md:size-14" name={name} />
          <svg
            aria-hidden="true"
            className="w-full max-w-48 fill-none stroke-2 stroke-foreground"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 170 60"
          >
            <path d={path} />
          </svg>
          <p className="flex items-center justify-between font-medium @md:text-[15px] text-[13px]">
            {name}
            <Tick />
          </p>
        </Card>
      ))}
    </div>
  </>
);
