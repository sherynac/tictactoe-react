import ActionModal from "../action/ActionModal";

export default function GameExitOverlay({ onCancel, onLeave }) {
  return (
    <ActionModal title="Leaving early?" onDismiss={onCancel}
      actions={[{ label: "Cancel", onClick: onCancel }, { label: "Leave", onClick: onLeave, primary: true }]}>
      Leaving will lose all match progress.
    </ActionModal>
  );
}
