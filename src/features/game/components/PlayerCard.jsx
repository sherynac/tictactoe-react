import isawAsset from "../../../assets/img/isaw.png";
import kwekKwekAsset from "../../../assets/img/kwek-kwek.png";
export default function PlayerCard({ player, slot, active, isCurrent }) {
  const avatars = [isawAsset, kwekKwekAsset];
  return (
    <div
      className={`game-player game-player--${slot === 0 ? "one" : "two"}${active ? " game-player--active" : ""}`}
      aria-current={active && isCurrent ? "true" : undefined}
    >
      <div className="game-player-avatar">
        <img className="game-player-avatar-img" src={avatars[slot]} alt="" />
      </div>
      <div className="game-player-info">
        <span className="game-player-name">{player.name}</span>
        <span className="game-pill">
          {player.points} {player.points === 1 ? "PT" : "PTS"}
        </span>
      </div>
    </div>
  );
}
