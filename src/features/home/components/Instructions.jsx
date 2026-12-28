import BackButton from "../../../components/navigation/BackButton";

const RULES = [
  "The goal of the game is to be the first player to get three in a row on a 3x3 grid.",
  "The game is to be played by two (2) players",
  "Once the game starts, player 1 will select one of the squares in the grid to place their tusok-tusok.",
  "Followed by player 2's turn to put down their tusok-tusok.",
  "player 2 can either try to block the first player from creating a row of three or focus on creating their own row of three.",
  "Keep alternating moves until one of the players has placed a row of three symbols or until no one can win.",
  "The first player to draw three of his or her symbols in a row, whether it is horizontal, vertical, or diagonal, will win.",
  "If the game board has no more vacant square and both players fail to place a row of three symbols, then it will be a draw",
];

const TITLE_WORDS = [
  { text: "How", modifier: "how" },
  { text: "To", modifier: "to" },
  { text: "Play", modifier: "play" },
];

export function Instructions({ onBack }) {
  return (
    <div className="instructions">
      <div className="instructions-card">
        <div className="instructions-header">
          <BackButton className="instructions-back" onBack={onBack} />

          <div className="instructions-title-wrap">
            <h1 className="instructions-title" aria-label="How to play">
              {TITLE_WORDS.map(({ text, modifier }) => (
                <span
                  key={modifier}
                  className={`instructions-title-word instructions-title-${modifier}`}
                >
                  {text}
                </span>
              ))}
            </h1>
          </div>
        </div>

        <div className="instructions-rules">
          <ol className="instructions-list">
            {RULES.map((rule) => (
              <li key={rule} className="instructions-item">
                {rule}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}


export default Instructions;



