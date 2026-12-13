import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { blockCategories } from "@/blocks";
import { Separator } from "@/components/ui/separator";
import { config } from "@/config";
import { components } from "@/description/app-sidebar";
import { cn } from "@/lib/utils";
import { Logo } from "../logo";
import { GithubLogo, TwitterLogo } from "../ui/icons";
import { FooterLicense } from "./footer-license";

const FEATURED_COMPONENT_TITLES = new Set([
  "Accordion",
  "Avatar",
  "Badge",
  "Button",
  "Card",
  "Dropdown Menu",
  "Input",
  "Select",
  "Slider",
  "Switch",
  "Tabs",
  "Tooltip",
]);

const FEATURED_BLOCK_NAMES = new Set([
  "hero",
  "features",
  "pricing",
  "testimonials",
  "faq",
  "cta",
  "stats",
  "team",
  "contact",
  "login",
  "signup",
  "footer",
]);

interface FooterLinkItem {
  title: string;
  href: string;
}

interface FooterSection {
  title: string;
  links: FooterLinkItem[];
  viewAll?: FooterLinkItem;
  className?: string;
  listClassName?: string;
}

const footerSections: FooterSection[] = [
  {
    title: "Components",
    className: "col-span-full md:col-span-2 xl:col-span-1",
    listClassName:
      "grid grid-cols-2 gap-x-4 xl:grid-cols-[repeat(2,max-content)] xl:gap-x-12",
    links: components
      .filter(({ title }) => FEATURED_COMPONENT_TITLES.has(title))
      .map(({ title, url }) => ({ title, href: url })),
    viewAll: { title: "All components", href: "/components/accordion" },
  },
  {
    title: "Blocks",
    className: "col-span-full md:col-span-2 xl:col-span-1",
    listClassName:
      "grid grid-cols-2 gap-x-4 xl:grid-cols-[repeat(2,max-content)] xl:gap-x-12",
    links: blockCategories
      .filter(({ name }) => FEATURED_BLOCK_NAMES.has(name))
      .map(({ name, title }) => ({
        title,
        href: `/blocks/categories/${name}`,
      })),
    viewAll: { title: "All blocks", href: "/blocks" },
  },
  {
    title: "Products",
    className: "col-span-full md:col-span-1 xl:col-span-1",
    links: [
      { title: "Calm UI Pro", href: "https://pro.calmui.dev" },
      { title: "basecn", href: "https://basecn.dev/" },
      { title: "FormCanvas", href: "https://formcanvas.dev/" },
    ],
  },
];

const linkClassName =
  "-mx-1 inline-flex items-center gap-1 whitespace-nowrap rounded-sm px-1 py-1.5 text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2";

const isExternal = (href: string) => href.startsWith("http");

const FooterLink = ({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) => {
  if (isExternal(href)) {
    return (
      <a
        className={linkClassName}
        href={href}
        rel="noopener noreferrer"
        target="_blank"
      >
        {children}
        <ArrowUpRightIcon aria-hidden="true" className="size-3.5 opacity-60" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }

  return (
    <Link className={linkClassName} href={href}>
      {children}
    </Link>
  );
};

const socialLinks = [
  { label: "Calm UI on GitHub", href: config.social.github, Icon: GithubLogo },
  { label: "Calm UI on X", href: config.social.twitter, Icon: TwitterLogo },
];

const Footer = ({ className, ...props }: ComponentProps<"footer">) => {
  return (
    <div className="rounded-t-[4.5rem] px-2 pt-2 ring ring-border">
      <footer
        className={cn("rounded-t-[4rem] bg-muted ring ring-border", className)}
        {...props}
      >
        <div className="mx-auto max-w-[calc(var(--breakpoint-2xl)-1rem)] px-4">
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 pt-16 pb-12 md:grid-cols-5 xl:grid-cols-[minmax(0,1fr)_repeat(3,max-content)] xl:gap-x-20">
            <div className="col-span-full xl:col-span-1 xl:pr-8">
              <Link
                className="inline-flex items-center gap-2.5 rounded-sm focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
                href="/"
              >
                <Logo className="size-7" />
                <span className="font-medium text-lg tracking-tight">
                  Calm UI
                </span>
              </Link>

              <p className="mt-4 max-w-xs text-muted-foreground">
                A collection of customized shadcn/ui blocks and components,
                ready for preview and copy.
              </p>
              <FooterLicense />
            </div>

            {footerSections.map((section) => (
              <nav
                aria-labelledby={`footer-${section.title.toLowerCase()}`}
                className={section.className}
                key={section.title}
              >
                <h2
                  className="font-medium"
                  id={`footer-${section.title.toLowerCase()}`}
                >
                  {section.title}
                </h2>
                <ul className={cn("mt-4 space-y-1", section.listClassName)}>
                  {section.links.map(({ title, href }) => (
                    <li key={href}>
                      <FooterLink href={href}>{title}</FooterLink>
                    </li>
                  ))}
                </ul>
                {section.viewAll && (
                  <Link
                    className="-mx-1 mt-3 inline-flex items-center gap-1.5 rounded-sm px-1 py-1.5 font-medium text-foreground text-sm hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
                    href={section.viewAll.href}
                  >
                    {section.viewAll.title}
                    <ArrowRightIcon aria-hidden="true" className="size-3.5" />
                  </Link>
                )}
              </nav>
            ))}
          </div>
          <Separator />
          <div className="flex flex-col-reverse items-start justify-between gap-x-2 gap-y-2 pt-6 pb-20 sm:flex-row sm:items-center min-[100rem]:pb-6">
            <p className="text-muted-foreground text-sm">
              &copy; {new Date().getFullYear()} Calm UI. All rights reserved.
            </p>

            <ul className="-mx-3 flex items-center gap-1 text-muted-foreground">
              {socialLinks.map(({ label, href, Icon }) => (
                <li key={href}>
                  <a
                    aria-label={label}
                    className="inline-flex size-11 items-center justify-center rounded-md hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-4"
                    href={href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <Icon aria-hidden="true" className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
