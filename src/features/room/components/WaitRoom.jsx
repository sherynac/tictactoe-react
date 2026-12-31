import isawAsset from "../../../assets/img/isaw.png";
import RoomHeader from "./RoomHeader";
import PlayerIdentity from "./PlayerIdentity";
import PlayerNameField from "./PlayerNameField";
import RoomCodeField from "./RoomCodeField";

export default function WaitRoom({ room, onBack, connected, error, leaving }) {
  return (
    <section className="lobby lobby-create">
      <div className="lobby-card">
        <RoomHeader title="Waiting" onBack={onBack} backDisabled={leaving} />
        <div className="lobby-content">
          <PlayerIdentity image={isawAsset}>
            <PlayerNameField value={room.name} readOnly />
            <RoomCodeField value={room.roomKey} readOnly />
          </PlayerIdentity>
          <p className="lobby-status" role="status">
            {connected
              ? "Waiting for your Ka-Tusok ..."
              : "Connecting to the room…"}
          </p>
          {error && (
            <p className="lobby-error" role="alert">
              {error}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
