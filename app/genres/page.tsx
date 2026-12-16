import type { Metadata } from "next";
import GenreList from "@/components/GenreList";

export const metadata: Metadata = { title: "ჟანრები — WIGNEBI" };

// /genres: links to every genre page.
export default function GenresPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-4 py-8">
      <h1 className="font-serif text-3xl font-bold">ჟანრები</h1>
      <p className="text-muted">აირჩიე ჟანრი და ნახე მისი ისტორიები.</p>
      <GenreList />
    </main>
  );
}
