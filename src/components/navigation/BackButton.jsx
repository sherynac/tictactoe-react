import backIcon from "../../assets/img/back-icon.png";

export default function BackButton({ onBack, className = "title-back" }) {
  return (
    <button
      type="button"
      className={className}
      aria-label="Back to menu"
      onClick={onBack}
    >
      <img className="title-back-icon" src={backIcon} alt="" />
    </button>
  );
}
