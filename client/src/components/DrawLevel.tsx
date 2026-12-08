import { GRID_SIZE } from '@chestdle/shared'
import './DrawLevel.css'

type DrawLevelProps = {
  onCellClick?: (x: number, y: number) => void
}

const cells = Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, i) => ({
  x: i % GRID_SIZE,
  y: Math.floor(i / GRID_SIZE),
}))

function DrawLevel({ onCellClick }: DrawLevelProps) {
  return (
    <div
      className="grid"
      style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}
      aria-label="Soba"
    >
      {cells.map(({ x, y }) => (
        <div
          key={`${y}-${x}`}
          className="cell"
          data-x={x}
          data-y={y}
          onClick={() => onCellClick?.(x, y)}
        />
      ))}
    </div>
  )
}

export default DrawLevel
