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
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#about", label: UI_COPY.nav.about[lang] },
    { href: "#expertise", label: UI_COPY.nav.expertise[lang] },
    { href: "#works", label: UI_COPY.nav.works[lang] },
    { href: "#contact", label: UI_COPY.nav.contact[lang] },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-obsidian/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label={isEn ? "Primary navigation" : "منوی اصلی"}
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        {/* Brand monogram + Name */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-bronze"
        >
          <span className="relative flex h-9 w-9 items-center justify-center border border-bronze/50 bg-surface/70 text-xs font-semibold tracking-wider text-bronze transition-colors duration-300 group-hover:border-bronze group-hover:bg-bronze/15">
            {PROFILE.monogram}
            {/* Tiny drafting ticks */}
            <span className="absolute -start-1 -top-1 h-1.5 w-1.5 border-s border-t border-bronze/80" />
            <span className="absolute -bottom-1 -end-1 h-1.5 w-1.5 border-b border-e border-bronze/80" />
          </span>
          <div className="flex flex-col leading-tight">
            <span
              className={`text-sm font-medium text-ivory sm:text-[15px] ${
                isEn ? "tracking-[0.06em]" : ""
              }`}
            >
              {PROFILE.name[lang]}
            </span>
            <span
              className={`text-[10px] text-muted ${
                isEn ? "uppercase tracking-[0.2em]" : "opacity-80"
              }`}
            >
              {isEn ? "Architect" : "معمار"}
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`group relative py-1 text-[13px] text-muted transition-colors duration-300 hover:text-ivory ${
                    isEn ? "uppercase tracking-[0.14em]" : "font-normal"
                  }`}
                >
                  {link.label}
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-center scale-x-0 bg-bronze transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <span className="h-4 w-px bg-white/15" aria-hidden="true" />

          {/* Clean FA / EN Switcher */}
          <div
            role="group"
            aria-label={isEn ? "Language switcher" : "تغییر زبان"}
            className="flex items-center border border-white/12 bg-surface/60 p-0.5 text-[11px]"
          >
            {(["fa", "en"] as const).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onToggleLang(code)}
                  aria-pressed={active}
                  className={`relative px-2.5 py-1 font-medium uppercase tracking-[0.12em] transition-colors duration-300 ${
                    active ? "text-obsidian" : "text-muted hover:text-ivory"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="lang-pill-desktop"
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 bg-bronze"
                    />
                  )}
                  <span className="relative z-10">{code.toUpperCase()}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-3 md:hidden">
          <div
            role="group"
            aria-label={isEn ? "Language switcher" : "تغییر زبان"}
            className="flex items-center border border-white/12 bg-surface/70 p-0.5 text-[11px]"
          >
            {(["fa", "en"] as const).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onToggleLang(code)}
                  aria-pressed={active}
                  className={`px-2 py-1 font-medium uppercase tracking-[0.1em] transition-colors ${
                    active
                      ? "bg-bronze text-obsidian"
                      : "text-muted hover:text-ivory"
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
            className="flex h-9 w-9 items-center justify-center border border-white/12 bg-surface/70 text-ivory transition-colors hover:border-bronze/60"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-white/10 bg-obsidian/95 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col px-6 py-5">
              {links.map((link) => (
                <li key={link.href} className="border-b border-white/5 last:border-b-0">
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block py-3.5 text-sm text-ivory/90 transition-colors hover:text-bronze ${
                      isEn ? "uppercase tracking-[0.14em]" : ""
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
