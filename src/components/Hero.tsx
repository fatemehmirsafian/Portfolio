"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { Language, PROFILE, UI_COPY } from "@/data/portfolio";

interface HeroProps {
  lang: Language;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({ lang }: HeroProps) {
  const isEn = lang === "en";
  const DirectionalArrow = isEn ? ArrowRight : ArrowLeft;

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-between px-5 pb-10 pt-28 sm:px-8 lg:px-12 lg:pt-32"
    >
      <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Typography column */}
        <div className="relative z-10 lg:col-span-7">
          {/* Top hairline studio label */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="mb-7 flex items-center gap-3"
          >
            <span className="h-px w-10 bg-bronze" aria-hidden="true" />
            <span
              className={`text-xs text-bronze ${
                isEn ? "uppercase tracking-[0.26em]" : "font-medium"
              }`}
            >
              {PROFILE.studioTag[lang]}
            </span>
          </motion.div>

          {/* Main Name Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.08, ease: EASE }}
            className={`text-ivory ${
              isEn
                ? "font-display text-5xl font-medium leading-[0.98] tracking-[-0.02em] sm:text-7xl xl:text-[5.5rem]"
                : "text-4xl font-semibold leading-[1.22] sm:text-6xl xl:text-[4.5rem]"
            }`}
          >
            {PROFILE.name[lang]}
          </motion.h1>

          {/* Poetic architectural subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease: EASE }}
            className={`mt-5 max-w-xl text-ivory/90 ${
              isEn
                ? "font-display text-2xl italic font-normal leading-snug text-bronze-light sm:text-3xl"
                : "text-lg font-light leading-relaxed text-bronze-light sm:text-xl"
            }`}
          >
            {PROFILE.roleHeadline[lang]}
          </motion.p>

          {/* Lead description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease: EASE }}
            className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-[15px] sm:leading-8"
          >
            {PROFILE.heroLead[lang]}
          </motion.p>

          {/* Specialization tags */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.32, ease: EASE }}
            className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2.5"
          >
            {PROFILE.specializations.map((spec, idx) => (
              <div key={spec.en} className="flex items-center gap-4">
                <span
                  className={`text-xs text-ivory/85 ${
                    isEn ? "uppercase tracking-[0.16em]" : "font-normal"
                  }`}
                >
                  {spec[lang]}
                </span>
                {idx < PROFILE.specializations.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 rotate-45 bg-bronze/75"
                  />
                )}
              </div>
            ))}
          </motion.div>

          {/* Primary & secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.4, ease: EASE }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#works"
              className={`group inline-flex items-center gap-3 bg-bronze px-7 py-3.5 text-sm font-medium text-obsidian transition-all duration-300 hover:bg-bronze-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/70 ${
                isEn ? "tracking-[0.06em]" : ""
              }`}
            >
              <span>{UI_COPY.hero.ctaPrimary[lang]}</span>
              <DirectionalArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
            </a>

            <a
              href="#contact"
              className={`inline-flex items-center gap-2 border border-white/18 bg-surface/40 px-7 py-3.5 text-sm text-ivory backdrop-blur-sm transition-all duration-300 hover:border-bronze/65 hover:text-bronze-light ${
                isEn ? "tracking-[0.05em]" : ""
              }`}
            >
              {UI_COPY.hero.ctaSecondary[lang]}
            </a>
          </motion.div>
        </div>

        {/* Framed signature architectural plate */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.18, ease: EASE }}
          className="relative lg:col-span-5"
        >
          {/* Drafting frame outer coordinates */}
          <div className="relative p-3 sm:p-4">
            {/* Hairline architectural corners */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute start-0 top-0 h-7 w-7 border-s border-t border-bronze/70"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute end-0 top-0 h-7 w-7 border-e border-t border-bronze/35"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 start-0 h-7 w-7 border-b border-s border-bronze/35"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 end-0 h-7 w-7 border-b border-e border-bronze/70"
            />

            <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/10 bg-charcoal lg:aspect-[5/4]">
              <Image
                src={PROFILE.heroImage}
                alt={PROFILE.name[lang]}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center transition-transform duration-[1.4s] ease-out hover:scale-[1.03]"
              />
              {/* Subtle vignette + warm architectural shadow */}
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/15 to-obsidian/20" />

              {/* Plate caption inside frame */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 border-t border-white/10 bg-obsidian/55 px-5 py-4 backdrop-blur-md">
                <div>
                  <p
                    className={`text-[10px] text-bronze ${
                      isEn ? "uppercase tracking-[0.22em]" : ""
                    }`}
                  >
                    {UI_COPY.hero.featuredLabel[lang]}
                  </p>
                  <p
                    className="mt-1 font-mono text-[11px] text-ivory/75"
                    dir="ltr"
                  >
                    {PROFILE.heroCoordinates}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-bronze/80" dir="ltr">
                  01 / 08
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom studio metrics strip + scroll cue */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.55, ease: EASE }}
        className="mx-auto mt-14 flex w-full max-w-7xl flex-col gap-6 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="grid grid-cols-2 gap-x-10 gap-y-4 sm:flex sm:items-center">
          {PROFILE.stats.slice(0, 3).map((stat) => (
            <div key={stat.label.en} className="flex items-baseline gap-2.5">
              <span
                className="font-display text-2xl font-medium text-bronze sm:text-3xl"
                dir="ltr"
              >
                {stat.value}
              </span>
              <span className="text-xs text-muted">{stat.label[lang]}</span>
            </div>
          ))}
        </div>

        <a
          href="#about"
          className="group inline-flex items-center gap-2.5 self-start text-xs text-muted transition-colors hover:text-bronze sm:self-auto"
        >
          <span className={isEn ? "uppercase tracking-[0.18em]" : ""}>
            {UI_COPY.hero.scroll[lang]}
          </span>
          <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-1" />
        </a>
      </motion.div>
    </section>
  );
}
