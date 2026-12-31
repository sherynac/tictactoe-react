import { useEffect, useRef } from "react";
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
  const ref = useRef(null);
  const visible = !!message;
  useEffect(() => {
    if (visible) ref.current?.showPopover();
  }, [visible]);
  if (!visible) return null;
  return (
    <div
      ref={ref}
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
