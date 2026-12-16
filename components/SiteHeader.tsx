import { Suspense } from "react";
import Link from "next/link";
import NavLinks, { NavList } from "@/components/NavLinks";

// The header shown at the top of every page (it is added in app/layout.tsx).
// "WIGNEBI" is a temporary platform name until the final name is chosen.
// The wordmark shows it in Georgian letters: "წიგნები" (WIGNEBI, "books").
export default function SiteHeader() {
  return (
    <header className="border-b border-line bg-background">
      <div className="mx-auto flex max-w-5xl flex-col gap-1 px-4 pt-3 sm:flex-row sm:items-center sm:justify-between sm:py-2">
        <Link href="/" className="font-serif text-2xl font-bold">
          წიგნები
        </Link>
        <nav aria-label="მთავარი ნავიგაცია">
          {/* While Next.js cannot know the current address yet (some pages are
              built ahead of time), it shows the links with none marked active. */}
          <Suspense fallback={<NavList pathname="" />}>
            <NavLinks />
          </Suspense>
        </nav>
      </div>
    </header>
  );
}
