import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "შესვლა — WIGNEBI" };

// /login: placeholder until authentication is built in a later stage.
// It has no form on purpose, so nobody types a password into a page
// that cannot use it yet.
export default function LoginPage() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-8">
      <h1 className="font-serif text-3xl font-bold">შესვლა</h1>
      <p>
        ანგარიში საჭიროა ისტორიების გამოსაქვეყნებლად, მოსაწონებლად,
        კომენტარის დასაწერად და ავტორების გამოსაწერად. კითხვისთვის ანგარიში
        საჭირო არ არის.
      </p>
      <p className="rounded-lg border border-line bg-surface p-4">
        რეგისტრაცია და შესვლა ჯერ მზადდება და მალე დაემატება.
      </p>
      <div>
        <Link href="/stories" className="btn-secondary">
          ← ისტორიების კითხვა
        </Link>
      </div>
    </main>
  );
}
