import type { Metadata } from "next";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  title: "Contact | [Photographer]",
  description: "Get in touch.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16 sm:px-10">
      <p className="text-sm font-semibold tracking-[0.3em] text-accent uppercase">
        Contact
      </p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
        Get In Touch
      </h1>
      <p className="mt-4 text-muted">
        Questions about a shoot, pricing, or anything else — send a message
        below.
      </p>

      <div className="mt-10">
        <ContactForm />
      </div>
    </div>
  );
}
