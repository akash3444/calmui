import { blockCategories } from "@/blocks";
import { BlockGroupFilter } from "@/components/blocks/category/block-group-filter";
import { PreviewCard } from "@/components/blocks/category/preview-card";

// ─── Category card ────────────────────────────────────────────────────────────

const CategoryCard = ({
  name,
  title,
  totalBlocks,
}: {
  name: string;
  title: string;
  totalBlocks: number;
}) => (
  <PreviewCard
    category={name}
    href={`/blocks/categories/${name}`}
    meta={`${totalBlocks} ${totalBlocks === 1 ? "block" : "blocks"}`}
    title={title}
  />
);

// ─── Groups ───────────────────────────────────────────────────────────────────

const BLOCK_GROUPS = [
  { value: "marketing", label: "Marketing" },
  { value: "content", label: "Content" },
  { value: "authentication", label: "Authentication" },
  { value: "application", label: "Application" },
] as const;

type BlockGroup = (typeof BLOCK_GROUPS)[number]["value"];

// Categories not listed here fall under Marketing.
const CATEGORY_GROUPS: Record<string, BlockGroup> = {
  blog: "content",
  changelog: "content",
  timeline: "content",
  authentication: "authentication",
  login: "authentication",
  signup: "authentication",
  verification: "authentication",
  "code-block": "application",
  "empty-state": "application",
  "invite-member": "application",
  "keyboard-shortcuts": "application",
  members: "application",
  "order-confirmation": "application",
  profile: "application",
  "setup-guide": "application",
};

const getGroup = (name: string): BlockGroup =>
  CATEGORY_GROUPS[name] ?? "marketing";

const countBlocks = (categories: typeof blockCategories) =>
  categories.reduce((total, category) => total + category.totalBlocks, 0);

const FILTERS = [
  { value: "all", label: "All", count: countBlocks(blockCategories) },
  ...BLOCK_GROUPS.map((group) => ({
    ...group,
    count: countBlocks(
      blockCategories.filter(
        (category) => getGroup(category.name) === group.value
      )
    ),
  })),
].filter((filter) => filter.count > 0);

// ─── Grid ─────────────────────────────────────────────────────────────────────

const BlockCategoryGrid = () => (
  <BlockGroupFilter
    filters={FILTERS}
    items={blockCategories.map((category) => ({
      key: category.name,
      title: category.title,
      group: getGroup(category.name),
      card: (
        <CategoryCard
          name={category.name}
          title={category.title}
          totalBlocks={category.totalBlocks}
        />
      ),
    }))}
  />
);

export default BlockCategoryGrid;
