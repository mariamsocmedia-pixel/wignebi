import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "დაწერე ისტორია — WIGNEBI" };

// The steps of publishing a story, shown as a numbered list below.
const steps = [
  "დარეგისტრირდი ან შედი ანგარიშზე.",
  "შექმენი ისტორია: სათაური, აღწერა, ჟანრი და თეგები.",
  "დაწერე პირველი თავი და შეინახე მონახაზად.",
  "როცა მზად იქნები, გამოაქვეყნე — მკითხველები მას მაშინვე ნახავენ.",
];

// /write: the entry point for people who want to publish stories.
// Writing needs an account, and accounts are built in a later stage,
// so for now this page explains how authorship will work.
export default function WritePage() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-8">
      <h1 className="font-serif text-3xl font-bold">დაწერე ისტორია</h1>
      <p>
        WIGNEBI-ზე ნებისმიერს შეუძლია საკუთარი ისტორიის გამოქვეყნება.
        ისტორიის დასაწერად საჭიროა რეგისტრაცია ან შესვლა.
      </p>

      <section className="flex flex-col gap-3">
        <h2 className="font-serif text-2xl font-bold">როგორ მუშაობს</h2>
        <ol className="flex flex-col gap-3">
          {steps.map((step, index) => (
            <li key={step} className="flex gap-3">
              {/* Our own number instead of the browser's, so we can style it. */}
              <span className="w-5 shrink-0 text-right font-semibold tabular-nums text-muted">
                {index + 1}.
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>

      <p className="rounded-lg border border-line bg-surface p-4">
        რეგისტრაცია და ისტორიების წერა მალე დაემატება. მანამდე შეგიძლია
        წაიკითხო სხვა ავტორების ისტორიები.
      </p>

      <div className="flex flex-wrap gap-3">
        <Link href="/stories" className="btn-primary">
          ისტორიების კითხვა
        </Link>
        <Link href="/login" className="btn-secondary">
          შესვლა
        </Link>
      </div>
    </main>
  );
}
