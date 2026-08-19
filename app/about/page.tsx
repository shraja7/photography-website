import type { Metadata } from "next";
import Image from "next/image";
import { placeholderImage } from "@/app/_lib/placeholder-image";

export const metadata: Metadata = {
  title: "About | CreatedByRaja",
  description: "About the photographer.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:px-10">
      <p className="text-sm font-semibold tracking-[0.3em] text-accent uppercase">
        About
      </p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
        CreatedByRaja
      </h1>

      <div className="mt-10 grid gap-10 sm:grid-cols-[300px_1fr]">
        <div className="relative aspect-square overflow-hidden rounded-lg bg-surface">
          <Image
            src={placeholderImage("portrait-1", 600, 600)}
            alt=""
            fill
            sizes="300px"
            className="object-cover"
          />
        </div>

        <div className="space-y-4 text-muted">
          <p>
            Bio placeholder — background, experience, and specialties go
            here. TODO: replace with real copy.
          </p>
          <p>
            TODO: sports covered, years of experience, notable teams/events
            shot, and any press or credentials.
          </p>
          <p>TODO: what makes his approach or style different.</p>
        </div>
      </div>
    </div>
  );
}
