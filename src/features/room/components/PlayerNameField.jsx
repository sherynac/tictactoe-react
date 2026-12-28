export default function PlayerNameField({ value, onChange, readOnly = false, placeholder = "Isaw Master" }) {
  return (
    <>
      <label className="lobby-label" htmlFor="lobby-name">Tusok Name:</label>
      <input className="lobby-input" id="lobby-name" value={value} onChange={onChange}
        readOnly={readOnly} maxLength={15} placeholder={placeholder} autoComplete="off" />
    </>
  );
}
