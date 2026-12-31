import { useEffect, useState } from "react";

export default function ActionModal({
  title,
  children,
  variant = "default",
  onDismiss,
  actions = [],
}) {
  const [dialog, setDialog] = useState(null);
  useEffect(() => {
    if (!dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, [dialog]);
  return (
    <dialog
      ref={setDialog}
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
