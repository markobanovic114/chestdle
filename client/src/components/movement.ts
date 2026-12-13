import { GRID_SIZE } from "@chestdle/shared";

/**
 * A position on the board.
 * Internally rows are counted from the TOP: y = 0 is the top row, y = GRID_SIZE - 1 the bottom row.
 * (That is how CSS grid draws them.) Use `toDisplayCell` when showing a position to a person.
 */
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

/** Where an arrow key takes the player, or null if that would leave the board. */
export function stepWithKey(from: Cell, key: ArrowKey): Cell | null {
  const d = DIRECTIONS[key];
  const to = { x: from.x + d.x, y: from.y + d.y };
  return isOnBoard(to) ? to : null;
}

/** Where a click takes the player, or null if the clicked cell is not right next to them. */
export function stepToCell(from: Cell, clicked: Cell): Cell | null {
  return isNeighbour(from, clicked) ? clicked : null;
}

/**
 * Converts a board position to the numbers a person expects:
 * counting from 1, with x = 1 on the left and y = 1 on the BOTTOM row.
 * So the player starts on y = 1 and the chest is on y = GRID_SIZE (15).
 */
export function toDisplayCell(cell: Cell): Cell {
  return { x: cell.x + 1, y: GRID_SIZE - cell.y };
}
