import Link from "next/link";
import { categoryPreviews } from "@/components/blocks/category/category-previews";

export const PreviewCard = ({
  category,
  href,
  meta,
  title,
  titleAs: Title = "h2",
}: {
  category: string;
  href: string;
  meta?: string;
  title: string;
  titleAs?: "h2" | "h3";
}) => {
  const Preview = categoryPreviews[category];

  return (
    <Link
      className="group rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      href={href}
    >
      <div className="relative flex flex-col rounded-2xl bg-muted/72 p-1 transition-colors group-hover:bg-muted">
        <div className="flex items-center justify-between px-3 pt-1.5 pb-2">
          <Title className="font-medium tracking-tight">{title}</Title>
          {meta ? (
            <span className="text-muted-foreground text-sm tabular-nums">
              {meta}
            </span>
          ) : null}
        </div>
        <div className="relative flex h-52 items-center justify-center overflow-hidden rounded-xl border bg-background bg-clip-padding p-6 shadow-xs/5 before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-xl)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] dark:before:shadow-[0_-1px_--theme(--color-white/6%)]">
          {Preview ? <Preview /> : null}
        </div>
      </div>
    </Link>
  );
};
