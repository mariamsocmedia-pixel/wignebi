// All reading of mock data happens in this one file.
// Later, when we connect MongoDB, only this file needs to change:
// the pages will keep calling the same functions.
import data from "@/data.json";

export type Story = (typeof data.stories)[number];
export type Chapter = (typeof data.chapters)[number];

// Georgian labels for the status values stored in data.json.
export const statusLabels: Record<string, string> = {
  ongoing: "მიმდინარე",
  completed: "დასრულებული",
};

// Published stories only (drafts are hidden), newest update first.
export function getPublishedStories(): Story[] {
  return data.stories
    .filter((story) => story.published)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

// One published story by its id, or undefined if it doesn't exist or is a draft.
export function getPublishedStory(storyId: string): Story | undefined {
  return data.stories.find((story) => story.id === storyId && story.published);
}

export function getAuthor(authorId: string) {
  return data.authors.find((author) => author.id === authorId);
}

export function getGenre(genreId: string) {
  return data.genres.find((genre) => genre.id === genreId);
}

// A story's published chapters, in reading order (drafts stay private).
export function getPublishedChapters(storyId: string): Chapter[] {
  return data.chapters
    .filter((chapter) => chapter.storyId === storyId && chapter.published)
    .sort((a, b) => a.order - b.order);
}

export function countPublishedChapters(storyId: string): number {
  return getPublishedChapters(storyId).length;
}
