export default function PlayerNameField({
  value,
  onChange,
  readOnly = false,
  error = "",
}) {
  return (
    <>
      <label className="lobby-label" htmlFor="lobby-name">
        Tusok Name:
      </label>
      <input
        className={`lobby-input${error ? " lobby-input--invalid" : ""}`}
        id="lobby-name"
        value={value}
        onChange={onChange}
        readOnly={readOnly}
        required={!readOnly}
        pattern={readOnly ? undefined : ".*\\S.*"}
        maxLength={15}
        placeholder="Enter Player Name"
        autoComplete="off"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? "lobby-name-error" : undefined}
      />
      {error && (
        <p className="lobby-error" id="lobby-name-error" role="alert">
          {error}
        </p>
      )}
    </>
  );
}
