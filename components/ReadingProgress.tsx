"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

// "Continue reading" without an account: the last opened chapter is kept
// in this browser's localStorage.
// shortcut: one browser only; move to the user's account when accounts exist (stage 3).
const KEY = "wignebi:last-read";

type LastRead = {
  storyId: string;
  storyTitle: string;
  chapterOrder: number;
  chapterTitle: string;
};

// Put on the chapter page: remembers this chapter as the last one read.
export function SaveProgress(props: LastRead) {
  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(props));
  }, [props]);
  return null;
}

// Put on the home page: shows a link back to the last chapter, if any.
export function ContinueReading() {
  const [last, setLast] = useState<LastRead | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) setLast(JSON.parse(saved));
    } catch {
      // Broken or blocked storage: just show nothing.
    }
  }, []);

  if (!last) return null;

  return (
    <section
      aria-label="გააგრძელე კითხვა"
      className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-surface p-4"
    >
      <div>
        <p className="text-sm text-muted">გააგრძელე კითხვა</p>
        <p className="font-serif text-lg font-semibold">{last.storyTitle}</p>
        <p className="text-sm text-muted">
          თავი {last.chapterOrder}: {last.chapterTitle}
        </p>
      </div>
      <Link
        href={`/stories/${last.storyId}/chapters/${last.chapterOrder}`}
        className="btn-primary"
      >
        გაგრძელება
      </Link>
    </section>
  );
}
