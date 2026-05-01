import type { Metadata } from "next";
import Link from "next/link";

import { BRAND, PAGE_SHELL } from "@/components/layout/footerConstants";

export const metadata: Metadata = {
  title: "Coming Soon | FarmlyLink",
  description: "FarmlyLink is under active development and is not yet available.",
};

export default function ComingSoonPage() {
  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[#eaf4ef] font-sans text-zinc-900">
      <div
        className={`${PAGE_SHELL} flex flex-1 flex-col items-center justify-center py-16 sm:py-24`}
      >
        <div className="mx-auto max-w-lg text-center">
          <p
            className="text-xs font-semibold uppercase tracking-[0.12em] sm:text-sm"
            style={{ color: BRAND }}
          >
            Coming soon
          </p>
          <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
            We&apos;re building FarmlyLink
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-zinc-600 sm:text-base">
            This app is being actively developed and is not ready for use yet. Thank you for your
            patience—we&apos;ll share more as we get closer to launch.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center justify-center rounded-button px-6 py-3 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ backgroundColor: BRAND }}
          >
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}
