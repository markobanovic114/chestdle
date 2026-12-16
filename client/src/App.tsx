import { useCallback, useEffect, useState } from "react";
import DrawLevel from "./components/DrawLevel.tsx";
import HowToPlay from "./components/HowToPlay.tsx";
import {
  type Cell,
  isArrowKey,
  sameCell,
  stepToCell,
  stepWithKey,
  toDisplayCell,
} from "./components/movement.ts";
import "./App.css";
import Sideboard from "./components/Sideboard.tsx";
import { NewGame } from "./components/GenerateLevel.tsx";
import { WALL } from "./components/GenerateLevel.tsx"

function App() {
  const [showHowTo, setShowHowTo] = useState(false);
  const [game, setGame] = useState(NewGame);
  const won = sameCell(game.player, game.chest);

  const move = useCallback((getNext: (from: Cell) => Cell | null) => {
    setGame((g) => {
      const next = getNext(g.player);
      if (!next || g.grid[next.y][next.x] === WALL) return g;
      return { ...g, player: next, path: [...g.path, next] };
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key;
      if (!isArrowKey(key)) return;
      e.preventDefault();
      move((from) => stepWithKey(from, key));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [move]);

  useEffect(() => {
    if (!won) return;
    console.log("Lista poteza:", game.path.map(toDisplayCell));
    alert("Čestitamo! Pronašli ste kovčeg!");
    setGame(NewGame());
  }, [won, game.path]);

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header-inner">
          <h1 className="app-title">Chestdle</h1>
        </div>
      </header>

      <div className="game">
        <div className="board">
          <DrawLevel
            grid={game.grid}
            player={game.player}
            chest={game.chest}
            onCellClick={(clicked) => move((from) => stepToCell(from, clicked))}
          />
        </div>
        <Sideboard steps={game.path.length - 1} />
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
