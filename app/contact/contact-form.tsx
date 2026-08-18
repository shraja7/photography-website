"use client";

import { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="rounded-lg border border-border bg-surface p-8 text-center">
        <h2 className="text-xl font-semibold">Message sent</h2>
        <p className="mt-2 text-muted">
          This form isn&apos;t connected to email yet — it&apos;s a
          placeholder for the MVP.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="grid gap-5 rounded-lg border border-border bg-surface p-8"
    >
      <div className="grid gap-2 sm:grid-cols-2 sm:gap-5">
        <label className="flex flex-col gap-1.5 text-sm">
          Name
          <input
            required
            type="text"
            name="name"
            className="rounded-md border border-border bg-background px-3 py-2 text-foreground outline-none focus:border-accent"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm">
          Email
          <input
            required
            type="email"
            name="email"
            className="rounded-md border border-border bg-background px-3 py-2 text-foreground outline-none focus:border-accent"
          />
        </label>
      </div>

      <label className="flex flex-col gap-1.5 text-sm">
        Message
        <textarea
          required
          name="message"
          rows={5}
          className="rounded-md border border-border bg-background px-3 py-2 text-foreground outline-none focus:border-accent"
        />
      </label>

      <button
        type="submit"
        className="mt-2 rounded-full bg-accent px-7 py-3 text-sm font-semibold tracking-wide text-accent-foreground uppercase transition-opacity hover:opacity-90"
      >
        Send Message
      </button>
    </form>
  );
}
