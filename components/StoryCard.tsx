import Link from "next/link";
import StoryCover from "@/components/StoryCover";
import {
  countPublishedChapters,
  formatNumber,
  getAuthor,
  getGenre,
  statusLabels,
  type Story,
} from "@/lib/data";

// One story shown as a card. The whole card opens the story page:
// the title link is stretched over the card ("after:absolute after:inset-0").
// There is no box around the card: the cover is the visual.
// "shelf" is the short version for home page shelves (no description, no numbers).
export default function StoryCard({
  story,
  variant = "full",
  headingLevel = "h3",
}: {
  story: Story;
  variant?: "shelf" | "full";
  headingLevel?: "h2" | "h3";
}) {
  const genre = getGenre(story.genreId);
  const Heading = headingLevel;
  const coverProps = {
    title: story.title,
    genreName: genre?.name,
    genreSlug: genre?.slug,
    mature: story.rating === "mature",
  };

  return (
    // Mobile: small cover on the left, text on the right. From "sm" up: cover on top.
    <article className="group relative flex w-full gap-4 sm:flex-col sm:gap-3">
      {/* The cover lifts a little on hover (turned off for "reduce motion" users). */}
      <div className="w-20 shrink-0 transition-transform duration-150 ease-out group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 sm:w-full">
        {/* Two cover sizes; only the one that fits the screen is shown. */}
        <div className="sm:hidden">
          <StoryCover {...coverProps} size="sm" />
        </div>
        <div className="hidden sm:block">
          <StoryCover {...coverProps} size="md" />
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-1">
        <Heading className="font-serif font-semibold leading-snug">
          <Link
            href={`/stories/${story.id}`}
            className="group-hover:underline after:absolute after:inset-0 after:rounded-md focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-accent"
          >
            {story.title}
          </Link>
        </Heading>
        <p className="text-sm text-muted">
          {getAuthor(story.authorId)?.displayName}
          {" · "}
          {genre?.name} · {statusLabels[story.status]} ·{" "}
          {countPublishedChapters(story.id)} თავი
        </p>
        {variant === "full" && (
          <>
            <p className="line-clamp-3 text-sm">{story.description}</p>
            <p className="text-sm text-muted tabular-nums">
              {formatNumber(story.views)} ნახვა · {formatNumber(story.likes)} მოწონება
            </p>
          </>
        )}
      </div>
    </article>
  );
}
