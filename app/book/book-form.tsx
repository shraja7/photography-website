"use client";

import { useState } from "react";

const sessionTypes = [
  "Individual Session",
  "Team / Event Coverage",
  "Tournament Package",
  "Highlight Video",
  "Not sure yet",
];

export default function BookForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="rounded-lg border border-border bg-surface p-8 text-center">
        <h2 className="text-xl font-semibold">Request received</h2>
        <p className="mt-2 text-muted">
          This form isn&apos;t connected to booking or email yet — it&apos;s a
          placeholder for the MVP. You&apos;ll get a real confirmation once
          that&apos;s wired up.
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
        Session type
        <select
          name="sessionType"
          defaultValue={sessionTypes[0]}
          className="rounded-md border border-border bg-background px-3 py-2 text-foreground outline-none focus:border-accent"
        >
          {sessionTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1.5 text-sm">
        Preferred date
        <input
          type="date"
          name="date"
          className="rounded-md border border-border bg-background px-3 py-2 text-foreground outline-none focus:border-accent"
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm">
        Details
        <textarea
          name="details"
          rows={4}
          placeholder="Team/school, location, number of athletes, etc."
          className="rounded-md border border-border bg-background px-3 py-2 text-foreground outline-none focus:border-accent"
        />
      </label>

      <button
        type="submit"
        className="mt-2 rounded-full bg-accent px-7 py-3 text-sm font-semibold tracking-wide text-accent-foreground uppercase transition-opacity hover:opacity-90"
      >
        Request Booking
      </button>
    </form>
  );
}
