import { useState } from "react";
import usePlayerName from "./usePlayerName";

export default function useJoinRoom(onSubmit, includeName = true) {
  const { name, setName } = usePlayerName();
  const [roomKey, setRoomKey] = useState("");
  const [error, setError] = useState("");
  const [nameError, setNameError] = useState("");
  function changeCode(event) {
    setRoomKey(event.target.value.toUpperCase());
    setError("");
  }
  function changeName(event) {
    setName(event.target.value);
    setNameError("");
  }
  function submit(event) {
    event.preventDefault();
    if (includeName && !name.trim()) {
      setNameError("Enter a player name.");
      return;
    }
    if (!roomKey.trim()) {
      setError("Enter a room code.");
      document.getElementById("lobby-code")?.focus();
      return;
    }
    const details = { roomKey: roomKey.trim() };
    if (includeName) details.name = name.trim();
    onSubmit?.(details);
  }
  return {
    name,
    changeName,
    nameError,
    roomKey,
    changeCode,
    error,
    submit,
  };
}
