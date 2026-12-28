import { useEffect, useRef, useState } from "react";

export default function useGameCopyCode() {
  const [message, setMessage] = useState("");
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copyCode(code) {
    try {
      await navigator.clipboard.writeText(code);
      setMessage("Room key copied successfully!");
    } catch {
      setMessage("Could not copy the room code.");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(""), 1500);
  }
  return { message, copyCode };
}
