// All reading of mock data happens in this one file.
// Later, when we connect MongoDB, only this file needs to change:
// the pages will keep calling the same functions.
import data from "@/data.json";

export type Story = (typeof data.stories)[number];

// Published stories only (drafts are hidden), newest update first.
export function getPublishedStories(): Story[] {
  return data.stories
    .filter((story) => story.published)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function getAuthor(authorId: string) {
  return data.authors.find((author) => author.id === authorId);
}

export function getGenre(genreId: string) {
  return data.genres.find((genre) => genre.id === genreId);
}

// Counts only published chapters, so drafts stay private.
export function countPublishedChapters(storyId: string): number {
  return data.chapters.filter(
    (chapter) => chapter.storyId === storyId && chapter.published
  ).length;
}
