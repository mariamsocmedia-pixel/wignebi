import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "ავტორობა — WIGNEBI" };

// /write: the entry point for people who want to publish stories.
// Writing needs an account, and accounts are built in a later stage,
// so for now this page explains how authorship will work.
export default function WritePage() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-4 p-4">
      <h1 className="text-2xl font-bold">გახდი ავტორი</h1>
      <p>
        WIGNEBI-ზე ნებისმიერს შეუძლია საკუთარი ისტორიის გამოქვეყნება.
        ისტორიის დასაწერად საჭიროა რეგისტრაცია ან შესვლა.
      </p>

      <h2 className="text-xl font-semibold">როგორ მუშაობს</h2>
      <ol className="list-decimal space-y-1 pl-6">
        <li>დარეგისტრირდი ან შედი ანგარიშზე.</li>
        <li>შექმენი ისტორია: სათაური, აღწერა, ჟანრი და თეგები.</li>
        <li>დაწერე პირველი თავი და შეინახე მონახაზად.</li>
        <li>როცა მზად იქნები, გამოაქვეყნე — მკითხველები მას მაშინვე ნახავენ.</li>
      </ol>

      <p className="rounded border border-foreground/15 p-3">
        რეგისტრაცია და ისტორიების წერა მალე დაემატება. მანამდე შეგიძლია
        წაიკითხო სხვა ავტორების ისტორიები.
      </p>

      <div className="flex flex-wrap gap-4">
        <Link href="/login" className="underline">
          შესვლა
        </Link>
        <Link href="/stories" className="underline">
          ისტორიების კითხვა
        </Link>
      </div>
    </main>
  );
}
