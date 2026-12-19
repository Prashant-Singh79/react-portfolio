import { useCallback, useRef, useState } from "react";

export function useCopy(text) {
  const [copied, setCopied] = useState(false);
  const timer = useRef();
  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      window.location.href = `mailto:${text}`;
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  }, [text]);
  return [copied, copy];
}
