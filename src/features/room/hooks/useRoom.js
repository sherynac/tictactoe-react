import { useRef, useState } from "react";
import useRoomSubscription from "../../../api/useRoomSubscription";
import { readSession, updateSession } from "../../../session/gameSession";
import * as roomApi from "../api/roomApi";

export default function useRoom(onSuccess, mode) {
  const [room, setRoom] = useState(() => {
    const saved = readSession().room;
    return mode === "host" && saved && !saved.game && saved.role === "player" ? saved : null;
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const started = useRef(false);
  const connectedRoom = useRef(room?.roomId ?? null);

  async function ensurePlayer(name) {
    const saved = readSession().player;
    if (saved?.playerName?.toLowerCase() === name.toLowerCase()) return saved;
    const player = await roomApi.createPlayer(name);
    updateSession({ player });
    return player;
  }

  function enterGame(nextRoom) {
    if (started.current) return;
    started.current = true;
    updateSession({ room: nextRoom });
    onSuccess?.(nextRoom);
  }

  async function run(task) {
    if (loading) return;
    setLoading(true);
    setError("");
    try { await task(); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }

  function createRoom({ name }) {
    return run(async () => {
      const player = await ensurePlayer(name);
      const data = await roomApi.createRoom(player.playerId);
      const nextRoom = { ...data, name: player.playerName, playerId: player.playerId, symbol: data.hostSymbol, role: "player" };
      updateSession({ room: nextRoom });
      setRoom(nextRoom);
    });
  }

  function joinRoom({ roomKey, name }) {
    return run(async () => {
      const player = await ensurePlayer(name);
      const data = await roomApi.joinRoom(roomKey, player.playerId);
      enterGame({ ...data, roomKey, name: player.playerName, playerId: player.playerId, symbol: data.playerSymbol, role: "player" });
    });
  }

  function watchRoom({ roomKey }) {
    return run(async () => {
      const data = await roomApi.watchRoom(roomKey);
      enterGame({ ...data, roomKey, role: "spectator" });
    });
  }

  function handleStarted(game) {
    if (room) enterGame({ ...room, game });
  }

  async function refreshWaiting() {
    if (!room) return;
    try {
      const data = await roomApi.watchRoom(room.roomKey);
      if (data.game) handleStarted(data.game);
    } catch (err) {
      // A waiting room cannot be watched until the guest joins.
      if (err.status !== 409) setError(err.message);
    }
  }

  const connected = useRoomSubscription(room?.roomId, {
    onGame: handleStarted,
    onConnected: () => {
      // A newly created room is waiting. Only check for missed events on reconnect.
      if (connectedRoom.current === room?.roomId) refreshWaiting();
      connectedRoom.current = room?.roomId;
    },
  });
  return { room, createRoom, joinRoom, watchRoom, error, loading, connected };
}
