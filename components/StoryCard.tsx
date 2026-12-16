import Link from "next/link";
import StoryCover from "@/components/StoryCover";
import {
  countPublishedChapters,
  formatNumber,
  getAuthor,
  getGenre,
  getPublishedChapters,
  statusLabels,
  type Story,
} from "@/lib/data";

// One story shown as a card. The whole card opens the story page:
// the title link is stretched over the card ("after:absolute after:inset-0").
// The "კითხვის დაწყება" link sits above it and opens chapter 1 directly.
export default function StoryCard({ story }: { story: Story }) {
  const genre = getGenre(story.genreId);
  const firstChapter = getPublishedChapters(story.id)[0];

  return (
    <article className="relative flex w-full flex-col gap-2 rounded-lg border border-foreground/15 p-3">
      <StoryCover title={story.title} genreName={genre?.name} />
      <h3 className="font-semibold">
        <Link href={`/stories/${story.id}`} className="after:absolute after:inset-0">
          {story.title}
        </Link>
      </h3>
      <p className="text-sm">{getAuthor(story.authorId)?.displayName}</p>
      <p className="text-sm">
        {genre?.name} · {statusLabels[story.status]} · თავები:{" "}
        {countPublishedChapters(story.id)}
        {story.rating === "mature" && " · 18+"}
      </p>
      <p className="flex-1 text-sm">{story.description}</p>
      <p className="text-sm">
        {formatNumber(story.views)} ნახვა · {formatNumber(story.likes)} მოწონება
      </p>
      {firstChapter && (
        <Link
          href={`/stories/${story.id}/chapters/${firstChapter.order}`}
          className="relative z-10 text-sm underline"
        >
          კითხვის დაწყება
        </Link>
      )}
    </article>
  );
}
