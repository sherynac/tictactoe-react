import PlayerResultCard from "./PlayerResultCard";

export default function GameResultSummary({ game }) {
  const unfinished = game.finished === false;
  const draw = !unfinished && game.winner === null;
  const date = new Date(game.finishedAt ?? NaN);
  const formatted = Number.isNaN(date.getTime())
    ? "Unknown date"
    : new Intl.DateTimeFormat(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(date);
  return (
    <>
      <p className="replay-meta">
        {game.abandoned
          ? "Ended by forfeit"
          : unfinished
            ? "Unfinished game · Last move"
            : "Finished"}{" "}
        {formatted}
      </p>
      <div className="replay-versus">
        <PlayerResultCard
          player={game.players[0]}
          slot={0}
          winner={game.winner}
          finished={!unfinished}
        />
        <span
          className={`replay-vs${unfinished ? " replay-vs--unfinished" : draw ? " replay-vs--draw" : ""}`}
        >
          {unfinished ? "UNFINISHED" : draw ? "DRAW" : "VS"}
        </span>
        <PlayerResultCard
          player={game.players[1]}
          slot={1}
          winner={game.winner}
          finished={!unfinished}
        />
      </div>
    </>
  );
}
