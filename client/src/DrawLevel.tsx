
import type { Tile } from '@chestdle/shared';
import type { Floor } from '@chestdle/shared';
import type { Wall } from '@chestdle/shared';
import './DrawLevel.css'
import type {JSX} from 'react'


function DrawLevel(level : {level: number[][]}): JSX.Element {
  const cells = Array.from({ length: 225 })
  return(
    <div className="grid">
      {cells.map((_, i) => (
        <div key={i} className="cell"></div>
      ))}
    </div>
  )
}



export default DrawLevel
