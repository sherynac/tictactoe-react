import PlayerHistoryItem from "./PlayerHistoryItem";

export default function PlayerHistoryList({ players, activeId, onSelect }) {
  return (
    <ul className="history-list">
      {players.map((player) => (
        <PlayerHistoryItem
          key={player.id}
          player={player}
          active={player.id === activeId}
          onSelect={onSelect}
        />
      ))}
    </ul>
  );
}
