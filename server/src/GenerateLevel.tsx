import { GRID_SIZE } from "@chestdle/shared/src/constants.ts";
import {
  Seeder,
  HashString,
  today,
  randInt,
  type Rng,
} from "@chestdle/shared/src/rng.ts";
import { type Cell, sameCell } from "../../client/src/components/movement.ts";

export const FLOOR = 0;
export const WALL = 1;
export const DOOR = 3;

export const COIN_COUNT = 3;
export const COIN_VALUE = 3;
const DOOR_MIN_DISTANCE = 10;

export type Grid = number[][];

export type Game = {
  grid: Grid;
  player: Cell;
  chest: Cell;
  doors: [Cell, Cell];
  coins: Cell[];
  coinsCollected: number;
  path: Cell[];
};

export function NewGame(date: string = today()): Game {
  const rng = Seeder(HashString(date));

  const grid = generateGrid(rng);
  const player = { x: randomRoomColumn(rng), y: GRID_SIZE - 1 };
  const chest = { x: randomRoomColumn(rng), y: 0 };
  const doors = placeDoors(grid, rng);
  const coins = placeCoins(grid, rng, [player, chest]);
  return { grid, player, chest, doors, coins, coinsCollected: 0, path: [player] };
}

export function score(game: Game): number {
  return game.path.length - 1 - COIN_VALUE * game.coinsCollected;
}

export function resolveStep(grid: Grid, doors: [Cell, Cell], next: Cell | null): Cell | null {
  if (!next || !isOnGrid(next.x, next.y)) return null;
  const tile = grid[next.y][next.x];
  if (tile === WALL) return null;
  if (tile === DOOR) return sameCell(next, doors[0]) ? doors[1] : doors[0];
  return next;
}

export function makeMove(game: Game, next: Cell | null): Game {
  const to = resolveStep(game.grid, game.doors, next);
  if (!to) return game;

  const coinIndex = game.coins.findIndex((c) => sameCell(c, to));
  const coins = coinIndex === -1 ? game.coins : game.coins.filter((_, i) => i !== coinIndex);

  return {
    ...game,
    player: to,
    coins,
    coinsCollected: game.coinsCollected + (coinIndex === -1 ? 0 : 1),
    path: [...game.path, to],
  };
}

const NEIGHBOURS: [number, number][] = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];

function manhattan(a: Cell, b: Cell): number {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}

function placeDoors(grid: Grid, rng: Rng): [Cell, Cell] {
  const candidates: Cell[] = [];
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      if (grid[y][x] !== WALL) continue;
      const touchesFloor = NEIGHBOURS.some(([dx, dy]) => {
        const nx = x + dx;
        const ny = y + dy;
        return isOnGrid(nx, ny) && grid[ny][nx] === FLOOR;
      });
      if (touchesFloor) candidates.push({ x, y });
    }
  }

  shuffle(candidates, rng);
  const first = candidates[0];
  const second =
    candidates.find((c) => manhattan(c, first) >= DOOR_MIN_DISTANCE) ??
    candidates.reduce((best, c) => (manhattan(c, first) > manhattan(best, first) ? c : best));

  grid[first.y][first.x] = DOOR;
  grid[second.y][second.x] = DOOR;
  return [first, second];
}

function placeCoins(grid: Grid, rng: Rng, taken: Cell[]): Cell[] {
  const candidates: Cell[] = [];
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      const cell = { x, y };
      if (grid[y][x] === FLOOR && !taken.some((t) => sameCell(t, cell))) {
        candidates.push(cell);
      }
    }
  }
  return shuffle(candidates, rng).slice(0, COIN_COUNT);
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
    grid[y + dy / 2][x + dx / 2] = FLOOR; 
    grid[y + dy][x + dx] = FLOOR;
    stack.push([x + dx, y + dy]);
  }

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

export function randomRoomColumn(rng: Rng): number {
  return 2 * randInt(rng, ROOMS_PER_SIDE);
}
