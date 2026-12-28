import {
  ArrowDown,
  Check,
  Coffee,
  ShoppingBasket,
  Snowflake,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Phone } from "./phone";

const Amount = ({ label, value }: { label: string; value: string }) => (
  <>
    <p className="text-[13px] text-muted-foreground">{label}</p>
    <p className="font-medium text-[1.75rem] tabular-nums leading-tight tracking-[-0.035em]">
      {value}
    </p>
  </>
);

const spending = [
  { name: "Home", share: 46, shade: "bg-foreground" },
  { name: "Food", share: 28, shade: "bg-foreground/45" },
  { name: "Travel", share: 16, shade: "bg-foreground/22" },
  { name: "Fun", share: 10, shade: "bg-foreground/10" },
];

const purchases = [
  { name: "Corner Café", price: "$4.80", Icon: Coffee },
  { name: "Green Grocer", price: "$42.30", Icon: ShoppingBasket },
];

export const SpendingScreen = () => (
  <Phone size="large">
    <p className="text-[13px] text-muted-foreground">Spent in June</p>
    <p className="mt-0.5 font-medium text-4xl tabular-nums tracking-[-0.035em]">
      $1,284
    </p>
    <div className="mt-4 flex h-3 gap-1">
      {spending.map(({ name, share, shade }) => (
        <span
          className={cn("rounded-full", shade)}
          key={name}
          style={{ width: `${share}%` }}
        />
      ))}
    </div>
    <div className="mt-2.5 flex justify-between text-muted-foreground text-xs">
      {spending.map(({ name, shade }) => (
        <span className="flex items-center gap-1" key={name}>
          <span className={cn("size-1.5 rounded-full", shade)} />
          {name}
        </span>
      ))}
    </div>
    <div className="mt-5 space-y-3.5 text-sm">
      {purchases.map(({ name, price, Icon }) => (
        <div className="flex items-center gap-3" key={name}>
          <span className="flex size-9 items-center justify-center rounded-full bg-foreground/6">
            <Icon className="size-4" />
          </span>
          <span className="flex-1 font-medium">{name}</span>
          <span className="tabular-nums">{price}</span>
        </div>
      ))}
    </div>
  </Phone>
);

const SAVED = 1840;
const GOAL = 2400;

export const SavingScreen = () => (
  <Phone size="large">
    <p className="text-center font-medium text-[15px]">Lisbon in May</p>
    <div className="relative mx-auto mt-3 size-34 lg:size-42">
      <svg
        aria-hidden="true"
        className="size-full -rotate-90 fill-none stroke-12"
        strokeLinecap="round"
        viewBox="0 0 180 180"
      >
        <circle className="stroke-foreground/8" cx="90" cy="90" r="78" />
        <circle
          className="stroke-foreground"
          cx="90"
          cy="90"
          pathLength={GOAL}
          r="78"
          strokeDasharray={`${SAVED} ${GOAL}`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center tabular-nums">
        <span className="font-medium text-2xl tracking-[-0.03em] lg:text-[1.75rem]">
          ${SAVED.toLocaleString("en-US")}
        </span>
        <span className="mt-0.5 text-[13px] text-muted-foreground">
          of ${GOAL.toLocaleString("en-US")}
        </span>
      </div>
    </div>
  </Phone>
);

const friends = [
  { name: "mia", hasPaid: true },
  { name: "noah", hasPaid: true },
  { name: "lin", hasPaid: false },
];

export const SplitScreen = () => (
  <Phone size="small">
    <Amount label="Dinner" value="$72" />
    <div className="mt-3.5 flex justify-between text-center text-xs tabular-nums">
      {friends.map(({ name, hasPaid }) => (
        <div key={name}>
          <div className="relative">
            <img
              alt=""
              className={cn(
                "size-12 rounded-full object-cover",
                !hasPaid && "opacity-40 grayscale"
              )}
              height={160}
              loading="lazy"
              src={`https://calmui.dev/images/avatars/${name}.webp`}
              width={160}
            />
            {hasPaid && (
              <span className="absolute -right-0.5 -bottom-0.5 flex size-4.5 items-center justify-center rounded-full bg-foreground text-background ring-2 ring-background">
                <Check className="size-2.5" strokeWidth={3.5} />
              </span>
            )}
          </div>
          <p
            className={cn(
              "mt-1.5",
              hasPaid ? "font-medium" : "text-muted-foreground"
            )}
          >
            $24
          </p>
        </div>
      ))}
    </div>
  </Phone>
);

const week = [
  { day: "M", date: 10 },
  { day: "T", date: 11 },
  { day: "W", date: 12 },
  { day: "T", date: 13 },
  { day: "F", date: 14 },
  { day: "S", date: 15 },
  { day: "S", date: 16 },
];

const DUE_DATE = 14;

export const BillsScreen = () => (
  <Phone size="small">
    <Amount label="Due this week" value="$62" />
    <div className="mt-3 flex justify-between text-[11px] tabular-nums">
      {week.map(({ day, date }) => (
        <div
          className={cn(
            "flex w-6 flex-col items-center gap-0.5 rounded-full py-1.5",
            date === DUE_DATE
              ? "bg-foreground font-medium text-background"
              : "text-muted-foreground"
          )}
          key={date}
        >
          <span>{day}</span>
          <span>{date}</span>
        </div>
      ))}
    </div>
    <div className="mt-3 flex items-center gap-2 text-[13px]">
      <span className="flex size-7 items-center justify-center rounded-full bg-foreground/6">
        <Zap className="size-3.5" />
      </span>
      <span className="flex-1 font-medium">Electricity</span>
      <span className="tabular-nums">$62</span>
    </div>
  </Phone>
);

export const FreezeScreen = () => (
  <Phone size="small">
    <div className="flex h-26 flex-col justify-between rounded-xl bg-foreground p-3 text-background">
      <div className="flex items-start justify-between">
        <span className="h-4.5 w-6.5 rounded-[5px] bg-background/40" />
        <Snowflake className="size-5" strokeWidth={1.75} />
      </div>
      <span className="text-[11px] tabular-nums tracking-wider opacity-70">
        •••• 4821
      </span>
    </div>
    <div className="mt-3.5 flex items-center justify-between text-[13px]">
      <span className="font-medium">Card frozen</span>
      <span className="flex h-5.5 w-9 justify-end rounded-full bg-foreground p-0.5">
        <span className="size-4.5 rounded-full bg-background" />
      </span>
    </div>
  </Phone>
);

export const AbroadScreen = () => (
  <Phone size="small">
    <Amount label="You send" value="$200" />
    <div className="my-0.5 flex items-center gap-2">
      <span className="h-px flex-1 bg-foreground/10" />
      <span className="flex size-7 items-center justify-center rounded-full bg-foreground text-background">
        <ArrowDown className="size-3.5" />
      </span>
      <span className="h-px flex-1 bg-foreground/10" />
    </div>
    <Amount label="They get" value="€184" />
  </Phone>
);
