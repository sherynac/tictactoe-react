import { useState } from "react";
import { readSession, updateSession } from "../../../session/gameSession";

export default function usePlayerName() {
  const [name, setName] = useState(() => {
    const session = readSession();
    return session.playerName ?? session.player?.playerName ?? "";
  });

  function changeName(value) {
    setName(value);
    updateSession({ playerName: value });
  }

  return { name, setName: changeName };
}
