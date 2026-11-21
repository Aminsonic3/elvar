"use client";

import { useState, type ComponentType, type FormEvent, type SVGProps } from "react";
import { format, startOfToday } from "date-fns";
import { enUS, faIR } from "date-fns/locale";
import {
  ArrowUpRight,
  CalendarIcon,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import type { SocialLink } from "../_data/content";
import { GithubIcon, LinkedinIcon, TelegramIcon } from "./BrandIcons";
import { useLanguage } from "./LanguageProvider";

const socialIcons: Record<
  SocialLink["icon"],
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  telegram: TelegramIcon,
};

type FieldName = "name" | "email" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;

const inputClasses =
  "w-full rounded-xl border border-slate-900/10 bg-white/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 outline-none transition-colors focus-visible:border-blue-600/60 focus-visible:ring-4 focus-visible:ring-blue-600/10 aria-invalid:border-red-500/60 aria-invalid:ring-red-500/10 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus-visible:border-blue-500/60 dark:focus-visible:ring-blue-500/10";

export function Contact() {
  const { lang, t } = useLanguage();
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sentDate, setSentDate] = useState<Date | undefined>(undefined);
  const [honeypot, setHoneypot] = useState("");
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [dateOpen, setDateOpen] = useState(false);
  const locale = lang === "fa" ? faIR : enUS;
  const dir = lang === "fa" ? "rtl" : "ltr";

  function updateField(field: FieldName, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const nextErrors: FieldErrors = {};
    if (!values.name.trim()) nextErrors.name = t.contact.errors.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
      nextErrors.email = t.contact.errors.email;
    }
    const messageLength = values.message.trim().length;
    if (messageLength < 10 || messageLength > 2000) {
      nextErrors.message = t.contact.errors.message;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          message: values.message,
          callDate: date ? format(date, "yyyy-MM-dd") : "",
          company: honeypot,
        }),
      });
      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
      } | null;

      if (response.ok && data?.ok) {
        setSentDate(date);
        setSubmitted(true);
        setValues({ name: "", email: "", message: "" });
        setErrors({});
        setDate(undefined);
        setHoneypot("");
        toast.success(t.contact.toastSuccess);
        return;
      }

      if (response.status === 400) {
        toast.error(t.contact.toastInvalid);
      } else if (response.status === 429) {
        toast.error(t.contact.toastRateLimit);
      } else if (response.status === 503) {
        toast.error(t.contact.toastUnavailable);
      } else {
        toast.error(t.contact.toastError);
      }
    } catch {
      toast.error(t.contact.toastError);
    } finally {
      setSending(false);
    }
  }

  function resetForm() {
    setValues({ name: "", email: "", message: "" });
    setErrors({});
    setSubmitted(false);
    setSentDate(undefined);
    setHoneypot("");
    setDate(undefined);
    setDateOpen(false);
  }

  return (
    <section id="contact" className="pf-section relative">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400/90">
            {t.contact.eyebrow}
          </p>
          <h2 className="pf-display mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {t.contact.title}
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-[0.95rem] dark:text-slate-400">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-2xl border border-slate-900/[0.08] bg-white/70 p-6 shadow-sm shadow-slate-900/5 backdrop-blur-sm sm:p-7 dark:border-white/[0.08] dark:bg-white/[0.02] dark:shadow-none">
            <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
              {t.contact.infoTitle}
            </h3>

            <div className="mt-5 space-y-4">
              <a
                href={`mailto:${t.contact.email}`}
                className="group flex items-center gap-3 rounded-xl border border-slate-900/[0.08] bg-white/60 px-3.5 py-3 transition-colors hover:border-blue-600/25 hover:bg-blue-500/[0.05] dark:border-white/[0.06] dark:bg-white/[0.02] dark:hover:border-blue-400/25"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-blue-600/20 bg-blue-500/10 text-blue-700 dark:border-blue-400/20 dark:text-blue-300">
                  <Mail className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                    {t.contact.emailLabel}
                  </span>
                  <span
                    className="block truncate text-sm text-slate-800 dark:text-slate-200"
                    dir="ltr"
                  >
                    {t.contact.email}
                  </span>
                </span>
              </a>

              <a
                href={`tel:${t.contact.phone}`}
                className="group flex items-center gap-3 rounded-xl border border-slate-900/[0.08] bg-white/60 px-3.5 py-3 transition-colors hover:border-blue-600/25 hover:bg-blue-500/[0.05] dark:border-white/[0.06] dark:bg-white/[0.02] dark:hover:border-blue-400/25"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-blue-600/20 bg-blue-500/10 text-blue-700 dark:border-blue-400/20 dark:text-blue-300">
                  <Phone className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                    {t.contact.phoneLabel}
                  </span>
                  <span
                    className="block truncate text-sm text-slate-800 dark:text-slate-200"
                    dir="ltr"
                  >
                    {t.contact.phone}
                  </span>
                </span>
              </a>

              <div className="flex items-center gap-3 rounded-xl border border-slate-900/[0.08] bg-white/60 px-3.5 py-3 dark:border-white/[0.06] dark:bg-white/[0.02]">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-slate-900/10 bg-slate-900/[0.03] text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
                  <MapPin className="size-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                    {t.contact.locationLabel}
                  </span>
                  <span className="block text-sm text-slate-800 dark:text-slate-200">
                    {t.contact.location}
                  </span>
                </span>
              </div>
            </div>

            <h3 className="mt-7 text-xs font-medium uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
              {t.contact.socialTitle}
            </h3>

            <ul className="mt-4 space-y-2">
              {t.contact.socials.map((social) => {
                const Icon = socialIcons[social.icon];
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-slate-900/[0.04] dark:hover:bg-white/[0.04]"
                    >
                      <Icon
                        className="size-4 text-slate-500 dark:text-slate-400 transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-300"
                        aria-hidden="true"
                      />
                      <span className="text-sm text-slate-700 dark:text-slate-300">
                        {social.label}
                      </span>
                      <span
                        className="ms-auto truncate text-xs text-slate-500 dark:text-slate-400"
                        dir="ltr"
                      >
                        {social.value}
                      </span>
                      <ArrowUpRight
                        className="size-3.5 shrink-0 text-slate-500 dark:text-slate-400 transition-colors group-hover:text-blue-600 dark:text-slate-600 dark:group-hover:text-blue-300"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-900/[0.08] bg-white/70 p-6 shadow-sm shadow-slate-900/5 backdrop-blur-sm sm:p-7 dark:border-white/[0.08] dark:bg-white/[0.02] dark:shadow-none">
            <h3 className="pf-display text-base font-semibold text-slate-900 dark:text-white">
              {t.contact.formTitle}
            </h3>

            {submitted ? (
              <div className="mt-6 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] p-5">
                <CheckCircle2
                  className="size-6 text-emerald-400"
                  aria-hidden="true"
                />
                <p className="mt-3 text-sm font-medium text-emerald-200">
                  {t.contact.successTitle}
                </p>
                <p className="mt-2 text-xs leading-6 text-emerald-100/70">
                  {t.contact.successBody}
                </p>
                {sentDate ? (
                  <p className="mt-2 text-xs leading-6 text-emerald-100/80">
                    {t.contact.dateSummaryLabel}:{" "}
                    <span className="font-medium">
                      {format(sentDate, "PPP", { locale })}
                    </span>
                  </p>
                ) : null}
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-4 text-xs font-medium text-emerald-300 underline-offset-4 transition-colors hover:text-emerald-200 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60"
                >
                  {t.contact.again}
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-5 space-y-4"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden"
                >
                  <label htmlFor="pf-company">Company</label>
                  <input
                    id="pf-company"
                    name="company"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(event) => setHoneypot(event.target.value)}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="pf-name"
                      className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-400"
                    >
                      {t.contact.name}
                    </label>
                    <input
                      id="pf-name"
                      name="name"
                      type="text"
                      maxLength={80}
                      autoComplete="name"
                      placeholder={t.contact.namePlaceholder}
                      value={values.name}
                      onChange={(event) =>
                        updateField("name", event.target.value)
                      }
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "pf-name-error" : undefined}
                      className={inputClasses}
                    />
                    {errors.name ? (
                      <p
                        id="pf-name-error"
                        className="mt-1.5 text-[11px] text-red-600 dark:text-red-400"
                      >
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="pf-email"
                      className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-400"
                    >
                      {t.contact.emailField}
                    </label>
                    <input
                      id="pf-email"
                      name="email"
                      type="email"
                      dir="ltr"
                      autoComplete="email"
                      placeholder={t.contact.emailPlaceholder}
                      value={values.email}
                      onChange={(event) =>
                        updateField("email", event.target.value)
                      }
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "pf-email-error" : undefined
                      }
                      className={`${inputClasses} text-start`}
                    />
                    {errors.email ? (
                      <p
                        id="pf-email-error"
                        className="mt-1.5 text-[11px] text-red-600 dark:text-red-400"
                      >
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="pf-date"
                    className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-400"
                  >
                    {t.contact.dateLabel}
                  </label>
                  <div className="flex gap-2">
                    <Popover open={dateOpen} onOpenChange={setDateOpen}>
                      <PopoverTrigger
                        render={
                          <Button
                            id="pf-date"
                            type="button"
                            variant="ghost"
                            className="pf-date-trigger h-10 w-full justify-start gap-2 rounded-xl border border-slate-900/10 bg-white/70 px-3.5 text-sm font-normal text-slate-700 hover:border-slate-900/20 hover:bg-slate-900/[0.04] hover:text-slate-900 focus-visible:ring-blue-600/40 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-white/20 dark:hover:bg-white/[0.06] dark:hover:text-white dark:focus-visible:ring-blue-500/40"
                          />
                        }
                      >
                        <CalendarIcon
                          className="size-4 text-slate-500 dark:text-slate-400"
                          aria-hidden="true"
                        />
                        <span className="truncate">
                          {date
                            ? format(date, "PPP", { locale })
                            : t.contact.datePlaceholder}
                        </span>
                      </PopoverTrigger>
                      <PopoverContent
                        align="start"
                        dir={dir}
                        className="w-auto p-0"
                      >
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={(next) => {
                            setDate(next);
                            setDateOpen(false);
                          }}
                          disabled={{ before: startOfToday() }}
                          locale={locale}
                          dir={dir}
                          autoFocus
                        />
                      </PopoverContent>
                    </Popover>
                    {date ? (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => setDate(undefined)}
                        aria-label={t.contact.clearDate}
                        className="size-10 shrink-0 text-slate-500 dark:text-slate-400 hover:bg-slate-900/[0.04] hover:text-slate-900 dark:hover:bg-white/[0.06] dark:hover:text-white"
                      >
                        <X className="size-4" aria-hidden="true" />
                      </Button>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="pf-message"
                    className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-400"
                  >
                    {t.contact.message}
                  </label>
                  <textarea
                    id="pf-message"
                    name="message"
                    rows={5}
                    maxLength={2000}
                    placeholder={t.contact.messagePlaceholder}
                    value={values.message}
                    onChange={(event) =>
                      updateField("message", event.target.value)
                    }
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "pf-message-error" : undefined
                    }
                    className={`${inputClasses} resize-y`}
                  />
                  {errors.message ? (
                    <p
                      id="pf-message-error"
                      className="mt-1.5 text-[11px] text-red-600 dark:text-red-400"
                    >
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  aria-busy={sending}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-[0_16px_40px_-18px_rgba(37,99,235,0.95)] transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto dark:hover:bg-blue-500 dark:focus-visible:ring-offset-[#05070d]"
                >
                  {sending ? t.contact.sending : t.contact.submit}
                  {sending ? (
                    <Loader2
                      className="size-3.5 animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <Send className="size-3.5" aria-hidden="true" />
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
