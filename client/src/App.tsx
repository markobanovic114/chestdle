import { useState } from "react";
import DrawLevel from "./components/DrawLevel.tsx";
import HowToPlay from "./components/HowToPlay.tsx";
import "./App.css";

function App() {
  const [showHowTo, setShowHowTo] = useState(true);

  const handleCellClick = (x: number, y: number) => {
    console.log("Kliknuto polje", { x, y });
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header-inner">
          <h1 className="app-title">Chestdle</h1>
        </div>
      </header>

      <div className="game">
        <div className="board">
          <DrawLevel onCellClick={handleCellClick} />
        </div>
      </div>

      <footer className="app-footer">
        <div className="app-nav">
          <button type="button" className="btn-secondary" onClick={() => setShowHowTo(true)}>
              Kako igrati
          </button>
        </div>
      </footer>

      <HowToPlay open={showHowTo} onClose={() => setShowHowTo(false)} />
    </div>
  );
}

export default App;
