import Link from "next/link";

// Navigation links shown in the header on every page.
const navLinks = [
  { href: "/", label: "მთავარი" },
  { href: "/stories", label: "ისტორიები" },
  { href: "/genres", label: "ჟანრები" },
  { href: "/write", label: "ავტორობა" },
  { href: "/login", label: "შესვლა" },
];

// The header shown at the top of every page (it is added in app/layout.tsx).
// "WIGNEBI" is a temporary platform name until the final name is chosen.
export default function SiteHeader() {
  return (
    <header className="border-b border-foreground/15">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 p-4">
        <Link href="/" className="text-xl font-bold">
          WIGNEBI
        </Link>
        <nav>
          <ul className="flex flex-wrap gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
