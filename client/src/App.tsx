import { useState, useEffect } from "react";
import { GRID_SIZE } from "@chestdle/shared";
import { MovePlayerWithKeys, Keys, CheckWinner } from "./components/Movement.tsx";
import DrawLevel from "./components/DrawLevel.tsx";
import HowToPlay from "./components/HowToPlay.tsx";
import MovePlayer from "./components/Movement.tsx";
import "./App.css";

function App() {
  const [showHowTo, setShowHowTo] = useState(false); //postavi na true ako zelis da ti upute smetaju
  const [player, setPlayer] = useState(() => ({x: Math.floor(Math.random() * GRID_SIZE), y: GRID_SIZE - 1}));
  const [chest, setChest] = useState(() => ({x: Math.floor(Math.random() * GRID_SIZE), y: 0}));

  const HandleCellMovement = (x: number, y: number) => {setPlayer((current) => MovePlayer(current, { x, y })); };
  const won = CheckWinner(player, chest);
  
  //u iducih 7 linija nemam pojma sta se dogada ali radi
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        setPlayer((current) => MovePlayerWithKeys(current, e.key as Keys));
      }
    };
    if (won) {
      alert("Čestitamo! Pronašli ste kovčeg!");
      setPlayer({x: Math.floor(Math.random() * GRID_SIZE), y: GRID_SIZE - 1});
      setChest({x: Math.floor(Math.random() * GRID_SIZE), y: 0});
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [won]);

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header-inner">
          <h1 className="app-title">Chestdle</h1>
        </div>
      </header>

      <div className="game">
        <div className="board">
          <DrawLevel player={player} chest={chest} onMove={HandleCellMovement} />
        </div>
      </div>

      <footer className="app-footer">
        <div className="app-nav">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setShowHowTo(true)}>Kako igrati
          </button>
        </div>
      </footer>

      <HowToPlay open={showHowTo} onClose={() => setShowHowTo(false)} />
    </div>
  );
}

export default App;
//ovo je test da vidim oce li se pushat na git