import {
  Bed,
  Coffee,
  Footprints,
  Landmark,
  Pizza,
  Plane,
  Trees,
} from "lucide-react";
import { cn } from "@/lib/utils";

const raised =
  "bg-background shadow-[0_24px_48px_-20px_rgb(0_0_0/0.22)] ring-1 ring-foreground/8 dark:bg-muted dark:shadow-none dark:ring-foreground/12";

const stops = [
  { time: "9:00", name: "Morning coffee", Icon: Coffee },
  { time: "10:30", name: "Colosseum", Icon: Landmark },
  { time: "1:00", name: "Pizza lunch", Icon: Pizza },
  { time: "3:00", name: "Borghese Gardens", Icon: Trees },
  { time: "6:00", name: "Back to the hotel", Icon: Bed },
];

export const DayPlan = () => (
  <div className="h-full overflow-hidden @lg/picture:px-14 @max-[18rem]/picture:px-4 px-6 @lg/picture:pt-12 pt-8 [mask-image:linear-gradient(black_86%,transparent_99%)]">
    <div
      className={cn(
        "h-[calc(100%+2rem)] rounded-t-3xl @lg/picture:px-7 @max-[18rem]/picture:px-4 px-5 pt-6",
        raised
      )}
    >
      <p className="font-medium @lg/picture:text-2xl text-xl tracking-[-0.02em]">
        Day 2 in Rome
      </p>
      <p className="mt-0.5 text-muted-foreground text-sm">Saturday, May 10</p>
      <ol className="mt-5">
        {stops.map(({ time, name, Icon }) => (
          <li
            className="group/stop relative flex items-center @max-[18rem]/picture:gap-2.5 gap-3.5 pb-5 @max-[18rem]/picture:text-[13px] text-[15px]"
            key={name}
          >
            <span className="absolute top-10 bottom-0 left-5 w-px -translate-x-1/2 bg-foreground/12 group-last/stop:hidden" />
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-foreground/6">
              <Icon className="size-4.5" strokeWidth={1.75} />
            </span>
            <span className="min-w-0 flex-1 truncate font-medium">{name}</span>
            <span className="@max-[18rem]/picture:text-xs text-muted-foreground text-sm tabular-nums">
              {time}
            </span>
          </li>
        ))}
      </ol>
    </div>
  </div>
);

const pins = [
  { x: 204, y: 318, label: "1" },
  { x: 318, y: 137, label: "2" },
  { x: 442, y: 290, label: "3" },
];

export const RouteMap = () => (
  <div className="relative h-full overflow-hidden">
    <svg
      aria-hidden="true"
      className="absolute inset-0 size-full fill-none [mask-image:linear-gradient(transparent,black_22%)] md:[mask-image:linear-gradient(to_right,black_88%,transparent)]"
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 640 480"
    >
      <path
        className="fill-foreground/6"
        d="M232 172 414 156 424 262 243 280Z"
      />
      <path
        className="stroke-foreground/10"
        d="M600-20C540 90 590 190 545 290S470 420 500 520"
        strokeWidth="58"
      />
      <g className="stroke-background dark:stroke-muted" strokeLinecap="round">
        <path
          d="M-20 60 660 0M-20 235 200 213M424 192 660 170M-20 420 660 360M80-20 124 500M300 278 316 500M318 137 306-20M540-20 576 500M-20 337 204 318"
          strokeWidth="7"
        />
        <path
          d="M-20 168 660 106M-20 308 660 244M184-20 220 500M408-20 460 500"
          strokeWidth="15"
        />
      </g>
      <path
        className="stroke-foreground"
        d="M206 318 195 148 423 128 442 290"
        strokeLinejoin="round"
        strokeWidth="5"
      />
      {pins.map(({ x, y, label }) => (
        <g key={label}>
          <circle
            className="fill-foreground stroke-background dark:stroke-card"
            cx={x}
            cy={y}
            r="19"
            strokeWidth="4"
          />
          <text
            className="fill-background font-medium text-[17px]"
            textAnchor="middle"
            x={x}
            y={y + 6}
          >
            {label}
          </text>
        </g>
      ))}
    </svg>
    <div
      className={cn(
        "absolute inset-x-5 bottom-5 mx-auto flex max-w-sm items-center gap-3.5 rounded-2xl p-3.5 pr-5",
        raised
      )}
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-foreground/6">
        <Footprints className="size-4.5" strokeWidth={1.75} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-medium text-[15px]">Colosseum</span>
        <span className="block text-muted-foreground text-sm">Next stop</span>
      </span>
      <span className="font-medium text-[15px]">12 min</span>
    </div>
  </div>
);

