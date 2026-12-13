import { ArrowUpRight, ChartPie, X } from "lucide-react";
import { Button } from "@/registry/bases/base/ui/button";

export default function Banner() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto grid min-h-10 max-w-2xl grid-cols-[auto_1fr_auto] items-center gap-3 rounded-lg bg-primary/10 px-4 py-3 text-sm sm:grid-cols-[auto_1fr_auto_auto]">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
          <ChartPie className="size-5" />
        </div>
        <p className="text-pretty">
          You can now see your analytics in{" "}
          <span className="whitespace-nowrap">real-time.</span>
        </p>
        <Button
          className="relative justify-self-start after:absolute after:inset-x-0 after:-inset-y-2.5 after:content-[''] max-sm:col-start-2 max-sm:row-start-2"
          size="sm"
        >
          Explore <ArrowUpRight data-icon="inline-end" />
        </Button>
        <Button
          aria-label="Dismiss"
          className="relative -me-1.5 after:absolute after:-inset-2.5 after:content-[''] hover:bg-primary/15 max-sm:col-start-3 max-sm:row-start-1"
          size="icon-sm"
          variant="ghost"
        >
          <X />
        </Button>
      </div>
    </div>
  );
}
