import leafAsset from "../../../assets/img/leaf-pic.png";
import useJoinRoom from "../hooks/useJoinRoom";
import RoomHeader from "./RoomHeader";
import PlayerIdentity from "./PlayerIdentity";
import RoomCodeField from "./RoomCodeField";

export default function WatchRoom({ onBack, onSubmit }) {
  const { roomKey, changeCode, error, codeRef, submit } = useJoinRoom(onSubmit, false);

  return (
    <section className="lobby lobby-watch">
      <div className="lobby-card">
        <RoomHeader title="Watch" onBack={onBack} />
        <form className="lobby-content" onSubmit={submit}>
          <PlayerIdentity image={leafAsset}>
            <RoomCodeField value={roomKey} error={error} onChange={changeCode} inputRef={codeRef} />
          </PlayerIdentity>
          <button className="lobby-btn" type="submit">Watch Room</button>
        </form>
      </div>
    </section>
  );
}
