import { useState } from "react";

export default function useRoom(onSuccess) {
  const [room, setRoom] = useState(null);
  function createRoom({ name }) {
    const roomKey = Math.random().toString(36).slice(2, 8).toUpperCase().padEnd(6, "0");
    setRoom({ name, roomKey });
  }
  function joinRoom(details) {
    if (onSuccess) onSuccess(details);
    else setRoom(details);
  }
  return { room, createRoom, joinRoom };
}
