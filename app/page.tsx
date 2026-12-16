import {
  countPublishedChapters,
  getAuthor,
  getGenre,
  getPublishedStories,
} from "@/lib/data";

// Georgian labels for the status values stored in data.json.
const statusLabels: Record<string, string> = {
  ongoing: "მიმდინარე",
  completed: "დასრულებული",
};

// Home page: lists every published story from data.json.
// Styling is intentionally minimal; visual design comes in a later course stage.
export default function Home() {
  const stories = getPublishedStories();

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-6">ისტორიები</h1>

      <ul className="space-y-6">
        {stories.map((story) => (
          <li key={story.id}>
            <article>
              <h2 className="text-xl font-semibold">{story.title}</h2>
              <p>ავტორი: {getAuthor(story.authorId)?.displayName}</p>
              <p>
                ჟანრი: {getGenre(story.genreId)?.name} ·{" "}
                {statusLabels[story.status]} · თავები:{" "}
                {countPublishedChapters(story.id)}
                {story.rating === "mature" && " · 18+"}
              </p>
              <p>{story.description}</p>
            </article>
          </li>
        ))}
      </ul>
    </main>
  );
}
