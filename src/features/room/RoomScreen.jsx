import useRoom from "./hooks/useRoom";
import CreateRoom from "./components/CreateRoom";
import JoinRoom from "./components/JoinRoom";
import WaitRoom from "./components/WaitRoom";
import "./room.css";

export default function RoomScreen({ mode, onBack, onSuccess }) {
  const { room, createRoom, joinRoom } = useRoom(onSuccess);

  if (room) return <WaitRoom room={room} onBack={onBack} />;
  if (mode === "join") return <JoinRoom onBack={onBack} onSubmit={joinRoom} />;
  return <CreateRoom onBack={onBack} onSubmit={createRoom} />;
}
