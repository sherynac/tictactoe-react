import { useEffect, useState } from "react";

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export default function useReplay(game) {
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState("ready");
  const moves = game.moves;

  useEffect(() => {
    if (status !== "playing") return;
    const timer = setTimeout(() => {
      if (step >= moves.length) setStatus("done");
      else {
        setStep(step + 1);
        if (step + 1 === moves.length) setStatus("done");
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, [status, step, moves.length]);

  const board = Array(9).fill(null);
  moves.slice(0, step).forEach((move) => {
    board[move.index] = move.player;
  });
  const line =
    status === "done" && game.winner !== null
      ? WIN_LINES.find(
          ([a, b, c]) =>
            board[a] !== null && board[a] === board[b] && board[a] === board[c],
        )
      : null;

  function start() {
    if (!moves.length) return;
    setStep(1);
    setStatus(moves.length === 1 ? "done" : "playing");
  }
  return { board, step, status, line, start };
}
