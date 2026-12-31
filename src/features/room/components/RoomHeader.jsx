import BackButton from "../../../components/navigation/BackButton";

export default function RoomHeader({ title, onBack, backDisabled }) {
  return (
    <header className="lobby-header">
      <BackButton
        className="lobby-back"
        onBack={onBack}
        disabled={backDisabled}
      />
      <div className="lobby-title-wrap">
        <h1 className="lobby-title">
          <span className="lobby-title-word lobby-title-first">{title}</span>
          <span className="lobby-title-word lobby-title-room">Room</span>
        </h1>
      </div>
    </header>
  );
}
