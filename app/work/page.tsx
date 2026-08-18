import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work | [Photographer]",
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

const gradients = [
  "from-orange-600/40 via-zinc-900 to-black",
  "from-red-600/40 via-zinc-900 to-black",
  "from-amber-600/40 via-zinc-900 to-black",
  "from-orange-500/40 via-zinc-900 to-black",
  "from-red-500/40 via-zinc-900 to-black",
  "from-amber-500/40 via-zinc-900 to-black",
  "from-orange-700/40 via-zinc-900 to-black",
  "from-red-700/40 via-zinc-900 to-black",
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
        {gradients.map((gradient, i) => (
          <div
            key={i}
            className={`aspect-[4/5] rounded-lg bg-gradient-to-br ${gradient}`}
          />
        ))}
      </div>
    </div>
  );
}