const barGap = 1.6;
const barWidths = [
  3, 1, 2, 1, 1, 3, 2, 1, 1, 2, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 2, 1, 1,
  3, 1, 2, 3, 1, 1, 2, 1, 3, 1,
];
const bars = barWidths.map((width, index) => ({
  width,
  x: barWidths
    .slice(0, index)
    .reduce((total, previous) => total + previous + barGap, 0),
}));
const barcodeWidth =
  barWidths.reduce((total, width) => total + width + barGap, 0) - barGap;

const flightDetails = [
  { label: "Boards", value: "6:40 PM" },
  { label: "Gate", value: "B22" },
  { label: "Seat", value: "14A" },
];

export const BoardingPass = () => (
  <div className="flex h-full items-center justify-center @lg/picture:px-10 @max-[18rem]/picture:px-4 px-6 py-8">
    <div className="w-full @lg/picture:max-w-112 max-w-88 drop-shadow-[0_18px_22px_rgb(0_0_0/0.10)] dark:[filter:drop-shadow(1px_0_0_rgb(255_255_255/0.12))_drop-shadow(-1px_0_0_rgb(255_255_255/0.12))_drop-shadow(0_1px_0_rgb(255_255_255/0.12))_drop-shadow(0_-1px_0_rgb(255_255_255/0.12))]">
      <div className="rounded-t-3xl bg-background p-6 @lg/picture:px-8 @max-[18rem]/picture:px-5 @lg/picture:pt-8 pb-7 [mask:radial-gradient(circle_10px_at_0_100%,transparent_97%,black)_left/51%_100%_no-repeat,radial-gradient(circle_10px_at_100%_100%,transparent_97%,black)_right/51%_100%_no-repeat] dark:bg-muted">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium @max-[18rem]/picture:text-3xl text-4xl tracking-[-0.03em]">
              JFK
            </p>
            <p className="mt-0.5 whitespace-nowrap text-muted-foreground text-sm">
              New York
            </p>
          </div>
          <span className="@max-[18rem]/picture:mx-2 mx-4 flex flex-1 items-center gap-2.5">
            <span className="h-px flex-1 bg-foreground/20" />
            <Plane className="size-5 rotate-45" strokeWidth={1.75} />
            <span className="h-px flex-1 bg-foreground/20" />
          </span>
          <div className="text-right">
            <p className="font-medium @max-[18rem]/picture:text-3xl text-4xl tracking-[-0.03em]">
              FCO
            </p>
            <p className="mt-0.5 text-muted-foreground text-sm">Rome</p>
          </div>
        </div>
        <div className="mt-6 flex justify-between">
          {flightDetails.map(({ label, value }) => (
            <div key={label}>
              <p className="text-[13px] text-muted-foreground">{label}</p>
              <p className="mt-0.5 font-medium text-[17px] tabular-nums">
                {value}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="relative -mt-px rounded-b-3xl bg-background p-6 @lg/picture:px-8 @max-[18rem]/picture:px-5 pt-7 @lg/picture:pb-8 [mask:radial-gradient(circle_10px_at_0_0,transparent_97%,black)_left/51%_100%_no-repeat,radial-gradient(circle_10px_at_100%_0,transparent_97%,black)_right/51%_100%_no-repeat] dark:bg-muted">
        <span className="absolute inset-x-5 top-0 border-foreground/20 border-t-2 border-dashed" />
        <svg
          aria-hidden="true"
          className="@lg/picture:h-20 h-16 w-full fill-foreground"
          preserveAspectRatio="none"
          viewBox={`0 0 ${barcodeWidth} 40`}
        >
          {bars.map(({ x, width }) => (
            <rect height="40" key={x} width={width} x={x} />
          ))}
        </svg>
      </div>
    </div>
  </div>
);
