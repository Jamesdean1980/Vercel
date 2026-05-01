"use client";

import Image from "next/image";
import Link from "next/link";
import { BecomeFarmerLoginDialog } from "./BecomeFarmerLoginDialog";
import { PAGE_SHELL } from "./footerConstants";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type MouseEvent } from "react";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/marketplace", label: "Marketplace" },
  { href: "/for-farmers", label: "For Farmers" },
  { href: "/for-buyers", label: "For Buyers" },
  { href: "/how-it-works", label: "How It Works" },
] as const;

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function LeafIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 2 8.8-1.5 5.25-6.5 8.08-10 9.2Z" />
      <path d="M14 16a4 4 0 0 0 0-8 4 4 0 0 0-6 8" />
    </svg>
  );
}

function UserIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  if (open) {
    return (
      <span className="relative inline-block size-5 shrink-0">
        <span className="absolute left-0 top-1/2 block h-0.5 w-5 max-w-none -translate-y-1/2 rotate-45 rounded-full bg-zinc-800" />
        <span className="absolute left-0 top-1/2 block h-0.5 w-5 max-w-none -translate-y-1/2 -rotate-45 rounded-full bg-zinc-800" />
      </span>
    );
  }
  return (
    <span className="flex w-5 flex-col gap-[5px]" aria-hidden>
      <span className="block h-0.5 rounded-full bg-zinc-800" />
      <span className="block h-0.5 rounded-full bg-zinc-800" />
      <span className="block h-0.5 rounded-full bg-zinc-800" />
    </span>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [farmerLoginOpen, setFarmerLoginOpen] = useState(false);
  const [farmerAnchorSnapshot, setFarmerAnchorSnapshot] = useState<{
    top: number;
    left: number;
    width: number;
    height: number;
  } | null>(null);
  const [farmerTriggerMode, setFarmerTriggerMode] = useState<
    "desktop" | "mobile"
  >("desktop");
  const farmerDesktopTriggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  function openFarmerDialogFromDesktop() {
    setFarmerTriggerMode("desktop");
    const r = farmerDesktopTriggerRef.current?.getBoundingClientRect();
    setFarmerAnchorSnapshot(
      r
        ? {
            top: r.top,
            left: r.left,
            width: r.width,
            height: r.height,
          }
        : null,
    );
    setFarmerLoginOpen(true);
  }

  function openFarmerDialogFromMobile(e: MouseEvent<HTMLButtonElement>) {
    setFarmerTriggerMode("mobile");
    const r = e.currentTarget.getBoundingClientRect();
    setFarmerAnchorSnapshot({
      top: r.top,
      left: r.left,
      width: r.width,
      height: r.height,
    });
    setFarmerLoginOpen(true);
    setOpen(false);
  }

  function setFarmerLoginOpenWithReset(next: boolean) {
    setFarmerLoginOpen(next);
    if (!next) setFarmerAnchorSnapshot(null);
  }

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white">
      <div className={PAGE_SHELL}>
        <div className="flex items-center justify-between gap-4 py-3 lg:gap-8">
          <Link
            href="/"
            className="flex min-w-0 shrink-0 items-center"
            onClick={() => setOpen(false)}
          >
            <Image
              src="/images/farmlylink_logo.png"
              alt="FarmlyLink — Linking Farms. Feeding Futures."
              width={800}
              height={200}
              className="h-14 w-auto"
              priority
              quality={100}
              sizes="(max-width: 640px) 65vw, 320px"
            />
          </Link>

          <nav
            className="hidden flex-1 items-center justify-center gap-1 lg:flex xl:gap-2"
            aria-label="Main"
          >
            {NAV.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={
                    active
                      ? "border-b-2 border-[#1b5e3d] px-2 py-2 text-sm font-medium text-[#1b5e3d] xl:px-3"
                      : "px-2 py-2 text-sm font-medium text-zinc-800 transition-colors hover:text-[#1b5e3d] xl:px-3"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <button
              ref={farmerDesktopTriggerRef}
              type="button"
              className="inline-flex items-center gap-2 rounded-button border-2 border-[#1b5e3d] px-4 py-2 text-sm font-medium text-[#1b5e3d] transition-colors hover:bg-emerald-50"
              aria-haspopup="dialog"
              aria-expanded={farmerLoginOpen}
              onClick={openFarmerDialogFromDesktop}
            >
              <LeafIcon className="h-4 w-4" />
              Become a Farmer
            </button>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-button border-2 border-dashed border-amber-400/90 px-4 py-2 text-sm font-medium text-zinc-800 transition-colors hover:bg-amber-50/60"
            >
              <UserIcon className="h-4 w-4 text-zinc-600" />
              Login
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-button border border-zinc-200 text-zinc-800 lg:hidden"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </div>

      <div
        id={panelId}
        className={[
          open ? "block" : "hidden",
          "border-t border-zinc-200 bg-white lg:hidden",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <div className={`${PAGE_SHELL} space-y-1 py-4`}>
          <nav className="flex flex-col gap-0.5" aria-label="Mobile main">
            {NAV.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={
                    active
                      ? "rounded-button bg-emerald-50 px-3 py-2.5 text-base font-medium text-[#1b5e3d]"
                      : "rounded-button px-3 py-2.5 text-base font-medium text-zinc-800 hover:bg-zinc-50"
                  }
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex flex-col gap-3 border-t border-zinc-100 pt-4">
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-button border-2 border-[#1b5e3d] px-4 py-2.5 text-sm font-medium text-[#1b5e3d]"
              aria-haspopup="dialog"
              aria-expanded={farmerLoginOpen}
              onClick={openFarmerDialogFromMobile}
            >
              <LeafIcon className="h-4 w-4" />
              Become a Farmer
            </button>
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 rounded-button border-2 border-dashed border-amber-400/90 px-4 py-2.5 text-sm font-medium text-zinc-800"
              onClick={() => setOpen(false)}
            >
              <UserIcon className="h-4 w-4 text-zinc-600" />
              Login
            </Link>
          </div>
        </div>
      </div>

      <BecomeFarmerLoginDialog
        open={farmerLoginOpen}
        onOpenChange={setFarmerLoginOpenWithReset}
        presentation={
          farmerTriggerMode === "mobile" ? "modal" : "popover"
        }
        liveAnchorRef={
          farmerTriggerMode === "desktop" ? farmerDesktopTriggerRef : undefined
        }
        anchorSnapshot={farmerAnchorSnapshot}
      />
    </header>
  );
}
