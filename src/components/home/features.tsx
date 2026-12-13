import { readFile } from "node:fs/promises";
import path from "node:path";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { codeToTokens } from "shiki";
import { blocks } from "@/config/registry";
import { cn } from "@/lib/utils";
import { ComponentShowcase } from "./component-showcase";
import { FAQ } from "./faq";
import { BlocksWall } from "./feature-illustrations/blocks-wall";
import {
  CodeExplorerDemo,
  type CodeToken,
  type ExplorerFile,
} from "./feature-illustrations/code-explorer-demo";
import { InstallDemo } from "./feature-illustrations/install-demo";
import { ResponsivePreview } from "./feature-illustrations/responsive-preview";
import { ThemeWipe } from "./feature-illustrations/theme-wipe";

const DEMO_BLOCK = "pricing-04";
const DEMO_BLOCK_FILE = "pricing.tsx";
const EXCERPT_LINES = 16;
const REGISTRY_UI_IMPORT = "@/registry/bases/base/ui/";
const INSTALLED_UI_IMPORT = "@/components/ui/";
const UI_IMPORT = /@\/components\/ui\/([\w-]+)/g;

const CODE_THEMES = { dark: "github-dark-default", light: "github-light" };

const CONTAINER = "mx-auto w-full max-w-(--breakpoint-2xl) px-6";
const TILE = "relative flex flex-col overflow-hidden rounded-3xl bg-muted";
const TILE_TEXT = "p-6 pt-5 sm:p-8 sm:pt-6";

const readSource = async (file: string) => {
  const source = await readFile(path.join(process.cwd(), file), "utf8");
  return source.replaceAll(REGISTRY_UI_IMPORT, INSTALLED_UI_IMPORT);
};

const excerpt = (source: string) =>
  source.split("\n").slice(0, EXCERPT_LINES).join("\n");

const highlight = async (source: string): Promise<CodeToken[][]> => {
  const { tokens } = await codeToTokens(excerpt(source), {
    lang: "tsx",
    themes: CODE_THEMES,
  });
  return tokens.map((line) =>
    line.map((token) => {
      const style = typeof token.htmlStyle === "object" ? token.htmlStyle : {};
      return {
        content: token.content,
        dark: style["--shiki-dark"] ?? "",
        light: style.color ?? "",
      };
    })
  );
};

async function getDemoFiles(): Promise<ExplorerFile[]> {
  const blockSource = await readSource(
    `src/registry/blocks/base/${DEMO_BLOCK}/components/${DEMO_BLOCK_FILE}`
  );
  const uiNames = [
    ...new Set([...blockSource.matchAll(UI_IMPORT)].map((match) => match[1])),
  ];
  const sources = [
    { path: `components/${DEMO_BLOCK_FILE}`, source: blockSource },
    ...(await Promise.all(
      uiNames.map(async (name) => ({
        path: `components/ui/${name}.tsx`,
        source: await readSource(`src/registry/bases/base/ui/${name}.tsx`),
      }))
    )),
  ];
  return Promise.all(
    sources.map(async ({ path: filePath, source }) => ({
      lines: await highlight(source),
      path: filePath,
    }))
  );
}

function TileText({
  title,
  children,
  className,
  link,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
  link?: { href: string; label: string };
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6",
        className
      )}
    >
      <div className="flex flex-col gap-1.5">
        <h3 className="font-medium text-base leading-6 tracking-[-0.01em]">
          {title}
        </h3>
        <p className="max-w-[40ch] text-pretty text-foreground/60 text-sm leading-6 dark:text-muted-foreground">
          {children}
        </p>
      </div>
      {link && (
        <Link
          className="relative inline-flex w-fit shrink-0 items-center gap-1 rounded-sm font-medium text-foreground text-sm leading-6 underline-offset-4 before:absolute before:-inset-x-2 before:-inset-y-2.5 hover:underline focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
          href={link.href}
        >
          {link.label}
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      )}
    </div>
  );
}

export async function Features() {
  const categoryCount = new Set(
    blocks.flatMap((block) => block.categories.map((category) => category.name))
  ).size;
  const demoFiles = await getDemoFiles();

  return (
    <>
      <section className={cn(CONTAINER, "py-24 sm:py-32")}>
        <h2 className="max-w-[20ch] text-balance font-heading font-medium text-3xl leading-[1.12] tracking-[-0.04em] sm:text-[44px]">
          Start with a finished section, not a blank file.
        </h2>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:grid-rows-[25rem_24rem]">
          <article className={cn(TILE, "h-[26rem] md:col-span-2 lg:h-auto")}>
            <TileText
              className="p-6 sm:p-8"
              link={{ href: "/blocks", label: "Browse all blocks" }}
              title={`${blocks.length} ready-made blocks`}
            >
              Heroes, pricing, auth, dashboards and more, across {categoryCount}{" "}
              categories.
            </TileText>
            <BlocksWall />
          </article>

          <article className={cn(TILE, "h-[24rem] lg:h-auto")}>
            <ResponsivePreview block={DEMO_BLOCK} />
            <TileText className={TILE_TEXT} title="Preview at any size">
              Check every block on desktop, tablet and mobile before you copy
              it.
            </TileText>
          </article>

          <article className={cn(TILE, "h-[24rem] lg:h-auto")}>
            <ThemeWipe />
            <TileText className={TILE_TEXT} title="Light and dark built in">
              Every block is styled for both themes.
            </TileText>
          </article>

          <article className={cn(TILE, "h-[24rem] lg:h-auto")}>
            <InstallDemo
              block={DEMO_BLOCK}
              files={demoFiles.map((file) => file.path)}
            />
            <TileText className={TILE_TEXT} title="One command to install">
              The shadcn CLI adds the block and the components it uses.
            </TileText>
          </article>

          <article className={cn(TILE, "h-[24rem] lg:h-auto")}>
            <CodeExplorerDemo files={demoFiles} initialFile={0} />
            <TileText className={TILE_TEXT} title="Plain code you own">
              React and Tailwind CSS in your repo. Change any class you like.
            </TileText>
          </article>
        </div>
      </section>
      <section className={cn(CONTAINER, "pb-24 sm:pb-32")}>
        <ComponentShowcase />
      </section>
      <section className={cn(CONTAINER, "pb-24")}>
        <FAQ />
      </section>
    </>
  );
}
