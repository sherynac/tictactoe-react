import { useState } from "react";
import HomeScreen from "./features/home/HomeScreen";
import RoomScreen from "./features/room/RoomScreen";
import GameScreen from "./features/game/GameScreen";
import History from "./features/history/pages/History";
import useHistoryRecords from "./features/history/hooks/useHistoryRecords";
import { readSession, updateSession } from "./session/gameSession";

function App() {
  const [gameRoom, setGameRoom] = useState(() => readSession().room ?? null);
  const [screen, setScreen] = useState(() => gameRoom?.game ? "game" : gameRoom?.roomId ? "host" : "home");
  const { games, saveGame } = useHistoryRecords();

  function goHome() {
    updateSession({ room: null });
    setGameRoom(null);
    setScreen("home");
  }
  function startGame(room) {
    setGameRoom(room);
    setScreen("game");
  }

  if (screen === "home") {
    return <HomeScreen onCreate={() => setScreen("host")} onJoin={() => setScreen("join")}
      onWatch={() => setScreen("watch")} onHistory={() => setScreen("history")} />;
  }
  if (screen === "host" || screen === "join" || screen === "watch") {
    return <RoomScreen key={screen} mode={screen} onBack={goHome} onSuccess={startGame} />;
  }
  if (screen === "game" && gameRoom?.game) {
    return <GameScreen room={gameRoom} isSpectator={gameRoom.role === "spectator"}
      onGameComplete={saveGame} onBack={goHome} />;
  }
  if (screen === "history") {
    return <History games={games} sessionPlayerId={readSession().player?.playerId ?? null} onBack={goHome} />;
  }
  return null;
}

export default App;
