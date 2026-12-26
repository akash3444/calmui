import { MessageCircle } from "lucide-react";
import {
  Block,
  DottedPath,
  faces,
  Person,
  type Point,
  Scene,
  Stand,
  Track,
  tones,
} from "./solids";

export const LeadFunnel = () => (
  <Scene width={560}>
    <Stand scale={1.4} size={60} x={70} y={134} />
    <Stand scale={1.4} size={60} x={128} y={238} />
    <Stand scale={1.4} size={60} x={492} y={112} />
    <DottedPath d="M70 56C86 16 166 16 210 62" />
    <DottedPath d="M128 160C130 112 152 88 190 84" />
    <DottedPath d="M438 92C420 72 396 70 374 80" />
    <DottedPath d="M280 206C280 254 330 266 386 236" />
    <g className={tones.light}>
      <path
        d="M196 92L280 140V192Q276 192 272 190L258 182V166Z"
        style={faces.left}
      />
      <path
        d="M364 92L280 140V192Q284 192 288 190L302 182V166Z"
        style={faces.right}
      />
    </g>
    <path
      className="stroke-foreground/12"
      d="M196 92L258 166V182L272 190Q280 194 288 190L302 182V166L364 92"
      fill="none"
    />
    <Block height={12} radius={18} size={108} x={280} y={92} />
    <Block height={0} radius={12} size={88} tone="recessed" x={280} y={80} />
    <Person scale={1.2} x={280} y={64} />
    <Person scale={1.2} x={245} y={84} />
    <Person scale={1.2} x={315} y={84} />
    <Stand active scale={1.4} size={60} x={440} y={238} />
  </Scene>
);

const steps = [
  { x: 71, height: 18 },
  { x: 175, height: 58 },
  { x: 279, height: 98, isDone: true },
];

export const WorkflowSteps = () => (
  <Scene width={350}>
    {steps.map(({ x, height, isDone }) => (
      <g key={x}>
        <Block height={height} radius={14} size={58} x={x} y={208} />
        <Block
          height={26}
          radius={7}
          size={28}
          tone={isDone ? "dark" : "grey"}
          x={x}
          y={208 - height}
        />
      </g>
    ))}
    <DottedPath d="M71 146C82 104 124 86 160 100Q165 102 168.5 105" />
    <DottedPath d="M175 106C186 64 228 46 264 60Q269 62 272.5 65" />
  </Scene>
);

const topLeft = { x: 73, y: 101 };
const topRight = { x: 277, y: 101 };
const bottomLeft = { x: 73, y: 219 };
const bottomRight = { x: 277, y: 219 };

const HUB_SIZE = 64;
const CORNER_SIZE = 38;
const hub = { x: 175, y: 160 };

export const SupportHub = () => (
  <Scene width={350}>
    <Block height={11} size={CORNER_SIZE} {...topLeft} />
    <Block height={11} size={CORNER_SIZE} {...topRight} />
    <Track back={topLeft} front={hub} inset={CORNER_SIZE} />
    <Track back={topRight} front={hub} inset={CORNER_SIZE} />
    <Track back={hub} front={bottomLeft} inset={HUB_SIZE} />
    <Track back={hub} front={bottomRight} inset={HUB_SIZE} />
    <Block height={15} size={HUB_SIZE} tone="dark" {...hub}>
      <MessageCircle
        className="text-background"
        height={34}
        width={34}
        x={-17}
        y={-17}
      />
    </Block>
    <Block height={11} size={CORNER_SIZE} {...bottomLeft} />
    <Block height={11} size={CORNER_SIZE} {...bottomRight} />
  </Scene>
);

const TEAM_SIZE = 54;
const backLeft = { x: 176, y: 116 };
const backRight = { x: 384, y: 116 };
const left = { x: 72, y: 176 };
const center = { x: 280, y: 176 };
const right = { x: 488, y: 176 };
const frontLeft = { x: 176, y: 236 };
const frontRight = { x: 384, y: 236 };

const TeamStand = ({ active, x, y }: Point & { active?: boolean }) => (
  <Stand active={active} scale={1.35} size={TEAM_SIZE} x={x} y={y} />
);

export const TeamNetwork = () => (
  <Scene width={560}>
    <TeamStand {...backLeft} />
    <TeamStand {...backRight} />
    <Track back={backLeft} front={left} inset={TEAM_SIZE} />
    <Track back={backLeft} front={center} inset={TEAM_SIZE} />
    <Track back={backRight} front={center} inset={TEAM_SIZE} />
    <Track back={backRight} front={right} inset={TEAM_SIZE} />
    <TeamStand {...left} />
    <TeamStand {...right} />
    <Track back={left} front={frontLeft} inset={TEAM_SIZE} />
    <Track back={center} front={frontLeft} inset={TEAM_SIZE} />
    <Track back={center} front={frontRight} inset={TEAM_SIZE} />
    <Track back={right} front={frontRight} inset={TEAM_SIZE} />
    <TeamStand active {...center} />
    <TeamStand {...frontLeft} />
    <TeamStand {...frontRight} />
  </Scene>
);
