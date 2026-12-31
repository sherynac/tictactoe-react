import Board from "../../../components/game/Board";
import useReplay from "../hooks/useReplay";
import GameResultSummary from "./GameResultSummary";
import MoveList from "./MoveList";

export default function GameReplay({ game }) {
  const replay = useReplay(game);
  const total = game.moves.length;
  const text =
    replay.status === "ready"
      ? `Replay ready (Move 0/${total})`
      : replay.status === "playing"
        ? `Move ${replay.step}/${total}`
        : `Replay finished (Move ${total}/${total})`;
  return (
    <div className="replay">
      <GameResultSummary game={game} />
      <div className="replay-layout">
        <div className="history-board">
          <Board
            board={replay.board}
            players={game.players}
            locked
            winningLine={replay.line}
            onCellClick={() => {}}
          />
        </div>
        <MoveList
          moves={game.moves}
          players={game.players}
          step={replay.step}
          status={replay.status}
        />
      </div>
      <p className="replay-status" role="status">
        {text}
      </p>
      <div className="replay-actions">
        <button
          className="replay-btn replay-btn--primary"
          type="button"
          disabled={replay.status === "playing" || !total}
          onClick={replay.start}
        >
          {replay.status === "playing"
            ? "Replaying…"
            : replay.status === "done"
              ? "▶ Replay again"
              : "▶ Watch replay"}
        </button>
      </div>
    </div>
  );
}
