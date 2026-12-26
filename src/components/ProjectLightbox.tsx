"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-umbrage/75 p-3 backdrop-blur-md sm:p-6 lg:p-10"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-[26px] border border-stone bg-canvas shadow-2xl lg:grid lg:grid-cols-12"
          >
            {/* Close button */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={UI_COPY.lightbox.close[lang]}
              className="absolute end-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-stone bg-canvas/90 text-espresso shadow-sm backdrop-blur-md transition-colors hover:bg-sand"
            >
              <X className="h-4 w-4" />
            </button>

            {/* High-Res Image Stage */}
            <div className="relative flex min-h-[38vh] items-center justify-center bg-umbrage lg:col-span-7 lg:min-h-[70vh]">
              <Image
                src={project.image}
                alt={project.title[lang]}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-contain p-3 sm:p-5"
                priority
              />

              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4">
                <span
                  className="rounded-full bg-white/15 px-3.5 py-1.5 font-mono text-xs text-white backdrop-blur-md"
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
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white/30"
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
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white/30"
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

            {/* Warm Light Project Details Panel */}
            <div className="flex flex-col justify-between overflow-y-auto bg-canvas p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-sand px-3.5 py-1.5 text-xs font-medium text-espresso">
                  <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
                  <span>{project.categoryLabel[lang]}</span>
                </div>

                <h3
                  id="lightbox-project-title"
                  className="mt-4 text-2xl font-semibold text-espresso sm:text-3xl"
                >
                  {project.title[lang]}
                </h3>

                <p className="mt-3 text-sm leading-7 text-taupe">
                  {project.summary[lang]}
                </p>

                <dl className="mt-6 grid grid-cols-2 gap-4 rounded-2xl bg-sand/80 p-4 text-xs">
                  <div>
                    <dt className="flex items-center gap-1.5 text-taupe">
                      <MapPin className="h-3.5 w-3.5 text-terracotta" />
                      <span>{UI_COPY.lightbox.location[lang]}</span>
                    </dt>
                    <dd className="mt-1 font-medium text-espresso">
                      {project.location[lang]}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-taupe">
                      {UI_COPY.lightbox.year[lang]}
                    </dt>
                    <dd
                      className="mt-1 font-mono font-medium text-espresso"
                      dir="ltr"
                    >
                      {project.year}
                    </dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1.5 text-taupe">
                      <Ruler className="h-3.5 w-3.5 text-terracotta" />
                      <span>{UI_COPY.lightbox.area[lang]}</span>
                    </dt>
                    <dd className="mt-1 font-medium text-espresso">
                      {project.area[lang]}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-taupe">
                      {UI_COPY.lightbox.status[lang]}
                    </dt>
                    <dd className="mt-1 font-medium text-espresso">
                      {project.status[lang]}
                    </dd>
                  </div>
                </dl>

                {/* Materials */}
                <div className="mt-6">
                  <h4 className="text-xs font-semibold text-espresso">
                    {UI_COPY.lightbox.materials[lang]}
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {project.materials.map((mat) => (
                      <span
                        key={mat.en}
                        className="rounded-full border border-stone bg-sand/60 px-3 py-1 text-xs text-espresso"
                      >
                        {mat[lang]}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Deliverables */}
                <div className="mt-5">
                  <h4 className="text-xs font-semibold text-espresso">
                    {UI_COPY.lightbox.deliverables[lang]}
                  </h4>
                  <ul className="mt-2.5 space-y-1.5">
                    {project.deliverables.map((del) => (
                      <li
                        key={del.en}
                        className="flex items-center gap-2 text-xs text-taupe"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
                        <span>{del[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                type="button"
                onClick={handleInquireClick}
                className="mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-espresso px-6 py-3.5 text-sm font-medium text-canvas transition-colors hover:bg-umbrage"
              >
                <span>{UI_COPY.lightbox.inquireCta[lang]}</span>
                <span className="h-2 w-2 rounded-full bg-terracotta" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
