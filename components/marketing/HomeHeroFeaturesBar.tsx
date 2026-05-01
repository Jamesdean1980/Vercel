import type { ReactNode } from "react";

const BRAND = "#1b5e3d";

const FEATURES = [
  {
    title: "Direct Connection",
    subtitle: "Buy directly from verified farmers.",
  },
  {
    title: "Fair Prices",
    subtitle: "Fair prices for farmers, great value for buyers.",
  },
  {
    title: "Smart Logistics",
    subtitle: "Fast & optimized delivery to your door.",
  },
  {
    title: "Real-time Insights",
    subtitle: "Market prices, demand trends & more.",
  },
  {
    title: "Quality Assured",
    subtitle: "Fresh, safe and traceable produce.",
  },
] as const;

function IconBubble({ children }: { children: ReactNode }) {
  return (
    <span
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#ecf7f2]"
      aria-hidden
    >
      {children}
    </span>
  );
}

function IconLeaf() {
  return (
    <svg
      className="h-6 w-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke={BRAND}
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M11 17.5c-1.5-.5-4-2-4-6.3 0-3.5 1.4-5.5 2.9-6.9C12.3 2.5 15 2 15 2s1.5 3.5 1 7.2C15.5 15 12.5 17 11 17.5Z" />
      <path d="M14 15s1-1.2 1.2-3.2" />
    </svg>
  );
}

function IconTag() {
  return (
    <svg
      className="h-6 w-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke={BRAND}
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 7.5V5a2 2 0 0 1 2-2h2.5l10.5 10.5a2 2 0 0 1 0 3L15 19.5a2 2 0 0 1-3 0L2.5 10" />
      <circle cx="6.5" cy="6.5" r="1.5" fill={BRAND} stroke="none" />
    </svg>
  );
}

function IconTruck() {
  return (
    <svg
      className="h-6 w-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke={BRAND}
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 18V6a2 2 0 0 0-2-2H2v14h8" />
      <path d="M14 9h5l4 5v4h-4" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
    </svg>
  );
}

function IconChart() {
  return (
    <svg
      className="h-6 w-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke={BRAND}
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 20V4" />
      <path d="M4 20h16" />
      <path d="M8 16V12" />
      <path d="M12 16V8" />
      <path d="M16 16v-4" />
      <path d="M20 16V4" />
      <path d="m17 5 3-3 3 3M20 2v5" />
    </svg>
  );
}

function IconShieldLeaf() {
  return (
    <svg
      className="h-6 w-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke={BRAND}
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 21s8-4 8-10V8l-8-4-8 4v3c0 6 8 10 8 10Z" />
      <path d="M12 9c-1.5 1-3 3-3 5s1.2 3.2 3 3.5c1.8-.3 3-1.5 3-3.5s-1.5-4-3-5Z" />
    </svg>
  );
}

const icons = [IconLeaf, IconTag, IconTruck, IconChart, IconShieldLeaf] as const;

/**
 * Benefits strip — keeps a minimum canvas width (1280px); narrower viewports scroll horizontally.
 */
export function HomeHeroFeaturesBar() {
  return (
    <div
      className="w-full min-w-0 overflow-x-auto overscroll-x-contain [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-900/25"
      role="region"
      aria-label="Platform benefits"
      tabIndex={0}
    >
      <div className="box-border min-h-0 min-w-[1280px] w-full shrink-0 overflow-hidden rounded-xl border border-zinc-100/90 bg-white shadow-[0_14px_42px_-14px_rgba(15,23,42,0.18)]">
        <div className="grid grid-cols-5 divide-x divide-zinc-200">
          {FEATURES.map((item, i) => {
            const Icon = icons[i];
            return (
              <div
                key={item.title}
                className="flex gap-3 px-4 py-4 sm:gap-4 sm:px-5 sm:py-5 lg:px-6 lg:py-6"
              >
                <IconBubble>
                  <Icon />
                </IconBubble>
                <div className="min-w-0 flex-1">
                  <h3
                    className="text-sm font-semibold leading-snug sm:text-[0.9375rem]"
                    style={{ color: BRAND }}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-zinc-600 sm:text-[13px]">
                    {item.subtitle}
                  </p>
                </div>
            </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
