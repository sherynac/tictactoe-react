import { useState } from "react";
import HomeScreen from "./features/home/HomeScreen";
import RoomScreen from "./features/room/RoomScreen";
import GameScreen from "./features/game/GameScreen";
import History from "./features/history/pages/History";
import useHistoryRecords from "./features/history/hooks/useHistoryRecords";

function App() {
  const [screen, setScreen] = useState("home");
  const [gameRoom, setGameRoom] = useState(null);
  const { games, saveGame } = useHistoryRecords();

  if (screen === "home") {
    return <HomeScreen onCreate={() => setScreen("host")} onJoin={() => setScreen("join")} onHistory={() => setScreen("history")} />;
  }

  if (screen === "host" || screen === "join") {
    return <RoomScreen key={screen} mode={screen} onBack={() => setScreen("home")}
      onSuccess={(room) => { setGameRoom(room); setScreen("game"); }} />;
  }

  if (screen === "game") {
    return <GameScreen roomKey={gameRoom.roomKey} players={[{ name: "Isaw Master" }, { name: gameRoom.name }]}
      onGameComplete={saveGame} onBack={() => setScreen("home")} />;
  }

  if (screen === "history") {
    return <History games={games} sessionPlayerId={gameRoom?.name?.trim().toLowerCase() ?? null}
      onBack={() => setScreen("home")} />;
  }

  return null;
}

export default App;
