export default function TurnIndicator({ text }) {
  return (
    <p className="game-turn" role="status" aria-live="polite">
      {text}
    </p>
  );
}
