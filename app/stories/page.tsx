import Link from "next/link";
import type { Metadata } from "next";
import StoryGrid from "@/components/StoryGrid";
import { getSortedStories, storySorts, type StorySort } from "@/lib/data";

export const metadata: Metadata = { title: "ისტორიები — WIGNEBI" };

// This page reads the sort choice from the address (?sort=popular),
// so it opts out of Next.js "instant navigation" checks.
export const instant = false;

// /stories: every published story. The tabs change the order:
// /stories?sort=new (default), ?sort=popular, ?sort=completed.
export default async function StoriesPage({
  searchParams,
}: PageProps<"/stories">) {
  // searchParams is a Promise in this Next.js version, so we "await" it.
  const { sort: sortParam } = await searchParams;
  // Anything unknown (or no ?sort at all) falls back to "new".
  const sort: StorySort =
    typeof sortParam === "string" && sortParam in storySorts
      ? (sortParam as StorySort)
      : "new";
  const stories = getSortedStories(sort);

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8">
      <h1 className="font-serif text-3xl font-bold">
        ყველა ისტორია{" "}
        <span className="text-muted font-normal">({stories.length})</span>
      </h1>

      <nav aria-label="დალაგება">
        <ul className="flex flex-wrap gap-2">
          {(Object.keys(storySorts) as StorySort[]).map((key) => (
            <li key={key}>
              <Link
                href={`/stories?sort=${key}`}
                aria-current={key === sort ? "page" : undefined}
                className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm ${
                  key === sort
                    ? "border-foreground bg-foreground text-background"
                    : "border-line bg-surface text-muted hover:text-foreground"
                }`}
              >
                {storySorts[key]}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <StoryGrid
        stories={stories}
        variant="full"
        headingLevel="h2"
        emptyText={
          sort === "completed"
            ? "დასრულებული ისტორიები ჯერ არ არის."
            : "ისტორიები ჯერ არ არის."
        }
      />
    </main>
  );
}
