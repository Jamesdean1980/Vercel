import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | FarmlyLink",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[#eaf4ef] px-6 py-12 font-sans text-zinc-900 sm:px-8">
      <div className="mx-auto w-full max-w-2xl">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">About Us</h1>
        <p className="mt-4 text-[15px] leading-relaxed text-zinc-600 sm:text-base">
          FarmlyLink connects farmers and buyers with a marketplace built for transparency and fair trade.
          More about our mission and team will live here soon.
        </p>
      </div>
    </div>
  );
}
