import Link from "next/link";

// Shown for any address that doesn't exist (and for draft stories).
export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-8">
      <h1 className="font-serif text-3xl font-bold">გვერდი ვერ მოიძებნა</h1>
      <p>
        ეს გვერდი არ არსებობს ან ჯერ არ გამოქვეყნებულა. შეამოწმე მისამართი ან
        აირჩიე ისტორია.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link href="/stories" className="btn-primary">
          ისტორიების დათვალიერება
        </Link>
        <Link href="/" className="btn-secondary">
          მთავარი გვერდი
        </Link>
      </div>
    </main>
  );
}
