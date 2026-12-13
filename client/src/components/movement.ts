import { GRID_SIZE } from "@chestdle/shared";

export type Cell = { x: number; y: number };
export type ArrowKey = "ArrowUp" | "ArrowDown" | "ArrowLeft" | "ArrowRight";

const DIRECTIONS: Record<ArrowKey, Cell> = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
};

export function isArrowKey(key: string): key is ArrowKey {
  return key in DIRECTIONS;
}

export function sameCell(a: Cell, b: Cell): boolean {
  return a.x === b.x && a.y === b.y;
}

function isOnBoard(cell: Cell): boolean {
  return cell.x >= 0 && cell.x < GRID_SIZE && cell.y >= 0 && cell.y < GRID_SIZE;
}

function isNeighbour(a: Cell, b: Cell): boolean {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y) === 1;
}

export function stepWithKey(from: Cell, key: ArrowKey): Cell | null {
  const d = DIRECTIONS[key];
  const to = { x: from.x + d.x, y: from.y + d.y };
  return isOnBoard(to) ? to : null;
}

export function stepToCell(from: Cell, clicked: Cell): Cell | null {
  return isNeighbour(from, clicked) ? clicked : null;
}

export function toDisplayCell(cell: Cell): Cell {
  return { x: cell.x + 1, y: cell.y + 1 };
}
