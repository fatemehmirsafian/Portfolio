"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Building2, Check, Compass, Home, Sofa } from "lucide-react";
import {
  EXPERTISE,
  ExpertiseItem,
  Language,
  PROFILE,
  UI_COPY,
} from "@/data/portfolio";

interface AboutExpertiseProps {
  lang: Language;
}

const EASE = [0.22, 1, 0.36, 1] as const;

function ExpertiseIcon({ icon }: { icon: ExpertiseItem["icon"] }) {
  const props = { className: "h-5 w-5 text-terracotta", strokeWidth: 1.6 };
  switch (icon) {
    case "compass":
      return <Compass {...props} />;
    case "building":
      return <Building2 {...props} />;
    case "sofa":
      return <Sofa {...props} />;
    case "home":
      return <Home {...props} />;
  }
}

export function AboutExpertise({ lang }: AboutExpertiseProps) {
  const isEn = lang === "en";

  return (
    <div className="relative z-10">
      {/* STUDIO IN NUMBERS — Struxora 4-card warm rounded stats */}
      <section className="mx-auto max-w-[1240px] px-4 pb-12 pt-16 sm:px-6 lg:px-8 lg:pt-24">
        <div className="mb-8 flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-terracotta" />
          <span className="text-xs font-medium text-taupe">
            {UI_COPY.sections.statsTag[lang]}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {PROFILE.stats.map((item, idx) => (
            <motion.div
              key={item.label.en}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.6, delay: idx * 0.07, ease: EASE }}
              className="rounded-[20px] border border-stone bg-sand/70 p-6 sm:p-7"
            >
              <div
                className="text-3xl font-semibold tracking-tight text-espresso sm:text-4xl"
                dir="ltr"
              >
                {item.value}
              </div>
              <div className="my-4 h-px w-full bg-stone" />
              <div className="text-xs font-normal text-taupe sm:text-[13px]">
                {item.label[lang]}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ABOUT STUDIO — Two-column editorial image + story */}
      <section
        id="about"
        className="mx-auto max-w-[1240px] scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Rounded Architectural Feature Image */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.75, ease: EASE }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-[24px] bg-oat">
              <Image
                src={PROFILE.aboutImage}
                alt={PROFILE.name[lang]}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute bottom-4 start-4 rounded-full bg-canvas/92 px-4 py-2 text-xs font-medium text-espresso shadow-sm backdrop-blur-md">
                {PROFILE.name[lang]} • {PROFILE.contact.city[lang]}
              </div>
            </div>
          </motion.div>

          {/* Editorial Bio Content */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.75, delay: 0.1, ease: EASE }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-stone bg-sand px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-terracotta" />
              <span className="text-xs font-medium text-espresso">
                {UI_COPY.sections.aboutTag[lang]}
              </span>
            </div>

            <h2
              className={`mt-5 font-medium text-espresso ${
                isEn
                  ? "text-3xl leading-[1.15] tracking-[-0.025em] sm:text-[2.65rem]"
                  : "text-2xl leading-[1.4] sm:text-4xl"
              }`}
            >
              {PROFILE.bioTitle[lang]}
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-8 text-taupe sm:text-[15px]">
              {PROFILE.bioParagraphs.map((para, idx) => (
                <p key={idx}>{para[lang]}</p>
              ))}
            </div>

            {/* Highlights list */}
            <ul className="mt-7 grid gap-3 border-t border-stone pt-6 sm:grid-cols-2">
              {PROFILE.highlights.map((item) => (
                <li
                  key={item.en}
                  className="flex items-center gap-2.5 text-[13px] font-medium text-espresso"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-oat text-terracotta">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{item[lang]}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* OUR EXPERTISE — Full-bleed Struxora Warm Sand Section (#F5F1EB) */}
      <section
        id="expertise"
        className="scroll-mt-20 bg-sand py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          >
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-stone bg-canvas px-3.5 py-1.5">
                <span className="h-2 w-2 rounded-full bg-terracotta" />
                <span className="text-xs font-medium text-espresso">
                  {UI_COPY.sections.expertiseTag[lang]}
                </span>
              </div>
              <h2
                className={`mt-5 font-medium text-espresso ${
                  isEn
                    ? "text-3xl leading-[1.15] tracking-[-0.025em] sm:text-[2.65rem]"
                    : "text-2xl leading-[1.4] sm:text-4xl"
                }`}
              >
                {UI_COPY.sections.expertiseTitle[lang]}
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-taupe">
              {UI_COPY.sections.expertiseSubtitle[lang]}
            </p>
          </motion.div>

          {/* 4 Structured Rounded White Cards on Warm Sand */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EXPERTISE.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE }}
                className="group flex flex-col justify-between rounded-[22px] border border-stone bg-canvas p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgba(31,29,26,0.12)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sand transition-colors group-hover:bg-oat">
                      <ExpertiseIcon icon={item.icon} />
                    </span>
                    <span
                      className="font-mono text-xs font-medium text-taupe"
                      dir="ltr"
                    >
                      {item.index}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-semibold text-espresso">
                    {item.title[lang]}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-terracotta">
                    {item.subtitle[lang]}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-taupe">
                    {item.description[lang]}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-stone/80 pt-4">
                  {item.deliverables.map((del) => (
                    <li
                      key={del.en}
                      className="flex items-center gap-2 text-xs text-espresso/85"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
                      <span>{del[lang]}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
