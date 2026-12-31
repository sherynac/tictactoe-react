export default function DrawScoreCard({ draws }) {
  return (
    <div className="game-draws">
      <span className="game-draws-title">Draw</span>
      <span className="game-pill">
        {draws} {draws === 1 ? "PT" : "PTS"}
      </span>
    </div>
  );
}
