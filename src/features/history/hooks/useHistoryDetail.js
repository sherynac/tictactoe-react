import { useEffect, useState } from "react";
import { getGame, getReplay } from "../api/historyApi";
import { historyGame } from "../historyGame";

export default function useHistoryDetail(gameId) {
  const [game, setGame] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setGame(null);
    setError("");
    Promise.all([getGame(gameId, controller.signal), getReplay(gameId, controller.signal)])
      .then(([info, replay]) => {
        if (!controller.signal.aborted) setGame(historyGame(info, replay.moves));
      })
      .catch((err) => { if (!controller.signal.aborted) setError(err.message); });
    return () => controller.abort();
  }, [gameId, attempt]);
  return { game, error, retry: () => setAttempt((value) => value + 1) };
}
