export default function PlayerResultCard({ player, slot, winner, finished }) {
  const won = finished && winner === slot;
  const lost = finished && winner !== null && winner !== slot;
  return (
    <div
      className={`replay-player replay-player--p${slot + 1}${won ? " replay-player--winner" : ""}${lost ? " replay-player--loser" : ""}`}
    >
      <span className="replay-player-name">{player.name}</span>
      <span className="replay-pill">Plays {slot === 0 ? "X" : "O"}</span>
      {won && <span className="replay-badge">Winner</span>}
    </div>
  );
}
