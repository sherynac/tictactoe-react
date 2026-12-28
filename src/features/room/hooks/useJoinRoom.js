import { useRef, useState } from "react";

export default function useJoinRoom(onSubmit) {
  const [name, setName] = useState("");
  const [roomKey, setRoomKey] = useState("");
  const [error, setError] = useState("");
  const codeRef = useRef(null);
  function changeCode(event) {
    setRoomKey(event.target.value);
    setError("");
  }
  function submit(event) {
    event.preventDefault();
    if (!roomKey.trim()) {
      setError("Enter a room code.");
      codeRef.current?.focus();
      return;
    }
    onSubmit?.({ name: name.trim() || "Quick Quick", roomKey: roomKey.trim() });
  }
  return { name, setName, roomKey, changeCode, error, codeRef, submit };
}
