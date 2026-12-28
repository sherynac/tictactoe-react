import { useState } from "react";
import HomeScreen from "./features/home/HomeScreen";
import RoomScreen from "./features/room/RoomScreen";
import BackButton from "./components/navigation/BackButton";

function App() {
  const [screen, setScreen] = useState("home");

  if (screen === "home") {
    return <HomeScreen onCreate={() => setScreen("host")} onJoin={() => setScreen("join")} onHistory={() => setScreen("history")} />;
  }

  if (screen === "host" || screen === "join") {
    return <RoomScreen key={screen} mode={screen} onBack={() => setScreen("home")} />;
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
