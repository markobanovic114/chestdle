import { GRID_SIZE } from "@chestdle/shared";
import { type Cell, sameCell } from "./movement.ts";
import "./DrawLevel.css";

export type DrawLevelProps = {
  player: Cell;
  chest: Cell;
  onCellClick: (cell: Cell) => void;
};

// Every cell of the board, row by row: cell number i sits in column i % GRID_SIZE and row floor(i / GRID_SIZE).
// For GRID_SIZE = 15: i = 0..14 is the top row, i = 15..29 the next one, and so on.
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
