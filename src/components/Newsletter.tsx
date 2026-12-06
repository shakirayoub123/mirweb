"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: connect to your newsletter provider (Mailchimp, Brevo, etc.)
    setDone(true);
    setEmail("");
  }

  return (
    <div>
      <p className="text-sm font-semibold text-ink sm:text-base">Subscribe To Our Newsletter</p>

      {done ? (
        <p className="mt-4 rounded-full bg-lavender px-5 py-4 text-sm font-semibold text-ink">
          Thanks for subscribing! Check your inbox soon.
        </p>
      ) : (
        <form
          onSubmit={onSubmit}
          className="mt-4 flex w-full items-center gap-2 rounded-full bg-white p-1.5 pl-5 shadow-[0_12px_40px_rgba(10,10,69,0.08)] ring-1 ring-navy/5"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email"
            className="min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-ink/45 focus:outline-none"
          />
          <button
            type="submit"
            className="btn-dark shrink-0 rounded-full px-5 py-3 text-sm font-semibold sm:px-7"
          >
            Subscribe
          </button>
        </form>
      )}
    </div>
  );
}
