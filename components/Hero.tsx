import Image from "next/image";
import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/business";

const FACTS = [
  { value: `${BUSINESS_INFO.reviewRating} ★`, label: `Google rating · ${BUSINESS_INFO.reviewCount} reviews` },
  { value: "24 hours", label: "Quote replies on weekdays" },
  { value: "Veteran", label: "Owned & operated" },
];

export default function Hero() {
  return (
    // -mt-20 slides the photo up under the see-through navbar (main has pt-20).
    <section
      id="home"
      aria-label="Homepage hero"
      className="relative -mt-20 flex min-h-[100svh] flex-col justify-end overflow-hidden bg-surface-900"
    >
      <Image
        src="/images/gallery/all/IMG_6716.jpg"
        alt="Blue BMW XM under the hexagon lights at KAR FX Customs"
        fill
        priority
        sizes="100vw"
        className="hero-zoom object-cover object-[72%_center] brightness-110"
      />
      {/* Light shading only where the text sits (left), the navbar (top) and the stats (bottom) */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-transparent" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-surface-900 via-transparent to-black/35" aria-hidden="true" />
      {/* Phones stack the text over the car, so they get a touch more shade */}
      <div className="absolute inset-0 bg-black/25 md:hidden" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-10 pt-36 sm:px-6 md:pt-40 lg:px-8 lg:pt-36">
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(350px,420px)] lg:items-end lg:gap-10 xl:gap-14">
          <div>
            {/* The award, first thing on the page; taps through to the RestorFX section that explains it */}
            <a
              href="#restorfx"
              className="mb-8 inline-flex items-center gap-4 rounded-2xl bg-black/50 p-2 pr-5 ring-1 ring-white/15 backdrop-blur-md transition-colors hover:ring-gold-500/60"
            >
              <Image
                src="/images/services/partners/restorfx/best-of-business-2025.png"
                alt=""
                width={1033}
                height={969}
                sizes="(min-width: 768px) 86px, 69px"
                priority
                className="h-16 w-auto md:h-20"
              />
              <span className="leading-tight">
                <span className="block text-base font-semibold text-white md:text-lg">Best of Business 2025</span>
                <span className="mt-1 block text-sm text-white/75">Auto restoration in Raleigh · RestorFX Raleigh</span>
              </span>
            </a>
            <h1 className="font-editorial text-[clamp(3.1rem,5.6vw,5.75rem)] font-semibold leading-[0.94] tracking-[-0.01em] text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.5)]">
              The Detail Makes
              <br />
              <span className="inline-block text-gold-gradient italic [text-shadow:none] drop-shadow-[0_2px_14px_rgba(0,0,0,0.45)]">the Difference.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/90 [text-shadow:0_1px_12px_rgba(0,0,0,0.6)]">
              Paint protection film, wraps, tint, ceramic coating and detailing in Raleigh. Tell us about your vehicle, and we
              will help you find the best option for it.
            </p>
          </div>

          <aside
            aria-labelledby="hero-holiday-hours"
            className="noise-overlay relative mt-8 overflow-hidden rounded-[24px] bg-surface-900/85 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.55)] ring-1 ring-gold-500/35 backdrop-blur-md sm:p-7 lg:mt-0"
          >
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/70 to-transparent"
              aria-hidden="true"
            />
            <div className="relative">
              <h2
                id="hero-holiday-hours"
                className="font-editorial text-[1.85rem] font-semibold leading-[1.06] text-white sm:text-[2.1rem]"
              >
                Merry Christmas &amp; <span className="text-gold-gradient italic">holiday&nbsp;hours.</span>
              </h2>
              <p className="mt-2.5 text-base leading-snug text-white/85">
                Thank you for trusting us with your vehicles this year — here are our hours so you can plan ahead.
              </p>

              <dl className="mt-5 space-y-2.5">
                <div className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
                  <dt className="text-sm font-semibold text-gold-400">Open as usual</dt>
                  <dd className="mt-0.5 text-base font-bold leading-snug text-white sm:text-[1.0625rem]">
                    Through Thursday, December&nbsp;24
                  </dd>
                </div>

                <div className="rounded-xl border border-gold-500/45 bg-gold-500/[0.12] px-4 py-3.5">
                  <dt className="text-sm font-semibold text-gold-300">Closed</dt>
                  <dd className="mt-0.5 text-[1.0625rem] font-bold leading-snug text-white sm:text-lg">
                    Friday, December&nbsp;25 <span className="font-medium text-white/85">through</span> Sunday, January&nbsp;3
                  </dd>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
                  <dt className="text-sm font-semibold text-gold-400">Back open</dt>
                  <dd className="mt-0.5 text-base font-bold leading-snug text-white sm:text-[1.0625rem]">
                    Monday, January&nbsp;4
                  </dd>
                  <dd className="mt-1 text-sm text-white/85 sm:text-[0.9375rem]">
                    <span className="whitespace-nowrap">Monday to Friday</span> ·{" "}
                    <span className="whitespace-nowrap">8:00&nbsp;AM to 5:00&nbsp;PM</span>
                  </dd>
                </div>
              </dl>

              <div className="mt-4 border-t border-white/10 pt-3.5">
                <p className="text-sm text-white/75">Warm wishes from</p>
                <p className="mt-0.5 font-editorial text-xl font-semibold leading-snug text-white sm:text-[1.3rem]">
                  <span className="whitespace-nowrap">Restor FX Raleigh &amp;</span>{" "}
                  <span className="whitespace-nowrap">K.A.R. FX CUSTOMS</span>
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* Get a quote lives in the header and the phone bar; "Our work" is in the header from lg up */}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4 lg:hidden">
          <Link href="/portfolio" className="btn-ghost">
            View our work
          </Link>
        </div>

        <dl className="mt-10 grid grid-cols-3 gap-y-6 border-t border-white/15 pt-7 [text-shadow:0_1px_10px_rgba(0,0,0,0.6)] lg:mt-12">
          {FACTS.map((fact) => (
            <div key={fact.value} className="border-l border-white/10 pl-4 pr-2 first:border-l-0 first:pl-0 md:pl-6">
              <dt className="sr-only">{fact.label}</dt>
              <dd className="text-xl font-bold text-white sm:text-2xl md:text-[1.6rem]">{fact.value}</dd>
              <dd className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
                {fact.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
