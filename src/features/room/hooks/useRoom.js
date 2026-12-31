import { useRef, useState } from "react";
import useRoomSubscription from "../../../api/useRoomSubscription";
import { readSession, updateSession } from "../../../session/gameSession";
import * as roomApi from "../api/roomApi";

export default function useRoom(onSuccess, mode) {
  const [room, setRoom] = useState(() => {
    const saved = readSession().room;
    return mode === "host" && saved && !saved.game && saved.role === "player"
      ? saved
      : null;
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorField, setErrorField] = useState("");
  const started = useRef(false);
  const [leaving, setLeaving] = useState(false);
  const leavingRef = useRef(false);

  const blame = (field, request) =>
    request.catch((err) => {
      if (err.status >= 400 && err.status < 500) err.field = field;
      throw err;
    });

  function clearError() {
    setError("");
    setErrorField("");
  }

  async function ensurePlayer(name) {
    const saved = readSession().player;
    if (saved?.playerName?.toLowerCase() === name.toLowerCase()) return saved;
    const player = await blame("name", roomApi.createPlayer(name));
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
    clearError();
    try {
      await task();
    } catch (err) {
      setError(err.message);
      setErrorField(err.field ?? "");
    } finally {
      setLoading(false);
    }
  }

  function createRoom({ name }) {
    return run(async () => {
      const player = await ensurePlayer(name);
      const data = await roomApi.createRoom(player.playerId);
      const nextRoom = {
        ...data,
        name: player.playerName,
        playerId: player.playerId,
        symbol: data.hostSymbol ?? "X",
        role: "player",
      };
      updateSession({ room: nextRoom });
      setRoom(nextRoom);
    });
  }

  function joinRoom({ roomKey, name }) {
    return run(async () => {
      const player = await ensurePlayer(name);
      const { roomId } = await blame("code", roomApi.findRoom(roomKey));
      const data = await blame(
        "code",
        roomApi.joinRoom(roomId, player.playerId),
      );
      enterGame({
        ...data,
        roomKey,
        name: player.playerName,
        playerId: player.playerId,
        symbol: data.playerSymbol ?? "O",
        role: "player",
      });
    });
  }

  function watchRoom({ roomKey }) {
    return run(async () => {
      const { roomId } = await blame("code", roomApi.findRoom(roomKey));
      const data = await blame("code", roomApi.getRoom(roomId));
      if (!data.game)
        throw Object.assign(new Error("This game has not started yet."), {
          field: "code",
        });
      enterGame({ ...data, roomKey, role: "spectator" });
    });
  }

  function handleStarted(game) {
    if (room) enterGame({ ...room, game });
  }

  async function closeWaitingRoom(onBack) {
    if (!room?.playerId) {
      onBack();
      return;
    }
    if (leavingRef.current) return;
    leavingRef.current = true;
    setLeaving(true);
    clearError();
    try {
      await roomApi.leaveRoom(room.roomId, room.playerId);
      onBack();
    } catch (err) {
      setError(err.message);
      leavingRef.current = false;
      setLeaving(false);
    }
  }

  const connected = useRoomSubscription(room?.roomId, {
    onGame: handleStarted,
  });
  return {
    room,
    createRoom,
    joinRoom,
    watchRoom,
    error,
    errorField,
    clearError,
    loading,
    connected,
    closeWaitingRoom,
    leaving,
  };
}
