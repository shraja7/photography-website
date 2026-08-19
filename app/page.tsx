import Image from "next/image";
import Link from "next/link";
import { placeholderImage } from "@/app/_lib/placeholder-image";

const featuredWork = [
  { label: "Football", seed: "gridiron-1" },
  { label: "Basketball", seed: "hardwood-1" },
  { label: "Track & Field", seed: "track-1" },
  { label: "Soccer", seed: "pitch-1" },
];

const packages = [
  {
    name: "Single Photo",
    description: "One high-resolution digital image, ready to download.",
    price: "$15",
  },
  {
    name: "5-Photo Pack",
    description: "Five of your best shots from the shoot or event.",
    price: "$60",
  },
  {
    name: "Highlight Video",
    description: "A short edited video reel set to music.",
    price: "$120",
  },
];

export default function Home() {
  return (
    <div>
      <section className="relative flex min-h-[85vh] flex-col justify-end overflow-hidden border-b border-border px-6 pb-16 pt-32 sm:px-10">
        <Image
          src={placeholderImage("hero-action", 1920, 1080)}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--accent)_0%,_transparent_45%)] opacity-20" />
        <div className="relative mx-auto w-full max-w-6xl">
          <p className="text-sm font-semibold tracking-[0.3em] text-accent uppercase">
            Sports Photography
          </p>
          <h1 className="mt-4 max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
            Capturing the moment before it&apos;s gone.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">
            Game-day action, team portraits, and highlight video for athletes,
            teams, and schools.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/work"
              className="rounded-full bg-accent px-7 py-3 text-center text-sm font-semibold tracking-wide text-accent-foreground uppercase transition-opacity hover:opacity-90"
            >
              View the Work
            </Link>
            <Link
              href="/book"
              className="rounded-full border border-border px-7 py-3 text-center text-sm font-semibold tracking-wide uppercase transition-colors hover:border-accent hover:text-accent"
            >
              Book a Session
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 sm:px-10">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Featured Work
          </h2>
          <Link
            href="/work"
            className="text-sm font-semibold tracking-wide text-accent uppercase"
          >
            See all &rarr;
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {featuredWork.map((item) => (
            <Link
              key={item.label}
              href="/work"
              className="group relative flex aspect-square items-end overflow-hidden rounded-lg bg-surface p-4 transition-transform hover:-translate-y-1"
            >
              <Image
                src={placeholderImage(item.seed, 500, 500)}
                alt=""
                fill
                sizes="(min-width: 640px) 25vw, 50vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <span className="relative text-sm font-semibold tracking-wide uppercase text-foreground/90">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-10">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Get Your Shots
          </h2>
          <p className="mt-2 max-w-xl text-muted">
            Prints, digital packs, and video — order straight from the site.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className="flex flex-col justify-between rounded-lg border border-border bg-background p-6"
              >
                <div>
                  <h3 className="text-lg font-semibold">{pkg.name}</h3>
                  <p className="mt-2 text-sm text-muted">{pkg.description}</p>
                </div>
                <p className="mt-6 text-2xl font-bold text-accent">
                  {pkg.price}
                </p>
              </div>
            ))}
          </div>
          <Link
            href="/store"
            className="mt-8 inline-block rounded-full bg-accent px-7 py-3 text-sm font-semibold tracking-wide text-accent-foreground uppercase transition-opacity hover:opacity-90"
          >
            Visit the Store
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 text-center sm:px-10">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Ready to book your next event?
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-muted">
          Team coverage, individual sessions, and tournament packages
          available.
        </p>
        <Link
          href="/book"
          className="mt-8 inline-block rounded-full border border-border px-7 py-3 text-sm font-semibold tracking-wide uppercase transition-colors hover:border-accent hover:text-accent"
        >
          Check Availability
        </Link>
      </section>
    </div>
  );
}
