import Link from "next/link";
import GenreList from "@/components/GenreList";
import { ContinueReading } from "@/components/ReadingProgress";
import StoryGrid from "@/components/StoryGrid";
import {
  getAuthorsWithStories,
  getNewestStories,
  getPopularStories,
  getStoriesByAuthor,
} from "@/lib/data";

// Home page: explains the platform and shows sample content from data.json.
export default function Home() {
  const popular = getPopularStories(4);
  // Skip the popular stories so the same story isn't shown twice.
  const newest = getNewestStories(
    4,
    popular.map((story) => story.id),
  );
  const authors = getAuthorsWithStories();

  return (
    // gap-14 between sections, gap-4 inside: more space above a heading than below it.
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-14 p-4 pb-16">
      {/* Introduction: what the platform is */}
      <section className="flex flex-col gap-4 pt-8">
        <h1 className="font-serif text-4xl font-bold text-balance sm:text-5xl">
          წაიკითხე და დაწერე ისტორიები ქართულად
        </h1>
        <p className="max-w-prose text-muted">
          WIGNEBI არის ქართული პლატფორმა, სადაც ავტორები თავიანთ ისტორიებს
          თავებად აქვეყნებენ, მკითხველები კი მათ უფასოდ კითხულობენ.
          კითხვისთვის რეგისტრაცია საჭირო არ არის.
        </p>
        <p className="max-w-prose text-muted">
          ისტორიები ქვეყნდება თავ-თავად: „მიმდინარე“ ნიშნავს, რომ ავტორი ჯერ
          წერს და ახალი თავები დაემატება.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link href="/stories" className="btn-primary">
            ისტორიების დათვალიერება
          </Link>
          <Link href="/write" className="btn-secondary">
            დაწერე ისტორია
          </Link>
        </div>
      </section>

      {/* Shows only if this browser has opened a chapter before */}
      <ContinueReading />

      <section id="popular" className="flex flex-col gap-4">
        <h2 className="font-serif text-2xl font-semibold">პოპულარული ისტორიები</h2>
        <StoryGrid stories={popular} variant="shelf" />
      </section>

      <section id="new" className="flex flex-col gap-4">
        <h2 className="font-serif text-2xl font-semibold">ახლახან განახლებული</h2>
        <StoryGrid stories={newest} variant="shelf" />
        <Link href="/stories" className="link self-start">
          ყველა ისტორია →
        </Link>
      </section>

      <section id="genres" className="flex flex-col gap-4">
        <h2 className="font-serif text-2xl font-semibold">ჟანრები</h2>
        <GenreList />
      </section>

      {/* Authors as plain rows (not cards): name, bio and links to their stories */}
      <section id="authors" className="flex flex-col gap-4">
        <h2 className="font-serif text-2xl font-semibold">ავტორები</h2>
        <ul>
          {authors.map((author) => (
            <li
              key={author.id}
              className="flex flex-col gap-1 border-t border-line py-4"
            >
              <p className="font-serif font-semibold">{author.displayName}</p>
              <p className="max-w-prose text-sm text-muted">{author.bio}</p>
              <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                {getStoriesByAuthor(author.id).map((story) => (
                  <li key={story.id}>
                    <Link href={`/stories/${story.id}`} className="link">
                      {story.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      {/* Entry point for writers */}
      <section className="flex flex-col items-start gap-4 rounded-lg border border-line bg-surface p-6">
        <h2 className="font-serif text-2xl font-semibold">დაწერე ისტორია</h2>
        <p className="max-w-prose">
          გაქვს ისტორია, რომლის მოყოლაც გინდა? ავტორების რეგისტრაცია მალე
          გაიხსნება — ნახე, როგორ იმუშავებს წერა.
        </p>
        <Link href="/write" className="btn-secondary">
          როგორ იმუშავებს
        </Link>
      </section>
    </main>
  );
}
