import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getPublishedChapter,
  getPublishedChapters,
  getPublishedStories,
  getPublishedStory,
} from "@/lib/data";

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

  // Previous and next chapters, for the navigation at the bottom.
  const chapters = getPublishedChapters(story.id);
  const index = chapters.findIndex((c) => c.id === chapter.id);
  const previous = chapters[index - 1];
  const next = chapters[index + 1];

  // In data.json, paragraphs are separated by an empty line ("\n\n").
  const paragraphs = chapter.content.split("\n\n");

  return (
    <main className="mx-auto w-full max-w-2xl p-4">
      <Link href={`/stories/${story.id}`} className="underline">
        ← {story.title}
      </Link>

      <article className="mt-4 flex flex-col gap-4">
        <p className="text-sm">
          თავი {chapter.order} / {chapters.length}
        </p>
        <h1 className="text-2xl font-bold">{chapter.title}</h1>
        {paragraphs.map((paragraph, i) => (
          <p key={i} className="leading-relaxed">
            {paragraph}
          </p>
        ))}
      </article>

      <nav className="mt-8 flex justify-between gap-4 border-t border-foreground/15 pt-4">
        {previous ? (
          <Link href={`/stories/${story.id}/chapters/${previous.order}`} className="underline">
            ← წინა თავი
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/stories/${story.id}/chapters/${next.order}`} className="underline">
            შემდეგი თავი →
          </Link>
        ) : (
          <Link href={`/stories/${story.id}`} className="underline">
            თავების სია
          </Link>
        )}
      </nav>
    </main>
  );
}
