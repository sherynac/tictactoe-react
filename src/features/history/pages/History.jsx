import useHistory from "../hooks/useHistory";
import HistoryHeader from "../components/HistoryHeader";
import GameHistoryList from "../components/GameHistoryList";
import PlayerHistoryList from "../components/PlayerHistoryList";
import Pagination from "../components/Pagination";
import HistoryDetail from "./HistoryDetail";
import "../history.css";

export default function History({ games = [], sessionPlayerId = null, onBack }) {
  const history = useHistory(games, sessionPlayerId);
  if (history.selectedGame) {
    return <HistoryDetail game={history.selectedGame} onBack={history.backFromDetail} />;
  }
  const subtitle = history.mode === "player" ? "Pick a player to see their games"
    : history.selectedPlayer?.name ?? (sessionPlayerId ? "Your games" : "Local games");
  return (
    <section className="history">
      <div className="history-card">
        <HistoryHeader onBack={onBack} />
        <div className="history-tabs" role="group" aria-label="History view">
          {[["game", "Games"], ["player", "Players"]].map(([mode, label]) =>
            <button key={mode} type="button" className={`history-tab${history.mode === mode ? " history-tab--active" : ""}`}
              aria-pressed={history.mode === mode} onClick={() => history.changeMode(mode)}>{label}</button>)}
        </div>
        <p className="history-subtitle">{subtitle}</p>
        <div className="history-body">
          {!history.items.length ? (
            <p className="history-status" role="status">{history.mode === "player" ? "No players yet." : "No games played yet."}</p>
          ) : history.mode === "player" ? (
            <PlayerHistoryList players={history.items} activeId={sessionPlayerId} onSelect={history.selectPlayer} />
          ) : (
            <GameHistoryList games={history.items} onSelect={history.openGame} offset={(history.page - 1) * 10} />
          )}
          <Pagination page={history.page} pageCount={history.pageCount} onPageChange={history.setPage} />
        </div>
      </div>
    </section>
  );
}
