import Image from "next/image";
import Link from "next/link";
import { HomeHeroFeaturesBar } from "./HomeHeroFeaturesBar";

const BRAND = "#1b5e3d";
/** Very light mint — hero base + image fades (aligned with blurred edges) */
const HERO_SURFACE = "#eaf4ef";
/** rgb() channels for translucent gradient stops — matches HERO_SURFACE */
const HERO_RGB = "234,244,239";

function ShoppingBagInline({ className }: { className?: string }) {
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

function UserOutlineInline({ className }: { className?: string }) {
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

function ShieldCheckTrusted({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M12 22s8-4 8-10V5l-8-4-8 4v7c0 6 8 10 8 10Z"
        stroke={BRAND}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m9 12 2 2 4-4"
        stroke={BRAND}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LeafTrusted({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke={BRAND}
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

/**
 * Homepage hero — wide layout; copy gutter uses {@link HERO_SURFACE} so padding matches image fade.
 */
export function HomeHeroCta() {
  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative isolate w-full overflow-x-clip overflow-y-visible pb-3 lg:pb-8"
      style={{ backgroundColor: HERO_SURFACE }}
    >
      {/* Full-bleed wash so padded copy reads as continuous with photo blend */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(112deg, ${HERO_SURFACE} 0%, rgba(${HERO_RGB},0.9) 38%, rgba(214,231,220,0.4) 74%, transparent 97%)`,
        }}
      />
      <div className="relative mx-auto min-h-0 min-w-0 w-full max-w-[min(118rem,calc(100%-1rem))] px-5 sm:px-7 md:px-8 xl:max-w-[min(120rem,calc(100%-2rem))]">
        <div className="relative grid min-w-0 w-full grid-cols-1 items-start lg:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] lg:items-start lg:gap-x-0 lg:px-0 lg:pt-0">
          <div className="relative z-10 flex min-w-0 w-full flex-col justify-start pt-8 sm:pt-10 max-lg:mx-auto max-lg:items-center max-lg:text-center lg:mt-10 lg:w-auto lg:max-w-[min(26rem,calc(100%-0.5rem))] lg:items-start lg:pt-0 lg:text-left">
            <h1
              id="home-hero-heading"
              className="max-w-[min(22rem,100%)] text-3xl font-bold leading-[1.14] tracking-tight text-zinc-900 sm:text-4xl sm:leading-[1.1] lg:text-[2.375rem] lg:leading-[1.08] max-lg:mx-auto lg:mx-0"
            >
              <span className="block">Fresh Produce.</span>
              <span className="block">Directly Connected.</span>
              <span className="mt-1 block" style={{ color: BRAND }}>
                Better Together.
              </span>
            </h1>
            <p className="mt-4 max-w-[min(22rem,100%)] text-[15px] leading-relaxed text-zinc-600 sm:mt-5 sm:text-base max-lg:mx-auto lg:mx-0">
              FarmlyLink connects farmers directly with buyers, ensuring fair
              prices, reduced waste, and fresher food for everyone.
            </p>

            <div className="mt-7 flex flex-col gap-2.5 max-lg:items-center sm:mt-8 sm:flex-row sm:flex-nowrap sm:justify-center sm:gap-3 lg:justify-start">
              <Link
                href="/marketplace"
                className="inline-flex flex-1 shrink-0 items-center justify-center gap-2 rounded-button px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:opacity-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:flex-initial sm:min-w-[11rem]"
                style={{ backgroundColor: BRAND }}
              >
                <ShoppingBagInline className="h-5 w-5 shrink-0 text-white" />
                Shop Now
              </Link>
              <Link
                href="/for-buyers"
                className="inline-flex flex-1 shrink-0 items-center justify-center gap-2 rounded-button border-2 px-7 py-[calc(0.875rem-1px)] text-sm font-semibold transition-colors hover:bg-emerald-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:flex-initial sm:min-w-[11rem]"
                style={{
                  borderColor: BRAND,
                  color: BRAND,
                }}
              >
                <UserOutlineInline className="h-5 w-5 shrink-0 text-[#1b5e3d]" />
                Join as Buyer
              </Link>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-emerald-900/8 pt-2 max-lg:items-center sm:flex-row sm:items-center sm:justify-center sm:gap-0 sm:pt-2 lg:justify-start">
              <div className="flex shrink-0 items-center gap-2 whitespace-nowrap text-[13px] text-zinc-600">
                <ShieldCheckTrusted className="h-5 w-5 shrink-0" />
                <span>100% Secure Payments</span>
              </div>
              <span
                aria-hidden
                className="hidden h-8 w-px shrink-0 bg-zinc-200 sm:inline sm:mx-6"
              />
              <div className="flex shrink-0 items-center gap-2 whitespace-nowrap text-[13px] text-zinc-600">
                <LeafTrusted className="h-5 w-5 shrink-0" />
                <span>Fresh &amp; Quality Guaranteed</span>
              </div>
            </div>
          </div>

          <div className="relative z-0 isolate hidden w-full shrink-0 overflow-hidden lg:mt-0 lg:block lg:h-[520px] lg:min-h-[520px] lg:pt-0">
            <Image
              src="/images/farmer.png"
              alt="Farmer smiling with fresh produce"
              fill
              priority
              quality={100}
              className="object-cover object-[60%_center] sm:object-[65%_center] lg:object-[78%_30%]"
              sizes="(max-width: 1024px) 100vw, 64vw"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-[32%] min-w-[76px] sm:w-[42%] lg:w-[46%]"
              style={{
                backgroundImage: `linear-gradient(90deg, ${HERO_SURFACE} 0%, rgba(${HERO_RGB},0.74) 50%, transparent 100%)`,
              }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 right-0 z-[1] w-[min(32%,280px)] min-w-[48px]"
              style={{
                backgroundImage: `linear-gradient(to left, ${HERO_SURFACE} 0%, rgba(${HERO_RGB},0.88) 22%, rgba(${HERO_RGB},0.34) 58%, transparent 88%)`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Below lg there's no farmer column — absolute top-[500px] would float over the Shop section */}
      <div className="relative z-20 mx-auto mt-6 w-full max-w-[min(118rem,calc(100%-1rem))] px-5 sm:mt-7 sm:px-7 md:px-8 lg:absolute lg:left-1/2 lg:top-[500px] lg:mt-0 lg:-translate-x-1/2 xl:max-w-[min(120rem,calc(100%-2rem))]">
        <HomeHeroFeaturesBar />
      </div>
    </section>
  );
}
