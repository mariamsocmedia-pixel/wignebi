import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getAuthor,
  getGenre,
  getPublishedChapter,
  getPublishedChapters,
  getPublishedStories,
  getPublishedStory,
  getStoriesByGenre,
} from "@/lib/data";
import StoryCover from "@/components/StoryCover";
import { SaveProgress } from "@/components/ReadingProgress";
import ReaderKeys from "@/components/ReaderKeys";
import MatureGate from "@/components/MatureGate";

// /stories/s1/chapters/2: reads one chapter of a story.

// Reads the story and chapter from the address at the top of the page,
// so it opts out of Next.js "instant navigation" checks.
export const instant = false;

// Every published chapter of every published story, built ahead of time.
export function generateStaticParams() {
  return getPublishedStories().flatMap((story) =>
    getPublishedChapters(story.id).map((chapter) => ({
      id: story.id,
      number: String(chapter.order),
    }))
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/stories/[id]/chapters/[number]">): Promise<Metadata> {
  const { id, number } = await params;
  const story = getPublishedStory(id);
  const chapter = getPublishedChapter(id, Number(number));
  return {
    title: story && chapter ? `${chapter.title} — ${story.title}` : "WIGNEBI",
  };
}

export default async function ChapterPage({
  params,
}: PageProps<"/stories/[id]/chapters/[number]">) {
  const { id, number } = await params;
  const story = getPublishedStory(id);
  const chapter = getPublishedChapter(id, Number(number));

  if (!story || !chapter) {
    notFound();
  }

  // Previous and next chapters, for the navigation at the top and bottom.
  const chapters = getPublishedChapters(story.id);
  const index = chapters.findIndex((c) => c.id === chapter.id);
  const previous = chapters[index - 1];
  const next = chapters[index + 1];
  const storyHref = `/stories/${story.id}`;
  const prevHref = previous && `${storyHref}/chapters/${previous.order}`;
  const nextHref = next && `${storyHref}/chapters/${next.order}`;

  // In data.json, paragraphs are separated by an empty line ("\n\n").
  const paragraphs = chapter.content.split("\n\n");

  // Only needed for the "end of story so far" block after the last chapter.
  const author = getAuthor(story.authorId);
  const genre = getGenre(story.genreId);
  const moreInGenre = getStoriesByGenre(story.genreId)
    .filter((s) => s.id !== story.id)
    .slice(0, 2);

  const body = (
    <div className="flex max-w-[65ch] flex-col gap-5 font-serif text-[1.1875rem] leading-[1.75]">
      {paragraphs.map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
    </div>
  );

  return (
    <main className="mx-auto w-full max-w-[46rem] px-4 pt-8 pb-16 sm:pt-12 sm:pb-24">
      {/* Saves this chapter as "last read" for the home page. */}
      <SaveProgress
        storyId={story.id}
        storyTitle={story.title}
        chapterOrder={chapter.order}
        chapterTitle={chapter.title}
      />
      <ReaderKeys prevHref={prevHref} nextHref={nextHref} />

      {/* Compact reader header: back to the story + chapter jump + prev/next. */}
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm text-muted">
        <Link href={storyHref} className="link truncate">
          ← {story.title}
        </Link>
        <nav aria-label="თავებს შორის ნავიგაცია (ზედა)" className="flex items-center gap-3">
          {prevHref && (
            <Link href={prevHref} className="link inline-flex min-h-11 min-w-11 items-center justify-center" aria-label="წინა თავი">
              ←
            </Link>
          )}
          {/* <details> is a built-in HTML dropdown: no JavaScript needed. */}
          <details className="relative">
            <summary className="cursor-pointer select-none">
              თავი {chapter.order} / {chapters.length}
            </summary>
            <ul className="absolute right-0 z-10 mt-2 max-h-80 w-64 overflow-y-auto rounded-lg border border-line bg-surface p-1 shadow-lg">
              {chapters.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`${storyHref}/chapters/${c.order}`}
                    aria-current={c.id === chapter.id ? "page" : undefined}
                    className="block rounded px-3 py-2 text-foreground hover:bg-background aria-[current=page]:font-semibold aria-[current=page]:text-accent"
                  >
                    {c.order}. {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
          {nextHref && (
            <Link href={nextHref} className="link inline-flex min-h-11 min-w-11 items-center justify-center" aria-label="შემდეგი თავი">
              →
            </Link>
          )}
        </nav>
      </header>

      <article className="mt-10 sm:mt-14">
        <p className="text-sm text-muted">თავი {chapter.order}</p>
        <h1 className="mt-1 mb-10 font-serif text-[1.75rem] font-semibold leading-tight sm:text-[2rem]">
          {chapter.title}
        </h1>
        {story.rating === "mature" ? <MatureGate>{body}</MatureGate> : body}
      </article>

      {/* Bigger prev/next buttons after reading. */}
      <nav
        aria-label="თავებს შორის ნავიგაცია (ქვედა)"
        className="mt-14 flex justify-between gap-4 border-t border-line pt-6"
      >
        {prevHref ? (
          <Link href={prevHref} className="btn-secondary">
            ← წინა თავი
          </Link>
        ) : (
          <span />
        )}
        {nextHref && (
          <Link href={nextHref} className="btn-secondary">
            შემდეგი თავი →
          </Link>
        )}
      </nav>

      {/* Last published chapter: tell the reader what happens now. */}
      {!next && (
        <section className="mt-10 flex flex-col gap-4 rounded-lg border border-line bg-surface p-6">
          {story.status === "ongoing" ? (
            <>
              <h2 className="font-serif text-xl font-semibold">გაგრძელება მალე</h2>
              <p className="text-muted">
                ავტორი ჯერ წერს ამ ისტორიას. ახალი თავები აქ გამოჩნდება.
              </p>
            </>
          ) : (
            <h2 className="font-serif text-xl font-semibold">დასასრული</h2>
          )}
          {author && <p className="text-sm text-muted">ავტორი: {author.displayName}</p>}
          <Link href={storyHref} className="link self-start">
            ისტორიის გვერდი
          </Link>

          {moreInGenre.length > 0 && (
            <div className="mt-2">
              <p className="text-sm text-muted">მსგავსი ისტორიები</p>
              <ul className="mt-3 flex gap-4">
                {moreInGenre.map((s) => (
                  <li key={s.id}>
                    <Link href={`/stories/${s.id}`} className="flex items-center gap-3">
                      <span className="w-12 shrink-0">
                        <StoryCover
                          title={s.title}
                          genreName={genre?.name}
                          genreSlug={genre?.slug}
                          mature={s.rating === "mature"}
                          size="sm"
                        />
                      </span>
                      <span className="link font-serif">{s.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}
    </main>
  );
}
