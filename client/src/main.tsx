import { createLevel } from '@chestdle/shared';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import DrawLevel from './DrawLevel.tsx'


createRoot(document.getElementById('root')!).render(
  
  <StrictMode>
    <DrawLevel level={createLevel()} />
  </StrictMode>,
)
