"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpLeft, ArrowUpRight, Maximize2 } from "lucide-react";
import {
  Language,
  ProjectCategory,
  ProjectItem,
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

function getAspectClass(aspect: ProjectItem["aspect"]) {
  switch (aspect) {
    case "portrait":
      return "aspect-[3/4]";
    case "landscape":
      return "aspect-[16/10]";
    default:
      return "aspect-[4/3]";
  }
}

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

  const handleOpenProject = (index: number) => {
    setSelectedIndex(index);
  };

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
      className="relative z-10 mx-auto max-w-7xl scroll-mt-24 border-t border-white/8 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.7, ease: EASE }}
        className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
      >
        <div>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-bronze" aria-hidden="true" />
            <span
              className={`text-xs text-bronze ${
                isEn ? "uppercase tracking-[0.22em]" : "font-medium"
              }`}
            >
              {UI_COPY.sections.worksTag[lang]}
            </span>
          </div>
          <h2
            className={`mt-4 text-ivory ${
              isEn
                ? "font-display text-4xl font-medium leading-tight sm:text-5xl"
                : "text-3xl font-semibold sm:text-4xl"
            }`}
          >
            {UI_COPY.sections.worksTitle[lang]}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
            {UI_COPY.sections.worksSubtitle[lang]}
          </p>
        </div>

        {/* Interactive category filter tabs */}
        <div
          role="tablist"
          aria-label={isEn ? "Filter projects by category" : "فیلتر پروژه‌ها بر اساس دسته‌بندی"}
          className="flex flex-wrap items-center gap-2 border border-white/10 bg-charcoal/75 p-1.5 backdrop-blur-md"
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
                className={`relative flex items-center gap-1.5 px-4 py-2 text-xs transition-colors duration-300 ${
                  active ? "text-obsidian font-medium" : "text-muted hover:text-ivory"
                } ${isEn ? "uppercase tracking-[0.12em]" : ""}`}
              >
                {active && (
                  <motion.span
                    layoutId="portfolio-filter-pill"
                    transition={{ duration: 0.35, ease: EASE }}
                    className="absolute inset-0 bg-bronze"
                  />
                )}
                <span className="relative z-10">
                  {UI_COPY.filters[key][lang]}
                </span>
                <span
                  className={`relative z-10 font-mono text-[10px] ${
                    active ? "text-obsidian/70" : "text-bronze/70"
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

      {/* Subtle sample notice */}
      <div className="mt-6 flex items-center gap-2.5 text-xs text-muted/80">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-bronze/70" aria-hidden="true" />
        <p>{UI_COPY.sections.sampleNotice[lang]}</p>
      </div>

      {/* Responsive Editorial Masonry Grid */}
      <motion.div
        key={activeFilter}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="mt-12 columns-1 gap-6 space-y-6 md:columns-2 lg:columns-3"
      >
        {filteredProjects.map((project, index) => (
          <article
            key={project.id}
            className="group break-inside-avoid overflow-hidden border border-white/10 bg-surface/65 backdrop-blur-sm transition-colors duration-500 hover:border-bronze/55"
          >
            <button
              type="button"
              onClick={() => handleOpenProject(index)}
              aria-label={`${project.title[lang]} — ${UI_COPY.lightbox.inspect[lang]}`}
              className="block w-full text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
            >
              {/* Image wrapper */}
              <div
                className={`relative w-full overflow-hidden bg-charcoal ${getAspectClass(
                  project.aspect
                )}`}
              >
                <Image
                  src={project.image}
                  alt={project.title[lang]}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Moody scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />

                {/* Top index + zoom affordance */}
                <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                  <span
                    className="border border-white/15 bg-obsidian/65 px-2.5 py-1 font-mono text-[10px] text-bronze backdrop-blur-md"
                    dir="ltr"
                  >
                    {project.index}
                  </span>
                  <span className="flex h-8 w-8 translate-y-1 items-center justify-center border border-bronze/40 bg-obsidian/70 text-bronze opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </div>

                {/* Hover inspect cue */}
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2">
                  <span
                    className={`border border-bronze/35 bg-obsidian/70 px-2.5 py-1 text-[10px] text-bronze-light backdrop-blur-md ${
                      isEn ? "uppercase tracking-[0.14em]" : ""
                    }`}
                  >
                    {project.categoryLabel[lang]}
                  </span>
                  <span
                    className="font-mono text-[11px] text-ivory/80"
                    dir="ltr"
                  >
                    {project.year}
                  </span>
                </div>
              </div>

              {/* Card meta footer */}
              <div className="flex items-start justify-between gap-4 border-t border-white/8 p-5">
                <div>
                  <h3
                    className={`text-base font-medium text-ivory transition-colors duration-300 group-hover:text-bronze-light ${
                      isEn ? "font-display text-xl" : ""
                    }`}
                  >
                    {project.title[lang]}
                  </h3>
                  <p className="mt-1 text-xs text-muted">
                    {project.location[lang]}
                    <span className="mx-2 text-white/20">•</span>
                    {project.area[lang]}
                  </p>
                </div>

                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center border border-white/12 text-muted transition-all duration-300 group-hover:border-bronze/60 group-hover:text-bronze">
                  <CornerIcon className="h-4 w-4" />
                </span>
              </div>
            </button>
          </article>
        ))}
      </motion.div>

      {/* Full-Screen Accessible Lightbox */}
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
