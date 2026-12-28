import { Check, ChevronLeft, Clock, Lock } from "lucide-react";

export const Phone = () => (
  <div className="h-140 rounded-[52px] bg-neutral-900 p-2.5 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.35)] ring-1 ring-black/10 [--spacing:4px] dark:bg-black dark:ring-white/20">
    <div className="relative h-full rounded-[42px] bg-background px-4 dark:bg-neutral-900">
      <div className="flex h-12 items-center justify-between px-4 font-medium text-[14px]/[20px]">
        <span>9:41</span>
        <span className="absolute top-2.5 left-1/2 h-7 w-24 -translate-x-1/2 rounded-full bg-neutral-900 dark:bg-black" />
        <span className="h-3 w-6 rounded-[4px] border border-foreground/50 p-px">
          <span className="block h-full w-4/5 rounded-[2px] bg-foreground" />
        </span>
      </div>

      <p className="flex h-12 items-center gap-1 font-medium text-[18px]/[28px] tracking-[-0.01em]">
        <ChevronLeft className="-ml-1 size-5" />
        Harbor Coffee
      </p>

      <div className="mt-1 flex h-14 items-center gap-3 rounded-[18px] bg-foreground/5 px-3">
        <img
          alt=""
          className="size-8 shrink-0 rounded-full object-cover"
          height={32}
          loading="lazy"
          src="https://calmui.dev/images/avatars/mia.webp"
          width={32}
        />
        <span className="font-medium text-[15px]">Mia is answering</span>
      </div>

      <p className="mt-5 w-[86%] rounded-[22px] rounded-bl-[8px] bg-foreground/8 px-4 py-3 text-[15px]/snug">
        Could you bring the beans on Friday instead of Thursday?
      </p>

      <div className="mt-5 ml-[12%] rounded-[22px] rounded-br-[8px] border border-foreground/30 border-dashed px-4 py-3">
        <p className="flex items-center gap-1.5 text-[12px]/[16px] text-muted-foreground">
          <Lock className="size-3" />
          Only your team
        </p>
        <p className="mt-1 text-balance text-[15px]/snug">
          Friday works, the van is free.
        </p>
      </div>

      <p className="mt-5 ml-auto w-fit rounded-[22px] rounded-br-[8px] bg-foreground px-4 py-3 text-[15px]/snug text-background">
        See you Friday at 9:00!
      </p>

      <div className="absolute inset-x-4 bottom-10 grid grid-cols-2 gap-2 font-medium text-[14px]/[20px]">
        <span className="flex h-11 items-center justify-center gap-1.5 rounded-full bg-foreground/8">
          <Check className="size-4" />
          Done
        </span>
        <span className="flex h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-foreground text-background">
          <Clock className="size-4" />
          Send at 8:00
        </span>
      </div>
    </div>
  </div>
);
