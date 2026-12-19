import { GRID_SIZE } from "@chestdle/shared";
import { type Grid, WALL, DOOR } from "../../../server/src/GenerateLevel.tsx";
import { type Cell, sameCell } from "./movement.ts";
import "./DrawLevel.css";

export type DrawLevelProps = {
  grid: Grid;
  player: Cell;
  chest: Cell;
  coins: Cell[];
  onCellClick: (cell: Cell) => void;
};

function cellClass(tile: number): string {
  if (tile === WALL) return "cell wall";
  if (tile === DOOR) return "cell door";
  return "cell";
}

const cells: Cell[] = Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, i) => ({
  x: i % GRID_SIZE,
  y: Math.floor(i / GRID_SIZE),
}));

function DrawLevel({ grid, player, chest, coins, onCellClick }: DrawLevelProps) {
  return (
    <div className="grid" style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }} aria-label="Soba">
      {cells.map((cell) => (
        <div
          key={`${cell.y}-${cell.x}`}
          className={cellClass(grid[cell.y][cell.x])}
          data-x={cell.x}
          data-y={cell.y}
          onClick={ () => onCellClick(cell)}
        >
          {sameCell(cell, player) && <div className="player" aria-label="Igrač" />}
          {sameCell(cell, chest) && <div className="chest" aria-label="Kovčeg" />}
          {coins.some((c) => sameCell(c, cell)) && (
            <div className="coin" aria-label="Novčić" />
          )}
        </div>
      ))}
    </div>
  );
}

export default DrawLevel;
