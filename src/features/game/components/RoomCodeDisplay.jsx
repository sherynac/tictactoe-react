export default function RoomCodeDisplay({ roomKey, onCopy, copied }) {
  return (
    <div className={`game-code${copied ? " game-code--copied" : ""}`}>
      <strong>CODE:</strong>
      <span className="game-code-value">{roomKey}</span>
      <button className="game-copy" type="button" aria-label="Copy room code" onClick={onCopy}>
        <img className="game-copy-icon" src="/assets/img/copy-icon.png" alt="" />
      </button>
    </div>
  );
}
