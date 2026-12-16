// A simple placeholder cover made from the story's title and genre.
// The MVP plan uses auto-generated covers instead of uploaded images;
// its look will be decided in the design stage.
export default function StoryCover({
  title,
  genreName,
}: {
  title: string;
  genreName?: string;
}) {
  return (
    <div aria-hidden="true" className="flex aspect-[3/4] w-full flex-col justify-between rounded border border-foreground/15 bg-foreground/5 p-3">
      <span className="text-xs">{genreName}</span>
      <span className="font-semibold">{title}</span>
    </div>
  );
}
