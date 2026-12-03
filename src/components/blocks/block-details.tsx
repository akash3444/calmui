"use client";

import { CheckIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const REGISTRY_ITEM_URL = /\/r\/([^/]+)\.json$/;

const toComponentName = (dependency: string) =>
  (dependency.match(REGISTRY_ITEM_URL)?.[1] ?? dependency)
    .split("-")
    .map((word) => `${word.charAt(0).toUpperCase()}${word.slice(1)}`)
    .join(" ");

const Pill = ({ children, mono }: { children: ReactNode; mono?: boolean }) => (
  <span
    className={cn(
      "inline-flex items-center rounded-full border px-2.5 py-0.75 font-medium text-[13px] leading-4",
      mono && "font-mono font-normal"
    )}
  >
    {children}
  </span>
);

const SpecRow = ({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) => (
  <div className="flex h-13 items-center justify-between gap-4 not-first:border-t">
    <dt className="text-muted-foreground text-sm">{label}</dt>
    <dd className="text-sm">{children}</dd>
  </div>
);

const ListAccordionItem = ({
  value,
  label,
  items,
  mono,
}: {
  value: string;
  label: string;
  items: string[];
  mono?: boolean;
}) => (
  <AccordionItem className="border-t not-last:border-b-0" value={value}>
    <AccordionTrigger className="h-13 items-center py-0 font-normal hover:no-underline">
      <span className="flex-1 text-muted-foreground">{label}</span>
      <span className="me-2 tabular-nums">{items.length}</span>
    </AccordionTrigger>
    <AccordionContent className="flex flex-wrap gap-1.5 pb-4">
      {items.map((item) => (
        <Pill key={item} mono={mono}>
          {item}
        </Pill>
      ))}
    </AccordionContent>
  </AccordionItem>
);

export const BlockDetails = ({
  title,
  category,
  summary,
  highlights,
  components,
  files,
  dependencies,
}: {
  title: string;
  category: { name: string; title: string };
  summary: string;
  highlights: string[];
  components: string[];
  files: string[];
  dependencies: string[];
}) => {
  const lists = [
    {
      value: "components",
      label: "Components",
      items: components.map(toComponentName),
    },
    { value: "files", label: "Files", items: files, mono: true },
    {
      value: "dependencies",
      label: "Dependencies",
      items: dependencies,
      mono: true,
    },
  ].filter((list) => list.items.length > 0);

  return (
    <section
      aria-labelledby="block-details-heading"
      className="flex flex-col rounded-2xl bg-muted/72 p-1"
    >
      <div className="px-3.5 pt-2 pb-2.5">
        <h2 className="font-medium" id="block-details-heading">
          About {title}
        </h2>
      </div>
      <div className="flex flex-col rounded-xl border bg-background bg-clip-padding shadow-xs/5 lg:flex-row">
        <div className="flex flex-1 flex-col gap-6 p-6 max-lg:border-b sm:p-8 lg:border-e">
          <p className="max-w-[65ch] leading-6.5">{summary}</p>
          <ul className="flex flex-col gap-3">
            {highlights.map((highlight) => (
              <li
                className="flex items-center gap-2 text-[15px]"
                key={highlight}
              >
                <CheckIcon className="size-4 shrink-0" />
                {highlight}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex shrink-0 flex-col px-6 py-2 sm:px-7 lg:w-110">
          <dl>
            <SpecRow label="Category">
              <Link
                className="inline-flex rounded-full transition-colors hover:bg-muted"
                href={`/blocks/categories/${category.name}`}
              >
                <Pill>{category.title}</Pill>
              </Link>
            </SpecRow>
            <SpecRow label="Dark mode">Supported</SpecRow>
          </dl>
          <Accordion multiple>
            {lists.map((list) => (
              <ListAccordionItem key={list.value} {...list} />
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
