type Put = (x: number, y: number) => void;

interface Flight {
  delay: number;
  distance: number;
  duration: number;
  kind: "around" | "arrive" | "leave" | "loop";
  phase: number;
  reach: number;
  toX: number;
  toY: number;
  x: number;
  y: number;
}

export interface Breeze {
  end: number;
  flights: Flight[];
  still: number[];
}

interface BreezePlan {
  after: Uint8Array;
  before: Uint8Array;
  goesAround: boolean;
  isReplay: boolean;
  size: number;
}

const FLOOR = 0.865;
const LOOSE = 0.45;
const SPREAD = 0.9;
const DURATION = 1.7;
const SWAY = 4;
const TURN = Math.PI * 2;

const ease = (x: number) => x * x * (3 - 2 * x);

const createFlight = (
  from: number,
  to: number,
  size: number,
  kind: Flight["kind"]
): Flight => {
  const chance = Math.random();
  const luck = Math.random();
  return {
    kind,
    x: from % size,
    y: Math.floor(from / size),
    toX: to % size,
    toY: Math.floor(to / size),
    delay: chance * SPREAD,
    duration: DURATION * (0.75 + luck * 0.5),
    distance: size * (0.1 + 0.28 * chance * luck + 0.1 * luck),
    phase: chance * 6,
    reach: 0.35 + Math.random() * 0.65,
  };
};

const findNearby = (
  before: Uint8Array,
  after: Uint8Array,
  size: number,
  radius: number
) => {
  const nearby = new Uint8Array(before.length);
  for (let index = 0; index < before.length; index += 3) {
    if (before[index] === after[index]) {
      continue;
    }
    const x = index % size;
    const y = Math.floor(index / size);
    const top = Math.max(0, y - radius);
    const bottom = Math.min(size - 1, y + radius);
    for (let row = top; row <= bottom; row++) {
      const half = Math.floor(Math.sqrt(radius ** 2 - (row - y) ** 2));
      const start = row * size + Math.max(0, x - half);
      const end = row * size + Math.min(size - 1, x + half) + 1;
      nearby.fill(1, start, end);
    }
  }
  return nearby;
};

const sortGrains = (before: Uint8Array, after: Uint8Array) => {
  const gone: number[] = [];
  const fresh: number[] = [];
  const kept: number[] = [];
  for (let index = 0; index < before.length; index++) {
    if (before[index] && after[index]) {
      kept.push(index);
    } else if (before[index]) {
      gone.push(index);
    } else if (after[index]) {
      fresh.push(index);
    }
  }
  return { gone, fresh, kept };
};

const pairGrains = (
  gone: number[],
  fresh: number[],
  size: number,
  kind: Flight["kind"]
) => {
  const flights: Flight[] = [];
  const pairs = Math.min(gone.length, fresh.length);
  const pairedGone = new Set<number>();
  const pairedFresh = new Set<number>();
  for (let pair = 0; pair < pairs; pair++) {
    const from = gone[Math.floor((pair * gone.length) / pairs)];
    const to = fresh[Math.floor((pair * fresh.length) / pairs)];
    pairedGone.add(from);
    pairedFresh.add(to);
    flights.push(createFlight(from, to, size, kind));
  }
  for (const index of gone) {
    if (!pairedGone.has(index)) {
      flights.push(createFlight(index, index, size, "leave"));
    }
  }
  for (const index of fresh) {
    if (!pairedFresh.has(index)) {
      flights.push(createFlight(index, index, size, "arrive"));
    }
  }
  return flights;
};

export const planBreeze = ({
  before,
  after,
  size,
  isReplay,
  goesAround,
}: BreezePlan): Breeze => {
  const { gone, fresh, kept } = sortGrains(before, after);
  const nearby = findNearby(before, after, size, Math.round(size * 0.04));
  const flights = isReplay
    ? fresh.map((index) => createFlight(index, index, size, "loop"))
    : pairGrains(gone, fresh, size, goesAround ? "around" : "loop");
  const still: number[] = [];

  for (const index of kept) {
    const isLoose =
      nearby[index] === 1 &&
      index < size * size * FLOOR &&
      Math.random() < LOOSE;
    if (isLoose) {
      flights.push(createFlight(index, index, size, "loop"));
    } else {
      still.push(index);
    }
  }

  let end = 0;
  for (const { delay, duration } of flights) {
    end = Math.max(end, delay + duration);
  }
  return { flights, still, end };
};

const paintLoop = (flight: Flight, progress: number, put: Put) => {
  const { x, y, toX, toY, distance, phase } = flight;
  const angle = progress * TURN;
  const sway =
    Math.sin(angle * 3 + phase) * SWAY * Math.sin(progress * Math.PI);
  put(
    x + (toX - x) * progress + distance * (1 - Math.cos(angle)) * 0.62,
    y + (toY - y) * progress - distance * 0.42 * Math.sin(angle) + sway
  );
};

const paintDrift = (flight: Flight, progress: number, put: Put) => {
  const { x, y, distance, phase, reach, kind } = flight;
  const isLeaving = kind === "leave";
  const away = isLeaving ? progress : 1 - progress;
  if (away > reach) {
    return;
  }
  const angle = (isLeaving ? away : -away) * Math.PI;
  put(
    x + distance * (1 - Math.cos(angle)) * 0.93,
    y -
      distance * 0.6 * Math.sin(angle) +
      Math.sin(away * 9 + phase) * SWAY * away
  );
};

const paintAround = (
  flight: Flight,
  progress: number,
  size: number,
  put: Put
) => {
  const { x, y, toX, toY, distance } = flight;
  if (Math.hypot(toX - x, toY - y) < size * 0.04) {
    paintLoop(flight, progress, put);
    return;
  }
  const middle = size / 2;
  const start = Math.atan2(y - middle, x - middle);
  let turn = Math.atan2(toY - middle, toX - middle) - start;
  while (turn > 0.2) {
    turn -= TURN;
  }
  const from = Math.hypot(x - middle, y - middle);
  const to = Math.hypot(toX - middle, toY - middle);
  const radius =
    from +
    (to - from) * progress +
    Math.sin(progress * Math.PI) * distance * 0.75;
  const angle = start + turn * progress;
  put(middle + Math.cos(angle) * radius, middle + Math.sin(angle) * radius);
};

export const paintBreeze = (
  { flights, still }: Breeze,
  time: number,
  size: number,
  put: Put
) => {
  for (const index of still) {
    put(index % size, Math.floor(index / size));
  }
  for (const flight of flights) {
    const passed = (time - flight.delay) / flight.duration;
    const progress = ease(Math.min(1, Math.max(0, passed)));
    if (flight.kind === "loop") {
      paintLoop(flight, progress, put);
    } else if (flight.kind === "around") {
      paintAround(flight, progress, size, put);
    } else {
      paintDrift(flight, progress, put);
    }
  }
};

export const paintStill = (grains: Uint8Array, size: number, put: Put) => {
  for (const [index, grain] of grains.entries()) {
    if (grain) {
      put(index % size, Math.floor(index / size));
    }
  }
};
