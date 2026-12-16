import StoryCard from "@/components/StoryCard";
import { getPublishedStories } from "@/lib/data";

// Home page: shows every published story from data.json as a card.
export default function Home() {
  const stories = getPublishedStories();

  return (
    <main className="mx-auto w-full max-w-4xl p-4">
      <h1 className="mb-4 text-2xl font-bold">ისტორიები</h1>

      <ul className="grid gap-4 sm:grid-cols-2">
        {stories.map((story) => (
          <li key={story.id} className="flex">
            <StoryCard story={story} />
          </li>
        ))}
      </ul>
    </main>
  );
}
