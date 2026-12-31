import { useEffect, useState } from "react";
import useRemoteGame from "./useRemoteGame";
import useGameCopyCode from "./useGameCopyCode";
import useRoomScore from "./useRoomScore";
import useRoundActions from "./useRoundActions";

export default function useGameScreen({ room, onBack, isSpectator }) {
  const game = useRemoteGame(room);
  const actions = useRoundActions({ ...room, game: { gameId: game.roundId } });
  const { score, scoreError } = useRoomScore(
    room.roomId,
    game.roundId,
    game.status,
  );
  const { message, copyCode } = useGameCopyCode();
  const [confirmExit, setConfirmExit] = useState(false);
  const winner = game.result?.winner;
  const inProgress = !isSpectator && !game.result;

  useEffect(() => {
    if (!inProgress) return;
    const warn = (event) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [inProgress]);

  const turnText = game.result
    ? winner === null
      ? "Draw!"
      : `${game.players[winner].name} wins!`
    : !isSpectator && room.symbol === (game.turn === 0 ? "X" : "O")
      ? "Your turn, itusok mo na!"
      : `${game.players[game.turn].name}, itusok mo na!`;

  async function leaveGame() {
    if (await actions.closeRoom()) onBack?.();
  }
  function requestExit() {
    if (isSpectator || game.result) leaveGame();
    else setConfirmExit(true);
  }
  async function confirmForfeit() {
    if (await game.forfeit()) setConfirmExit(false);
  }
  function rematch() {
    actions.rematch(game.roundId, game.applyGame);
  }

  const resultTitle =
    winner === null ? "It's a draw!" : `${game.players[winner]?.name} wins!`;

  return {
    game,
    message,
    notice: actions.message || scoreError,
    copyCode,
    confirmExit,
    setConfirmExit,
    confirmForfeit,
    winner,
    turnText,
    leaveGame,
    leaving: actions.leaving,
    requestExit,
    resultTitle,
    rematch,
    actionMessage: actions.message,
    rematchBusy: actions.busy,
    rematchRequested: actions.requested && game.status !== "IN_PROGRESS",
    score: score ?? { hostWins: 0, guestWins: 0, draws: 0 },
  };
}
