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
  Send,
} from "lucide-react";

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

function InstagramIcon({ className }: { className?: string }) {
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
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
import { Language, PROFILE, SITE_CONFIG, UI_COPY } from "@/data/portfolio";

interface ContactFooterProps {
  lang: Language;
}

const EASE = [0.22, 1, 0.36, 1] as const;

type FormStatus = "idle" | "submitting" | "success" | "demo" | "error";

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

    // Honeypot check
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

      // Preview mode when no external endpoint key is configured yet
      await new Promise((resolve) => window.setTimeout(resolve, 450));
      setStatus("demo");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  const hasInstagram = Boolean(PROFILE.contact.instagramHref);

  return (
    <div className="relative z-10 px-5 sm:px-8 lg:px-12">
      <section
        id="contact"
        className="mx-auto max-w-7xl scroll-mt-24 border-t border-white/8 py-24 lg:py-32"
      >
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Contact Information Column */}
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
                {UI_COPY.sections.contactTag[lang]}
              </span>
            </div>

            <h2
              className={`mt-5 text-ivory ${
                isEn
                  ? "font-display text-4xl font-medium leading-[1.08] sm:text-5xl"
                  : "text-3xl font-semibold leading-[1.35] sm:text-4xl"
              }`}
            >
              {UI_COPY.sections.contactTitle[lang]}
            </h2>

            <p className="mt-4 max-w-md text-sm leading-8 text-muted">
              {UI_COPY.sections.contactSubtitle[lang]}
            </p>

            {/* Direct Contact Cards */}
            <div className="mt-10 space-y-3">
              {/* Email with click-to-copy */}
              <div className="flex items-center justify-between gap-3 border border-white/10 bg-surface/65 p-4 backdrop-blur-md transition-colors hover:border-bronze/45">
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="flex min-w-0 items-center gap-3.5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-bronze/30 bg-charcoal text-bronze">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] text-muted">
                      {UI_COPY.contact.emailLabel[lang]}
                    </p>
                    <p
                      className="truncate text-sm font-medium text-ivory"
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
                  className="flex h-9 shrink-0 items-center gap-1.5 border border-white/10 bg-charcoal px-2.5 text-[11px] text-muted transition-colors hover:border-bronze/50 hover:text-bronze"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-bronze" />
                      <span className="text-bronze">
                        {UI_COPY.contact.copied[lang]}
                      </span>
                    </>
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* WhatsApp / Phone */}
              <a
                href={PROFILE.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border border-white/10 bg-surface/65 p-4 backdrop-blur-md transition-colors hover:border-bronze/45"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-bronze/30 bg-charcoal text-bronze">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] text-muted">
                      {UI_COPY.contact.whatsappLabel[lang]}
                    </p>
                    <p
                      className="text-sm font-medium text-ivory"
                      dir="ltr"
                    >
                      {PROFILE.contact.phoneDisplay}
                    </p>
                  </div>
                </div>
                <CornerIcon className="h-4 w-4 text-muted transition-colors group-hover:text-bronze" />
              </a>

              {/* LinkedIn */}
              <a
                href={PROFILE.contact.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border border-white/10 bg-surface/65 p-4 backdrop-blur-md transition-colors hover:border-bronze/45"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-bronze/30 bg-charcoal text-bronze">
                    <LinkedinIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] text-muted">
                      {UI_COPY.contact.linkedinLabel[lang]}
                    </p>
                    <p className="text-sm font-medium text-ivory" dir="ltr">
                      in/fatemeh-mirsafian
                    </p>
                  </div>
                </div>
                <CornerIcon className="h-4 w-4 text-muted transition-colors group-hover:text-bronze" />
              </a>

              {/* Instagram */}
              {hasInstagram ? (
                <a
                  href={PROFILE.contact.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border border-white/10 bg-surface/65 p-4 backdrop-blur-md transition-colors hover:border-bronze/45"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-bronze/30 bg-charcoal text-bronze">
                      <InstagramIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] text-muted">
                        {UI_COPY.contact.instagramLabel[lang]}
                      </p>
                      <p className="text-sm font-medium text-ivory" dir="ltr">
                        {PROFILE.contact.instagramHandle}
                      </p>
                    </div>
                  </div>
                  <CornerIcon className="h-4 w-4 text-muted transition-colors group-hover:text-bronze" />
                </a>
              ) : (
                <div className="flex items-center justify-between border border-dashed border-white/12 bg-surface/35 p-4">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/12 bg-charcoal text-muted">
                      <InstagramIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] text-muted">
                        {UI_COPY.contact.instagramLabel[lang]}
                      </p>
                      <p className="text-xs text-muted/80">
                        {UI_COPY.contact.instagramPending[lang]}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* City */}
              <div className="flex items-center gap-3.5 px-1 pt-2 text-xs text-muted">
                <MapPin className="h-4 w-4 text-bronze" />
                <span>
                  {UI_COPY.contact.cityLabel[lang]}:{" "}
                  <strong className="font-medium text-ivory/85">
                    {PROFILE.contact.city[lang]}
                  </strong>
                </span>
              </div>
            </div>
          </motion.div>

          {/* Inquiry Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="lg:col-span-7"
          >
            <div className="relative border border-white/12 bg-surface/70 p-6 backdrop-blur-md sm:p-9">
              {/* Hairline corner drafting marks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute start-0 top-0 h-5 w-5 border-s border-t border-bronze/70"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 end-0 h-5 w-5 border-b border-e border-bronze/70"
              />

              {status === "success" || status === "demo" ? (
                <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
                  <span className="flex h-14 w-14 items-center justify-center border border-bronze/50 bg-bronze/10 text-bronze">
                    <Check className="h-6 w-6" />
                  </span>
                  <h3
                    className={`mt-6 text-ivory ${
                      isEn ? "font-display text-3xl" : "text-2xl font-semibold"
                    }`}
                  >
                    {UI_COPY.contact.form.successTitle[lang]}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-7 text-muted">
                    {UI_COPY.contact.form.successBody[lang]}
                  </p>
                  {status === "demo" && (
                    <p className="mt-4 max-w-md border border-bronze/25 bg-charcoal/80 p-3.5 text-xs leading-6 text-bronze-light/90">
                      {UI_COPY.contact.form.demoNotice[lang]}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-8 border border-white/18 px-6 py-2.5 text-xs text-ivory transition-colors hover:border-bronze hover:text-bronze"
                  >
                    {UI_COPY.contact.form.reset[lang]}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Anti-spam honeypot */}
                  <input
                    type="text"
                    name="_botcheck"
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                  />

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-xs text-ivory/85"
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
                        className="w-full border border-white/12 bg-charcoal/80 px-4 py-3 text-sm text-ivory placeholder:text-muted/50 focus:border-bronze focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block text-xs text-ivory/85"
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
                        className={`w-full border border-white/12 bg-charcoal/80 px-4 py-3 text-sm text-ivory placeholder:text-muted/50 focus:border-bronze focus:outline-none ${
                          isEn ? "text-left" : "text-right"
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="mb-2 block text-xs text-ivory/85"
                    >
                      {UI_COPY.contact.form.projectType[lang]}
                    </label>
                    <select
                      id="contact-type"
                      name="projectType"
                      defaultValue="villa"
                      className="w-full border border-white/12 bg-charcoal/80 px-4 py-3 text-sm text-ivory focus:border-bronze focus:outline-none"
                    >
                      {UI_COPY.contact.form.projectTypeOptions.map((opt) => (
                        <option
                          key={opt.value}
                          value={opt.value}
                          className="bg-charcoal text-ivory"
                        >
                          {opt.label[lang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-xs text-ivory/85"
                    >
                      {UI_COPY.contact.form.message[lang]}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      placeholder={UI_COPY.contact.form.messagePlaceholder[lang]}
                      className="w-full resize-none border border-white/12 bg-charcoal/80 px-4 py-3 text-sm leading-7 text-ivory placeholder:text-muted/50 focus:border-bronze focus:outline-none"
                    />
                  </div>

                  {status === "error" && (
                    <p
                      role="alert"
                      className="border border-red-400/30 bg-red-950/30 px-4 py-2.5 text-xs text-red-200"
                    >
                      {UI_COPY.contact.form.error[lang]}
                    </p>
                  )}

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[11px] leading-5 text-muted/75">
                      {!SITE_CONFIG.formspreeEndpoint &&
                        !SITE_CONFIG.web3formsAccessKey &&
                        (isEn
                          ? "Ready for Formspree or Web3Forms."
                          : "آماده اتصال به Formspree یا Web3Forms")}
                    </p>

                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex items-center justify-center gap-2.5 bg-bronze px-8 py-3.5 text-sm font-medium text-obsidian transition-colors hover:bg-bronze-light disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" />
                      <span>
                        {status === "submitting"
                          ? UI_COPY.contact.form.sending[lang]
                          : UI_COPY.contact.form.submit[lang]}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Minimal Architectural Footer */}
      <footer className="mx-auto max-w-7xl border-t border-white/10 py-10">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center border border-bronze/45 bg-surface/60 text-[11px] font-semibold text-bronze">
              {PROFILE.monogram}
            </span>
            <div>
              <p className="text-sm text-ivory">{PROFILE.name[lang]}</p>
              <p className="text-[11px] text-muted">
                © 2026 {PROFILE.name.en}. {UI_COPY.footer.rights[lang]}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <a
              href={`mailto:${PROFILE.contact.email}`}
              aria-label="Email"
              className="text-muted transition-colors hover:text-bronze"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="text-muted transition-colors hover:text-bronze"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.contact.linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-muted transition-colors hover:text-bronze"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>

            <span className="h-4 w-px bg-white/12" aria-hidden="true" />

            <a
              href="#top"
              className="inline-flex items-center gap-2 text-xs text-muted transition-colors hover:text-bronze"
            >
              <span>{UI_COPY.footer.backToTop[lang]}</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
