import { ArrowRightIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categorizedBlocks } from "@/blocks";
import { BlockDetails } from "@/components/blocks/block-details";
import { BlockPagePreview } from "@/components/blocks/block-page-preview";
import { PreviewCard } from "@/components/blocks/category/preview-card";
import CarbonAd from "@/components/carbon-ads";
import Footer from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { blocks } from "@/config/registry";
import { constructMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/utils";
import { blocks as catalogBlocks } from "@/registry/catalog/blocks";
import type { BlockCatalogEntry } from "@/registry/catalog/schema";

const RELATED_BLOCK_COUNT = 4;
const TRAILING_PERIOD = /\.$/;

export const dynamicParams = false;

export const generateStaticParams = async () =>
  blocks.map(({ name }) => ({ block: name }));

const getBlock = (name: string) => {
  const block = blocks.find((candidate) => candidate.name === name);
  const catalogEntry: BlockCatalogEntry | undefined = catalogBlocks.find(
    (candidate) => candidate.name === name
  );
  const category = block?.categories[0];

  if (!(block && catalogEntry && category)) {
    return null;
  }

  return { block, catalogEntry, category };
};

const getDescription = (description: string) =>
  `${description.replace(TRAILING_PERIOD, "")}, built with shadcn/ui, Base UI and Tailwind CSS v4.`;

export const generateMetadata = async (props: {
  params: Promise<{ block: string }>;
}): Promise<Metadata> => {
  const { block: name } = await props.params;
  const details = getBlock(name);

  if (!details) {
    notFound();
  }

  const { block, category } = details;
  const title = `${block.title} — ${category.title} block for shadcn/ui`;
  const description = getDescription(block.description);

  return constructMetadata({
    title,
    description,
    twitter: { title, description },
    alternates: { canonical: absoluteUrl(`/blocks/${block.name}`) },
  });
};

const BlockPage = async (props: { params: Promise<{ block: string }> }) => {
  const { block: name } = await props.params;
  const details = getBlock(name);

  if (!details) {
    notFound();
  }

  const { block, catalogEntry, category } = details;
  const categoryBlocks = categorizedBlocks[category.name] ?? [];
  const relatedBlocks = categoryBlocks
    .filter((candidate) => candidate.name !== block.name)
    .slice(0, RELATED_BLOCK_COUNT);

  const components = [...(catalogEntry.registryDependencies ?? [])];
  const dependencies = [...(catalogEntry.dependencies ?? [])];
  const files = catalogEntry.files.map((file) => file.path);

  const highlights = [
    components.length > 0 &&
      `Built from ${components.length} shadcn/ui ${components.length === 1 ? "component" : "components"}`,
    "Responsive across mobile, tablet and desktop",
    "Light and dark mode out of the box",
    "Install with the shadcn CLI or copy the code",
  ].filter((highlight): highlight is string => Boolean(highlight));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { name: "Blocks", url: absoluteUrl("/blocks") },
      {
        name: category.title,
        url: absoluteUrl(`/blocks/categories/${category.name}`),
      },
      { name: block.title, url: absoluteUrl(`/blocks/${block.name}`) },
    ].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <div>
      <script
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD built from static registry data
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        type="application/ld+json"
      />
      <Navbar />

      <main className="mx-auto max-w-(--breakpoint-2xl) px-6">
        <header className="flex flex-col gap-3.5 pt-12 pb-2">
          <Breadcrumb>
            <BreadcrumbList className="gap-2 text-[13px]">
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link href="/blocks" />}>
                  Blocks
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator>/</BreadcrumbSeparator>
              <BreadcrumbItem>
                <BreadcrumbLink
                  render={<Link href={`/blocks/categories/${category.name}`} />}
                >
                  {category.title}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator>/</BreadcrumbSeparator>
              <BreadcrumbItem>
                <BreadcrumbPage>{block.title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="font-medium text-3xl tracking-tight sm:text-4xl">
            {block.title}
          </h1>
          <p className="max-w-140 text-muted-foreground leading-6">
            {getDescription(block.description)}
          </p>
        </header>

        <BlockPagePreview name={block.name} />

        <div className="pt-18">
          <BlockDetails
            category={category}
            components={components}
            dependencies={dependencies}
            files={files}
            highlights={highlights}
            summary={`${block.title} is a ready-to-use ${category.title.toLowerCase()} block. Install it with the shadcn CLI and the source lands in your project as plain React and Tailwind CSS, so you can change any part of it.`}
            title={block.title}
          />
        </div>

        {relatedBlocks.length > 0 && (
          <section
            aria-labelledby="related-blocks-heading"
            className="flex flex-col gap-5 pt-18 pb-24"
          >
            <div className="flex items-center justify-between gap-4">
              <h2
                className="font-semibold text-2xl tracking-tight"
                id="related-blocks-heading"
              >
                More {category.title} blocks
              </h2>
              <Button
                nativeButton={false}
                render={<Link href={`/blocks/categories/${category.name}`} />}
                variant="secondary"
              >
                View all {categoryBlocks.length}
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {relatedBlocks.map((related) => (
                <PreviewCard
                  category={category.name}
                  href={`/blocks/${related.name}`}
                  key={related.name}
                  title={related.title}
                  titleAs="h3"
                />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />

      <CarbonAd className="fixed right-2 bottom-2" />
    </div>
  );
};

export default BlockPage;
