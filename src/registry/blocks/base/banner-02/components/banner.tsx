import { ArrowUpRight, X } from "lucide-react";
import { Button } from "@/registry/bases/base/ui/button";

export default function Banner() {
  return (
    <div className="px-6 py-10">
      <div className="relative mx-auto flex min-h-10 max-w-lg flex-wrap items-center justify-between gap-3 rounded-lg bg-muted px-5 py-4 text-sm">
        <p>We just released the premium version.</p>
        <Button>
          Check it out <ArrowUpRight data-icon="inline-end" />
        </Button>
        <Button
          aria-label="Dismiss"
          className="absolute -top-2.5 -right-2.5 after:absolute after:-inset-3 after:content-['']"
          size="icon-xs"
          variant="outline"
        >
          <X />
        </Button>
      </div>
    </div>
  );
}
