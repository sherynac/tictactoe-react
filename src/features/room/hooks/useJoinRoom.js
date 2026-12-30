import { useRef, useState } from "react";

export default function useJoinRoom(onSubmit, includeName = true) {
  const [name, setName] = useState("");
  const [roomKey, setRoomKey] = useState("");
  const [error, setError] = useState("");
  const codeRef = useRef(null);
  function changeCode(event) {
    setRoomKey(event.target.value.toUpperCase());
    setError("");
  }
  function submit(event) {
    event.preventDefault();
    if (includeName && !name.trim()) return;
    if (!roomKey.trim()) {
      setError("Enter a room code.");
      codeRef.current?.focus();
      return;
    }
    const details = { roomKey: roomKey.trim() };
    if (includeName) details.name = name.trim();
    onSubmit?.(details);
  }
  return { name, setName, roomKey, changeCode, error, codeRef, submit };
}
