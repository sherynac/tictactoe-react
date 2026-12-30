import HistoryHeader from "../components/HistoryHeader";
import GameReplay from "../components/GameReplay";
import GameResultSummary from "../components/GameResultSummary";

export default function HistoryDetail({ game, onBack }) {
  return (
    <section className="history">
      <div className="history-card">
        <HistoryHeader onBack={onBack} backLabel="Back to history" />
        <div className="history-body">
          {game.moves.length ? <GameReplay key={game.id} game={game} /> : (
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
