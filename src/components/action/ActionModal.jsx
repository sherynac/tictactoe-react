import { useEffect, useRef } from "react";

export default function ActionModal({
  title,
  children,
  variant = "default",
  onDismiss,
  actions = [],
}) {
  const dialogRef = useRef(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={dialogRef}
      className={`modal modal--${variant}`}
      aria-labelledby="action-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onDismiss?.();
      }}
    >
      <h2 className="modal-title" id="action-modal-title">
        {title}
      </h2>
      <div className="modal-subtext">{children}</div>
      <div className="modal-actions">
        {actions.map(({ label, onClick, primary, disabled }) => (
          <button
            key={label}
            type="button"
            disabled={disabled}
            className={`modal-btn modal-btn-${primary ? "confirm" : "dismiss"}`}
            onClick={onClick}
          >
            {label}
          </button>
        ))}
      </div>
    </dialog>
  );
}
