import kwekKwekAsset from "../../../assets/img/kwek-kwek.png";
import { useState } from "react";
import RoomHeader from "./RoomHeader";
import PlayerIdentity from "./PlayerIdentity";
import PlayerNameField from "./PlayerNameField";
import RoomCodeField from "./RoomCodeField";

export default function JoinRoom({ onBack, onSubmit }) {
  const [name, setName] = useState("");
  const [roomKey, setRoomKey] = useState("");
  const [error, setError] = useState("");
  function submit(event) {
    event.preventDefault();
    if (!roomKey.trim()) {
      setError("Enter a room code.");
      document.getElementById("lobby-code")?.focus();
      return;
    }
    onSubmit?.({ name: name.trim() || "Quick Quick", roomKey: roomKey.trim() });
  }
  return (
    <section className="lobby lobby-join">
      <div className="lobby-card">
        <RoomHeader title="Join" onBack={onBack} />
        <form className="lobby-content" onSubmit={submit}>
          <PlayerIdentity image={kwekKwekAsset}>
            <PlayerNameField value={name} placeholder="Quick Quick" onChange={(event) => setName(event.target.value)} />
            <RoomCodeField value={roomKey} error={error} onChange={(event) => { setRoomKey(event.target.value); setError(""); }} />
          </PlayerIdentity>
          <button className="lobby-btn" type="submit">Join Room</button>
        </form>
      </div>
    </section>
  );
}
