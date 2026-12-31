import isawAsset from "../../../assets/img/isaw.png";
import { useState } from "react";
import usePlayerName from "../hooks/usePlayerName";
import RoomHeader from "./RoomHeader";
import PlayerIdentity from "./PlayerIdentity";
import PlayerNameField from "./PlayerNameField";

export default function CreateRoom({
  onBack,
  onSubmit,
  error,
  errorField,
  clearError,
  loading,
}) {
  const { name, setName } = usePlayerName();
  const [nameError, setNameError] = useState("");
  function submit(event) {
    event.preventDefault();
    if (!name.trim()) return setNameError("Enter a player name.");
    onSubmit?.({ name: name.trim() });
  }
  return (
    <section className="lobby lobby-create">
      <div className="lobby-card">
        <RoomHeader title="Create" onBack={onBack} />
        <form className="lobby-content" onSubmit={submit} noValidate>
          <PlayerIdentity image={isawAsset}>
            <PlayerNameField
              value={name}
              error={nameError || (errorField === "name" ? error : "")}
              onChange={(event) => {
                clearError();
                setNameError("");
                setName(event.target.value);
              }}
            />
          </PlayerIdentity>
          {error && !errorField && (
            <p className="lobby-error" role="alert">
              {error}
            </p>
          )}
          <button className="lobby-btn" type="submit" disabled={loading}>
            {loading ? "Creating…" : "Create Game"}
          </button>
        </form>
      </div>
    </section>
  );
}
