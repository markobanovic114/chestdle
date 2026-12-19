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
import { NewGame, makeMove, score } from "../../server/src/GenerateLevel.tsx";
import { solve } from "../../server/src/solver.ts";

function App() {
  const [showHowTo, setShowHowTo] = useState(false);
  const [game, setGame] = useState(NewGame);
  // Najbolje moguće rješenje sobe, izračunato jednom na početku igre.
  const [best, setBest] = useState(() => solve(NewGame()));
  const won = sameCell(game.player, game.chest);

  const move = useCallback((getNext: (from: Cell) => Cell | null) => {
    setGame((g) => makeMove(g, getNext(g.player)));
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
    if (best) console.log("Najbolji put:", best.path.map(toDisplayCell));
    alert(
      `Čestitamo! Pronašli ste kovčeg!\n` +
        `Vaš rezultat: ${score(game)}` +
        (best ? `\nNajbolji mogući rezultat: ${best.score}` : ""),
    );
    const next = NewGame();
    setGame(next);
    setBest(solve(next));
  }, [won, game, best]);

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
            coins={game.coins}
            onCellClick={(clicked) => move((from) => stepToCell(from, clicked))}
          />
        </div>
        <Sideboard
          coins={game.coinsCollected}
          steps={game.path.length - 1}
          score={score(game)}
        />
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
