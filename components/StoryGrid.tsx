import type { ReactNode } from "react";
import StoryCard from "@/components/StoryCard";
import type { Story } from "@/lib/data";

// A list of story cards, reused on the home, all-stories and genre pages.
// Mobile: one column of horizontal cards. Bigger screens: 3 or 4 columns.
export default function StoryGrid({
  stories,
  variant = "full",
  headingLevel = "h3",
  emptyText = "აქ ჯერ ისტორიები არ არის.",
  emptyAction,
}: {
  stories: Story[];
  variant?: "shelf" | "full";
  headingLevel?: "h2" | "h3";
  emptyText?: string;
  emptyAction?: ReactNode;
}) {
  if (stories.length === 0) {
    return (
      <div className="flex flex-col items-start gap-3">
        <p className="text-muted">{emptyText}</p>
        {emptyAction}
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-8 lg:grid-cols-4">
      {stories.map((story) => (
        <li key={story.id} className="flex">
          <StoryCard story={story} variant={variant} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}
