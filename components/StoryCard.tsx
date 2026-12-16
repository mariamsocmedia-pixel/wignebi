import Link from "next/link";
import {
  countPublishedChapters,
  getAuthor,
  getGenre,
  statusLabels,
  type Story,
} from "@/lib/data";

// One story shown as a card on the home page.
// Styling is only a neutral border and spacing; the real design comes later.
export default function StoryCard({ story }: { story: Story }) {
  return (
    <article className="flex w-full flex-col gap-2 rounded-lg border border-foreground/15 p-4">
      <h2 className="text-lg font-semibold">{story.title}</h2>
      <p>ავტორი: {getAuthor(story.authorId)?.displayName}</p>
      <p>
        {getGenre(story.genreId)?.name} · {statusLabels[story.status]} ·
        თავები: {countPublishedChapters(story.id)}
        {story.rating === "mature" && " · 18+"}
      </p>
      <p className="flex-1">{story.description}</p>
      <Link href={`/stories/${story.id}`} className="underline">
        კითხვის დაწყება
      </Link>
    </article>
  );
}
