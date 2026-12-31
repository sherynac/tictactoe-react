import kwekKwekAsset from "../../../assets/img/kwek-kwek.png";
import useJoinRoom from "../hooks/useJoinRoom";
import RoomHeader from "./RoomHeader";
import PlayerIdentity from "./PlayerIdentity";
import PlayerNameField from "./PlayerNameField";
import RoomCodeField from "./RoomCodeField";

export default function JoinRoom({
  onBack,
  onSubmit,
  error: requestError,
  errorField,
  clearError,
  loading,
}) {
  const {
    name,
    changeName,
    nameError,
    roomKey,
    changeCode,
    error,
    codeRef,
    submit,
  } = useJoinRoom(onSubmit);
  return (
    <section className="lobby lobby-join">
      <div className="lobby-card">
        <RoomHeader title="Join" onBack={onBack} />
        <form className="lobby-content" onSubmit={submit} noValidate>
          <PlayerIdentity image={kwekKwekAsset}>
            <PlayerNameField
              value={name}
              error={nameError || (errorField === "name" ? requestError : "")}
              onChange={(event) => {
                clearError();
                changeName(event);
              }}
            />
            <RoomCodeField
              value={roomKey}
              error={error || (errorField === "code" ? requestError : "")}
              onChange={(event) => {
                clearError();
                changeCode(event);
              }}
              inputRef={codeRef}
            />
          </PlayerIdentity>
          {requestError && !errorField && (
            <p className="lobby-error" role="alert">
              {requestError}
            </p>
          )}
          <button className="lobby-btn" type="submit" disabled={loading}>
            {loading ? "Joining…" : "Join Room"}
          </button>
        </form>
      </div>
    </section>
  );
}
