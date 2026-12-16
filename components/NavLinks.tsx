"use client";

// "use client" means this component also runs in the browser.
// It needs that because usePathname reads the address of the current page.
import Link from "next/link";
import { usePathname } from "next/navigation";

// Navigation links shown in the header on every page.
const navLinks = [
  { href: "/stories", label: "ისტორიები" },
  { href: "/genres", label: "ჟანრები" },
  { href: "/write", label: "დაწერე ისტორია" },
  { href: "/login", label: "შესვლა" },
];

// The list of links. "pathname" is the current address, e.g. "/stories/s1".
// A link counts as active on its own page and on the pages below it.
export function NavList({ pathname }: { pathname: string }) {
  return (
    // On phones the links stay in one row that scrolls sideways;
    // from the "sm" screen size up they simply sit in a row.
    <ul className="-mx-4 flex gap-1 overflow-x-auto whitespace-nowrap px-2 text-sm [scrollbar-width:none] sm:mx-0 sm:overflow-visible sm:px-0 sm:text-base">
      {navLinks.map((link) => {
        const active =
          pathname === link.href || pathname.startsWith(`${link.href}/`);
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              // Tells screen readers "this is the page you are on".
              aria-current={active ? "page" : undefined}
              className={`flex min-h-11 items-center px-2 ${
                active
                  ? "text-foreground underline decoration-accent decoration-2 underline-offset-8"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

// The header uses this one: it finds the current address and passes it on.
export default function NavLinks() {
  return <NavList pathname={usePathname()} />;
}
