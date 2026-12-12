"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { capture } from "@/lib/analytics";

export function HeroActions() {
  return (
    <div className="flex flex-wrap gap-3 text-foreground">
      <Link
        className={buttonVariants({ size: "lg" })}
        href="/blocks"
        onClick={() =>
          capture("marketing:hero_cta_click", { cta: "explore_blocks" })
        }
      >
        Explore Blocks <ArrowRight data-icon="inline-end" />
      </Link>
      <Link
        className={buttonVariants({ size: "lg", variant: "ghost" })}
        href="/components/accordion"
        onClick={() =>
          capture("marketing:hero_cta_click", { cta: "view_components" })
        }
      >
        View Components
      </Link>
    </div>
  );
}
