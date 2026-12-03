"use client";

import { blocks } from "@/config/registry";
import { Block } from "./block";

export const BlockPagePreview = ({ name }: { name: string }) => {
  const block = blocks.find((candidate) => candidate.name === name);

  if (!block) {
    return null;
  }

  return <Block block={block} className="py-0" showTitle={false} />;
};
