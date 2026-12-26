"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Ruler,
  X,
} from "lucide-react";
import { Language, ProjectItem, UI_COPY } from "@/data/portfolio";

interface ProjectLightboxProps {
  project: ProjectItem | null;
  lang: Language;
  currentIndex: number;
  totalCount: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function ProjectLightbox({
  project,
  lang,
  currentIndex,
  totalCount,
  onClose,
  onPrev,
  onNext,
}: ProjectLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const isEn = lang === "en";

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Move focus to close control on open
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight") {
        if (isEn) onNext();
        else onPrev();
      } else if (event.key === "ArrowLeft") {
        if (isEn) onPrev();
        else onNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = originalOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [project, isEn, onClose, onNext, onPrev]);

  const handleInquireClick = () => {
    onClose();
    const target = document.getElementById("contact");
    if (target) {
      window.setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth" });
      }, 150);
    }
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-project-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/94 p-3 backdrop-blur-xl sm:p-6 lg:p-10"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.35, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden border border-white/14 bg-charcoal shadow-2xl lg:grid lg:grid-cols-12"
          >
            {/* Top-right / end close button */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={UI_COPY.lightbox.close[lang]}
              className="absolute end-4 top-4 z-20 flex h-10 w-10 items-center justify-center border border-white/15 bg-obsidian/80 text-ivory backdrop-blur-md transition-colors hover:border-bronze hover:text-bronze focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
            >
              <X className="h-4 w-4" />
            </button>

            {/* High-Res Image Inspection Stage */}
            <div className="relative flex min-h-[38vh] items-center justify-center bg-obsidian lg:col-span-7 lg:min-h-[72vh]">
              <Image
                src={project.image}
                alt={project.title[lang]}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-contain p-2 sm:p-4"
                priority
              />

              {/* Bottom counter & nav overlay */}
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4">
                <span
                  className="border border-white/15 bg-obsidian/80 px-3 py-1.5 font-mono text-xs text-bronze backdrop-blur-md"
                  dir="ltr"
                >
                  {String(currentIndex).padStart(2, "0")} /{" "}
                  {String(totalCount).padStart(2, "0")}
                </span>

                {totalCount > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={onPrev}
                      aria-label={UI_COPY.lightbox.prev[lang]}
                      className="flex h-9 w-9 items-center justify-center border border-white/15 bg-obsidian/80 text-ivory backdrop-blur-md transition-colors hover:border-bronze hover:text-bronze"
                    >
                      {isEn ? (
                        <ChevronLeft className="h-4 w-4" />
                      ) : (
                        <ChevronRight className="h-4 w-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={onNext}
                      aria-label={UI_COPY.lightbox.next[lang]}
                      className="flex h-9 w-9 items-center justify-center border border-white/15 bg-obsidian/80 text-ivory backdrop-blur-md transition-colors hover:border-bronze hover:text-bronze"
                    >
                      {isEn ? (
                        <ChevronRight className="h-4 w-4" />
                      ) : (
                        <ChevronLeft className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Project Architectural Specification Sheet */}
            <div className="flex flex-col justify-between overflow-y-auto border-t border-white/10 bg-surface/90 p-6 sm:p-8 lg:col-span-5 lg:border-s lg:border-t-0">
              <div>
                <div className="flex items-center gap-2.5 pe-12">
                  <span
                    className={`border border-bronze/40 bg-bronze/10 px-2.5 py-1 text-[10px] text-bronze ${
                      isEn ? "uppercase tracking-[0.18em]" : ""
                    }`}
                  >
                    {project.categoryLabel[lang]}
                  </span>
                  <span className="font-mono text-xs text-muted" dir="ltr">
                    #{project.index}
                  </span>
                </div>

                <h3
                  id="lightbox-project-title"
                  className={`mt-5 text-ivory ${
                    isEn
                      ? "font-display text-3xl font-medium leading-tight sm:text-4xl"
                      : "text-2xl font-semibold leading-snug"
                  }`}
                >
                  {project.title[lang]}
                </h3>

                <p className="mt-4 text-sm leading-7 text-muted sm:leading-8">
                  {project.summary[lang]}
                </p>

                {/* Specification Grid */}
                <dl className="mt-7 grid grid-cols-2 gap-4 border-y border-white/10 py-5 text-xs">
                  <div>
                    <dt className="flex items-center gap-1.5 text-muted/80">
                      <MapPin className="h-3.5 w-3.5 text-bronze" />
                      <span>{UI_COPY.lightbox.location[lang]}</span>
                    </dt>
                    <dd className="mt-1.5 font-medium text-ivory">
                      {project.location[lang]}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted/80">
                      {UI_COPY.lightbox.year[lang]}
                    </dt>
                    <dd
                      className="mt-1.5 font-mono font-medium text-ivory"
                      dir="ltr"
                    >
                      {project.year}
                    </dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1.5 text-muted/80">
                      <Ruler className="h-3.5 w-3.5 text-bronze" />
                      <span>{UI_COPY.lightbox.area[lang]}</span>
                    </dt>
                    <dd className="mt-1.5 font-medium text-ivory">
                      {project.area[lang]}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted/80">
                      {UI_COPY.lightbox.status[lang]}
                    </dt>
                    <dd className="mt-1.5 font-medium text-ivory/90">
                      {project.status[lang]}
                    </dd>
                  </div>
                </dl>

                {/* Material Palette */}
                <div className="mt-6">
                  <h4
                    className={`text-xs text-bronze ${
                      isEn ? "uppercase tracking-[0.16em]" : "font-medium"
                    }`}
                  >
                    {UI_COPY.lightbox.materials[lang]}
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.materials.map((mat) => (
                      <span
                        key={mat.en}
                        className="border border-white/12 bg-charcoal px-3 py-1.5 text-xs text-ivory/85"
                      >
                        {mat[lang]}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Scope of Work */}
                <div className="mt-6">
                  <h4
                    className={`text-xs text-bronze ${
                      isEn ? "uppercase tracking-[0.16em]" : "font-medium"
                    }`}
                  >
                    {UI_COPY.lightbox.deliverables[lang]}
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {project.deliverables.map((del) => (
                      <li
                        key={del.en}
                        className="flex items-center gap-2.5 text-xs text-ivory/80"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1 w-1 rotate-45 bg-bronze"
                        />
                        <span>{del[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                type="button"
                onClick={handleInquireClick}
                className="mt-8 inline-flex w-full items-center justify-center gap-2.5 bg-bronze px-6 py-3.5 text-sm font-medium text-obsidian transition-colors hover:bg-bronze-light"
              >
                <span>{UI_COPY.lightbox.inquireCta[lang]}</span>
                {isEn ? (
                  <ArrowRight className="h-4 w-4" />
                ) : (
                  <ArrowLeft className="h-4 w-4" />
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
