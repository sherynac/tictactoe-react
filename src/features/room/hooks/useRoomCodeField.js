import { useEffect, useRef, useState } from "react";

export default function useRoomCodeField(value, externalRef) {
  const internalRef = useRef(null);
  const inputRef = externalRef ?? internalRef;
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
  return { inputRef, copied, copyCode };
}
