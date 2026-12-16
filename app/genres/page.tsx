import type { Metadata } from "next";
import GenreList from "@/components/GenreList";

export const metadata: Metadata = { title: "ჟანრები — WIGNEBI" };

// /genres: links to every genre page.
export default function GenresPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-4 p-4">
      <h1 className="text-2xl font-bold">ჟანრები</h1>
      <p>აირჩიე ჟანრი და ნახე მისი ისტორიები.</p>
      <GenreList />
    </main>
  );
}
