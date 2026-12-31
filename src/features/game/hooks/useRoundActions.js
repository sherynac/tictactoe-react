import { useEffect, useRef, useState } from "react";
import { leaveRoom, requestRematch } from "../../room/api/roomApi";

export default function useRoundActions(room) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [requested, setRequested] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const leavingRef = useRef(false); // blocks repeat clicks immediately, before any re-render
  useEffect(() => {
    setRequested(false);
    setMessage("");
  }, [room.game?.gameId]);
  async function rematch(gameId, applyGame) {
    if (busy || !room.playerId) return;
    setBusy(true);
    setMessage("");
    try {
      const result = await requestRematch(room.roomId, gameId, room.playerId);
      if (result.started && result.game) {
        setRequested(false);
        applyGame(result.game);
      } else {
        setRequested(true);
      }
    } catch (err) {
      setMessage(err.message);
    } finally {
      setBusy(false);
    }
  }
  async function closeRoom() {
    if (!room.playerId || room.role === "spectator") return true;
    if (leavingRef.current) return false;
    leavingRef.current = true;
    setLeaving(true);
    setMessage("");
    try {
      await leaveRoom(room.roomId, room.playerId);
      return true;
    } catch (err) {
      if (err.status === 409) return true;
      setMessage(err.message);
      leavingRef.current = false; // allow a retry
      setLeaving(false);
      return false;
    }
  }
  return { busy, message, setMessage, requested, rematch, closeRoom, leaving };
}
