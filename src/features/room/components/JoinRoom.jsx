import kwekKwekAsset from "../../../assets/img/kwek-kwek.png";
import useJoinRoom from "../hooks/useJoinRoom";
import RoomHeader from "./RoomHeader";
import PlayerIdentity from "./PlayerIdentity";
import PlayerNameField from "./PlayerNameField";
import RoomCodeField from "./RoomCodeField";

export default function JoinRoom({ onBack, onSubmit, error: requestError, loading }) {
  const { name, setName, roomKey, changeCode, error, codeRef, submit } = useJoinRoom(onSubmit);
  return (
    <section className="lobby lobby-join">
      <div className="lobby-card">
        <RoomHeader title="Join" onBack={onBack} />
        <form className="lobby-content" onSubmit={submit}>
          <PlayerIdentity image={kwekKwekAsset}>
            <PlayerNameField value={name} onChange={(event) => setName(event.target.value)} />
            <RoomCodeField value={roomKey} error={error} onChange={changeCode} inputRef={codeRef} />
          </PlayerIdentity>
          {requestError && <p className="lobby-error" role="alert">{requestError}</p>}
          <button className="lobby-btn" type="submit" disabled={loading}>{loading ? "Joining…" : "Join Room"}</button>
        </form>
      </div>
    </section>
  );
}
