import { useCallback, useEffect, useState } from "react";
import { GRID_SIZE } from "@chestdle/shared";
import DrawLevel, { randomColumn } from "./components/DrawLevel.tsx";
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

type Game = {
  player: Cell;
  chest: Cell;
  path: Cell[];
};

//stvaranje nove instance igre tipa game
function newGame(): Game {
  const player = { x: randomColumn(), y: GRID_SIZE - 1 };
  const chest = { x: randomColumn(), y: 0 };
  return { player, chest, path: [player] };
};

function App() {
  const [showHowTo, setShowHowTo] = useState(false); //neki kurac koji ne mogu razumit ni u dokumentaciji
  const [game, setGame] = useState(newGame); //isto ka i iznad
  const won = sameCell(game.player, game.chest);

  // black magic kod
  const move = useCallback((getNext: (from: Cell) => Cell | null) => {
    setGame((g) => {
      const next = getNext(g.player);
      return next ? { ...g, player: next, path: [...g.path, next] } : g;
    });
  }, []);
  //
  //neki event listener za botune :)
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
    setGame(newGame());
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
            player={game.player}
            chest={game.chest}
            onCellClick={(clicked) => move((from) => stepToCell(from, clicked))}
          />
        </div>
      </div>

      <footer className="app-footer">
        <div className="app-nav">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setShowHowTo(true)}
          >
            Kako igrati
          </button>
        </div>
      </footer>

      <HowToPlay open={showHowTo} onClose={() => setShowHowTo(false)} />
    </div>
  );
}

export default App;
