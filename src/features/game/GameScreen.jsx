import useGameScreen from "./hooks/useGameScreen";
import Board from "../../components/game/Board";
import BackButton from "../../components/navigation/BackButton";
import GameExitOverlay from "../../components/navigation/GameExitOverlay";
import ActionModal from "../../components/action/ActionModal";
import Toast from "../../components/feedback/Toast";
import PlayerCard from "./components/PlayerCard";
import DrawScoreCard from "./components/DrawScoreCard";
import RoomCodeDisplay from "./components/RoomCodeDisplay";
import TurnIndicator from "./components/TurnIndicator";
import "./game.css";

export default function GameScreen({
  room,
  onBack,
  onGameComplete,
  isSpectator = false,
}) {
  const {
    game,
    message,
    notice,
    copyCode,
    confirmExit,
    setConfirmExit,
    confirmForfeit,
    winner,
    turnText,
    leaveGame,
    requestExit,
    resultTitle,
    rematch,
    rematchBusy,
    rematchRequested,
    score,
    actionMessage,
    leaving,
  } = useGameScreen({ room, onBack, onGameComplete, isSpectator });
  const players = game.players;
  const abandoned = game.result?.abandoned;

  const resultText = abandoned
    ? `A player forfeited. ${players[winner]?.name ?? "The opponent"} wins!`
    : winner === null
      ? "Nobody wins this time."
      : "Three in a row!";

  const opponentAskedRematch =
    !isSpectator &&
    !rematchRequested &&
    !game.leftPlayer &&
    game.rematchEvent?.gameId === game.roundId &&
    game.rematchEvent?.requestedBy !== room.playerId;

  const modalActions = [
    ...(!isSpectator && !abandoned && !game.leftPlayer
      ? [
          {
            label: rematchRequested ? "Waiting…" : "Rematch",
            onClick: rematch,
            primary: true,
            disabled: leaving || rematchBusy || rematchRequested,
          },
        ]
      : []),
    {
      label: leaving ? "Leaving…" : abandoned ? "Back to lobby" : "Leave",
      onClick: leaveGame,
      disabled: leaving,
      primary: !!abandoned || !!game.leftPlayer,
    },
  ];

  function getToast() {
    if (confirmExit && !game.result) return {};
    if (game.error) return { variant: "error", message: game.error };
    if (game.leftPlayer)
      return { variant: "left", message: "A player has left the cart." };
    if (game.showResult) return {};
    if (notice) return { variant: "error", message: notice };
    if (message)
      return {
        variant: message.includes("copied") ? "success" : "error",
        message,
      };
    return {};
  }

  return (
    <main className="game">
      <div className="game-topbar">
        <BackButton
          className="game-back"
          onBack={requestExit}
          label="Back to lobby"
          text="Lobby"
          disabled={leaving}
        />
        {isSpectator && (
          <p className="game-spectator-pill">You are spectating</p>
        )}
        <RoomCodeDisplay
          roomKey={room.roomKey}
          onCopy={() => copyCode(room.roomKey)}
          copied={message.includes("copied")}
        />
      </div>
      <section className="game-scoreboard" aria-label="Scoreboard">
        <PlayerCard
          player={{ ...players[0], points: score.hostWins }}
          slot={0}
          active={game.result ? winner === 0 : game.turn === 0}
          isCurrent={!game.result}
        />
        <DrawScoreCard draws={score.draws} />
        <PlayerCard
          player={{ ...players[1], points: score.guestWins }}
          slot={1}
          active={game.result ? winner === 1 : game.turn === 1}
          isCurrent={!game.result}
        />
      </section>
      <TurnIndicator
        text={
          game.result || game.connected ? turnText : "Connecting to the room…"
        }
      />
      <Board
        board={game.board}
        players={players}
        locked={game.locked}
        winningLine={game.result?.line}
        onCellClick={game.playCell}
      />
      {confirmExit && !game.result ? (
        <GameExitOverlay
          onCancel={() => setConfirmExit(false)}
          onLeave={confirmForfeit}
          busy={game.ending}
          error={game.error}
        />
      ) : (
        game.showResult && (
          <ActionModal
            title={abandoned ? "Game ended" : resultTitle}
            onDismiss={leaveGame}
            actions={modalActions}
          >
            <p>{resultText}</p>
            {actionMessage && <p role="status">{actionMessage}</p>}
            {opponentAskedRematch && (
              <p>The other player requested a rematch.</p>
            )}
          </ActionModal>
        )
      )}
      <Toast key={game.showResult ? "over-modal" : "page"} {...getToast()} />
    </main>
  );
}
