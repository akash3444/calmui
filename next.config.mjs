// Category URLs moved from camelCase registry keys to kebab-case slugs.
// Keep the old URLs resolving for existing links and search results.
const legacyCamelCaseCategories = [
  "codeBlock",
  "emptyState",
  "inviteMember",
  "keyboardShortcuts",
  "logoCloud",
  "notFound",
  "orderConfirmation",
  "setupGuide",
];

const toKebabCase = (name) =>
  name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

/** @type {import('next').NextConfig} */
const nextConfig = {
  redirects() {
    return [
      ...legacyCamelCaseCategories.map((name) => ({
        source: `/blocks/categories/${name}`,
        destination: `/blocks/categories/${toKebabCase(name)}`,
        permanent: true,
      })),
      {
        source: "/roadmap",
        destination: "/",
        permanent: true,
      },
      {
        source: "/:path*",
        destination: "https://calmui.dev/:path*",
        has: [
          {
            type: "host",
            value: "(www\\.)?shadcnui-blocks\\.com",
          },
        ],
        permanent: true,
      },
      // Blocks ship as a single Base UI registry at /r/*. Keep previously
      // published install URLs resolving.
      {
        source: "/r/:primitive(base|radix)/:path*",
        destination: "/r/:path*",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        hostname: "cdn.pixabay.com",
      },
      {
        hostname: "images.pexels.com",
      },
      {
        hostname: "calmui.dev",
      },
      {
        hostname: "github.com",
      },
      {
        hostname: "avatars.githubusercontent.com",
      },
      {
        hostname: "www.fffuel.co",
      },
    ],
  },
  outputFileTracingIncludes: {
    "/blocks/*": ["./src/**/*.{js,ts,tsx}"],
    "/blocks/categories/*/opengraph-image": [
      "./src/assets/og/*",
      "./src/assets/fonts/*",
    ],
    "/components/*/opengraph-image": [
      "./src/assets/og/*",
      "./src/assets/fonts/*",
    ],
  },
  outputFileTracingExcludes: {
    "*": [
      ".next/cache/webpack",
      ".git/**/*",
      "public/images/blocks/**/*",
      "public/r/**/*",
      "node_modules/@shikijs/langs/**/*",
      "node_modules/@shikijs/themes/**/*",
    ],
  },
  outputFileTracingRoot: process.cwd(),
};

export default nextConfig;
