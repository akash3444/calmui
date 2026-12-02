import { notFound } from "next/navigation";
import { blockCategories } from "@/blocks";
import { blocks } from "@/config/registry";
import { ogImageContentType, ogImageSize, renderOgCard } from "@/lib/og-card";

export const alt = "shadcn/ui blocks by Calm UI";
export const size = ogImageSize;
export const contentType = ogImageContentType;

const formatBlockCount = (count: number) =>
  `${count} ${count === 1 ? "block" : "blocks"} for shadcn/ui`;

const getCategoryCard = (category: string) => {
  if (category === "all") {
    return { title: "All blocks", count: blocks.length };
  }

  const details = blockCategories.find(
    (candidate) => candidate.name === category
  );

  if (!details) {
    return null;
  }

  return { title: details.title, count: details.totalBlocks };
};

export default async function Image({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const card = getCategoryCard(category);

  if (!card) {
    notFound();
  }

  return renderOgCard({
    background: "blocks",
    eyebrow: "Blocks",
    title: card.title,
    subtitle: formatBlockCount(card.count),
    path: `/blocks/categories/${category}`,
  });
}
