import { Hand, Mic, MonitorUp, PhoneOff, Video } from "lucide-react";

const listeners = ["Noah", "Amara", "Kenji", "Lin"];
const controls = [
  { name: "Microphone", Icon: Mic },
  { name: "Camera", Icon: Video },
  { name: "Share screen", Icon: MonitorUp },
  { name: "Raise hand", Icon: Hand },
];

const Person = ({ name }: { name: string }) => (
  <div className="relative aspect-square overflow-hidden rounded-2xl bg-foreground/10">
    <img
      alt=""
      className="size-full object-cover"
      height={560}
      loading="lazy"
      src={`https://calmui.dev/images/avatars/large/${name.toLowerCase()}.webp`}
      width={560}
    />
    <span className="absolute bottom-2.5 left-2.5 rounded-full bg-black/55 px-2.5 py-1 font-medium text-white text-xs">
      {name}
    </span>
  </div>
);

export const Call = () => (
  <div
    aria-label="A video call with five people. Mia is talking, with live captions on."
    className="pointer-events-none mt-7 select-none rounded-3xl bg-background p-2 shadow-[0_8px_20px_-12px_rgb(0_0_0/0.22)] ring-1 ring-foreground/8 sm:rounded-[1.75rem] sm:p-3 sm:shadow-[0_20px_36px_-20px_rgb(0_0_0/0.22)] dark:bg-muted dark:shadow-none dark:ring-foreground/12"
    role="img"
  >
    <div className="grid gap-2 sm:grid-cols-2 sm:gap-3">
      <div className="relative">
        <Person name="Mia" />
        <p className="absolute right-2.5 bottom-2.5 rounded-xl bg-black/70 px-2.5 py-1 text-white text-xs sm:px-3 sm:text-[13px] lg:right-1/2 lg:bottom-5 lg:translate-x-1/2 lg:px-4 lg:py-2 lg:text-[15px]">
          So we open on the 14th?
        </p>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {listeners.map((name) => (
          <Person key={name} name={name} />
        ))}
      </div>
    </div>
    <div className="flex items-center justify-center pt-2 sm:pt-3">
      <p className="hidden flex-1 whitespace-nowrap pl-2 font-medium text-sm md:block">
        Monday catch-up
      </p>
      <div className="flex gap-2">
        {controls.map(({ name, Icon }) => (
          <span
            className="flex size-9 items-center justify-center rounded-full bg-foreground/6 sm:size-10 lg:size-11"
            key={name}
          >
            <Icon className="size-4.5 lg:size-5" strokeWidth={1.75} />
          </span>
        ))}
        <span className="flex h-9 w-12 items-center justify-center rounded-full bg-red-600 text-white sm:h-10 lg:h-11 lg:w-14">
          <PhoneOff className="size-4.5 lg:size-5" strokeWidth={1.75} />
        </span>
      </div>
      <p className="hidden flex-1 pr-2 text-right text-muted-foreground text-sm tabular-nums md:block">
        24:10
      </p>
    </div>
  </div>
);
