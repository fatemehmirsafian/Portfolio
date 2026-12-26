"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { Language } from "@/data/portfolio";
import { BlueprintBackground } from "./BlueprintBackground";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { AboutExpertise } from "./AboutExpertise";
import { PortfolioGallery } from "./PortfolioGallery";
import { ContactFooter } from "./ContactFooter";

export function PortfolioClient() {
  const [lang, setLang] = useState<Language>("fa");

  useEffect(() => {
    const dir = lang === "fa" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        lang={lang}
        dir={lang === "fa" ? "rtl" : "ltr"}
        className="relative min-h-screen bg-canvas text-espresso"
      >
        <BlueprintBackground />
        <Navbar lang={lang} onToggleLang={setLang} />
        <main className="relative z-10">
          <Hero lang={lang} />
          <AboutExpertise lang={lang} />
          <PortfolioGallery lang={lang} />
          <ContactFooter lang={lang} />
        </main>
      </div>
    </MotionConfig>
  );
}
