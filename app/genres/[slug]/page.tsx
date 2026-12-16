import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import StoryGrid from "@/components/StoryGrid";
import { getGenreBySlug, getGenres, getStoriesByGenre } from "@/lib/data";

// /genres/fantasy, /genres/romance, ...: the stories of one genre.

// Reads the genre from the address at the top of the page, so it opts out
// of Next.js "instant navigation" checks.
export const instant = false;

export function generateStaticParams() {
  return getGenres().map((genre) => ({ slug: genre.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/genres/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const genre = getGenreBySlug(slug);
  return { title: genre ? `${genre.name} — WIGNEBI` : "WIGNEBI" };
}

export default async function GenrePage({ params }: PageProps<"/genres/[slug]">) {
  const { slug } = await params;
  const genre = getGenreBySlug(slug);

  if (!genre) {
    notFound();
  }

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8">
      <Link href="/genres" className="link self-start">
        ← ყველა ჟანრი
      </Link>
      <h1 className="font-serif text-3xl font-bold">{genre.name}</h1>
      <StoryGrid
        stories={getStoriesByGenre(genre.id)}
        variant="full"
        headingLevel="h2"
        emptyText="ამ ჟანრში ჯერ ისტორიები არ არის."
        emptyAction={
          <Link href="/genres" className="link">
            სხვა ჟანრების ნახვა
          </Link>
        }
      />
    </main>
  );
}
