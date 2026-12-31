import GameHistoryItem from "./GameHistoryItem";

export default function GameHistoryList({ games, onSelect, offset = 0 }) {
  return (
    <div className="history-table-wrap">
      <table className="history-table">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Game ID</th>
            <th scope="col">
              <span className="sr-only">Action</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {games.map((game, index) => (
            <GameHistoryItem
              key={game.id}
              game={game}
              index={offset + index}
              onSelect={onSelect}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
