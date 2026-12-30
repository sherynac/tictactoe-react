import { useCallback, useEffect, useRef, useState } from "react";
import useRemoteGame from "./useRemoteGame";
import useGameCopyCode from "./useGameCopyCode";

export default function useGameScreen({ room, onBack, onGameComplete, isSpectator }) {
  const game = useRemoteGame(room);
  const players = game.players;
  const { message, copyCode } = useGameCopyCode();
  const [confirmExit, setConfirmExit] = useState(false);
  const recordedRound = useRef(null);
  const winner = game.result?.winner;
  const turnText = game.result
    ? (winner === null ? "Draw!" : `${players[winner].name} wins!`)
    : `${players[game.turn].name}'s turn`;

  const recordRound = useCallback((finished) => {
    if (isSpectator || !onGameComplete || !game.canRecord || !game.roundId || recordedRound.current === game.roundId) return;
    recordedRound.current = game.roundId;
    onGameComplete({
      id: game.roundId,
      players: players.map((player) => ({ ...player, id: player.id ?? player.name.trim().toLowerCase() })),
      moves: game.moves,
      winner: game.result?.winner ?? null,
      finished,
      abandoned: !!game.result?.abandoned,
      finishedAt: game.endedAt ?? game.moves.at(-1)?.datesave,
    });
  }, [game.canRecord, game.roundId, game.moves, game.result, game.endedAt, isSpectator, onGameComplete, players]);

  useEffect(() => {
    if (game.result) {
      recordRound(true);
      setConfirmExit(false);
    }
  }, [game.result, recordRound]);

  function leaveGame() {
    if (!game.result && game.moves.length) recordRound(false);
    onBack?.();
  }

  function requestExit() {
    if (isSpectator || game.result) leaveGame();
    else setConfirmExit(true);
  }

  async function confirmForfeit() {
    if (await game.forfeit()) setConfirmExit(false);
  }

  const resultTitle = winner === null ? "It's a draw!" : `${players[winner]?.name} wins!`;

  return { game, message, copyCode, confirmExit, setConfirmExit, confirmForfeit, winner, turnText, leaveGame, requestExit, resultTitle };
}
