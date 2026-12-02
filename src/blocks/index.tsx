import {
  type BlockCategory,
  blocks,
  type RegistryBlock,
} from "@/config/registry";

const getBlocksData = () => {
  const categories = [];
  const categorizedBlocks: Record<string, RegistryBlock[]> = {};
  const categoryTitles: Record<string, BlockCategory["title"]> = {};

  // Group blocks by category
  blocks.forEach((block) => {
    // Categorize blocks
    block.categories.forEach((category) => {
      if (!categorizedBlocks[category.name]) {
        categorizedBlocks[category.name] = [];
      }
      categorizedBlocks[category.name].push(block);
      categoryTitles[category.name] = category.title;
    });
  });

  // Generate categories
  for (const category in categorizedBlocks) {
    const categoryBlocks = categorizedBlocks[category];
    const title = categoryTitles[category];
    categories.push({
      name: category,
      title,
      totalBlocks: categoryBlocks.length,
    });
  }

  const alphabeticallySortedCategories = categories.sort((a, b) =>
    a.name.localeCompare(b.name)
  );

  return { categories: alphabeticallySortedCategories, categorizedBlocks };
};

export const { categories: blockCategories, categorizedBlocks } =
  getBlocksData();
