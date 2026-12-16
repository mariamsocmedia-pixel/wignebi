import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "შესვლა — WIGNEBI" };

// /login: placeholder until authentication is built in a later stage.
// It has no form on purpose, so nobody types a password into a page
// that cannot use it yet.
export default function LoginPage() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-4 p-4">
      <h1 className="text-2xl font-bold">შესვლა</h1>
      <p>
        ანგარიში საჭიროა ისტორიების გამოსაქვეყნებლად, მოსაწონებლად,
        კომენტარის დასაწერად და ავტორების გამოსაწერად. კითხვისთვის ანგარიში
        საჭირო არ არის.
      </p>
      <p className="rounded border border-foreground/15 p-3">
        რეგისტრაცია და შესვლა ჯერ მზადდება და მალე დაემატება.
      </p>
      <Link href="/stories" className="underline">
        ← ისტორიების კითხვა
      </Link>
    </main>
  );
}
