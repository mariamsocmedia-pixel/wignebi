import StoryCard from "@/components/StoryCard";
import type { Story } from "@/lib/data";

// A list of story cards, reused on the home, all-stories and genre pages.
export default function StoryGrid({ stories }: { stories: Story[] }) {
  if (stories.length === 0) {
    return <p>ამ კატეგორიაში ჯერ ისტორიები არ არის.</p>;
  }

  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {stories.map((story) => (
        <li key={story.id} className="flex">
          <StoryCard story={story} />
        </li>
      ))}
    </ul>
  );
}
