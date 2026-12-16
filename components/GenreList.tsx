import Link from "next/link";
import { getGenres, getStoriesByGenre } from "@/lib/data";

// Links to every genre page, with the number of stories in each.
export default function GenreList() {
  return (
    <ul className="flex flex-wrap gap-2">
      {getGenres().map((genre) => (
        <li key={genre.id}>
          <Link
            href={`/genres/${genre.slug}`}
            className="block rounded border border-foreground/15 px-3 py-1"
          >
            {genre.name} ({getStoriesByGenre(genre.id).length})
          </Link>
        </li>
      ))}
    </ul>
  );
}
