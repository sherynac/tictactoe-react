export default function PlayerHistoryItem({ player, active, onSelect }) {
  return (
    <li>
      <button
        type="button"
        className={`history-row${active ? " history-row--active" : ""}`}
        onClick={() => onSelect(player)}
      >
        <span className="history-row-main">
          <span className="history-versus">{player.name}</span>
          <span className="history-meta">
            {player.games} {player.games === 1 ? "game" : "games"} ·{" "}
            {player.wins} {player.wins === 1 ? "win" : "wins"}
          </span>
        </span>
        <span className="history-chevron" aria-hidden="true">
          ›
        </span>
      </button>
    </li>
  );
}
