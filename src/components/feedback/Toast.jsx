import spectateIcon from "../../assets/img/spectate-toast.png";
import linkIcon from "../../assets/img/link-toast.png";
import leftIcon from "../../assets/img/left-toast.png";
import errorIcon from "../../assets/img/error-toast.png";

const icons = {
  spectate: spectateIcon,
  success: linkIcon,
  left: leftIcon,
  error: errorIcon,
};

export default function Toast({ message, variant = "error" }) {
  if (!message) return null;
  function show(node) {
    if (node && !node.matches(":popover-open")) node.showPopover();
  }
  return (
    <div
      ref={show}
      popover="manual"
      className={`game-toast game-toast--${variant}`}
      role="status"
      aria-live="polite"
    >
      <img className="game-toast-icon" src={icons[variant]} alt="" />
      <span>{message}</span>
    </div>
  );
}
