import { GRID_SIZE } from "@chestdle/shared";
import { type Cell, sameCell } from "./movement.ts";
import "./DrawLevel.css";

export type DrawLevelProps = {
  player: Cell;
  chest: Cell;
  onCellClick: (cell: Cell) => void;
};

export function RandomColumn(): number {
  return Math.floor(Math.random() * GRID_SIZE);
}

const cells: Cell[] = Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, i) => ({
  x: i % GRID_SIZE,
  y: Math.floor(i / GRID_SIZE),
}));

function DrawLevel({ player, chest, onCellClick }: DrawLevelProps) {
  return (
    <div className="grid" style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }} aria-label="Soba">
      {cells.map((cell) => (
        <div
          key={`${cell.y}-${cell.x}`}
          className="cell"
          data-x={cell.x}
          data-y={cell.y}
          onClick={() => onCellClick(cell)}
        >
          {sameCell(cell, player) && <div className="player" aria-label="Igrač" />}
          {sameCell(cell, chest) && <div className="chest" aria-label="Kovčeg" />}
        </div>
      ))}
    </div>
  );
}

export default DrawLevel;
