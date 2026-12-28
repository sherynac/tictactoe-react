import copyIconAsset from "../../../assets/img/copy-icon.png";
import { useEffect, useRef, useState } from "react";

export default function RoomCodeField({ value, onChange, readOnly = false, error = "" }) {
  const inputRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      inputRef.current?.select();
    }
  }

  return (
    <>
      <label className="lobby-label" htmlFor="lobby-code">Room Code:</label>
      <div className={`lobby-code-wrap${readOnly ? " lobby-code-wrap--copyable" : ""}${copied ? " lobby-code-wrap--copied" : ""}`}>
        <input ref={inputRef} className={`lobby-input${error ? " lobby-input--invalid" : ""}${copied ? " lobby-input--copied" : ""}`}
          id="lobby-code" value={value} onChange={onChange} readOnly={readOnly}
          maxLength={6} placeholder="Enter room code" autoComplete="off" spellCheck={false}
          aria-invalid={error ? true : undefined} aria-describedby={error ? "lobby-error" : undefined} />
        {readOnly && <button className="lobby-copy" type="button" aria-label="Copy room code" onClick={copyCode}>
          <img className="lobby-copy-icon" src={copyIconAsset} alt="" />
        </button>}
      </div>
      {error && <p className="lobby-error" id="lobby-error" role="alert">{error}</p>}
      {copied && <span className="sr-only" role="status">Copied!</span>}
    </>
  );
}
