import { useCallback, useEffect, useRef, useState } from "react";
import useGame from "./useGame";
import useGameCopyCode from "./useGameCopyCode";

export default function useGameScreen({ players, onBack, onGameComplete, isSpectator }) {
  const game = useGame();
  const { message, copyCode } = useGameCopyCode();
  const [confirmExit, setConfirmExit] = useState(false);
  const recordedRound = useRef(null);
  const winner = game.result?.winner;
  const turnText = game.result
    ? (winner === null ? "Draw!" : `${players[winner].name} wins!`)
    : `${players[game.turn].name}'s turn`;

  const recordRound = useCallback((finished) => {
    if (!onGameComplete || !game.roundId || recordedRound.current === game.roundId) return;
    recordedRound.current = game.roundId;
    onGameComplete({
      id: game.roundId,
      players: players.map((player) => ({ ...player, id: player.id ?? player.name.trim().toLowerCase() })),
      moves: game.moves,
      winner: game.result?.winner ?? null,
      finished,
      finishedAt: game.moves.at(-1)?.datesave,
    });
  }, [game.roundId, game.moves, game.result, onGameComplete, players]);

  useEffect(() => {
    if (game.result) recordRound(true);
  }, [game.result, recordRound]);

  function leaveGame() {
    if (!game.result && game.moves.length) recordRound(false);
    onBack?.();
  }

  function requestExit() {
    if (isSpectator || game.board.every((cell) => cell === null)) leaveGame();
    else setConfirmExit(true);
  }

  const resultTitle = winner === null ? "It's a draw!" : `${players[winner]?.name} wins!`;

  return { game, message, copyCode, confirmExit, setConfirmExit, winner, turnText, leaveGame, requestExit, resultTitle };
}
