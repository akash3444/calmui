import type { ReactNode } from "react";

const TINT_OFFSET = 6;

const Illustration = ({
  shiftY = 0,
  children,
}: {
  shiftY?: number;
  children: ReactNode;
}) => (
  <svg
    aria-hidden="true"
    className="relative size-24 overflow-visible fill-none stroke-2 stroke-foreground"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox={`0 ${-shiftY} 120 120`}
  >
    {children}
  </svg>
);

const TintedShape = ({ d }: { d: string }) => (
  <>
    <path className="fill-background stroke-none dark:fill-muted" d={d} />
    <path
      className="fill-foreground/11 stroke-none"
      d={d}
      transform={`translate(${TINT_OFFSET} ${TINT_OFFSET})`}
    />
    <path d={d} />
  </>
);

const roundedRect = (
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) => {
  const corner = `a${radius} ${radius} 0 0 1`;
  return [
    `M${x + radius} ${y}h${width - radius * 2}`,
    `${corner} ${radius} ${radius}v${height - radius * 2}`,
    `${corner} ${-radius} ${radius}h${radius * 2 - width}`,
    `${corner} ${-radius} ${-radius}v${radius * 2 - height}`,
    `${corner} ${radius} ${-radius}Z`,
  ].join("");
};

export const OpenSign = () => (
  <Illustration shiftY={4}>
    <path d="M60 16L30 46M60 16L90 46" />
    <circle className="fill-foreground" cx="60" cy="14" r="4" />
    <TintedShape d={roundedRect(12, 46, 96, 50, 9)} />
    <text
      className="fill-foreground stroke-none font-medium text-[27px] tracking-[-0.02em]"
      lengthAdjust="spacingAndGlyphs"
      textAnchor="middle"
      textLength="66"
      x="60"
      y="80.5"
    >
      Open
    </text>
  </Illustration>
);

export const Wallet = () => (
  <Illustration shiftY={-2.5}>
    <path
      className="fill-background dark:fill-muted"
      d="M26 40V24A5 5 0 0 1 31 19H85A5 5 0 0 1 90 24V40"
    />
    <path className="stroke-foreground/35" d="M36 29H54" />
    <TintedShape d={roundedRect(12, 38, 92, 62, 10)} />
    <path className="fill-foreground" d="M104 58H82A11 11 0 0 0 82 80H104Z" />
    <circle className="fill-background stroke-none" cx="84" cy="69" r="3.5" />
  </Illustration>
);

export const Clipboard = () => (
  <Illustration shiftY={-4}>
    <TintedShape d={roundedRect(24, 20, 72, 88, 9)} />
    <path className="fill-foreground" d={roundedRect(42, 14, 36, 14, 4)} />
    <path d="M36 47L41 52L49 43M36 69L41 74L49 65" />
    <g className="stroke-foreground/35">
      <path d="M58 48H82M58 70H76M58 92H80" />
      <circle cx="42" cy="92" r="5.5" />
    </g>
  </Illustration>
);

export const RouteMap = () => (
  <Illustration>
    <TintedShape d="M12 50L43 40L77 50L108 40V94L77 104L43 94L12 104Z" />
    <path className="stroke-foreground/35" d="M43 40V94M77 50V104" />
    <path d="M24 86C34 76 40 88 50 80S58 72 62 68" strokeDasharray="1 5.5" />
    <path
      className="fill-foreground"
      d="M64 10A20 20 0 0 1 84 30C84 46 64 66 64 66S44 46 44 30A20 20 0 0 1 64 10Z"
    />
    <circle className="fill-background stroke-none" cx="64" cy="30" r="7" />
  </Illustration>
);

export const Coupon = () => (
  <Illustration shiftY={-2.5}>
    <g transform="rotate(-10 60 60)">
      <TintedShape d="M16 32H104A6 6 0 0 1 110 38V50A10 10 0 0 0 110 70V82A6 6 0 0 1 104 88H16A6 6 0 0 1 10 82V70A10 10 0 0 0 10 50V38A6 6 0 0 1 16 32Z" />
      <path
        className="stroke-foreground/35"
        d="M80 40V82"
        strokeDasharray="1 6"
      />
      <path className="stroke-3" d="M34 74L56 46" />
      <circle className="fill-foreground" cx="35" cy="49" r="5" />
      <circle className="fill-foreground" cx="55" cy="71" r="5" />
    </g>
  </Illustration>
);

export const Chat = () => (
  <Illustration shiftY={-2}>
    <TintedShape d="M24 16H82A14 14 0 0 1 96 30V62A14 14 0 0 1 82 76H46L28 92V76H24A14 14 0 0 1 10 62V30A14 14 0 0 1 24 16Z" />
    <g className="fill-foreground stroke-none">
      <circle cx="41" cy="38" r="2.5" />
      <circle cx="65" cy="38" r="2.5" />
    </g>
    <path d="M38 52Q53 64 68 52" />
    <path
      className="fill-foreground"
      d="M80 66H102A10 10 0 0 1 112 76V88A10 10 0 0 1 104 98V108L92 98H80A10 10 0 0 1 70 88V76A10 10 0 0 1 80 66Z"
    />
    <path className="stroke-background" d="M80 78H102M80 86H94" />
  </Illustration>
);
