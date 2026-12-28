import { useState } from "react";
import Menu from "./components/Menu";
import Instructions from "./components/Instructions";
import "./home.css";


export default function HomeScreen({ onCreate, onJoin, onHistory }) {
  const [showInstructions, setShowInstructions] = useState(false);

  return (
    <main className="home">
      {showInstructions ? (
        <Instructions onBack={() => setShowInstructions(false)} />
      ) : (
        <Menu
          onCreate={onCreate}
          onJoin={onJoin}
          onHistory={onHistory}
          onInstructions={() => setShowInstructions(true)}
        />
      )}
    </main>
  );
}


