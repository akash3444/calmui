import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const ogImageSize = { width: 1200, height: 630 };
export const ogImageContentType = "image/png";

const BRAND_BLUE = "#0090FF";
const INK = "#0A0A0A";
const GRAPHITE = "#6B6B6B";
const MUTED = "#8A8A8A";

const siteHost = new URL(siteConfig.url).host;

type OgBackground = "blocks" | "components";

const assetPath = (...segments: string[]) =>
  join(process.cwd(), "src", "assets", ...segments);

const loadBackground = async (background: OgBackground) => {
  const image = await readFile(assetPath("og", `${background}-bg.png`));
  return `data:image/png;base64,${image.toString("base64")}`;
};

const loadFonts = async () => {
  const [interSemiBold, interRegular, geistMono] = await Promise.all([
    readFile(assetPath("fonts", "Inter-SemiBold.ttf")),
    readFile(assetPath("fonts", "Inter-Regular.ttf")),
    readFile(assetPath("fonts", "GeistMono-Regular.ttf")),
  ]);

  return [
    { name: "Inter", data: interSemiBold, weight: 600 as const },
    { name: "Inter", data: interRegular, weight: 400 as const },
    { name: "Geist Mono", data: geistMono, weight: 400 as const },
  ];
};

const Logo = () => (
  <svg aria-hidden="true" height={44} viewBox="0 0 24 24" width={44}>
    <rect fill={BRAND_BLUE} height="24" rx="6" width="24" />
    <g fill="#FFFFFF">
      <path d="M11.5 11.5H6A5.5 5.5 0 0 1 11.5 6Z" />
      <rect height="5.5" rx="1" width="5.5" x="12.5" y="6" />
      <path d="M6 12.5H11.5V18H6Z" />
      <circle cx="15.25" cy="15.25" r="2.75" />
    </g>
  </svg>
);

interface OgCardOptions {
  background: OgBackground;
  eyebrow: string;
  title: string;
  subtitle: string;
  path: string;
}

export const renderOgCard = async ({
  background,
  eyebrow,
  title,
  subtitle,
  path,
}: OgCardOptions) => {
  const [backgroundSrc, fonts] = await Promise.all([
    loadBackground(background),
    loadFonts(),
  ]);

  return new ImageResponse(
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "64px 72px",
        backgroundColor: "#FFFFFF",
        fontFamily: "Inter",
      }}
    >
      {/* biome-ignore lint/performance/noImgElement: next/og renders plain img elements */}
      <img
        alt=""
        height={ogImageSize.height}
        src={backgroundSrc}
        style={{ position: "absolute", top: 0, left: 0 }}
        width={ogImageSize.width}
      />

      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Logo />
        <span
          style={{
            fontSize: 28,
            fontWeight: 600,
            letterSpacing: -0.56,
            color: INK,
          }}
        >
          {siteConfig.name}
        </span>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 20,
          width: 540,
        }}
      >
        <span
          style={{
            fontSize: 18,
            fontWeight: 600,
            letterSpacing: 2.5,
            textTransform: "uppercase",
            color: BRAND_BLUE,
          }}
        >
          {eyebrow}
        </span>
        <span
          style={{
            fontSize: 104,
            fontWeight: 600,
            lineHeight: 1,
            letterSpacing: -5.2,
            color: INK,
          }}
        >
          {title}
        </span>
        <span
          style={{
            fontSize: 30,
            fontWeight: 400,
            lineHeight: 1.33,
            letterSpacing: -0.3,
            color: GRAPHITE,
          }}
        >
          {subtitle}
        </span>
      </div>

      <div
        style={{
          display: "flex",
          fontFamily: "Geist Mono",
          fontSize: 22,
          color: INK,
        }}
      >
        <span>{siteHost}</span>
        <span style={{ color: MUTED }}>{path}</span>
      </div>
    </div>,
    { ...ogImageSize, fonts }
  );
};
