import { handwriting } from "./handwriting";

const loops = Array.from({ length: 13 }, (_, index) => 58 + index * 27);
const ruledLines = [112, 156, 200, 244, 288, 332, 376];

const notes = [
  { word: "title", transform: "translate(104 102) scale(0.11)" },
  { word: "theo", transform: "translate(104 149) scale(0.09)" },
  { word: "paid", transform: "translate(206 148) rotate(-2) scale(0.09)" },
  { word: "anna", transform: "translate(104 193) scale(0.09)" },
  { word: "monday", transform: "translate(293 188) rotate(-4) scale(0.09)" },
  { word: "noah", transform: "translate(104 237) scale(0.09)" },
  { word: "half", transform: "translate(206 236) scale(0.085)" },
  { word: "clara", transform: "translate(104 281) scale(0.09)" },
  { word: "unsure", transform: "translate(206 281) scale(0.105)" },
  { word: "sink", transform: "translate(118 326) rotate(-2) scale(0.095)" },
] as const;

const Loop = ({ x }: { x: number }) => {
  const wire = `M${x} 48.5V22C${x} 13.5 ${x + 5} 11.5 ${x + 8.5} 17`;

  return (
    <g fill="none" strokeLinecap="round">
      <rect
        className="fill-neutral-700 dark:fill-black"
        height="11"
        rx="3"
        width="10"
        x={x - 5}
        y="42"
      />
      <path d={wire} stroke="#5f5f5f" strokeWidth="4.8" />
      <path d={wire} stroke="#b9b9b9" strokeWidth="3.4" />
      <path
        d={`M${x - 0.6} 45V22`}
        stroke="#fff"
        strokeOpacity="0.9"
        strokeWidth="1.2"
      />
    </g>
  );
};

export const Notebook = () => (
  <svg
    aria-hidden="true"
    className="mx-auto h-auto w-full max-w-md"
    viewBox="0 0 440 416"
  >
    <g
      className="stroke-neutral-500 dark:stroke-neutral-600"
      fill="none"
      strokeWidth="3.6"
    >
      {loops.map((x) => (
        <path
          d={`M${x + 2} 16C${x + 9} 12.5 ${x + 11} 20 ${x + 10} 40`}
          key={x}
        />
      ))}
    </g>
    <rect
      className="fill-neutral-50 stroke-foreground/12 dark:fill-neutral-800"
      height="400"
      rx="11"
      width="374"
      x="34"
      y="30"
    />
    <rect
      className="fill-background stroke-foreground/12 dark:fill-muted"
      height="400"
      rx="10"
      width="370"
      x="34"
      y="28"
    />
    <g className="stroke-foreground/12" strokeWidth="1.5">
      {ruledLines.map((y) => (
        <path d={`M34 ${y}H404`} key={y} />
      ))}
      <path className="stroke-foreground/22" d="M92 66V416" />
    </g>
    {loops.map((x) => (
      <Loop key={x} x={x} />
    ))}
    <g className="fill-foreground" transform="translate(0 2)">
      {notes.map(({ word, transform }) => (
        <path d={handwriting[word]} key={word} transform={transform} />
      ))}
      <path
        d={handwriting.friday}
        fillOpacity="0.55"
        transform="translate(206 192) scale(0.09)"
      />
      <path
        className="stroke-foreground"
        d="M104 113q50-7 132-2M200 184q40-9 84-5M204 190q38-10 76-3M106 309C130 287 318 277 341 303C356 331 290 345 212 346C140 347 82 339 92 317C95 309 103 302 116 297"
        fill="none"
        strokeLinecap="round"
        strokeWidth="2.5"
      />
    </g>
  </svg>
);
