"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Language, PROFILE, UI_COPY } from "@/data/portfolio";

interface NavbarProps {
  lang: Language;
  onToggleLang: (next: Language) => void;
}

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isEn = lang === "en";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#top", label: UI_COPY.nav.home[lang] },
    { href: "#about", label: UI_COPY.nav.about[lang] },
    { href: "#works", label: UI_COPY.nav.works[lang] },
    { href: "#expertise", label: UI_COPY.nav.expertise[lang] },
    { href: "#contact", label: UI_COPY.nav.contact[lang] },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-stone/80 bg-canvas/90 backdrop-blur-xl"
          : "bg-canvas/80 backdrop-blur-md"
      }`}
    >
      <nav
        aria-label={isEn ? "Primary navigation" : "منوی اصلی"}
        className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Subtle, refined brand wordmark (compact font size as requested) */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 focus-visible:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-espresso text-[11px] font-semibold tracking-wider text-canvas transition-transform duration-300 group-hover:scale-105">
            {PROFILE.monogram}
          </span>
          <span
            className={`text-[14px] font-medium text-espresso sm:text-[15px] ${
              isEn ? "tracking-[-0.01em]" : ""
            }`}
          >
            {PROFILE.name[lang]}
          </span>
        </a>

        {/* Centered clean links (Struxora style) */}
        <ul className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-[14px] font-normal text-taupe transition-colors duration-200 hover:text-espresso"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Actions: Language Pill + Struxora Dark Pill CTA with terracotta dot */}
        <div className="hidden items-center gap-3 md:flex">
          <div
            role="group"
            aria-label={isEn ? "Language switcher" : "تغییر زبان"}
            className="flex items-center rounded-full border border-stone bg-sand p-0.5 text-[11px]"
          >
            {(["fa", "en"] as const).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onToggleLang(code)}
                  aria-pressed={active}
                  className={`relative rounded-full px-2.5 py-1 font-medium uppercase tracking-wider transition-colors ${
                    active ? "text-canvas" : "text-taupe hover:text-espresso"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="lang-pill-nav"
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 rounded-full bg-espresso"
                    />
                  )}
                  <span className="relative z-10">{code.toUpperCase()}</span>
                </button>
              );
            })}
          </div>

          <a
            href="#contact"
            className="group inline-flex items-center gap-2.5 rounded-full bg-espresso px-5 py-2.5 text-[13px] font-medium text-canvas transition-all duration-300 hover:bg-umbrage"
          >
            <span>{UI_COPY.nav.cta[lang]}</span>
            <span className="h-2 w-2 rounded-full bg-terracotta transition-transform duration-300 group-hover:scale-125" />
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <div
            role="group"
            aria-label={isEn ? "Language switcher" : "تغییر زبان"}
            className="flex items-center rounded-full border border-stone bg-sand p-0.5 text-[11px]"
          >
            {(["fa", "en"] as const).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onToggleLang(code)}
                  aria-pressed={active}
                  className={`rounded-full px-2.5 py-1 font-medium uppercase ${
                    active
                      ? "bg-espresso text-canvas"
                      : "text-taupe hover:text-espresso"
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? (isEn ? "Close menu" : "بستن منو") : isEn ? "Open menu" : "باز کردن منو"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-stone bg-sand text-espresso"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-b border-stone bg-canvas px-5 pb-6 pt-2 md:hidden"
          >
            <ul className="flex flex-col divide-y divide-stone/60">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-3 text-sm font-medium text-espresso transition-colors hover:text-terracotta"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-espresso py-3 text-sm font-medium text-canvas"
            >
              <span>{UI_COPY.nav.cta[lang]}</span>
              <span className="h-2 w-2 rounded-full bg-terracotta" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
