"use client";

import { useEffect, useRef, useState } from "react";
import { IsoBlock, IsoPlane, IsoStage, IsoTile, shade } from "./isometric";

const POLL_EDGE = 40;
const POLL_HEIGHT = 8;
const PERSON_HEIGHT = 5;

const people = [
  { x: -28, y: -150, delay: 0 },
  { x: -150, y: 28, delay: 750 },
  { x: -112, y: -28, delay: 300, isHighlighted: true },
  { x: 28, y: -108, delay: 1050 },
  { x: 150, y: -28, delay: 600, isHighlighted: true },
  { x: -28, y: 112, delay: 150 },
  { x: 112, y: 28, delay: 900 },
  { x: 28, y: 150, delay: 450 },
];

const peopleBehindPoll = people.filter(({ x, y }) => x + y < 0);
const peopleInFrontOfPoll = people.filter(({ x, y }) => x + y >= 0);

const answers = [
  { y: 38, width: 62, tone: 88 },
  { y: 58, width: 36, tone: 34 },
  { y: 78, width: 21, tone: 20 },
];

const rounds = [
  [1, 1, 1],
  [1.1, 0.9, 0.9],
  [1.18, 0.8, 1.25],
  [1.06, 1.1, 1.05],
];

const isOnHorizontalLine = ({ x, y }: { x: number; y: number }) =>
  Math.abs(x) > Math.abs(y);

const getRoute = ({ x, y }: { x: number; y: number }) =>
  isOnHorizontalLine({ x, y })
    ? `M${x} ${y}H${Math.sign(x) * POLL_EDGE}`
    : `M${x} ${y}V${Math.sign(y) * POLL_EDGE}`;

const getFacingAngle = ({ x, y }: { x: number; y: number }) => {
  if (isOnHorizontalLine({ x, y })) {
    return x < 0 ? -90 : 90;
  }
  return y < 0 ? 0 : 180;
};

const Person = ({
  x,
  y,
  isHighlighted = false,
}: {
  x: number;
  y: number;
  isHighlighted?: boolean;
}) => (
  <IsoBlock
    depth={44}
    edge={isHighlighted ? 88 : 26}
    elevation={POLL_HEIGHT - PERSON_HEIGHT}
    height={PERSON_HEIGHT}
    radius={22}
    side={isHighlighted ? 60 : 26}
    top={isHighlighted ? 88 : 0}
    width={44}
    x={x - 22}
    y={y - 22}
  >
    <g
      fill={shade(isHighlighted ? 0 : 40)}
      transform={`rotate(${getFacingAngle({ x, y })} 22 22)`}
    >
      <circle cx="22" cy="15.5" r="6" />
      <path d="M15 34a3 3 0 0 1-3-3c0-4.5 4-7.5 10-7.5s10 3 10 7.5a3 3 0 0 1-3 3z" />
    </g>
  </IsoBlock>
);

export const AudienceIllustration = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pulsesRef = useRef<SVGGElement>(null);
  const [round, setRound] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const pulses = pulsesRef.current;
    if (!(container && pulses)) {
      return;
    }

    let animations: Animation[] = [];
    let isHovered = false;
    let isPlaying = false;

    const sendAnswers = async () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (isPlaying || prefersReducedMotion) {
        return;
      }
      isPlaying = true;
      animations = Array.from(pulses.children, (pulse, index) =>
        pulse.animate(
          [{ strokeDashoffset: "0.2" }, { strokeDashoffset: "-1" }],
          {
            delay: people[index].delay,
            duration: 1400,
            easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          }
        )
      );
      try {
        await Promise.all(animations.map((animation) => animation.finished));
      } catch {
        return;
      }
      isPlaying = false;
      setRound((current) => (current + 1) % rounds.length);
      if (isHovered) {
        sendAnswers();
      }
    };

    const handlePointerEnter = () => {
      isHovered = true;
      sendAnswers();
    };
    const handlePointerLeave = () => {
      isHovered = false;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          sendAnswers();
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(container);
    container.addEventListener("pointerenter", handlePointerEnter);
    container.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      observer.disconnect();
      container.removeEventListener("pointerenter", handlePointerEnter);
      container.removeEventListener("pointerleave", handlePointerLeave);
      for (const animation of animations) {
        animation.cancel();
      }
    };
  }, []);

  return (
    <div aria-hidden="true" className="absolute inset-0" ref={containerRef}>
      <IsoStage viewBox="110 0 420 360">
        <g transform="translate(320 178)">
          <g fill="none" transform={`translate(0 ${-POLL_HEIGHT})`}>
            <IsoPlane>
              <g stroke={shade(20)} strokeWidth="2">
                {people.map((person) => (
                  <path d={getRoute(person)} key={getRoute(person)} />
                ))}
              </g>
              <g
                ref={pulsesRef}
                stroke={shade(88)}
                strokeDasharray="0.2 2"
                strokeDashoffset="0.2"
                strokeWidth="3"
              >
                {people.map((person) => (
                  <path
                    d={getRoute(person)}
                    key={getRoute(person)}
                    pathLength={1}
                  />
                ))}
              </g>
            </IsoPlane>
          </g>
          {peopleBehindPoll.map(({ x, y, isHighlighted }) => (
            <Person
              isHighlighted={isHighlighted}
              key={`${x},${y}`}
              x={x}
              y={y}
            />
          ))}
          <IsoBlock
            depth={104}
            height={POLL_HEIGHT}
            radius={16}
            side={26}
            width={104}
            x={-52}
            y={-52}
          >
            <IsoTile height={8} tone={60} width={48} x={14} y={16} />
            {answers.map((answer, index) => (
              <g key={answer.y}>
                <IsoTile height={10} tone={8} width={76} x={14} y={answer.y} />
                <g
                  className="origin-left transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] [transform-box:fill-box] motion-reduce:transition-none"
                  style={{ transform: `scaleX(${rounds[round][index]})` }}
                >
                  <IsoTile height={10} x={14} {...answer} />
                </g>
              </g>
            ))}
          </IsoBlock>
          {peopleInFrontOfPoll.map(({ x, y, isHighlighted }) => (
            <Person
              isHighlighted={isHighlighted}
              key={`${x},${y}`}
              x={x}
              y={y}
            />
          ))}
        </g>
      </IsoStage>
    </div>
  );
};
