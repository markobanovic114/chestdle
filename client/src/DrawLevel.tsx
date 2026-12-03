import { createLevel } from '@chestdle/shared';
import './DrawLevel.css'

function DrawLevel() {
  const cells = Array.from({ length: createLevel() })
  /*ej*/
  return(
    <div className="grid">
      {cells.map((_, i) => (
        <div key={i} className="cell"></div>
      ))}
    </div>
  )
}

export default DrawLevel
