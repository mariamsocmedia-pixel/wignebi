import type { Metadata } from "next";
import StoryGrid from "@/components/StoryGrid";
import { getPublishedStories } from "@/lib/data";

export const metadata: Metadata = { title: "ისტორიები — WIGNEBI" };

// /stories: every published story, newest first.
export default function StoriesPage() {
  const stories = getPublishedStories();

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-4 p-4">
      <h1 className="text-2xl font-bold">ყველა ისტორია ({stories.length})</h1>
      <StoryGrid stories={stories} />
    </main>
  );
}
