import { CheckIcon, MessageCircleIcon, WrenchIcon } from "lucide-react";

const updates = [
  {
    title: "Theo paid rent",
    detail: "$1,450 for June",
    day: "Mon",
    Badge: CheckIcon,
    avatar: "https://calmui.dev/images/avatars/theo.webp",
  },
  {
    title: "Paul fixed it",
    detail: "Sink in unit 2",
    day: "Thu",
    Badge: CheckIcon,
  },
  {
    title: "Anna replied",
    detail: "All good, thank you!",
    day: "Thu",
    Badge: MessageCircleIcon,
    avatar: "https://calmui.dev/images/avatars/lin.webp",
  },
];

export const Updates = () => (
  <div className="mx-auto my-auto flex w-full max-w-md flex-col gap-3 pb-7 lg:gap-4 lg:pb-9">
    {updates.map(({ title, detail, day, avatar, Badge }) => (
      <div
        className="flex items-center gap-3 rounded-2xl bg-background p-3 shadow-[0_0_0_1px_rgb(0_0_0/0.07),0_1px_3px_-1px_rgb(0_0_0/0.05),0_4px_10px_-4px_rgb(0_0_0/0.05)] sm:p-4 lg:gap-4 lg:rounded-3xl lg:p-5 dark:bg-muted dark:shadow-[0_0_0_1px_rgb(255_255_255/0.09)]"
        key={title}
      >
        <div className="relative shrink-0">
          {avatar ? (
            <img
              alt=""
              className="size-10 rounded-full object-cover outline-1 outline-black/10 -outline-offset-1 lg:size-12 dark:outline-white/10"
              height={48}
              loading="lazy"
              src={avatar}
              width={48}
            />
          ) : (
            <div className="flex size-10 items-center justify-center rounded-full bg-muted outline-1 outline-black/10 -outline-offset-1 lg:size-12 dark:bg-white/8 dark:outline-white/10">
              <WrenchIcon className="size-4.5 lg:size-5" strokeWidth={1.75} />
            </div>
          )}
          <div className="absolute -right-1 -bottom-1 flex size-5 items-center justify-center rounded-full bg-foreground text-background ring-2 ring-background dark:ring-muted">
            <Badge className="size-3" strokeWidth={3} />
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <p className="font-medium text-base tracking-[-0.01em] lg:text-lg">
              {title}
            </p>
            <p className="text-muted-foreground text-sm">{day}</p>
          </div>
          <p className="text-muted-foreground text-sm lg:text-base">{detail}</p>
        </div>
      </div>
    ))}
  </div>
);
