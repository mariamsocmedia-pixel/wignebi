// Auto-generated cover: a genre color, the title's first letter as a large
// ornament, and the title in the serif reading font. Replaced by uploaded
// covers in a later stage.

// One color per genre slug (white text passes contrast on all of them).
const genreColors: Record<string, string> = {
  romance: "#8e3a4a",
  fantasy: "#34557a",
  mystery: "#3a4a3f",
  horror: "#2b2326",
  "science-fiction": "#2f5d63",
  drama: "#6b3f5c",
  historical: "#7a5230",
  adventure: "#4f6a2e",
};

export default function StoryCover({
  title,
  genreName,
  genreSlug,
  mature = false,
  size = "md",
}: {
  title: string;
  genreName?: string;
  genreSlug?: string;
  mature?: boolean;
  size?: "sm" | "md";
}) {
  const color = (genreSlug && genreColors[genreSlug]) || "#4a4038";

  return (
    <div
      aria-hidden="true"
      style={{ backgroundColor: color }}
      className={`relative flex aspect-[3/4] w-full flex-col justify-between overflow-hidden rounded-md text-white shadow-[0_6px_16px_-6px_rgba(31,27,22,0.45)] ${size === "sm" ? "p-2" : "p-3"}`}
    >
      <span
        className={`pointer-events-none absolute -bottom-[0.2em] -right-[0.05em] font-serif font-bold leading-none text-white/15 ${size === "sm" ? "text-[5rem]" : "text-[9rem]"}`}
      >
        {title.charAt(0)}
      </span>
      <div className="relative flex items-start justify-between gap-2">
        {/* Small covers are too narrow for long genre names; the card text shows the genre. */}
        {size === "md" && <span className="text-xs">{genreName}</span>}
        {mature && (
          <span className="rounded bg-white px-1.5 py-0.5 text-[0.6875rem] font-bold text-[#2b2326]">
            18+
          </span>
        )}
      </div>
      {size === "md" && (
        <span className="relative font-serif text-lg font-semibold leading-snug">
          {title}
        </span>
      )}
    </div>
  );
}
