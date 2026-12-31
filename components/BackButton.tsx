"use client";
// Round glass back button on the left rail. Goes back to wherever the visitor
// came from (Home planets or the Projects grid). If they landed here directly
// from a shared link, it falls back to /projects. Esc does the same.
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function BackButton({ fallback = "/projects" }: { fallback?: string }) {
  const router = useRouter();
  const goBack = () => {
    const cameFromSite = typeof document !== "undefined" && document.referrer.startsWith(window.location.origin);
    if (cameFromSite && window.history.length > 1) router.back();
    else router.push(fallback);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") goBack();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <button className="back-rail" onClick={goBack} aria-label="Go back">
      <span className="back-rail__circle" aria-hidden>←</span>
      <span className="label-s">Back</span>
    </button>
  );
}
