export default function GameHistoryItem({ game, index, onSelect }) {
  return (
    <tr>
      <td className="history-table-num">{index + 1}</td>
      <td className="history-game-id" title={game.id}>
        {game.id}
      </td>
      <td>
        <button
          type="button"
          className="history-open"
          onClick={() => onSelect(game)}
          aria-label={`Replay game ${game.id}`}
        >
          Replay
        </button>
      </td>
    </tr>
  );
}
