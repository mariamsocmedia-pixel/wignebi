"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

// Keyboard shortcuts for the chapter reader:
// ← goes to the previous chapter, → goes to the next one.
// Renders nothing; it only listens for key presses.
export default function ReaderKeys({
  prevHref,
  nextHref,
}: {
  prevHref?: string;
  nextHref?: string;
}) {
  const router = useRouter();

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      // Leave shortcuts like Alt+← (browser "back") and Ctrl+→ alone.
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      // Don't steal arrow keys while the reader is typing in a form field.
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;

      if (event.key === "ArrowLeft" && prevHref) router.push(prevHref);
      if (event.key === "ArrowRight" && nextHref) router.push(nextHref);
    }

    window.addEventListener("keydown", onKeyDown);
    // Clean up when leaving the page, so old listeners don't pile up.
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [router, prevHref, nextHref]);

  return null;
}
