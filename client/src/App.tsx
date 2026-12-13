import { useCallback, useEffect, useState } from "react";
import { GRID_SIZE } from "@chestdle/shared";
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

type Game = {
  player: Cell;
  chest: Cell;
  /** Every cell the player has stood on, starting cell included. */
  path: Cell[];
};

function randomColumn(): number {
  return Math.floor(Math.random() * GRID_SIZE);
}

/** Player starts somewhere on the bottom row, the chest is somewhere on the top row. */
function newGame(): Game {
  const player = { x: randomColumn(), y: GRID_SIZE - 1 };
  const chest = { x: randomColumn(), y: 0 };
  return { player, chest, path: [player] };
}

function App() {
  const [showHowTo, setShowHowTo] = useState(false);
  const [game, setGame] = useState(newGame);
  const won = sameCell(game.player, game.chest);

  // Moves the player to wherever `getNext` says. If it returns null the move is not allowed.
  // The updater only builds new state and changes nothing outside it, so it is safe under StrictMode.
  const move = useCallback((getNext: (from: Cell) => Cell | null) => {
    setGame((g) => {
      const next = getNext(g.player);
      return next ? { ...g, player: next, path: [...g.path, next] } : g;
    });
  }, []);

  // Arrow keys: register the listener once, remove it when the component goes away.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key;
      if (!isArrowKey(key)) return;
      e.preventDefault(); // stop the page from scrolling
      move((from) => stepWithKey(from, key));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [move]);

  // Player reached the chest: show the path, then start a new game.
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
