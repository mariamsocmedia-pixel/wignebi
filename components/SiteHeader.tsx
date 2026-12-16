import Link from "next/link";

// The header shown at the top of every page (it is added in app/layout.tsx).
// Navigation only links to pages that already exist; more links are added
// as new pages are built in later steps.
export default function SiteHeader() {
  return (
    <header className="border-b border-foreground/15">
      <div className="mx-auto flex max-w-4xl items-center justify-between p-4">
        <Link href="/" className="text-xl font-bold">
          WIGNEBI
        </Link>
        <nav>
          <ul className="flex gap-4">
            <li>
              <Link href="/">მთავარი</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
