import BackButton from "../../../components/navigation/BackButton";

export default function HistoryHeader({
  title = { first: "Game", second: "History" },
  onBack,
  backLabel = "Back to menu",
}) {
  return (
    <header className="history-header">
      <BackButton className="history-back" onBack={onBack} label={backLabel} />
      <h1 className="history-title">
        <span className="history-title-first">{title.first}</span>
        <span className="history-title-second">{title.second}</span>
      </h1>
    </header>
  );
}
