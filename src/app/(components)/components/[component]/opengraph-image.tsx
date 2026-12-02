import { notFound } from "next/navigation";
import { componentsMap } from "@/description/app-sidebar";
import { customizedComponents } from "@/description/customized-components";
import {
  ogImageContentType,
  ogImageSize,
  renderOgCard,
} from "@/lib/og-card";

export const alt = "shadcn/ui component patterns by Calm UI";
export const size = ogImageSize;
export const contentType = ogImageContentType;

const formatPatternCount = (count: number) =>
  `${count} ${count === 1 ? "pattern" : "patterns"} for shadcn/ui`;

export default async function Image({
  params,
}: {
  params: Promise<{ component: string }>;
}) {
  const { component } = await params;
  const details = componentsMap[component as keyof typeof componentsMap];

  if (!details) {
    notFound();
  }

  const patterns =
    customizedComponents[component as keyof typeof customizedComponents] ??
    [];

  return renderOgCard({
    background: "components",
    eyebrow: "Component",
    title: details.title,
    subtitle: formatPatternCount(patterns.length),
    path: `/components/${component}`,
  });
}
