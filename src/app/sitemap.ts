import type { MetadataRoute } from "next";
import { blockCategories, categorizedBlocks } from "@/blocks";
import { blocks } from "@/config/registry";
import { components } from "@/description/app-sidebar";
import { getLastModified } from "@/lib/last-modified";
import { absoluteUrl } from "@/lib/utils";

const BLOCKS_SOURCE_DIRECTORY = "src/registry/blocks/base";
const COMPONENT_PATTERNS_DIRECTORY = "src/components/customized";

const blockSourcePaths = (blockNames: string[]) =>
  blockNames.map((name) => `${BLOCKS_SOURCE_DIRECTORY}/${name}`);

export default function sitemap(): MetadataRoute.Sitemap {
  const componentsSitemap: MetadataRoute.Sitemap = components.map(
    ({ url }) => ({
      url: absoluteUrl(url),
      lastModified: getLastModified([
        `${COMPONENT_PATTERNS_DIRECTORY}/${url.split("/").pop()}`,
      ]),
      changeFrequency: "weekly",
      priority: 0.7,
    })
  );

  const blocksCategorySitemap: MetadataRoute.Sitemap = blockCategories.map(
    ({ name }) => ({
      url: absoluteUrl(`/blocks/categories/${name}`),
      lastModified: getLastModified(
        blockSourcePaths(categorizedBlocks[name].map((block) => block.name))
      ),
      changeFrequency: "weekly",
      priority: 0.7,
    })
  );

  const blocksSitemap: MetadataRoute.Sitemap = blocks.map(({ name }) => ({
    url: absoluteUrl(`/blocks/${name}`),
    lastModified: getLastModified(blockSourcePaths([name])),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    {
      url: absoluteUrl("/"),
      lastModified: getLastModified([
        "src/app/page.tsx",
        "src/components/home",
      ]),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: absoluteUrl("/blocks"),
      lastModified: getLastModified([
        "src/app/blocks/page.tsx",
        BLOCKS_SOURCE_DIRECTORY,
      ]),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/sponsors"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    ...componentsSitemap,
    ...blocksCategorySitemap,
    ...blocksSitemap,
  ];
}
