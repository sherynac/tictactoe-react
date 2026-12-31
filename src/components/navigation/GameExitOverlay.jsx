import ActionModal from "../action/ActionModal";

export default function GameExitOverlay({ onCancel, onLeave, busy, error }) {
  return (
    <ActionModal
      title="Forfeit game?"
      onDismiss={busy ? undefined : onCancel}
      actions={[
        { label: "Cancel", onClick: onCancel, disabled: busy },
        {
          label: busy ? "Ending…" : "Forfeit",
          onClick: onLeave,
          primary: true,
          disabled: busy,
        },
      ]}
    >
      Your opponent will win the game.
      {error && (
        <p className="lobby-error" role="alert">
          {error}
        </p>
      )}
    </ActionModal>
  );
}
