"use client";

import { usePathname } from "next/navigation";
import { SiteHeader } from "./SiteHeader";

/**
 * Remounts the header when the pathname changes so local state (e.g. mobile
 * menu open) resets without syncing via an effect.
 */
export function SiteHeaderRoute() {
  const pathname = usePathname();
  return <SiteHeader key={pathname} />;
}
