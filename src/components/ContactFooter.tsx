"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUp,
  ArrowUpLeft,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { Language, PROFILE, SITE_CONFIG, UI_COPY } from "@/data/portfolio";

interface ContactFooterProps {
  lang: Language;
}

const EASE = [0.22, 1, 0.36, 1] as const;

type FormStatus = "idle" | "submitting" | "success" | "demo" | "error";

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function ContactFooter({ lang }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<FormStatus>("idle");
  const isEn = lang === "en";
  const CornerIcon = isEn ? ArrowUpRight : ArrowUpLeft;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API fallback ignored silently
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    if (String(formData.get("_botcheck") || "").trim() !== "") return;

    setStatus("submitting");

    try {
      if (SITE_CONFIG.formspreeEndpoint) {
        const res = await fetch(SITE_CONFIG.formspreeEndpoint, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" },
        });
        if (!res.ok) throw new Error("Formspree request failed");
        setStatus("success");
        form.reset();
        return;
      }

      if (SITE_CONFIG.web3formsAccessKey) {
        formData.append("access_key", SITE_CONFIG.web3formsAccessKey);
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData,
        });
        if (!res.ok) throw new Error("Web3Forms request failed");
        setStatus("success");
        form.reset();
        return;
      }

      await new Promise((resolve) => window.setTimeout(resolve, 400));
      setStatus("demo");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="relative z-10 px-3 pb-6 sm:px-6 lg:px-8">
      {/* Struxora Rounded Warm Dark Contact & Final CTA Block */}
      <section
        id="contact"
        className="mx-auto max-w-[1240px] scroll-mt-20 overflow-hidden rounded-[28px] bg-espresso px-6 py-14 text-canvas sm:px-10 sm:py-16 lg:px-14 lg:py-20"
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Direct Contact Channels (Email, WhatsApp/Phone, LinkedIn) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-terracotta" />
              <span className="text-xs font-medium text-white/90">
                {UI_COPY.sections.contactTag[lang]}
              </span>
            </div>

            <h2
              className={`mt-5 font-medium text-white ${
                isEn
                  ? "text-3xl leading-[1.15] tracking-[-0.025em] sm:text-4xl"
                  : "text-2xl leading-[1.4] sm:text-3xl"
              }`}
            >
              {UI_COPY.sections.contactTitle[lang]}
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/70">
              {UI_COPY.sections.contactSubtitle[lang]}
            </p>

            {/* Contact Pills */}
            <div className="mt-8 space-y-3">
              {/* Email */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-white/6 p-4 transition-colors hover:border-white/25">
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="flex min-w-0 items-center gap-3.5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-terracotta">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] text-white/60">
                      {UI_COPY.contact.emailLabel[lang]}
                    </p>
                    <p
                      className="truncate text-sm font-medium text-white"
                      dir="ltr"
                    >
                      {PROFILE.contact.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={UI_COPY.contact.copyEmail[lang]}
                  className="flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 text-[11px] text-white/80 transition-colors hover:bg-white/15"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-terracotta" />
                      <span>{UI_COPY.contact.copied[lang]}</span>
                    </>
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* Phone / WhatsApp */}
              <a
                href={PROFILE.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-white/12 bg-white/6 p-4 transition-colors hover:border-white/25"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-terracotta">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] text-white/60">
                      {UI_COPY.contact.whatsappLabel[lang]}
                    </p>
                    <p className="text-sm font-medium text-white" dir="ltr">
                      {PROFILE.contact.phoneDisplay}
                    </p>
                  </div>
                </div>
                <CornerIcon className="h-4 w-4 text-white/50 transition-colors group-hover:text-terracotta" />
              </a>

              {/* LinkedIn */}
              <a
                href={PROFILE.contact.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-white/12 bg-white/6 p-4 transition-colors hover:border-white/25"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-terracotta">
                    <LinkedinIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] text-white/60">
                      {UI_COPY.contact.linkedinLabel[lang]}
                    </p>
                    <p className="text-sm font-medium text-white" dir="ltr">
                      in/fatemeh-mirsafian
                    </p>
                  </div>
                </div>
                <CornerIcon className="h-4 w-4 text-white/50 transition-colors group-hover:text-terracotta" />
              </a>

              {/* City */}
              <div className="flex items-center gap-2.5 px-1 pt-2 text-xs text-white/65">
                <MapPin className="h-4 w-4 text-terracotta" />
                <span>
                  {UI_COPY.contact.cityLabel[lang]}:{" "}
                  <strong className="font-medium text-white/90">
                    {PROFILE.contact.city[lang]}
                  </strong>
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Warm Clean White/Sand Inquiry Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.75, delay: 0.1, ease: EASE }}
            className="lg:col-span-7"
          >
            <div className="rounded-[24px] bg-sand p-6 text-espresso sm:p-8">
              {status === "success" || status === "demo" ? (
                <div className="flex min-h-[340px] flex-col items-center justify-center text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-terracotta/15 text-terracotta">
                    <Check className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-espresso">
                    {UI_COPY.contact.form.successTitle[lang]}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-7 text-taupe">
                    {UI_COPY.contact.form.successBody[lang]}
                  </p>
                  {status === "demo" && (
                    <p className="mt-4 max-w-md rounded-2xl border border-stone bg-canvas p-3.5 text-xs leading-6 text-taupe">
                      {UI_COPY.contact.form.demoNotice[lang]}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 rounded-full bg-espresso px-6 py-2.5 text-xs font-medium text-canvas transition-colors hover:bg-umbrage"
                  >
                    {UI_COPY.contact.form.reset[lang]}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    name="_botcheck"
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                  />

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-medium text-espresso"
                      >
                        {UI_COPY.contact.form.name[lang]}
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder={UI_COPY.contact.form.namePlaceholder[lang]}
                        className="w-full rounded-xl border border-stone bg-canvas px-4 py-3 text-sm text-espresso placeholder:text-taupe/60 focus:border-terracotta focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-medium text-espresso"
                      >
                        {UI_COPY.contact.form.email[lang]}
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="text"
                        required
                        autoComplete="email"
                        dir="ltr"
                        placeholder={UI_COPY.contact.form.emailPlaceholder[lang]}
                        className={`w-full rounded-xl border border-stone bg-canvas px-4 py-3 text-sm text-espresso placeholder:text-taupe/60 focus:border-terracotta focus:outline-none ${
                          isEn ? "text-left" : "text-right"
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="mb-1.5 block text-xs font-medium text-espresso"
                    >
                      {UI_COPY.contact.form.projectType[lang]}
                    </label>
                    <select
                      id="contact-type"
                      name="projectType"
                      defaultValue="villa"
                      className="w-full rounded-xl border border-stone bg-canvas px-4 py-3 text-sm text-espresso focus:border-terracotta focus:outline-none"
                    >
                      {UI_COPY.contact.form.projectTypeOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label[lang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-medium text-espresso"
                    >
                      {UI_COPY.contact.form.message[lang]}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      placeholder={UI_COPY.contact.form.messagePlaceholder[lang]}
                      className="w-full resize-none rounded-xl border border-stone bg-canvas px-4 py-3 text-sm leading-7 text-espresso placeholder:text-taupe/60 focus:border-terracotta focus:outline-none"
                    />
                  </div>

                  {status === "error" && (
                    <p
                      role="alert"
                      className="rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-xs text-red-800"
                    >
                      {UI_COPY.contact.form.error[lang]}
                    </p>
                  )}

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[11px] text-taupe">
                      {!SITE_CONFIG.formspreeEndpoint &&
                        !SITE_CONFIG.web3formsAccessKey &&
                        (isEn
                          ? "Ready for Formspree or Web3Forms."
                          : "آماده اتصال به Formspree یا Web3Forms")}
                    </p>

                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-espresso px-7 py-3.5 text-sm font-medium text-canvas transition-colors hover:bg-umbrage disabled:opacity-60"
                    >
                      <span>
                        {status === "submitting"
                          ? UI_COPY.contact.form.sending[lang]
                          : UI_COPY.contact.form.submit[lang]}
                      </span>
                      <span className="h-2 w-2 rounded-full bg-terracotta transition-transform group-hover:scale-125" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Struxora Warm Editorial Footer */}
      <footer className="mx-auto mt-10 max-w-[1240px] px-2 pb-6 pt-6">
        <div className="flex flex-col justify-between gap-8 border-b border-stone pb-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-espresso text-[10px] font-semibold text-canvas">
                {PROFILE.monogram}
              </span>
              <span className="text-[15px] font-medium text-espresso">
                {PROFILE.name[lang]}
              </span>
            </div>
            <p className="mt-2 max-w-md text-xs leading-6 text-taupe">
              {UI_COPY.footer.tagline[lang]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-taupe">
            <a href="#about" className="transition-colors hover:text-espresso">
              {UI_COPY.nav.about[lang]}
            </a>
            <a href="#works" className="transition-colors hover:text-espresso">
              {UI_COPY.nav.works[lang]}
            </a>
            <a
              href="#expertise"
              className="transition-colors hover:text-espresso"
            >
              {UI_COPY.nav.expertise[lang]}
            </a>
            <a
              href={`mailto:${PROFILE.contact.email}`}
              className="transition-colors hover:text-espresso"
            >
              {UI_COPY.contact.emailLabel[lang]}
            </a>
            <a
              href={PROFILE.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-espresso"
            >
              {UI_COPY.contact.whatsappLabel[lang]}
            </a>
            <a
              href={PROFILE.contact.linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-espresso"
            >
              {UI_COPY.contact.linkedinLabel[lang]}
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 text-xs text-taupe sm:flex-row sm:items-center">
          <p>
            © 2026 {PROFILE.name[lang]}. {UI_COPY.footer.rights[lang]}
          </p>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-medium text-espresso transition-colors hover:text-terracotta"
          >
            <span>{UI_COPY.footer.backToTop[lang]}</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>
    </div>
  );
}
