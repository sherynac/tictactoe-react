import backIcon from "./assets/img/back-icon.png";
import { useState } from "react";
import HomeScreen from "./features/home/HomeScreen";

const titles = { create: "Create Room", join: "Join Room", history: "Game History" };

function App() {
  const [screen, setScreen] = useState("home");

  if (screen === "home") {
    return (
      <HomeScreen
        onCreate={() => setScreen("create")}
        onJoin={() => setScreen("join")}
        onHistory={() => setScreen("history")}
      />
    );
  }

  return (
    <main className="home">
      <section className="instructions">
        <div className="instructions-card">
          <div className="instructions-header">
            <button type="button" className="instructions-back" aria-label="Back to menu" onClick={() => setScreen("home")}>
              <img className="instructions-back-icon" src={backIcon} alt="" />
            </button>
            <h1>{titles[screen]}</h1>
          </div>
          <p>{screen === "history" ? "No game history yet." : "Room connections are not available in this local preview."}</p>
        </div>
      </section>
    </main>
  );
}

export default App;

