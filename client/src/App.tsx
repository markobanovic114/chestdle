
import './App.css'

function App() {
  const cells = Array.from({ length: 40 })
  
  return (
    <div className="grid">
      {cells.map((_, i) => (
        <div key={i} className="cell"></div>
      ))}
    </div>
  )
}

export default App
