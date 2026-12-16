// All reading of mock data happens in this one file.
// Later, when we connect MongoDB, only this file needs to change:
// the pages will keep calling the same functions.
import data from "@/data.json";

export type Story = (typeof data.stories)[number];
export type Chapter = (typeof data.chapters)[number];
export type Genre = (typeof data.genres)[number];

// Georgian labels for the status values stored in data.json.
export const statusLabels: Record<string, string> = {
  ongoing: "მიმდინარე",
  completed: "დასრულებული",
};

// Numbers like 9350 are shown as "9 350" ("always" groups 4-digit numbers too).
const numberFormat = new Intl.NumberFormat("ka-GE", { useGrouping: "always" });
export function formatNumber(value: number): string {
  return numberFormat.format(value);
}

// ---------- Stories ----------

// Published stories only (drafts are hidden), newest update first.
export function getPublishedStories(): Story[] {
  return data.stories
    .filter((story) => story.published)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

// "ახლახან განახლებული": the most recently updated stories,
// skipping any ids already shown elsewhere on the page.
export function getNewestStories(limit: number, excludeIds: string[] = []): Story[] {
  return getPublishedStories()
    .filter((story) => !excludeIds.includes(story.id))
    .slice(0, limit);
}

// Sort options for the /stories page.
export const storySorts = {
  new: "ახლახან განახლებული",
  popular: "პოპულარული",
  completed: "დასრულებული",
} as const;
export type StorySort = keyof typeof storySorts;

export function getSortedStories(sort: StorySort): Story[] {
  const stories = getPublishedStories();
  if (sort === "popular") return [...stories].sort((a, b) => b.views - a.views);
  if (sort === "completed") return stories.filter((s) => s.status === "completed");
  return stories;
}

export function getStoriesByAuthor(authorId: string): Story[] {
  return getPublishedStories().filter((story) => story.authorId === authorId);
}

// "პოპულარული ისტორიები": the most viewed stories.
export function getPopularStories(limit: number): Story[] {
  return [...getPublishedStories()]
    .sort((a, b) => b.views - a.views)
    .slice(0, limit);
}

// One published story by its id, or undefined if it doesn't exist or is a draft.
export function getPublishedStory(storyId: string): Story | undefined {
  return data.stories.find((story) => story.id === storyId && story.published);
}

// ---------- Authors ----------

export function getAuthor(authorId: string) {
  return data.authors.find((author) => author.id === authorId);
}

// Authors who have at least one published story, with their story count.
export function getAuthorsWithStories() {
  const stories = getPublishedStories();
  return data.authors
    .map((author) => ({
      ...author,
      storyCount: stories.filter((story) => story.authorId === author.id)
        .length,
    }))
    .filter((author) => author.storyCount > 0);
}

// ---------- Genres ----------

export function getGenres(): Genre[] {
  return data.genres;
}

export function getGenre(genreId: string) {
  return data.genres.find((genre) => genre.id === genreId);
}

export function getGenreBySlug(slug: string) {
  return data.genres.find((genre) => genre.slug === slug);
}

export function getStoriesByGenre(genreId: string): Story[] {
  return getPublishedStories().filter((story) => story.genreId === genreId);
}

// ---------- Chapters ----------

// A story's published chapters, in reading order (drafts stay private).
export function getPublishedChapters(storyId: string): Chapter[] {
  return data.chapters
    .filter((chapter) => chapter.storyId === storyId && chapter.published)
    .sort((a, b) => a.order - b.order);
}

export function countPublishedChapters(storyId: string): number {
  return getPublishedChapters(storyId).length;
}

// One published chapter of a published story, found by its number (order).
export function getPublishedChapter(storyId: string, order: number) {
  if (!getPublishedStory(storyId)) return undefined;
  return getPublishedChapters(storyId).find((c) => c.order === order);
}
