import Image from "next/image";
import Link from "next/link";

const BRAND = "#1b5e3d";

const CATEGORIES = [
  { title: "Vegetables", image: "/images/vegetables.jpg", alt: "Fresh vegetables" },
  { title: "Fruits", image: "/images/fruits.jpg", alt: "Fresh fruits" },
  { title: "Grains & Pulses", image: "/images/grains_and_pulses.jpg", alt: "Grains and pulses" },
  { title: "Dairy & Eggs", image: "/images/dairy.jpg", alt: "Dairy products and eggs" },
  { title: "Herbs & Spices", image: "/images/herbs.jpg", alt: "Herbs and spices" },
] as const;

const WHY_POINTS = [
  "Empowering local farmers",
  "Reducing food waste",
  "Supporting sustainable agriculture",
  "Building a stronger food system",
] as const;

function ArrowCircleIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <circle cx="12" cy="12" r="11" fill="#ecf7f2" stroke="#c5e6d6" strokeWidth="1" />
      <path
        d="M10.5 8.5 15 12 10.5 15.5"
        stroke={BRAND}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Grass green + white check — matches reference panel. */
function CheckIcon() {
  return (
    <span
      className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full shadow-[0_1px_2px_rgba(27,94,61,0.12)]"
      style={{ backgroundColor: "#26945a" }}
      aria-hidden
    >
      <svg
        className="h-3.5 w-3.5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </span>
  );
}

export function HomeShopWhySection() {
  return (
    <section
      aria-labelledby="shop-category-heading"
      className="relative w-full bg-[#eaf4ef] pb-8 pt-2 sm:pb-10 mt-5 lg:mt-16 lg:pt-5"
    >
      <div className="mx-auto w-full max-w-[min(118rem,calc(100%-1rem))] px-5 sm:px-7 md:px-8 xl:max-w-[min(120rem,calc(100%-2rem))]">
        <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12 lg:gap-8">
          {/* Shop by category */}
          <div className="flex min-h-0 min-w-0 flex-col rounded-3xl border border-zinc-100/90 bg-white/95 p-6 shadow-[0_14px_42px_-18px_rgba(15,23,42,0.12)] sm:p-7 lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-6">
              <h2
                id="shop-category-heading"
                className="text-xl font-bold tracking-tight text-zinc-900 sm:text-2xl"
                style={{ color: BRAND }}
              >
                Shop by Category
              </h2>
              <Link
                href="/marketplace"
                className="text-sm font-semibold transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ color: BRAND }}
              >
                View all categories →
              </Link>
            </div>

            <ul
              aria-labelledby="shop-category-heading"
              className="grid w-full gap-3 [grid-template-columns:repeat(auto-fit,minmax(min(9.5rem,100%),1fr))] pb-px pt-0.5 sm:gap-4"
            >
                {CATEGORIES.map((cat) => (
                  <li key={cat.title} className="min-w-0">
                    <Link
                      href="/marketplace"
                      className="group block touch-manipulation rounded-2xl outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-emerald-900/25"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-zinc-100 ring-1 ring-zinc-100/80 transition group-hover:ring-emerald-900/15">
                        <Image
                          src={cat.image}
                          alt={cat.alt}
                          fill
                          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 200px"
                          className="object-cover transition duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="mt-2.5 flex min-h-10 items-center justify-between gap-2 sm:mt-3 sm:min-h-0 px-1">
                        <span className="min-w-0 flex-1 text-left text-[13px] font-semibold leading-snug text-zinc-900 sm:text-sm sm:text-[15px] hover:underline">
                          {cat.title}
                        </span>
                        <ArrowCircleIcon className="mt-0.5 h-7 w-7 shrink-0 sm:h-8 sm:w-8" aria-hidden />
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
          </div>

          {/* Why FarmlyLink — beside Shop on lg+; stacks when single column */}
          <div
            className="relative isolate min-h-0 min-w-0 overflow-hidden rounded-[1.35rem] border border-emerald-900/8 bg-[#e8f5ee] shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_16px_40px_-22px_rgba(15,23,42,0.1)] lg:col-span-5"
          >
            <div className="relative z-10 flex w-full gap-1 py-7 px-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative min-w-0 flex-1">
                <h2
                  id="why-farmlylink-heading"
                  className="text-xl font-bold leading-snug tracking-tight xl:text-[1.25rem] 2xl:text-2xl"
                  style={{ color: BRAND }}
                >
                  Why Choose FarmlyLink?
                </h2>
                <ul
                  aria-labelledby="why-farmlylink-heading"
                  className="mt-5 space-y-4 text-[15px] leading-relaxed text-zinc-800 sm:space-y-[1.15rem] sm:text-[15.5px] sm:leading-snug"
                >
                  {WHY_POINTS.map((text) => (
                    <li key={text} className="flex gap-3.5">
                      <CheckIcon />
                      <span className="pt-px">{text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="hidden shrink-0 min-[650px]:block"
                aria-hidden
              >
                <Image
                  src="/images/fruit_basket.png"
                  alt=""
                  width={200}
                  height={110}
                  className="h-auto max-w-full object-contain object-bottom"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
