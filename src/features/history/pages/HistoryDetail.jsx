import HistoryHeader from "../components/HistoryHeader";
import GameReplay from "../components/GameReplay";
import GameResultSummary from "../components/GameResultSummary";
import useHistoryDetail from "../hooks/useHistoryDetail";

export default function HistoryDetail({ game: selected, onBack }) {
  const { game, error, retry } = useHistoryDetail(selected);
  return (
    <section className="history">
      <div className="history-card">
        <HistoryHeader onBack={onBack} backLabel="Back to history" />
        <div className="history-body">
          {error ? (
            <p className="history-status" role="alert">
              {error}{" "}
              <button className="history-open" onClick={retry}>
                Retry
              </button>
            </p>
          ) : !game ? (
            <p className="history-status" role="status">
              Loading replay…
            </p>
          ) : game.moves.length ? (
            <GameReplay key={game.id} game={game} />
          ) : (
            <>
              <GameResultSummary game={game} />
              <p className="history-status">No moves in this game.</p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
