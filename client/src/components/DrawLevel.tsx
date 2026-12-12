import { GRID_SIZE } from "@chestdle/shared";
import "./DrawLevel.css";

export type DrawLevelProps = {
  player: { x: number; y: number };
  chest: { x: number; y: number };
  onMove: (x: number, y: number) => void;
};

const cells = Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, i) => ({ x: i % GRID_SIZE, y: Math.floor(i / GRID_SIZE) })); //koji vrag ovo znaci

function DrawLevel({ player, chest, onMove}: DrawLevelProps) {
  return (
    <div className="grid" style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }} aria-label="Soba">
      {cells.map(({ x, y }) => (
        <div key={`${y}-${x}`} className="cell" data-x={x} data-y={y} onClick={() => onMove(x, y)}>
          {player.x === x && player.y === y && <div className="player" aria-label="Igrač" />}
          {chest.x === x && chest.y === y && <div className="chest" aria-label="Pronađeni kovčeg" />}
        </div>
      ))}
    </div>
  );
}

export default DrawLevel;