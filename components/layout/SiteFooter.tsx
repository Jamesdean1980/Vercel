import type { ReactNode } from "react";
import Link from "next/link";

import { BRAND, PAGE_SHELL } from "./footerConstants";
import { WaitlistEmailForm } from "./WaitlistEmailForm";

function EnvelopeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="3" y="5" width="18" height="14" rx="2" ry="2" stroke="white" fill="transparent" />
      <path d="m3 7 9 6 9-6" stroke="white" fill="transparent" />
    </svg>
  );
}

/** Compact social glyphs — strokes use brand green; placeholders until real URLs exist. */
function SocialIconSlot({ children }: { children: ReactNode }) {
  return (
    <span
      className="flex h-10 w-10 items-center justify-center rounded-full border-2 shadow-sm transition-colors hover:bg-emerald-50/90"
      style={{ borderColor: BRAND }}
    >
      <span style={{ color: BRAND }} className="flex h-6 w-6 items-center justify-center">
        {children}
      </span>
    </span>
  );
}

function IconFacebook() {
  return (
    <span className="text-[0.6875rem] font-black lowercase leading-none" aria-hidden>
      f
    </span>
  );
}

function IconInstagram() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden stroke="currentColor" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="5" ry="5" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" strokeWidth="2" />
      <circle cx="17" cy="7" r="1.25" fill="currentColor" />
    </svg>
  );
}

function IconLinkedIn() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.026-3.037-1.852-3.037-1.853 0-2.136 1.448-2.136 2.943v5.663H9.356V9h3.414v1.561h.047c.476-.9 1.637-1.852 3.369-1.852 3.602 0 4.267 2.367 4.267 5.459v6.284zM5.337 7.433a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.117 20.452H3.556V9h3.561v11.452z" />
    </svg>
  );
}

function IconX() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden fill="currentColor">
      <path d="M13.938 11.03 19.722 4H18.54l-5.026 6.086L9.71 4H4.5l6.069 9.087L4.5 20h4.783l5.354-6.489L16.291 20H21.5l-7.563-8.969z" />
    </svg>
  );
}

function IconYouTube() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden fill="currentColor">
      <path d="M21.582 7.065a2.404 2.404 0 0 0-1.694-1.705C18.068 5 12 5 12 5s-6.068 0-7.888.36A2.404 2.404 0 0 0 2.418 7.065 25.097 25.097 0 0 0 2 12a25.097 25.097 0 0 0 .418 4.935 2.406 2.406 0 0 0 1.694 1.698c1.816.367 8.878.367 8.878.367s6.068 0 7.888-.36a2.404 2.404 0 0 0 1.694-1.694A24.924 24.924 0 0 0 22 12a24.924 24.924 0 0 0-.418-4.935zM10 15.05v-6.1l5.898 3.058L10 15.05z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  { label: "Facebook", href: "#", Icon: IconFacebook },
  { label: "Instagram", href: "#", Icon: IconInstagram },
  { label: "LinkedIn", href: "#", Icon: IconLinkedIn },
  { label: "X", href: "#", Icon: IconX },
  { label: "YouTube", href: "#", Icon: IconYouTube },
] as const;

/**
 * Bottom page band — waitlist signup + socials. Uses the same PAGE_SHELL width and gutters as the hero and header.
 * Waitlist copy and form stack in one column; Follow Us sits opposite with space-between on wide screens.
 */
export function SiteFooter() {
  return (
    <div
      className="w-full bg-[#eaf4ef] py-6 sm:py-8 lg:py-10"
      style={{ borderTop: "1px solid rgba(27, 94, 61, 0.14)" }}
    >
      <div className={PAGE_SHELL}>
        <div className="min-w-0 rounded-3xl border border-zinc-100/90 bg-white/95 px-6 py-7 shadow-[0_14px_42px_-18px_rgba(15,23,42,0.08)] sm:px-8 sm:py-8 lg:px-10 lg:py-10">
          <div className="flex min-w-0 flex-col gap-8 xl:flex-row xl:items-start xl:justify-between">
            {/* Waitlist — heading, copy, then form (always stacked in this column) */}
            <div className="flex min-w-0 w-full max-w-xl flex-col gap-6">
              <div className="flex min-w-0 gap-4">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full shadow-sm"
                  style={{ backgroundColor: BRAND }}
                  aria-hidden
                >
                  <EnvelopeIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p
                    id="footer-waitlist-heading"
                    className="text-base font-bold leading-snug text-zinc-900 sm:text-[1.0625rem]"
                  >
                    Join our waitlist
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-zinc-600 sm:text-[0.9375rem]">
                    Be among the first to try FarmlyLink—early perks for farmers &amp; buyers, launch news, and
                    fresh stories from the field.
                  </p>
                </div>
              </div>
              <WaitlistEmailForm />
            </div>

            {/* Follow — below waitlist on small screens; end of row on xl with space-between */}
            <div className="flex w-full min-w-0 shrink-0 flex-col gap-4 border-t border-zinc-200 pt-8 xl:w-auto xl:max-w-full xl:border-t-0 xl:pt-0">
              <p className="text-base font-semibold tracking-tight text-zinc-900">Follow Us</p>
              <ul className="flex flex-wrap items-center gap-3 sm:gap-3">
                {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      prefetch={false}
                      className="block rounded-full outline-none focus-visible:ring-2 focus-visible:ring-emerald-900/35 focus-visible:ring-offset-2"
                      aria-label={label}
                    >
                      <SocialIconSlot>
                        <Icon />
                      </SocialIconSlot>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <nav
          aria-label="Footer links"
          className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 border-t border-emerald-900/10 pt-8 text-sm font-medium underline-offset-4 lg:mt-10"
        >
          <Link
            href="/about"
            className="transition-colors hover:underline hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ color: BRAND }}
          >
            About Us
          </Link>
          <Link
            href="/contact"
            className="transition-colors hover:underline hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ color: BRAND }}
          >
            Contact Us
          </Link>
        </nav>
      </div>
    </div>
  );
}
