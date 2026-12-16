import { GRID_SIZE } from "@chestdle/shared";
import { type Grid, WALL } from "./GenerateLevel.tsx";
import { type Cell, sameCell } from "./movement.ts";
import "./DrawLevel.css";

export type DrawLevelProps = {
  grid: Grid;
  player: Cell;
  chest: Cell;
  onCellClick: (cell: Cell) => void;
};

const cells: Cell[] = Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, i) => ({
  x: i % GRID_SIZE,
  y: Math.floor(i / GRID_SIZE),
}));

function DrawLevel({ grid, player, chest, onCellClick }: DrawLevelProps) {
  return (
    <div className="grid" style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }} aria-label="Soba">
      {cells.map((cell) => (
        <div
          key={`${cell.y}-${cell.x}`}
          className={grid[cell.y][cell.x] === WALL ? "cell wall" : "cell"}
          data-x={cell.x}
          data-y={cell.y}
          onClick={ () => onCellClick(cell)}
        >
          {sameCell(cell, player) && <div className="player" aria-label="Igrač" />}
          {sameCell(cell, chest) && <div className="chest" aria-label="Kovčeg" />}
        </div>
      ))}
    </div>
  );
}

export default DrawLevel;
