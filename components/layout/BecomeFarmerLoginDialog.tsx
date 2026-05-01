"use client";

import Link from "next/link";
import {
  type RefObject,
  useCallback,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

const POPOVER_GAP_PX = 10;

function LeafIconOutline({ className }: { className?: string }) {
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

function ShoppingBagIcon({ className }: { className?: string }) {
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
      <path d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974a1.125 1.125 0 0 1 1.119 1.007Z" />
    </svg>
  );
}

function ShieldCheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#1b5e3d"
        d="M12 2 4 5v6.1c0 5 3.4 9.5 8 10.9 4.6-1.4 8-5.9 8-10.9V5l-8-3Z"
      />
      <path
        fill="none"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m9 12 2 2 4-4"
      />
    </svg>
  );
}

export type BecomeFarmerLoginDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /**
   * `popover` — anchored under the desktop trigger.
   * `modal` — centered on screen (e.g. after opening from mobile nav) with a strong backdrop.
   */
  presentation?: "popover" | "modal";
  /** When mounted, anchor position tracks scroll/resize (desktop trigger). */
  liveAnchorRef?: RefObject<HTMLElement | null>;
  /**
   * Captured synchronously when opening — used for popover when live ref is unavailable.
   */
  anchorSnapshot: { top: number; left: number; width: number; height: number } | null;
};

export function BecomeFarmerLoginDialog({
  open,
  onOpenChange,
  presentation = "popover",
  liveAnchorRef,
  anchorSnapshot,
}: BecomeFarmerLoginDialogProps) {
  const dlgRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const isModal = presentation === "modal";
  const [coords, setCoords] = useState<{ top: number; left: number } | null>(
    null,
  );

  const measureAndPlace = useCallback(() => {
    if (isModal) return;
    const dlg = dlgRef.current;
    const liveRaw = liveAnchorRef?.current?.getBoundingClientRect();
    const live =
      liveRaw && liveRaw.width > 0 && liveRaw.height > 0 ? liveRaw : null;
    const fallback =
      anchorSnapshot &&
      ({
        bottom: anchorSnapshot.top + anchorSnapshot.height,
        left: anchorSnapshot.left,
        top: anchorSnapshot.top,
        right: anchorSnapshot.left + anchorSnapshot.width,
        width: anchorSnapshot.width,
        height: anchorSnapshot.height,
        x: anchorSnapshot.left,
        y: anchorSnapshot.top,
      } as DOMRect);
    const ar = live ?? fallback;
    if (!ar || !dlg) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const dw = dlg.offsetWidth;
    const dh = dlg.offsetHeight;
    let top = ar.bottom + POPOVER_GAP_PX;
    const anchorCenter = ar.left + ar.width / 2;
    let left = anchorCenter - dw / 2;

    if (left + dw > vw - 8) left = Math.max(8, vw - dw - 8);
    else if (left < 8) left = 8;

    if (top + dh > vh - 8) {
      const aboveTop = ar.top - POPOVER_GAP_PX - dh;
      if (aboveTop >= 8) top = aboveTop;
    }
    if (top + dh > vh - 8) top = Math.max(8, vh - dh - 8);
    if (top < 8) top = 8;

    setCoords({ top, left });
  }, [isModal, liveAnchorRef, anchorSnapshot]);

  useLayoutEffect(() => {
    const el = dlgRef.current;
    if (!el) return;

    if (open) {
      if (!el.open) el.showModal();
      if (!isModal) {
        requestAnimationFrame(() => measureAndPlace());
      } else {
        setCoords(null);
      }
    } else {
      if (el.open) el.close();
      setCoords(null);
    }
  }, [open, isModal, measureAndPlace]);

  useLayoutEffect(() => {
    if (!open || isModal) return;
    const onWin = () => measureAndPlace();
    window.addEventListener("resize", onWin);
    window.addEventListener("scroll", onWin, true);
    return () => {
      window.removeEventListener("resize", onWin);
      window.removeEventListener("scroll", onWin, true);
    };
  }, [open, measureAndPlace]);

  const dialogClassName = isModal
    ? "farmer-login-dialog--modal fixed left-1/2 top-1/2 z-200 m-0 max-h-[min(85dvh,calc(100dvh-2rem))] w-[min(calc(100vw-2rem),17rem)] max-w-none -translate-x-1/2 -translate-y-1/2 overflow-y-auto border border-zinc-200 bg-white p-0 shadow-xl outline-none rounded-button"
    : "fixed z-200 m-0 max-h-[min(70dvh,calc(100dvh-2rem))] w-[min(calc(100vw-1rem),15rem)] max-w-none overflow-y-auto border border-zinc-200 bg-white p-0 shadow-xl outline-none rounded-button";

  const dialogStyle = isModal
    ? undefined
    : coords
      ? { top: coords.top, left: coords.left }
      : { top: 0, left: 0, visibility: "hidden" as const };

  return (
    <dialog
      ref={dlgRef}
      className={dialogClassName}
      style={dialogStyle}
      aria-labelledby={titleId}
      onClose={() => onOpenChange(false)}
      onClick={(e) => {
        if (e.target === dlgRef.current) dlgRef.current?.close();
      }}
    >
      <div className="flex flex-col gap-4 p-4">
        <div>
          <h2
            id={titleId}
            className={
              isModal
                ? "text-base font-semibold text-zinc-900"
                : "text-sm font-semibold text-zinc-900"
            }
          >
            Login to Your Account
          </h2>
          <p className="mt-1 text-xs text-zinc-500">Access your dashboard</p>
        </div>

        <div className="flex flex-col gap-2.5">
          <Link
            href="/login/farmer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-button bg-[#1b5e3d] px-3 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-95"
            onClick={() => onOpenChange(false)}
          >
            <LeafIconOutline className="h-5 w-5 shrink-0 text-white" />
            Login as Farmer
          </Link>
          <Link
            href="/login/buyer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-button bg-blue-600 px-3 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-95"
            onClick={() => onOpenChange(false)}
          >
            <ShoppingBagIcon className="h-5 w-5 shrink-0 text-white" />
            Login as Buyer
          </Link>
        </div>

        <div className="flex flex-col gap-2.5 border-t border-zinc-100 pt-2">
          <p className="text-center text-[11px] font-medium text-zinc-500">
            Other Login Options
          </p>
          <Link
            href="/login/admin"
            className="inline-flex w-full items-center justify-center gap-2 rounded-button border border-zinc-300 bg-white px-3 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50"
            onClick={() => onOpenChange(false)}
          >
            <ShieldCheckIcon className="h-5 w-5 shrink-0" />
            Admin Login
          </Link>
        </div>
      </div>
    </dialog>
  );
}
