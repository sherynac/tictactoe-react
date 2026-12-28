import { useState } from "react";
import CreateRoom from "./components/CreateRoom";
import JoinRoom from "./components/JoinRoom";
import WaitRoom from "./components/WaitRoom";
import "./room.css";

export default function RoomScreen({ mode, onBack, onSuccess }) {
  const [room, setRoom] = useState(null);

  function handleCreate({ name }) {
    const roomKey = Math.random().toString(36).slice(2, 8).toUpperCase().padEnd(6, "0");
    setRoom({ name, roomKey });
  }

  function handleJoin(details) {
    if (onSuccess) onSuccess(details);
    else setRoom(details);
  }

  if (room) return <WaitRoom room={room} onBack={onBack} />;
  if (mode === "join") return <JoinRoom onBack={onBack} onSubmit={handleJoin} />;
  return <CreateRoom onBack={onBack} onSubmit={handleCreate} />;
}
