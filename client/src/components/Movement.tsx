import { GRID_SIZE } from "@chestdle/shared";

export type Keys = "ArrowUp" | "ArrowDown" | "ArrowLeft" | "ArrowRight";
type Cell = {
  x: number;
  y: number;
};

export function CheckWinner(player: Cell, chest: Cell): boolean {
  return player.x === chest.x && player.y === chest.y;
}

function CheckBounds(cell: Cell): Cell {
  const x_max = Math.max(0, Math.min(cell.x, GRID_SIZE - 1));
  const y_max = Math.max(0, Math.min(cell.y, GRID_SIZE - 1));
  return { x: x_max, y: y_max };
}

export default function MovePlayer(player: Cell, clicked: Cell): Cell {
  const dx = Math.abs(clicked.x - player.x);
  const dy = Math.abs(clicked.y - player.y);
  if (dx + dy === 1) {
    console.log("Clicked: ", clicked);
    return CheckBounds(clicked);
  }
  return player;
}

export function MovePlayerWithKeys(player: Cell, key: Keys): Cell {
  let NewPos: Cell = { x: 0, y: 0 };

  switch (key) {
    case "ArrowUp":
      NewPos = { x: player.x, y: player.y - 1 };
      NewPos = CheckBounds(NewPos);
      break;
    case "ArrowDown":
      NewPos = { x: player.x, y: player.y + 1 };
      NewPos = CheckBounds(NewPos);
      break;
    case "ArrowLeft":
      NewPos = { x: player.x - 1, y: player.y };
      NewPos = CheckBounds(NewPos);
      break;
    case "ArrowRight":
      NewPos = { x: player.x + 1, y: player.y };
      NewPos = CheckBounds(NewPos);
      break;
  }
  console.log("NewPos: ", NewPos);
  return NewPos;
}
