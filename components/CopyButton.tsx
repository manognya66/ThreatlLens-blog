"use client";
import { useRef, useState } from "react";
import { Clipboard, Check } from "lucide-react";
export function CopyButton({
  value,
  url = false,
}: {
  value?: string;
  url?: boolean;
}) {
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  async function copy() {
    try {
      await navigator.clipboard.writeText(
        url ? window.location.href : value || "",
      );
      setStatus("Copied");
    } catch {
      setStatus("Copy unavailable");
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(""), 2200);
  }
  return (
    <button type="button" className="copy" onClick={copy}>
      {status === "Copied" ? <Check size={15} /> : <Clipboard size={15} />}
      <span aria-live="polite">{status || (url ? "Copy link" : "Copy")}</span>
    </button>
  );
}
