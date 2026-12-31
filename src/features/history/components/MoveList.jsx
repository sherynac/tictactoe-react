export default function MoveList({ moves, players, step, status }) {
  return (
    <ol className="replay-moves" aria-label="Moves">
      {moves.map((move, index) => {
        const pending = status === "playing" && index >= step;
        const active = status === "playing" && index === step - 1;
        const date = new Date(move.datesave);
        const time =
          move.datesave && !Number.isNaN(date.getTime())
            ? new Intl.DateTimeFormat(undefined, {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
              }).format(date)
            : "";
        return (
          <li
            key={index}
            className={`replay-move replay-move--p${move.player + 1}${pending ? " replay-move--pending" : ""}${active ? " replay-move--active" : ""}`}
          >
            <span className="replay-move-num">{index + 1}</span>
            <span className="replay-move-main">
              <span className="replay-move-line">
                <span className="replay-move-who">
                  {players[move.player].name}
                </span>
                <span
                  className={`replay-move-symbol replay-move-symbol--p${move.player + 1}`}
                >
                  {move.player === 0 ? "X" : "O"}
                </span>
              </span>
              <span className="replay-move-cell">
                Row {Math.floor(move.index / 3) + 1}, Col {(move.index % 3) + 1}
              </span>
            </span>
            <span className="replay-move-date">{time}</span>
          </li>
        );
      })}
    </ol>
  );
}
