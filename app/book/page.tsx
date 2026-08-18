import type { Metadata } from "next";
import BookForm from "./book-form";

export const metadata: Metadata = {
  title: "Book | [Photographer]",
  description: "Book a session, team shoot, or event coverage.",
};

export default function BookPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16 sm:px-10">
      <p className="text-sm font-semibold tracking-[0.3em] text-accent uppercase">
        Book
      </p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
        Let&apos;s Work Together
      </h1>
      <p className="mt-4 text-muted">
        Tell us a bit about what you need and we&apos;ll follow up to
        confirm availability.
      </p>

      <div className="mt-10">
        <BookForm />
      </div>
    </div>
  );
}
