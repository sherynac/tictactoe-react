import { useState } from "react";
import HomeScreen from "./features/home/HomeScreen";
import RoomScreen from "./features/room/RoomScreen";
import GameScreen from "./features/game/GameScreen";
import BackButton from "./components/navigation/BackButton";

function App() {
  const [screen, setScreen] = useState("home");
  const [gameRoom, setGameRoom] = useState(null);

  if (screen === "home") {
    return <HomeScreen onCreate={() => setScreen("host")} onJoin={() => setScreen("join")} onHistory={() => setScreen("history")} />;
  }

  if (screen === "host" || screen === "join") {
    return <RoomScreen key={screen} mode={screen} onBack={() => setScreen("home")} onSuccess={(room) => { setGameRoom(room); setScreen("game"); }} />;
  }

  if (screen === "game") {
    return <GameScreen roomKey={gameRoom.roomKey} players={[{ name: "Isaw Master" }, { name: gameRoom.name }]} onBack={() => setScreen("home")} />;
  }

  return (
    <main className="home">
      <section className="instructions">
        <div className="instructions-card">
          <div className="instructions-header">
            <BackButton className="instructions-back" onBack={() => setScreen("home")} />
            <h1>Game History</h1>
          </div>
          <p>No game history yet.</p>
        </div>
      </section>
    </main>
  );
}

export default App;

