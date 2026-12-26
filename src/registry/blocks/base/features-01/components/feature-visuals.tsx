import type { ReactNode } from "react";

const surface = "fill-card stroke-border";
const soft = "fill-foreground/10";
const mid = "fill-foreground/25";
const strong = "fill-foreground";

const Frame = ({ children }: { children: ReactNode }) => (
  <svg
    aria-hidden="true"
    className="pointer-events-none size-full select-none"
    viewBox="0 0 320 200"
  >
    {children}
  </svg>
);

const Line = ({
  x,
  y,
  width,
  tone = soft,
}: {
  x: number;
  y: number;
  width: number;
  tone?: string;
}) => <rect className={tone} height="6" rx="3" width={width} x={x} y={y} />;

export const LayoutsVisual = () => (
  <Frame>
    <rect className={surface} height="140" rx="12" width="200" x="60" y="30" />
    <rect className={soft} height="54" rx="6" width="84" x="72" y="42" />
    <rect
      className="fill-none stroke-foreground/30"
      height="54"
      rx="6"
      strokeDasharray="4 4"
      width="84"
      x="164"
      y="42"
    />
    <rect className={soft} height="54" rx="6" width="176" x="72" y="104" />
    <g transform="rotate(4 222 78)">
      <rect className={surface} height="54" rx="6" width="84" x="184" y="54" />
      <rect className={mid} height="6" rx="3" width="40" x="194" y="66" />
      <rect className={soft} height="6" rx="3" width="60" x="194" y="78" />
    </g>
    <path
      className="fill-foreground stroke-card"
      d="M252 96l5 19 4.5-7.5 8.5-2z"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </Frame>
);

export const WidgetsVisual = () => (
  <Frame>
    <rect className={surface} height="140" rx="12" width="190" x="65" y="30" />
    <rect className={mid} height="7" rx="3.5" width="96" x="81" y="48" />
    {[
      { width: 112, tone: strong },
      { width: 58, tone: mid },
      { width: 30, tone: mid },
    ].map((option, index) => (
      <g key={option.width}>
        <rect
          className={soft}
          height="18"
          rx="6"
          width="158"
          x="81"
          y={72 + index * 28}
        />
        <rect
          className={option.tone}
          height="18"
          rx="6"
          width={option.width}
          x="81"
          y={72 + index * 28}
        />
      </g>
    ))}
  </Frame>
);

export const AiVisual = () => (
  <Frame>
    <rect className={surface} height="140" rx="12" width="120" x="40" y="30" />
    {[92, 80, 92, 68, 88, 92, 76, 48].map((width, index) => (
      <rect
        className={soft}
        height="6"
        key={`line-${45 + index * 15}`}
        rx="3"
        width={width}
        x="54"
        y={45 + index * 15}
      />
    ))}
    <path
      className="fill-none stroke-foreground"
      d="M169 100h18m-6-6 6 6-6 6"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.5"
    />
    <rect className={surface} height="68" rx="12" width="84" x="196" y="66" />
    <Line tone={strong} width={36} x={210} y={82} />
    <Line tone={mid} width={56} x={210} y={97} />
    <Line tone={mid} width={44} x={210} y={112} />
  </Frame>
);

const waveform = [
  10, 18, 30, 22, 38, 28, 44, 34, 24, 40, 30, 18, 26, 14, 20, 10,
];

export const MediaVisual = () => (
  <Frame>
    <rect className={surface} height="96" rx="12" width="236" x="42" y="52" />
    <rect className={soft} height="72" rx="6" width="72" x="54" y="64" />
    <path
      className={strong}
      d="M84 90.5v19a1.5 1.5 0 0 0 2.3 1.3l15-9.5a1.5 1.5 0 0 0 0-2.6l-15-9.5a1.5 1.5 0 0 0-2.3 1.3z"
    />
    {waveform.map((height, index) => (
      <rect
        className={index < 7 ? strong : "fill-foreground/20"}
        height={height}
        key={`bar-${142 + index * 8}`}
        rx="2"
        width="4"
        x={142 + index * 8}
        y={100 - height / 2}
      />
    ))}
  </Frame>
);

export const AnalyticsVisual = () => (
  <Frame>
    <rect className={surface} height="140" rx="12" width="224" x="48" y="30" />
    {[62, 90, 118, 146].map((y) => (
      <path className="stroke-foreground/10" d={`M64 ${y}h192`} key={y} />
    ))}
    <path
      className="fill-foreground/5"
      d="M64 134C88 130 98 112 120 114s32 12 52-10 34-30 84-40V146H64z"
    />
    <path
      className="fill-none stroke-foreground"
      d="M64 134C88 130 98 112 120 114s32 12 52-10 34-30 84-40"
      strokeLinecap="round"
      strokeWidth="2.5"
    />
    <circle
      className="fill-card stroke-foreground"
      cx="172"
      cy="104"
      r="5"
      strokeWidth="2.5"
    />
    <rect className={strong} height="24" rx="6" width="52" x="120" y="68" />
    <rect
      className="fill-card"
      height="5"
      rx="2.5"
      width="32"
      x="130"
      y="77.5"
    />
  </Frame>
);

export const CollaborationVisual = () => (
  <Frame>
    <rect className={surface} height="148" rx="12" width="164" x="44" y="26" />
    <Line tone={mid} width={70} x={60} y={44} />
    <rect className={soft} height="6" rx="3" width="130" x="60" y="64" />
    <rect
      className="fill-foreground/15"
      height="18"
      rx="4"
      width="104"
      x="56"
      y="78"
    />
    <rect className={mid} height="6" rx="3" width="96" x="60" y="84" />
    {[118, 130, 88, 120].map((width, index) => (
      <rect
        className={soft}
        height="6"
        key={width}
        rx="3"
        width={width}
        x="60"
        y={106 + index * 14}
      />
    ))}
    <rect className={surface} height="64" rx="12" width="116" x="168" y="86" />
    <circle className={strong} cx="188" cy="106" r="8" />
    <rect className={mid} height="6" rx="3" width="52" x="204" y="103" />
    <rect className={soft} height="6" rx="3" width="88" x="180" y="122" />
    <rect className={soft} height="6" rx="3" width="60" x="180" y="134" />
  </Frame>
);
