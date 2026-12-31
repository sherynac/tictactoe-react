import { useEffect, useState } from "react";
import { getReplay } from "../api/historyApi";
import { toReplayMoves } from "../historyGame";

export default function useHistoryDetail(summary) {
  const gameId = summary.id;
  const [game, setGame] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setGame(null);
    setError("");
    getReplay(gameId, controller.signal)
      .then((replay) => {
        if (!controller.signal.aborted) {
          const moves = toReplayMoves(Array.isArray(replay) ? replay : replay.moves);
          const finishedAt =
            summary.finishedAt ??
            (summary.finished ? moves.at(-1)?.datesave : undefined);
          setGame({ ...summary, finishedAt, moves });
        }
      })
      .catch((err) => {
        if (!controller.signal.aborted) setError(err.message);
      });
    return () => controller.abort();
  }, [gameId, summary, attempt]);
  return { game, error, retry: () => setAttempt((value) => value + 1) };
}
