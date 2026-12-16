import { GRID_SIZE } from "@chestdle/shared/src/constants.ts";
import {
  Seeder,
  HashString,
  today,
  randInt,
  type Rng,
} from "@chestdle/shared/src/rng.ts";
import { type Cell } from "./movement.ts";

export const FLOOR = 0;
export const WALL = 1;
//const CHEST = 2;
//const DOOR = 3;

export type Grid = number[][];

export type Game = {
  grid: Grid;
  player: Cell;
  chest: Cell;
  path: Cell[];
  // TODO: coins: Cell[]; doors: [Cell, Cell]; kad se doda postavljanje predmeta
};

export function NewGame(date: string = today()): Game {
  const rng = Seeder(HashString(date));
  const grid = generateGrid(rng);
  const player = { x: randomRoomColumn(rng), y: GRID_SIZE - 1 };
  const chest = { x: randomRoomColumn(rng), y: 0 };
  return { grid, player, chest, path: [player] };
}

// sad bi triba ic kao kod za generiranje prepreka
export const ROOMS_PER_SIDE = (GRID_SIZE + 1) / 2;

function shuffle<T>(arr: T[], rng: Rng): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const STEPS: [number, number][] = [
  [2, 0],
  [-2, 0],
  [0, 2],
  [0, -2],
];

function isOnGrid(x: number, y: number): boolean {
  return x >= 0 && x < GRID_SIZE && y >= 0 && y < GRID_SIZE;
}

export function generateGrid(rng: Rng, loopChance = 0.3, pillarChance = 0.02): Grid {
  const grid: Grid = Array.from({ length: GRID_SIZE }, () =>
    Array(GRID_SIZE).fill(WALL),
  );
  console.log(...STEPS);
  // 1. Labirint
  const startX = 2 * randInt(rng, ROOMS_PER_SIDE);
  const startY = 2 * randInt(rng, ROOMS_PER_SIDE);
  grid[startY][startX] = FLOOR;
  const stack: [number, number][] = [[startX, startY]];

  while (stack.length > 0) {
    const [x, y] = stack[stack.length - 1];
    const options = shuffle([...STEPS], rng).filter(([dx, dy]) => {
      const nx = x + dx;
      const ny = y + dy;
      return isOnGrid(nx, ny) && grid[ny][nx] === WALL;
    });
    if (options.length === 0) {
      stack.pop();
      continue;
    }
    const [dx, dy] = options[0];
    grid[y + dy / 2][x + dx / 2] = FLOOR; // otvori spojnicu
    grid[y + dy][x + dx] = FLOOR; // uđi u susjednu sobu
    stack.push([x + dx, y + dy]);
  }

  // 2. Petlje: otvaranje polja samo dodaje puteve, pa sve sobe ostaju povezane.
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      if (grid[y][x] !== WALL) continue;
      const isConnector = x % 2 !== y % 2;
      const isPillar = x % 2 === 1 && y % 2 === 1;
      if (
        (isConnector && rng() < loopChance) ||
        (isPillar && rng() < pillarChance)
      ) {
        grid[y][x] = FLOOR;
      }
    }
  }

  return grid;
}

// Nasumični stupac sobe (paran x), tako da je polje sigurno pod i povezano.
export function randomRoomColumn(rng: Rng): number {
  return 2 * randInt(rng, ROOMS_PER_SIDE);
}
