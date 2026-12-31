import { useEffect, useState } from "react";

export default function useGameCopyCode() {
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 1500);
    return () => clearTimeout(timer);
  }, [message]);

  async function copyCode(code) {
    try {
      await navigator.clipboard.writeText(code);
      setMessage("Room key copied successfully!");
    } catch {
      setMessage("Could not copy the room code.");
    }
  }
  return { message, copyCode };
}
