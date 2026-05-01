"use client";

import { BRAND } from "@/components/layout/footerConstants";

/** Placeholder signup — replace with POST /api/waitlist later. */
export function WaitlistEmailForm() {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
      }}
      className="flex min-w-0 w-full flex-col gap-3 lg:flex-row lg:items-stretch lg:gap-3"
      aria-labelledby="footer-waitlist-heading"
      noValidate
    >
      <label htmlFor="waitlist-email" className="sr-only">
        Email address
      </label>
      <input
        id="waitlist-email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="Enter your email"
        className="min-h-11 min-w-0 w-full flex-1 rounded-button border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-900 shadow-sm outline-none placeholder:text-zinc-400 focus:border-emerald-800/35 focus:ring-2 focus:ring-emerald-900/15"
      />
      <button
        type="submit"
        className="inline-flex h-11 w-full shrink-0 items-center justify-center rounded-button px-6 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 lg:w-auto lg:min-w-35"
        style={{ backgroundColor: BRAND }}
      >
        Subscribe
      </button>
    </form>
  );
}
