import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | FarmlyLink",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[#eaf4ef] px-6 py-12 font-sans text-zinc-900 sm:px-8">
      <div className="mx-auto w-full max-w-2xl">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Contact Us</h1>
        <p className="mt-4 text-[15px] leading-relaxed text-zinc-600 sm:text-base">
          We would love to hear from you. Use the waitlist form in the footer to stay in touch, or check
          back here for direct contact options as we grow.
        </p>
      </div>
    </div>
  );
}
