"use client";

import { Accordion } from "@base-ui/react/accordion";
import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { faqs } from "@/description/faq";

export function FAQ() {
  return (
    <div
      className="grid grid-cols-[minmax(0,1fr)] items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
      id="homepage-faq"
    >
      <div className="flex flex-col gap-4 lg:sticky lg:top-24">
        <h2 className="max-w-[14ch] text-balance font-heading font-medium text-3xl leading-[1.12] tracking-[-0.04em] sm:text-[44px]">
          Common questions
        </h2>
        <p className="max-w-[48ch] text-pretty text-muted-foreground leading-relaxed">
          What people ask before they copy a block into their own project.
        </p>
        <Button
          className="mt-4 -ml-2.5 w-fit"
          nativeButton={false}
          render={<Link href="/blocks" />}
          variant="ghost"
        >
          Explore the blocks
          <ArrowRight data-icon="inline-end" />
        </Button>
      </div>

      <Accordion.Root className="flex flex-col gap-2" defaultValue={[0]}>
        {faqs.map((faq, index) => (
          <Accordion.Item
            className="rounded-3xl bg-muted"
            key={faq.question}
            value={index}
          >
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full cursor-pointer items-center justify-between gap-6 rounded-3xl px-6 py-5 text-left outline-none focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 sm:px-8 sm:py-6">
                <span className="font-medium text-base leading-6 tracking-[-0.01em] sm:text-lg">
                  {faq.question}
                </span>
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-background text-muted-foreground transition-colors duration-150 group-hover:text-foreground group-data-[panel-open]:text-foreground">
                  <Plus
                    aria-hidden="true"
                    className="size-4 transition-transform duration-200 ease-[cubic-bezier(0.19,1,0.22,1)] group-data-[panel-open]:rotate-45 motion-reduce:transition-none"
                  />
                </span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] data-[ending-style]:h-0 data-[starting-style]:h-0 motion-reduce:transition-none">
              <p className="max-w-[64ch] text-pretty px-6 pb-6 text-foreground/60 leading-7 sm:px-8 sm:pb-8 dark:text-muted-foreground">
                {faq.answer}
              </p>
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </div>
  );
}
