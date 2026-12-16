import Link from "next/link";

// Shown for any address that doesn't exist (and for draft stories).
export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-4 p-4">
      <h1 className="text-2xl font-bold">გვერდი ვერ მოიძებნა</h1>
      <p>ეს გვერდი არ არსებობს ან წაშლილია.</p>
      <Link href="/" className="underline">
        ← მთავარ გვერდზე დაბრუნება
      </Link>
    </main>
  );
}
