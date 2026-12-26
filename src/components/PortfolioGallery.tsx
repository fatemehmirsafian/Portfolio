"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import {
  Language,
  ProjectCategory,
  PROJECTS,
  UI_COPY,
} from "@/data/portfolio";
import { ProjectLightbox } from "./ProjectLightbox";

interface PortfolioGalleryProps {
  lang: Language;
}

type FilterKey = "all" | ProjectCategory;

const FILTER_KEYS: FilterKey[] = [
  "all",
  "villa",
  "facade",
  "interior",
  "architecture",
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function PortfolioGallery({ lang }: PortfolioGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const isEn = lang === "en";
  const CornerIcon = isEn ? ArrowUpRight : ArrowUpLeft;

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return PROJECTS;
    return PROJECTS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const counts = useMemo(() => {
    return FILTER_KEYS.reduce<Record<FilterKey, number>>(
      (acc, key) => {
        acc[key] =
          key === "all"
            ? PROJECTS.length
            : PROJECTS.filter((p) => p.category === key).length;
        return acc;
      },
      { all: 0, architecture: 0, villa: 0, facade: 0, interior: 0 }
    );
  }, []);

  const handleNavigate = (direction: -1 | 1) => {
    if (selectedIndex === null) return;
    const total = filteredProjects.length;
    setSelectedIndex((selectedIndex + direction + total) % total);
  };

  const activeProject =
    selectedIndex !== null ? filteredProjects[selectedIndex] ?? null : null;

  return (
    <section
      id="works"
      className="relative z-10 mx-auto max-w-[1240px] scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      {/* Struxora Section Header + Rounded Filter Pills */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.7, ease: EASE }}
        className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
      >
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-stone bg-sand px-3.5 py-1.5">
            <span className="h-2 w-2 rounded-full bg-terracotta" />
            <span className="text-xs font-medium text-espresso">
              {UI_COPY.sections.worksTag[lang]}
            </span>
          </div>

          <h2
            className={`mt-5 font-medium text-espresso ${
              isEn
                ? "text-3xl leading-[1.15] tracking-[-0.025em] sm:text-[2.65rem]"
                : "text-2xl leading-[1.4] sm:text-4xl"
            }`}
          >
            {UI_COPY.sections.worksTitle[lang]}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-taupe">
            {UI_COPY.sections.worksSubtitle[lang]}
          </p>
        </div>

        {/* Rounded Category Filter Bar */}
        <div
          role="tablist"
          aria-label={isEn ? "Filter projects" : "فیلتر پروژه‌ها"}
          className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-stone bg-sand p-1.5 sm:rounded-full"
        >
          {FILTER_KEYS.map((key) => {
            const active = activeFilter === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveFilter(key);
                  setSelectedIndex(null);
                }}
                className={`relative flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  active ? "text-canvas" : "text-taupe hover:text-espresso"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="struxora-filter-pill"
                    transition={{ duration: 0.3, ease: EASE }}
                    className="absolute inset-0 rounded-full bg-espresso"
                  />
                )}
                <span className="relative z-10">
                  {UI_COPY.filters[key][lang]}
                </span>
                <span
                  className={`relative z-10 font-mono text-[10px] ${
                    active ? "text-white/70" : "text-taupe/80"
                  }`}
                  dir="ltr"
                >
                  {counts[key]}
                </span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Struxora 2-Column Editorial Project Grid */}
      <motion.div
        key={activeFilter}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2"
      >
        {filteredProjects.map((project, index) => (
          <article key={project.id} className="group">
            <button
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`${project.title[lang]} — ${UI_COPY.lightbox.inspect[lang]}`}
              className="block w-full text-start focus-visible:outline-none"
            >
              {/* Rounded Image Container (Struxora 24px radius + top-start category pill) */}
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[24px] bg-oat">
                <Image
                  src={project.image}
                  alt={project.title[lang]}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />

                {/* Subtle bottom gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-umbrage/45 via-transparent to-transparent opacity-40 transition-opacity duration-300 group-hover:opacity-70" />

                {/* Top Category Pill with Terracotta Dot (exact Struxora motif) */}
                <div className="absolute start-4 top-4 inline-flex items-center gap-2 rounded-full bg-canvas/92 px-3.5 py-1.5 text-xs font-medium text-espresso shadow-sm backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
                  <span>{project.categoryLabel[lang]}</span>
                </div>

                {/* Hover floating inspect circle */}
                <span className="absolute bottom-4 end-4 flex h-10 w-10 translate-y-1 items-center justify-center rounded-full bg-canvas text-espresso opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <CornerIcon className="h-4 w-4" />
                </span>
              </div>

              {/* Clean Below-Image Info (Struxora style) */}
              <div className="mt-4 px-1">
                <div className="flex items-center gap-2 text-xs text-taupe">
                  <span>{project.location[lang]}</span>
                  <span className="text-stone">•</span>
                  <span dir="ltr">{project.year}</span>
                  <span className="text-stone">•</span>
                  <span>{project.area[lang]}</span>
                </div>

                <h3 className="mt-1.5 text-lg font-semibold text-espresso transition-colors group-hover:text-terracotta sm:text-xl">
                  {project.title[lang]}
                </h3>

                <p className="mt-1.5 line-clamp-2 text-sm leading-7 text-taupe">
                  {project.summary[lang]}
                </p>
              </div>
            </button>
          </article>
        ))}
      </motion.div>

      {/* Full-Screen Lightbox Modal */}
      <ProjectLightbox
        project={activeProject}
        lang={lang}
        currentIndex={selectedIndex !== null ? selectedIndex + 1 : 0}
        totalCount={filteredProjects.length}
        onClose={() => setSelectedIndex(null)}
        onPrev={() => handleNavigate(-1)}
        onNext={() => handleNavigate(1)}
      />
    </section>
  );
}
