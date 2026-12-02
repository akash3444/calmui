import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

const defaultOgImages = [
  {
    url: "/images/og-image.png",
    height: 630,
    width: 1200,
    alt: siteConfig.title,
  },
];

interface ConstructMetadataOptions {
  hasRouteOgImage?: boolean;
}

export const constructMetadata = (
  metadata: Metadata,
  { hasRouteOgImage = false }: ConstructMetadataOptions = {}
): Metadata => {
  return {
    ...metadata,
    openGraph: {
      title: metadata.title!,
      description: metadata.description!,
      siteName: siteConfig.name,
      type: "website",
      ...(hasRouteOgImage ? {} : { images: defaultOgImages }),
      locale: "en_US",
      ...metadata.openGraph,
    },
    twitter: {
      card: "summary_large_image",
      creator: "@akash_3444",
      ...metadata.twitter,
    },
    authors: [
      {
        name: "Akash Moradiya",
        url: "https://twitter.com/akash_3444",
      },
    ],
  };
};
