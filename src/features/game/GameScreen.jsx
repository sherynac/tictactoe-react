import { useCallback, useEffect, useRef, useState } from "react";
import Board from "../../components/game/Board";
import BackButton from "../../components/navigation/BackButton";
import GameExitOverlay from "../../components/navigation/GameExitOverlay";
import ActionModal from "../../components/action/ActionModal";
import Toast from "../../components/feedback/Toast";
import PlayerCard from "./components/PlayerCard";
import DrawScoreCard from "./components/DrawScoreCard";
import RoomCodeDisplay from "./components/RoomCodeDisplay";
import TurnIndicator from "./components/TurnIndicator";
import useGame from "./hooks/useGame";
import useGameCopyCode from "./hooks/useGameCopyCode";
import "./game.css";

export default function GameScreen({
  roomKey = "LOCAL", players = [{ name: "Isaw Master" }, { name: "Quick Quick" }],
  onBack, onGameComplete, isSpectator = false,
}) {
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

  return (
    <main className="game">
      <div className="game-topbar">
        <BackButton className="game-back" onBack={requestExit} label="Back to lobby" text="Lobby" />
        {isSpectator && <div className="game-spectator-badge" role="status">You are spectating</div>}
        <RoomCodeDisplay roomKey={roomKey} onCopy={() => copyCode(roomKey)} copied={!!message} />
      </div>
      <section className="game-scoreboard" aria-label="Scoreboard">
        <PlayerCard player={{ ...players[0], points: game.points[0] }} slot={0}
          active={game.result ? winner === 0 : game.turn === 0} isCurrent={!game.result} />
        <DrawScoreCard draws={game.draws} />
        <PlayerCard player={{ ...players[1], points: game.points[1] }} slot={1}
          active={game.result ? winner === 1 : game.turn === 1} isCurrent={!game.result} />
      </section>
      <TurnIndicator text={turnText} />
      <Board board={game.board} players={players} locked={!!game.result || isSpectator}
        winningLine={game.result?.line} onCellClick={game.playCell} />
      {confirmExit ? (
        <GameExitOverlay onCancel={() => setConfirmExit(false)} onLeave={leaveGame} />
      ) : game.showResult && (
        <ActionModal title={resultTitle} onDismiss={leaveGame}
          actions={[
            { label: "Leave", onClick: leaveGame },
            ...(!isSpectator ? [{ label: "Play again", onClick: game.nextRound, primary: true }] : []),
          ]}>
          {winner === null ? "Nobody wins this time." : "Three in a row!"}
        </ActionModal>
      )}
      <Toast message={message} />
    </main>
  );
}
