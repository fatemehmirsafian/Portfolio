"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Language, PROFILE, UI_COPY } from "@/data/portfolio";

interface HeroProps {
  lang: Language;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({ lang }: HeroProps) {
  const isEn = lang === "en";

  return (
    <section id="top" className="relative z-10 px-3 pb-8 pt-2 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1240px]">
        {/* Struxora Signature Rounded Hero Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="relative flex min-h-[640px] flex-col justify-between overflow-hidden rounded-[24px] bg-umbrage p-6 sm:min-h-[720px] sm:rounded-[28px] sm:p-11 lg:p-14"
        >
          {/* Full-bleed Architectural Photography */}
          <Image
            src={PROFILE.heroImage}
            alt={PROFILE.name[lang]}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1240px"
            className="object-cover object-center"
          />

          {/* Struxora Warm Dark Gradient Overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(20, 18, 15, 0.52) 0%, rgba(20, 18, 15, 0.18) 45%, rgba(20, 18, 15, 0.78) 100%)",
            }}
          />

          {/* Top Bar inside Hero Card: Compact Studio Badge + Small Architect Name */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
            className="relative z-10 flex flex-wrap items-center justify-between gap-3"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/12 px-4 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-terracotta" />
              <span className="text-xs font-medium text-white/95">
                {PROFILE.studioTag[lang]}
              </span>
            </div>

            {/* Subtle, refined name pill — intentionally small & understated */}
            <span className="rounded-full border border-white/20 bg-black/25 px-3.5 py-1 text-xs font-normal text-white/85 backdrop-blur-md">
              {PROFILE.name[lang]}
            </span>
          </motion.div>

          {/* Bottom Content Row: Editorial Headline + CTAs + Struxora Glass Panel */}
          <div className="relative z-10 mt-20 grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.16, ease: EASE }}
                className={`font-medium text-white ${
                  isEn
                    ? "text-3xl leading-[1.08] tracking-[-0.03em] sm:text-5xl lg:text-[3.35rem]"
                    : "text-2xl leading-[1.35] sm:text-4xl lg:text-[2.75rem]"
                }`}
              >
                {PROFILE.roleHeadline[lang]}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.24, ease: EASE }}
                className="mt-4 max-w-xl text-sm leading-7 text-white/80 sm:text-[15px]"
              >
                {PROFILE.heroLead[lang]}
              </motion.p>

              {/* Struxora Pill Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.32, ease: EASE }}
                className="mt-7 flex flex-wrap items-center gap-3.5"
              >
                <a
                  href="#works"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-[14px] font-medium text-espresso transition-all duration-300 hover:bg-sand"
                >
                  <span>{UI_COPY.hero.ctaPrimary[lang]}</span>
                  <span className="h-2 w-2 rounded-full bg-terracotta transition-transform duration-300 group-hover:scale-125" />
                </a>

                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-[14px] font-medium text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20"
                >
                  <span>{UI_COPY.hero.ctaSecondary[lang]}</span>
                  <span className="h-2 w-2 rounded-full bg-terracotta" />
                </a>
              </motion.div>
            </div>

            {/* Struxora Frosted Glass Specialization Panel */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.36, ease: EASE }}
              className="grid grid-cols-1 gap-2.5 rounded-[20px] border border-white/25 bg-white/12 p-4 backdrop-blur-xl sm:grid-cols-3 lg:col-span-5"
            >
              {PROFILE.specializations.map((tile) => (
                <div
                  key={tile.index}
                  className="rounded-[14px] bg-white/8 p-3.5 transition-colors hover:bg-white/14"
                >
                  <span
                    className="block font-mono text-[11px] text-white/65"
                    dir="ltr"
                  >
                    {tile.index}
                  </span>
                  <p className="mt-2 text-[13px] font-medium text-white">
                    {tile.title[lang]}
                  </p>
                  <p className="mt-0.5 text-[11px] text-white/70">
                    {tile.caption[lang]}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
