export default function PlayerCard({ player, slot, active, isCurrent }) {
  const avatars = ["/assets/img/isaw.png", "/assets/img/kwek-kwek.png"];
  return (
    <div className={`game-player game-player--${slot === 0 ? "one" : "two"}${active ? " game-player--active" : ""}`}
      aria-current={active && isCurrent ? "true" : undefined}>
      <div className="game-player-avatar"><img className="game-player-avatar-img" src={avatars[slot]} alt="" /></div>
      <div className="game-player-info">
        <span className="game-player-name">{player.name}</span>
        <span className="game-pill">{player.points} {player.points === 1 ? "PT" : "PTS"}</span>
      </div>
    </div>
  );
}
