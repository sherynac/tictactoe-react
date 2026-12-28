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
  function goHome() { setScreen("home"); }
  function startGame(room) {
    setGameRoom(room);
    setScreen("game");
  }

  if (screen === "home") {
    return <HomeScreen onCreate={() => setScreen("host")} onJoin={() => setScreen("join")} onHistory={() => setScreen("history")} />;
  }
  if (screen === "host" || screen === "join") {
    return <RoomScreen key={screen} mode={screen} onBack={goHome} onSuccess={startGame} />;
  }
  if (screen === "game") {
    return <GameScreen roomKey={gameRoom.roomKey} players={[{ name: "Isaw Master" }, { name: gameRoom.name }]}
      onGameComplete={saveGame} onBack={goHome} />;
  }
  if (screen === "history") {
    return <History games={games} sessionPlayerId={gameRoom?.name?.trim().toLowerCase() ?? null} onBack={goHome} />;
  }
  return null;
}

export default App;
