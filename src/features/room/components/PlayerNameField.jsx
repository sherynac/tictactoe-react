export default function PlayerNameField({ value, onChange, readOnly = false }) {
  return (
    <>
      <label className="lobby-label" htmlFor="lobby-name">Tusok Name:</label>
      <input className="lobby-input" id="lobby-name" value={value} onChange={onChange}
        readOnly={readOnly} required={!readOnly} pattern={readOnly ? undefined : ".*\\S.*"}
        maxLength={15} placeholder="Enter Player Name" autoComplete="off" />
    </>
  );
}
