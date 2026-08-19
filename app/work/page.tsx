import type { Metadata } from "next";
import Image from "next/image";
import { placeholderImage } from "@/app/_lib/placeholder-image";

export const metadata: Metadata = {
  title: "Work | CreatedByRaja",
  description: "Sports photography portfolio.",
};

const categories = [
  "All",
  "Football",
  "Basketball",
  "Track & Field",
  "Soccer",
  "Baseball",
];

const photos = [
  "gridiron-2",
  "hardwood-2",
  "track-2",
  "pitch-2",
  "gridiron-3",
  "hardwood-3",
  "track-3",
  "pitch-3",
];

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10">
      <p className="text-sm font-semibold tracking-[0.3em] text-accent uppercase">
        Portfolio
      </p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
        The Work
      </h1>
      <p className="mt-4 max-w-xl text-muted">
        A selection of games, meets, and shoots. Full galleries coming soon —
        this is a placeholder layout.
      </p>

      <div className="mt-10 flex flex-wrap gap-2">
        {categories.map((category, i) => (
          <span
            key={category}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium tracking-wide ${
              i === 0
                ? "border-accent bg-accent text-accent-foreground"
                : "border-border text-muted"
            }`}
          >
            {category}
          </span>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {photos.map((seed) => (
          <div
            key={seed}
            className="relative aspect-[4/5] overflow-hidden rounded-lg bg-surface"
          >
            <Image
              src={placeholderImage(seed, 480, 600)}
              alt=""
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
