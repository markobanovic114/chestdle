
import './App.css'

function App() {
  const cells = Array.from({ length: 30 })
  
  return(
    <div className="grid">
      {cells.map((_, i) => (
        <div key={i} className="cell"></div>
      ))}
    </div>
  )
}

export default App
