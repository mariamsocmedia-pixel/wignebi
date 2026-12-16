import Link from "next/link";
import { getGenres, getStoriesByGenre } from "@/lib/data";

// Links to every genre page, with the number of stories in each.
// "min-h-11" keeps each chip at least 44px tall, easy to tap on a phone.
export default function GenreList() {
  return (
    <ul className="flex flex-wrap gap-2">
      {getGenres().map((genre) => (
        <li key={genre.id}>
          <Link
            href={`/genres/${genre.slug}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 hover:border-accent"
          >
            {genre.name}
            <span className="text-sm text-muted tabular-nums">
              {getStoriesByGenre(genre.id).length}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
