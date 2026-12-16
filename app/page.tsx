import Link from "next/link";
import GenreList from "@/components/GenreList";
import StoryGrid from "@/components/StoryGrid";
import {
  getAuthorsWithStories,
  getNewestStories,
  getPopularStories,
} from "@/lib/data";

// Home page: explains the platform and shows sample content from data.json.
export default function Home() {
  const popular = getPopularStories(4);
  const newest = getNewestStories(4);
  const authors = getAuthorsWithStories();

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 p-4">
      {/* Introduction: what the platform is */}
      <section className="flex flex-col gap-3 pt-4">
        <h1 className="text-3xl font-bold">წაიკითხე და დაწერე ისტორიები ქართულად</h1>
        <p>
          WIGNEBI არის ქართული პლატფორმა, სადაც ავტორები თავიანთ ისტორიებს
          თავებად აქვეყნებენ, მკითხველები კი მათ უფასოდ კითხულობენ.
          კითხვისთვის რეგისტრაცია საჭირო არ არის.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link href="/stories" className="underline">
            ისტორიების დათვალიერება
          </Link>
          <Link href="/write" className="underline">
            დაწერე შენი ისტორია
          </Link>
        </div>
      </section>

      <section id="popular" className="flex flex-col gap-3">
        <h2 className="text-2xl font-bold">პოპულარული ისტორიები</h2>
        <StoryGrid stories={popular} />
      </section>

      <section id="new" className="flex flex-col gap-3">
        <h2 className="text-2xl font-bold">ახალი ისტორიები</h2>
        <StoryGrid stories={newest} />
        <Link href="/stories" className="underline">
          ყველა ისტორია →
        </Link>
      </section>

      <section id="genres" className="flex flex-col gap-3">
        <h2 className="text-2xl font-bold">ჟანრები</h2>
        <GenreList />
      </section>

      <section id="authors" className="flex flex-col gap-3">
        <h2 className="text-2xl font-bold">ავტორები</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {authors.map((author) => (
            <li key={author.id} className="rounded-lg border border-foreground/15 p-3">
              <p className="font-semibold">{author.displayName}</p>
              <p className="text-sm">{author.bio}</p>
              <p className="text-sm">ისტორიები: {author.storyCount}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Entry point for writers */}
      <section className="flex flex-col gap-3 rounded-lg border border-foreground/15 p-4">
        <h2 className="text-2xl font-bold">გახდი ავტორი</h2>
        <p>
          გაქვს ისტორია, რომლის მოყოლაც გინდა? დარეგისტრირდი, დაწერე თავები და
          გაუზიარე ისინი მკითხველებს.
        </p>
        <Link href="/write" className="underline">
          დაიწყე წერა
        </Link>
      </section>
    </main>
  );
}
