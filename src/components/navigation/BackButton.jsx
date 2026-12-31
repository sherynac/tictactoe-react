import backIconAsset from "../../assets/img/back-icon.png";
import backIcon from "../../assets/img/back-icon.png";

export default function BackButton({
  onBack,
  className = "title-back",
  label = "Back to menu",
  text,
  disabled,
}) {
  return (
    <button
      type="button"
      className={className}
      aria-label={label}
      onClick={onBack}
      disabled={disabled}
    >
      <img className="title-back-icon" src={backIcon} alt="" />
      {text && <span>{text}</span>}
    </button>
  );
}
