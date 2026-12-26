"use client";

import { motion } from "framer-motion";
import { Building2, Compass, Home, Sofa } from "lucide-react";
import { EXPERTISE, ExpertiseItem, Language, PROFILE, UI_COPY } from "@/data/portfolio";

interface AboutExpertiseProps {
  lang: Language;
}

const EASE = [0.22, 1, 0.36, 1] as const;

function ExpertiseIcon({ icon }: { icon: ExpertiseItem["icon"] }) {
  const props = { className: "h-5 w-5 text-bronze", strokeWidth: 1.5 };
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
    <div className="relative z-10 px-5 sm:px-8 lg:px-12">
      {/* ABOUT */}
      <section
        id="about"
        className="mx-auto max-w-7xl scroll-mt-24 border-t border-white/8 py-24 lg:py-32"
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: label + quote */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.75, ease: EASE }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-bronze" aria-hidden="true" />
              <span
                className={`text-xs text-bronze ${
                  isEn ? "uppercase tracking-[0.22em]" : "font-medium"
                }`}
              >
                {UI_COPY.sections.aboutTag[lang]}
              </span>
            </div>

            <h2
              className={`mt-6 text-ivory ${
                isEn
                  ? "font-display text-4xl font-medium leading-[1.08] sm:text-5xl"
                  : "text-3xl font-semibold leading-[1.4] sm:text-4xl"
              }`}
            >
              {PROFILE.bioTitle[lang]}
            </h2>

            <blockquote
              className={`mt-8 border-s border-bronze/60 ps-5 text-bronze-light/90 ${
                isEn
                  ? "font-display text-xl italic leading-relaxed"
                  : "text-sm font-light leading-8 sm:text-base"
              }`}
            >
              {PROFILE.quote[lang]}
            </blockquote>
          </motion.div>

          {/* Right column: paragraphs + architectural metrics grid */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="flex flex-col justify-between gap-10 lg:col-span-7"
          >
            <div className="space-y-5 text-sm leading-8 text-muted sm:text-[15px] sm:leading-9">
              {PROFILE.bioParagraphs.map((para, idx) => (
                <p key={idx}>{para[lang]}</p>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-px border border-white/10 bg-white/10 sm:grid-cols-4">
              {PROFILE.stats.map((item) => (
                <div
                  key={item.label.en}
                  className="bg-charcoal/85 p-5 backdrop-blur-sm"
                >
                  <div
                    className="font-display text-3xl font-medium text-ivory"
                    dir="ltr"
                  >
                    {item.value}
                  </div>
                  <div className="mt-1.5 text-xs leading-relaxed text-muted">
                    {item.label[lang]}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* EXPERTISE */}
      <section
        id="expertise"
        className="mx-auto max-w-7xl scroll-mt-24 border-t border-white/8 py-24 lg:py-28"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-bronze" aria-hidden="true" />
              <span
                className={`text-xs text-bronze ${
                  isEn ? "uppercase tracking-[0.22em]" : "font-medium"
                }`}
              >
                {UI_COPY.sections.expertiseTag[lang]}
              </span>
            </div>
            <h2
              className={`mt-4 text-ivory ${
                isEn
                  ? "font-display text-4xl font-medium leading-tight sm:text-5xl"
                  : "text-3xl font-semibold sm:text-4xl"
              }`}
            >
              {UI_COPY.sections.expertiseTitle[lang]}
            </h2>
          </div>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERTISE.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE }}
              className="group relative flex flex-col justify-between border border-white/10 bg-surface/65 p-7 backdrop-blur-md transition-all duration-500 hover:border-bronze/50 hover:bg-surface/90"
            >
              {/* Top corner architectural mark */}
              <span
                aria-hidden="true"
                className="absolute end-0 top-0 h-px w-0 bg-bronze transition-all duration-500 group-hover:w-full"
              />

              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center border border-bronze/30 bg-charcoal transition-colors duration-300 group-hover:border-bronze/70">
                    <ExpertiseIcon icon={item.icon} />
                  </span>
                  <span
                    className="font-mono text-xs text-bronze/70"
                    dir="ltr"
                  >
                    {item.index}
                  </span>
                </div>

                <h3
                  className={`mt-7 text-xl font-medium text-ivory ${
                    isEn ? "font-display text-2xl" : ""
                  }`}
                >
                  {item.title[lang]}
                </h3>
                <p
                  className={`mt-1 text-xs text-bronze/90 ${
                    isEn ? "uppercase tracking-[0.12em]" : ""
                  }`}
                >
                  {item.subtitle[lang]}
                </p>

                <p className="mt-5 text-sm leading-7 text-muted">
                  {item.description[lang]}
                </p>
              </div>

              <ul className="mt-7 space-y-2 border-t border-white/8 pt-5">
                {item.deliverables.map((del) => (
                  <li
                    key={del.en}
                    className="flex items-center gap-2.5 text-xs text-ivory/75"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 shrink-0 rotate-45 bg-bronze/80"
                    />
                    <span>{del[lang]}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
