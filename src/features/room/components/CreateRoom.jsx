import isawAsset from "../../../assets/img/isaw.png";
import { useState } from "react";
import RoomHeader from "./RoomHeader";
import PlayerIdentity from "./PlayerIdentity";
import PlayerNameField from "./PlayerNameField";

export default function CreateRoom({ onBack, onSubmit, error, loading }) {
  const [name, setName] = useState("");
  function submit(event) {
    event.preventDefault();
    if (name.trim()) onSubmit?.({ name: name.trim() });
  }
  return (
    <section className="lobby lobby-create">
      <div className="lobby-card">
        <RoomHeader title="Create" onBack={onBack} />
        <form className="lobby-content" onSubmit={submit}>
          <PlayerIdentity image={isawAsset}>
            <PlayerNameField value={name} onChange={(event) => setName(event.target.value)} />
          </PlayerIdentity>
          {error && <p className="lobby-error" role="alert">{error}</p>}
          <button className="lobby-btn" type="submit" disabled={loading}>{loading ? "Creating…" : "Create Game"}</button>
        </form>
      </div>
    </section>
  );
}
