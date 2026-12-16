import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import StoryCover from "@/components/StoryCover";
import {
  formatNumber,
  getAuthor,
  getGenre,
  getPublishedChapters,
  getPublishedStories,
  getPublishedStory,
  statusLabels,
} from "@/lib/data";

// The folder name [id] means this one file handles every story address:
// /stories/s1, /stories/s2, ... The part after /stories/ arrives as "id".

// This page reads the story id from the address at the top of the page,
// so it opts out of Next.js "instant navigation" checks.
export const instant = false;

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

  const genre = getGenre(story.genreId);
  const chapters = getPublishedChapters(story.id);
  const mature = story.rating === "mature";

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8">
      <Link href="/stories" className="link">
        ← ყველა ისტორია
      </Link>

      {/* Phones: cover on top, text below. From "sm" up: two columns. */}
      <article className="mt-6 grid gap-6 sm:grid-cols-[12rem_1fr]">
        <div className="w-36 sm:w-48">
          <StoryCover
            title={story.title}
            genreName={genre?.name}
            genreSlug={genre?.slug}
            mature={mature}
            size="md"
          />
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="font-serif text-3xl font-bold">{story.title}</h1>

          {/* One quiet line of facts: author · genre · status · chapters. */}
          <p className="text-muted">
            {getAuthor(story.authorId)?.displayName}
            {genre && (
              <>
                {" · "}
                <Link href={`/genres/${genre.slug}`} className="link">
                  {genre.name}
                </Link>
              </>
            )}
            {" · "}
            {statusLabels[story.status]} · {chapters.length} თავი
          </p>

          {mature && (
            <p className="flex items-center gap-2 text-sm">
              <span className="rounded-full bg-foreground px-2 py-0.5 text-xs font-bold text-background">
                18+
              </span>
              განკუთვნილია 18+ მკითხველისთვის
            </p>
          )}

          {/* tabular-nums: every digit has the same width, so numbers line up. */}
          <p className="text-sm tabular-nums text-muted">
            {formatNumber(story.views)} ნახვა · {formatNumber(story.likes)}{" "}
            მოწონება
          </p>

          {chapters[0] && (
            <div>
              <Link
                href={`/stories/${story.id}/chapters/${chapters[0].order}`}
                className="btn-primary"
              >
                კითხვის დაწყება
              </Link>
            </div>
          )}

          {/* Tags are plain labels for now, not links. */}
          <ul className="flex flex-wrap gap-2">
            {story.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-line px-3 text-sm"
              >
                {tag}
              </li>
            ))}
          </ul>

          <p className="font-serif leading-relaxed">{story.description}</p>

          <p className="text-sm text-muted">
            მოწონება, კომენტარი და ავტორის გამოწერა შესვლის შემდეგ იქნება
            ხელმისაწვდომი.
          </p>
        </div>
      </article>

      <section className="mt-10">
        <h2 className="mb-3 font-serif text-2xl font-bold">თავები</h2>
        <ol className="border-b border-line">
          {chapters.map((chapter) => (
            <li
              key={chapter.id}
              className="flex min-h-11 items-center gap-3 border-t border-line py-2"
            >
              {/* The chapter number, quiet and lined up. */}
              <span className="w-6 text-right tabular-nums text-muted">
                {chapter.order}
              </span>
              <Link
                href={`/stories/${story.id}/chapters/${chapter.order}`}
                className="hover:text-accent hover:underline"
              >
                {chapter.title}
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
