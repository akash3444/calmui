import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { blockCategories, categorizedBlocks } from "@/blocks";
import BlockPreviewList from "@/components/blocks/category/block-preview-list";
import CategoryNavigation from "@/components/blocks/category/category-navigation";
import CarbonAd from "@/components/carbon-ads";
import Footer from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { blocks, type RegistryBlock } from "@/config/registry";
import { constructMetadata } from "@/lib/metadata";
import { generateOgImageUrl } from "@/lib/og";
import { absoluteUrl } from "@/lib/utils";

export const dynamicParams = false;

export const generateStaticParams = async () => {
  return [
    { category: "all" },
    ...blockCategories.map((category) => ({ category: category.name })),
  ];
};

export const generateMetadata = async (props: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> => {
  const params = await props.params;
  const { category } = params;

  if (category === "all") {
    return constructMetadata({
      title: "All shadcn/ui blocks",
      description: `Browse all ${blocks.length} ready-to-use blocks built with shadcn/ui. Preview each design and copy the code for your project.`,
      alternates: { canonical: absoluteUrl("/blocks/categories/all") },
    });
  }

  const categoryDetails = blockCategories.find(
    (candidate) => candidate.name === category
  );
  if (!categoryDetails) {
    notFound();
  }

  const title = `${categoryDetails.totalBlocks} ${categoryDetails.title} shadcn/ui blocks`;
  const description = `Browse ${categoryDetails.totalBlocks} ready-to-use ${categoryDetails.title} blocks built with shadcn/ui. Preview each design and copy the code for your project.`;
  const openGraph = {
    images: [
      {
        url: generateOgImageUrl({
          title,
          type: "Block",
        }),
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  };

  return constructMetadata({
    title,
    description,
    openGraph,
    twitter: {
      title,
      description,
    },
    alternates: {
      canonical: absoluteUrl(`/blocks/categories/${category}`),
    },
  });
};

const BlockCategoryPage = async (props: {
  params: Promise<{ category: string }>;
}) => {
  const params = await props.params;
  const { category } = params;

  const categoryDetails = blockCategories.find(
    (candidate) => candidate.name === category
  );
  if (category !== "all" && !categoryDetails) {
    notFound();
  }

  const categoryBlocks: RegistryBlock[] = categoryDetails
    ? categorizedBlocks[category]
    : blocks;
  const heading = categoryDetails
    ? `${categoryDetails.title} blocks`
    : "All blocks";

  return (
    <div>
      <Navbar />
      <div className="py-12 sm:py-16">
        <header className="mx-auto mb-10 max-w-(--breakpoint-2xl) px-6">
          <h1 className="font-heading font-medium text-3xl capitalize tracking-tight sm:text-4xl">
            {heading}
          </h1>
          <p className="mt-2 max-w-[65ch] text-muted-foreground">
            Browse {categoryBlocks.length} ready-to-use
            {categoryDetails ? ` ${categoryDetails.title}` : ""} blocks built
            with shadcn/ui. Preview each design and copy the code for your
            project.
          </p>
        </header>

        <Suspense
          fallback={
            <div className="mx-auto max-w-(--breakpoint-2xl) px-6 pt-16">
              {categoryBlocks.slice(0, 5).map((block) => (
                <div className="py-8" key={block.name}>
                  <h2 className="mt-6 mb-4 font-medium text-lg">
                    {block.title}
                  </h2>
                  <div className="h-[700px] rounded-xl border" />
                </div>
              ))}
            </div>
          }
        >
          <BlockPreviewList />
        </Suspense>

        <CategoryNavigation category={category} />
      </div>

      <Footer />

      <CarbonAd className="fixed right-2 bottom-2" />
    </div>
  );
};

export default BlockCategoryPage;
