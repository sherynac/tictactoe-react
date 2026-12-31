import useRoom from "./hooks/useRoom";
import CreateRoom from "./components/CreateRoom";
import JoinRoom from "./components/JoinRoom";
import WatchRoom from "./components/WatchRoom";
import WaitRoom from "./components/WaitRoom";
import "./room.css";

export default function RoomScreen({ mode, onBack, onSuccess }) {
  const {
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
  } = useRoom(onSuccess, mode);

  if (room)
    return (
      <WaitRoom
        room={room}
        onBack={() => closeWaitingRoom(onBack)}
        connected={connected}
        error={error}
        leaving={leaving}
      />
    );
  const props = { onBack, error, errorField, clearError, loading };
  if (mode === "watch") return <WatchRoom {...props} onSubmit={watchRoom} />;
  if (mode === "join") return <JoinRoom {...props} onSubmit={joinRoom} />;
  return <CreateRoom {...props} onSubmit={createRoom} />;
}
