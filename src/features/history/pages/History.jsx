import useHistory from "../hooks/useHistory";
import HistoryHeader from "../components/HistoryHeader";
import GameHistoryList from "../components/GameHistoryList";
import PlayerHistoryList from "../components/PlayerHistoryList";
import Pagination from "../components/Pagination";
import HistoryDetail from "./HistoryDetail";
import "../history.css";

export default function History({ onBack }) {
  const history = useHistory();
  if (history.selectedGame) {
    return (
      <HistoryDetail
        game={history.selectedGame}
        onBack={history.backFromDetail}
      />
    );
  }
  const subtitle =
    history.mode === "player"
      ? "Pick a player to see their games"
      : (history.selectedPlayer?.name ?? "All games");
  return (
    <section className="history">
      <div className="history-card">
        <HistoryHeader onBack={onBack} />
        <div className="history-tabs" role="group" aria-label="History view">
          {[
            ["game", "Games"],
            ["player", "Players"],
          ].map(([mode, label]) => (
            <button
              key={mode}
              type="button"
              className={`history-tab${history.mode === mode ? " history-tab--active" : ""}`}
              aria-pressed={history.mode === mode}
              onClick={() => history.changeMode(mode)}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="history-subtitle">{subtitle}</p>
        <div className="history-body">
          {history.loading ? (
            <p className="history-status" role="status">
              Loading history…
            </p>
          ) : history.pending ? null : history.error ? (
            <p className="history-status" role="alert">
              {history.error}{" "}
              <button className="history-open" onClick={history.retry}>
                Retry
              </button>
            </p>
          ) : !history.items.length ? (
            history.mode === "player" ? (
              <p className="history-status" role="status">
                No players yet.
              </p>
            ) : (
              <p className="history-status" role="status">
                <strong>Wala pang tusok, boss!</strong>
                <br />
                Play a game to see your game history
              </p>
            )
          ) : history.mode === "player" ? (
            <PlayerHistoryList
              players={history.items}
              onSelect={history.selectPlayer}
            />
          ) : (
            <GameHistoryList
              games={history.items}
              onSelect={history.openGame}
              offset={(history.shownPage - 1) * 10}
            />
          )}
          {!history.pending && !history.error && (
            <Pagination
              page={history.page}
              pageCount={history.pageCount}
              onPageChange={history.setPage}
            />
          )}
        </div>
      </div>
    </section>
  );
}
