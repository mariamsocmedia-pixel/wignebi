"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

// Asks once "are you 18+?" before showing a mature story's text.
// The answer is kept in this browser's localStorage, so it is asked only once.
const KEY = "wignebi:mature-ok";

export default function MatureGate({ children }: { children: React.ReactNode }) {
  // "checking": we don't know yet (the server can't read localStorage).
  // Rendering nothing until then avoids flashing the warning to readers who already agreed.
  const [state, setState] = useState<"checking" | "ask" | "ok">("checking");

  useEffect(() => {
    try {
      setState(localStorage.getItem(KEY) === "yes" ? "ok" : "ask");
    } catch {
      // Blocked storage: just ask every time.
      setState("ask");
    }
  }, []);

  function confirm() {
    try {
      localStorage.setItem(KEY, "yes");
    } catch {
      // Can't remember the choice; still let the reader continue this time.
    }
    setState("ok");
  }

  if (state === "checking") return <div className="min-h-64" aria-busy="true" />;
  if (state === "ok") return <>{children}</>;

  return (
    <section className="flex flex-col items-start gap-4 rounded-lg border border-line bg-surface p-6">
      <h2 className="font-serif text-xl font-semibold">18+ შინაარსი</h2>
      <p className="text-muted">
        ეს ისტორია განკუთვნილია 18 წელს გადაცილებული მკითხველისთვის.
      </p>
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={confirm} className="btn-primary">
          მე 18 წლის ვარ, გაგრძელება
        </button>
        <Link href="/stories" className="btn-secondary">
          უკან ისტორიებზე
        </Link>
      </div>
    </section>
  );
}
