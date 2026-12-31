import { useEffect, useState } from "react";
import { getScore } from "../../room/api/roomApi";

export default function useRoomScore(roomId, gameId, status) {
  const [score, setScore] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!roomId) return;
    let active = true;
    getScore(roomId)
      .then((value) => {
        if (active) {
          setScore(value);
          setError("");
        }
      })
      .catch((err) => {
        if (active) setError(err.message);
      });
    return () => {
      active = false;
    };
  }, [roomId, gameId, status]);
  return { score, scoreError: error };
}
