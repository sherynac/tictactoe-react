import BackButton from "./navigation/BackButton";

export default function HistoryHeader({ title, onBack }) {
  return (
    <>
      <div className="history-header">
        <BackButton onBack={onBack} />
        <div className="history-title-wrap">
          <h1 className="history-title">
            <span className="history-title-word history-title-first">{title.first}</span>{" "}
            <span className="history-title-word history-title-second">{title.second}</span>
          </h1>
        </div>
      </div>
    </>
  );
}
