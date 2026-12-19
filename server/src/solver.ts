import { GRID_SIZE } from "@chestdle/shared";
import { type Cell, sameCell } from "../../client/src/components/movement.ts";
//@ts-ignore
import { type Game, COIN_VALUE, resolveStep } from "./GenerateLevel.tsx";

export type Solution = {
  score: number;
  steps: number;
  coins: number;
  path: Cell[];
};

const MOVES: Cell[] = [
  { x: 1, y: 0 },
  { x: -1, y: 0 },
  { x: 0, y: 1 },
  { x: 0, y: -1 },
];

function manhattan(a: Cell, b: Cell): number {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}

function countBits(n: number): number {
  let count = 0;
  for (; n; n &= n - 1) count++;
  return count;
}

type Node = { f: number; h: number; key: number };

class MinHeap {
  private items: Node[] = [];

  get size(): number {
    return this.items.length;
  }

  private less(a: Node, b: Node): boolean {
    return a.f < b.f || (a.f === b.f && a.h < b.h);
  }

  push(node: Node): void {
    const items = this.items;
    items.push(node);
    let i = items.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (!this.less(items[i], items[parent])) break;
      [items[i], items[parent]] = [items[parent], items[i]];
      i = parent;
    }
  }

  pop(): Node {
    const items = this.items;
    const top = items[0];
    const last = items.pop()!;
    if (items.length > 0) {
      items[0] = last;
      let i = 0;
      for (;;) {
        const left = 2 * i + 1;
        const right = left + 1;
        let smallest = i;
        if (left < items.length && this.less(items[left], items[smallest])) smallest = left;
        if (right < items.length && this.less(items[right], items[smallest])) smallest = right;
        if (smallest === i) break;
        [items[i], items[smallest]] = [items[smallest], items[i]];
        i = smallest;
      }
    }
    return top;
  }
}


export function solve(game: Game): Solution | null {
  const { grid, doors, chest, coins } = game;
  const cellsCount = GRID_SIZE * GRID_SIZE;
  const allCoins = (1 << coins.length) - 1;

  const keyOf = (cell: Cell, mask: number) => mask * cellsCount + cell.y * GRID_SIZE + cell.x;
  const cellOf = (key: number): Cell => {
    const index = key % cellsCount;
    return { x: index % GRID_SIZE, y: Math.floor(index / GRID_SIZE) };
  };
  const maskOf = (key: number) => Math.floor(key / cellsCount);

  const distanceToChest = (cell: Cell): number =>
    Math.min(
      manhattan(cell, chest),
      manhattan(cell, doors[0]) + manhattan(doors[1], chest),
      manhattan(cell, doors[1]) + manhattan(doors[0], chest),
    );

  const heuristic = (cell: Cell, mask: number): number => {
    if (sameCell(cell, chest)) return 0;
    const remaining = coins.length - countBits(mask);
    return distanceToChest(cell) - COIN_VALUE * remaining;
  };

  const stateCount = cellsCount * (allCoins + 1);
  const best = new Float64Array(stateCount).fill(Infinity);
  const parent = new Int32Array(stateCount).fill(-1);

  const startKey = keyOf(game.player, 0);
  best[startKey] = 0;
  const open = new MinHeap();
  const startH = heuristic(game.player, 0);
  open.push({ f: startH, h: startH, key: startKey });

  while (open.size > 0) {
    const { f, h, key } = open.pop();
    const g = f - h;
    if (g > best[key]) continue;

    const cell = cellOf(key);
    const mask = maskOf(key);

    if (sameCell(cell, chest)) {
      return buildSolution(key, g, mask);
    }

    for (const move of MOVES) {
      const to = resolveStep(grid, doors, { x: cell.x + move.x, y: cell.y + move.y });
      if (!to) continue;

      let nextMask = mask;
      let cost = 1;
      const coinIndex = coins.findIndex((c) => sameCell(c, to));
      if (coinIndex !== -1 && !(mask & (1 << coinIndex))) {
        nextMask |= 1 << coinIndex;
        cost -= COIN_VALUE;
      }

      const nextKey = keyOf(to, nextMask);
      const nextG = g + cost;
      if (nextG >= best[nextKey]) continue;
      best[nextKey] = nextG;
      parent[nextKey] = key;
      const nextH = heuristic(to, nextMask);
      open.push({ f: nextG + nextH, h: nextH, key: nextKey });
    }
  }

  return null;

  function buildSolution(goalKey: number, goalScore: number, goalMask: number): Solution {
    const path: Cell[] = [];
    for (let k = goalKey; k !== -1; k = parent[k]) path.push(cellOf(k));
    path.reverse();
    return {
      score: goalScore,
      steps: path.length - 1,
      coins: countBits(goalMask),
      path,
    };
  }
}
