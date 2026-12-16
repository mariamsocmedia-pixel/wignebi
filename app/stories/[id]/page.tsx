import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getAuthor,
  getGenre,
  getPublishedChapters,
  getPublishedStories,
  getPublishedStory,
  statusLabels,
} from "@/lib/data";

// The folder name [id] means this one file handles every story address:
// /stories/s1, /stories/s2, ... The part after /stories/ arrives as "id".

// Tells Next.js which story pages exist, so it can build them ahead of time.
export function generateStaticParams() {
  return getPublishedStories().map((story) => ({ id: story.id }));
}

// The browser tab title shows the story's name.
export async function generateMetadata({
  params,
}: PageProps<"/stories/[id]">): Promise<Metadata> {
  const { id } = await params;
  const story = getPublishedStory(id);
  return { title: story ? `${story.title} — WIGNEBI` : "WIGNEBI" };
}

export default async function StoryPage({ params }: PageProps<"/stories/[id]">) {
  const { id } = await params;
  const story = getPublishedStory(id);

  // Unknown id or a draft story: show the "page not found" page.
  if (!story) {
    notFound();
  }

  const chapters = getPublishedChapters(story.id);

  return (
    <main className="mx-auto w-full max-w-4xl p-4">
      <Link href="/" className="underline">
        ← ყველა ისტორია
      </Link>

      <article className="mt-4 flex flex-col gap-2">
        <h1 className="text-2xl font-bold">{story.title}</h1>
        <p>ავტორი: {getAuthor(story.authorId)?.displayName}</p>
        <p>
          ჟანრი: {getGenre(story.genreId)?.name} · {statusLabels[story.status]}
          {story.rating === "mature" && " · 18+"}
        </p>
        <p>{story.tags.map((tag) => `#${tag}`).join(" ")}</p>
        <p>{story.description}</p>
      </article>

      <section className="mt-6">
        <h2 className="mb-2 text-xl font-semibold">
          თავები ({chapters.length})
        </h2>
        <ol className="list-decimal space-y-1 pl-6">
          {chapters.map((chapter) => (
            <li key={chapter.id}>{chapter.title}</li>
          ))}
        </ol>
      </section>
    </main>
  );
}
