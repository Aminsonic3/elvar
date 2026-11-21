"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, useReducedMotion } from "framer-motion";
import { Handshake, Loader2, MailCheck, Send } from "lucide-react";
import { toast } from "sonner";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  createOrderSchema,
  LANGUAGES,
  type OrderValues,
} from "../_data/order-schema";
import { useLanguage } from "./LanguageProvider";

const copy = {
  fa: {
    eyebrow: "شروع همکاری",
    title: "ثبت سفارش",
    subtitle:
      "پروژه‌تان را توضیح دهید؛ برای هماهنگی و بررسی جزئیات با شما تماس می‌گیرم.",
    howItWorks: "چطور کار می‌کند",
    steps: [
      {
        title: "درخواستت را بفرست",
        description: "فرم را با جزئیات پروژه پر کن.",
      },
      {
        title: "پاسخ می‌دهم",
        description: "برای بررسی جزئیات، از طریق ایمیل پاسخ می‌دهم.",
      },
      {
        title: "روی جزئیات توافق می‌کنیم",
        description: "قبل از شروع، محدوده کار را تأیید می‌کنیم.",
      },
    ],
    languagesTitle: "زبان‌هایی که با آن‌ها کار می‌کنم",
    faqTitle: "سوالات متداول",
    faqs: [
      {
        question: "بعد از ارسال چه اتفاقی می‌افتد؟",
        answer:
          "جزئیات پروژه را بررسی می‌کنم و برای هماهنگی محدوده کار و مراحل بعدی از طریق ایمیل پاسخ می‌دهم.",
      },
      {
        question: "چه پروژه‌هایی قبول می‌کنی؟",
        answer:
          "وب‌اپلیکیشن‌ها، داشبوردها و قابلیت‌های فرانت‌اند و بک‌اند با React، Next.js و TypeScript. اگر مطمئن نیستی، ایده‌ات را بفرست تا با هم بررسی کنیم.",
      },
    ],
    email: "ایمیل",
    emailPlaceholder: "you@example.com",
    phone: "شماره تماس (اختیاری)",
    phonePlaceholder: "0912... یا +98912...",
    contactNote: "فقط برای هماهنگی همین سفارش استفاده می‌شود.",
    language: "زبان برنامه‌نویسی",
    languagePlaceholder: "انتخاب زبان",
    other: "سایر",
    otherLanguage: "زبان مورد نظر",
    otherPlaceholder: "نام زبان را بنویسید",
    projectName: "نام پروژه",
    projectNamePlaceholder: "نام پروژه",
    description: "توضیحات (اختیاری)",
    descriptionPlaceholder: "کمی درباره پروژه‌تان بنویسید...",
    submit: "ثبت سفارش",
    summaryTitle: "سفارش شما دریافت شد",
    summaryIntro: "این خلاصه سفارش شماست.",
    summaryEmail: "ایمیل",
    summaryPhone: "تلفن",
    summaryLanguage: "زبان",
    summaryProject: "نام پروژه",
    summaryDescription: "توضیحات",
    another: "ثبت سفارش دیگر",
    sending: "در حال ارسال…",
    toast: "سفارش شما ارسال شد",
    toastInvalid: "اطلاعات فرم معتبر نیست. لطفاً فیلدها را بررسی کنید.",
    toastRateLimit:
      "تعداد درخواست‌ها زیاد است. لطفاً چند دقیقه دیگر دوباره تلاش کنید.",
    toastUnavailable:
      "ارسال ایمیل در حال حاضر در دسترس نیست. لطفاً بعداً تلاش کنید.",
    toastError: "ارسال سفارش ناموفق بود. لطفاً دوباره تلاش کنید.",
    validation: {
      emailRequired: "ایمیل الزامی است.",
      emailInvalid: "ایمیل معتبر نیست.",
      phoneInvalid:
        "شماره تلفن معتبر نیست (۷ تا ۱۵ رقم، با + اختیاری).",
      languageRequired: "زبان برنامه‌نویسی را انتخاب کنید.",
      otherLanguageRequired: "نام زبان را وارد کنید.",
      projectNameMin: "نام پروژه باید حداقل ۳ کاراکتر باشد.",
      projectNameMax: "نام پروژه حداکثر ۶۰ کاراکتر است.",
      descriptionMax: "توضیحات حداکثر ۵۰۰ کاراکتر است.",
    },
  },
  en: {
    eyebrow: "Start a project",
    title: "Order a Project",
    subtitle:
      "Tell me about your project and I'll get back to you to discuss the details.",
    howItWorks: "How it works",
    steps: [
      {
        title: "Send your request",
        description: "Fill in the form with your project details.",
      },
      {
        title: "I get back to you",
        description: "I'll reply by email to discuss the details.",
      },
      {
        title: "We agree on the details",
        description: "We confirm the scope before starting.",
      },
    ],
    languagesTitle: "Languages I work with",
    faqTitle: "Questions",
    faqs: [
      {
        question: "What happens after I submit?",
        answer:
          "I'll review your project details and reply by email to discuss the scope and next steps.",
      },
      {
        question: "What kinds of projects do you take?",
        answer:
          "Web apps, dashboards, and front-end/back-end features built with React, Next.js, and TypeScript. If you're unsure, send the idea and we can figure it out.",
      },
    ],
    email: "Email",
    emailPlaceholder: "you@example.com",
    phone: "Phone (optional)",
    phonePlaceholder: "0912... or +98912...",
    contactNote: "Used only to contact you about this order.",
    language: "Programming language",
    languagePlaceholder: "Choose a language",
    other: "Other",
    otherLanguage: "Your language",
    otherPlaceholder: "Type the language name",
    projectName: "Project name",
    projectNamePlaceholder: "Project name",
    description: "Description (optional)",
    descriptionPlaceholder: "Tell me a little about your project...",
    submit: "Submit order",
    summaryTitle: "Order received",
    summaryIntro: "Here's a summary of your order.",
    summaryEmail: "Email",
    summaryPhone: "Phone",
    summaryLanguage: "Language",
    summaryProject: "Project name",
    summaryDescription: "Description",
    another: "Submit another order",
    sending: "Sending…",
    toast: "Your order has been sent",
    toastInvalid: "Please check the form fields and try again.",
    toastRateLimit: "Too many requests. Please try again in a few minutes.",
    toastUnavailable:
      "Email sending is currently unavailable. Please try again later.",
    toastError: "Your order could not be sent. Please try again.",
    validation: {
      emailRequired: "Email is required.",
      emailInvalid: "Please enter a valid email address.",
      phoneInvalid:
        "Please enter a valid phone number (7–15 digits, optional leading +).",
      languageRequired: "Please choose a programming language.",
      otherLanguageRequired: "Please enter the programming language.",
      projectNameMin: "Project name must be at least 3 characters.",
      projectNameMax: "Project name must be 60 characters or fewer.",
      descriptionMax: "Description must be 500 characters or fewer.",
    },
  },
};

const stepIcons = [Send, MailCheck, Handshake];

const fieldClasses =
  "w-full rounded-xl border border-slate-900/10 bg-white/70 px-3.5 text-sm text-slate-900 placeholder:text-slate-500 outline-none transition-colors focus-visible:border-blue-600/60 focus-visible:ring-4 focus-visible:ring-blue-600/10 aria-invalid:border-red-500/60 aria-invalid:ring-red-500/10 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus-visible:border-blue-500/60 dark:focus-visible:ring-blue-500/10";

function SummaryRow({
  label,
  value,
  ltr = false,
}: {
  label: string;
  value: string;
  ltr?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1 border-b border-slate-900/[0.08] pb-3 last:border-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4 dark:border-white/[0.06]">
      <dt className="text-xs text-slate-500 dark:text-slate-400">{label}</dt>
      <dd
        dir={ltr ? "ltr" : undefined}
        className="break-words text-sm text-slate-800 sm:text-end dark:text-slate-200"
      >
        {value}
      </dd>
    </div>
  );
}

export function Order() {
  const { lang } = useLanguage();
  const reduceMotion = useReducedMotion();
  const text = copy[lang];
  const schema = useMemo(
    () => createOrderSchema(text.validation),
    [text.validation],
  );
  const [submitted, setSubmitted] = useState<OrderValues | null>(null);
  const [honeypot, setHoneypot] = useState("");

  const form = useForm<OrderValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: "",
      phone: "",
      language: "",
      otherLanguage: "",
      projectName: "",
      description: "",
    },
  });

  const language = form.watch("language");
  const descriptionLength = form.watch("description")?.length ?? 0;

  async function onSubmit(values: OrderValues) {
    try {
      const response = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, company: honeypot }),
      });
      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
      } | null;

      if (response.ok && data?.ok) {
        setSubmitted(values);
        form.reset();
        setHoneypot("");
        toast.success(text.toast);
        return;
      }

      if (response.status === 400) {
        toast.error(text.toastInvalid);
      } else if (response.status === 429) {
        toast.error(text.toastRateLimit);
      } else if (response.status === 503) {
        toast.error(text.toastUnavailable);
      } else {
        toast.error(text.toastError);
      }
    } catch {
      toast.error(text.toastError);
    }
  }

  function orderAgain() {
    setSubmitted(null);
    setHoneypot("");
    form.reset();
  }

  return (
    <section id="order" className="pf-section relative">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
          <div className="contents lg:flex lg:flex-col lg:gap-6">
            <div className="order-1 lg:order-none">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400/90">
                {text.eyebrow}
              </p>
              <h2 className="pf-display mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {text.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-[0.95rem] dark:text-slate-400">
                {text.subtitle}
              </p>
            </div>

            <div className="order-3 flex flex-col gap-7 lg:order-none lg:flex-1">
              <div>
                <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                  {text.howItWorks}
                </h3>
                <div className="mt-4">
                  {text.steps.map((step, index) => {
                    const StepIcon = stepIcons[index] ?? Send;
                    return (
                      <div key={step.title}>
                        {index > 0 ? (
                          <Separator className="my-3 bg-slate-900/[0.08] dark:bg-white/[0.08]" />
                        ) : null}
                        <motion.div
                          initial={
                            reduceMotion ? false : { opacity: 0, y: 16 }
                          }
                          animate={
                            reduceMotion ? { opacity: 1, y: 0 } : undefined
                          }
                          whileInView={
                            reduceMotion ? undefined : { opacity: 1, y: 0 }
                          }
                          viewport={{ once: true, amount: 0.2 }}
                          transition={
                            reduceMotion
                              ? { duration: 0 }
                              : {
                                  duration: 0.45,
                                  ease: "easeOut",
                                  delay: index * 0.1,
                                }
                          }
                        >
                          <Item className="items-start gap-3 border-0 bg-transparent p-0">
                            <ItemMedia className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-blue-600/20 bg-white/70 text-blue-700 shadow-sm shadow-slate-900/5 dark:border-blue-400/20 dark:bg-white/[0.04] dark:text-blue-300 dark:shadow-none">
                              <StepIcon
                                className="size-5"
                                aria-hidden="true"
                              />
                            </ItemMedia>
                            <ItemContent>
                              <ItemTitle className="text-sm font-semibold text-slate-900 dark:text-white">
                                {step.title}
                              </ItemTitle>
                              <ItemDescription className="text-start text-sm leading-6 text-slate-600 dark:text-slate-400">
                                {step.description}
                              </ItemDescription>
                            </ItemContent>
                          </Item>
                        </motion.div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <Card className="gap-0 border border-slate-900/[0.08] bg-white/70 py-0 shadow-sm shadow-slate-900/5 backdrop-blur-sm lg:flex-1 dark:border-white/[0.08] dark:bg-white/[0.02] dark:shadow-none">
                <CardHeader className="p-4 pb-2">
                  <CardTitle className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                    {text.languagesTitle}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-2">
                  <div className="flex flex-wrap gap-2">
                    {LANGUAGES.map((item) => (
                      <Badge
                        key={item}
                        variant="secondary"
                        className="h-6 border-slate-900/10 bg-slate-900/[0.03] px-2.5 text-[11px] font-normal text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400"
                      >
                        {item === "Other" ? text.other : item}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="contents lg:flex lg:flex-col lg:gap-6">
            <div className="order-2 lg:order-none lg:flex lg:flex-1 lg:flex-col">
            {submitted ? (
            <Card className="gap-0 border border-slate-900/[0.08] bg-white/70 py-0 shadow-lg shadow-slate-900/5 ring-1 ring-slate-900/10 backdrop-blur-sm lg:flex-1 dark:border-white/[0.08] dark:bg-white/[0.03] dark:shadow-none dark:ring-white/10">
              <CardHeader className="p-6 pb-3">
                <CardTitle className="pf-display text-xl font-semibold text-slate-900 dark:text-white">
                  {text.summaryTitle}
                </CardTitle>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {text.summaryIntro}
                </p>
              </CardHeader>
              <CardContent className="p-6 pt-2">
                <dl className="space-y-3">
                  <SummaryRow
                    label={text.summaryEmail}
                    value={submitted.email}
                    ltr
                  />
                  {submitted.phone ? (
                    <SummaryRow
                      label={text.summaryPhone}
                      value={submitted.phone}
                      ltr
                    />
                  ) : null}
                  <SummaryRow
                    label={text.summaryLanguage}
                    value={
                      submitted.language === "Other"
                        ? submitted.otherLanguage || text.other
                        : submitted.language
                    }
                  />
                  <SummaryRow
                    label={text.summaryProject}
                    value={submitted.projectName}
                  />
                  {submitted.description ? (
                    <SummaryRow
                      label={text.summaryDescription}
                      value={submitted.description}
                    />
                  ) : null}
                </dl>

                <Button
                  type="button"
                  variant="outline"
                  onClick={orderAgain}
                  className="mt-6 h-10 w-full border-slate-900/10 bg-white/60 text-slate-700 hover:bg-slate-900/[0.04] hover:text-slate-900 sm:w-auto dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
                >
                  {text.another}
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Card className="gap-0 border border-slate-900/[0.08] bg-white/70 py-0 shadow-lg shadow-slate-900/5 ring-1 ring-slate-900/10 backdrop-blur-sm lg:flex-1 dark:border-white/[0.08] dark:bg-white/[0.03] dark:shadow-none dark:ring-white/10">
              <CardContent className="flex flex-1 flex-col p-6 sm:p-7">
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="flex flex-1 flex-col space-y-5"
                    noValidate
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden"
                    >
                      <label htmlFor="order-company">Company</label>
                      <input
                        id="order-company"
                        name="company"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(event) => setHoneypot(event.target.value)}
                      />
                    </div>

                    <div className="grid items-start gap-5 sm:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-medium text-slate-600 dark:text-slate-400">
                              {text.email}
                            </FormLabel>
                            <FormControl>
                              <Input
                                type="email"
                                autoComplete="email"
                                dir="ltr"
                                placeholder={text.emailPlaceholder}
                                className={`${fieldClasses} h-10 text-start`}
                                {...field}
                              />
                            </FormControl>
                            <div className="min-h-10 space-y-1">
                              <FormDescription>{text.contactNote}</FormDescription>
                              <FormMessage />
                            </div>
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-medium text-slate-600 dark:text-slate-400">
                              {text.phone}
                            </FormLabel>
                            <FormControl>
                              <Input
                                type="tel"
                                inputMode="tel"
                                autoComplete="tel"
                                dir="ltr"
                                placeholder={text.phonePlaceholder}
                                className={`${fieldClasses} h-10 text-start`}
                                {...field}
                              />
                            </FormControl>
                            <div className="min-h-10 space-y-1">
                              <FormDescription>{text.contactNote}</FormDescription>
                              <FormMessage />
                            </div>
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid items-start gap-5 sm:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="language"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-medium text-slate-600 dark:text-slate-400">
                              {text.language}
                            </FormLabel>
                            <Select
                              value={field.value || null}
                              onValueChange={(value) => {
                                field.onChange(value ?? "");
                                if (value && value !== "Other") {
                                  form.setValue("otherLanguage", "");
                                }
                                form.clearErrors("otherLanguage");
                              }}
                            >
                              <FormControl>
                                <SelectTrigger className="h-10 w-full rounded-xl border-slate-900/10 bg-white/70 px-3.5 text-sm text-slate-900 focus-visible:ring-blue-600/10 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:focus-visible:ring-blue-500/10">
                                  <SelectValue
                                    placeholder={text.languagePlaceholder}
                                  />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {LANGUAGES.map((item) => (
                                  <SelectItem key={item} value={item}>
                                    {item === "Other" ? text.other : item}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <div className="min-h-4">
                              <FormMessage />
                            </div>
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="projectName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-medium text-slate-600 dark:text-slate-400">
                              {text.projectName}
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder={text.projectNamePlaceholder}
                                className={`${fieldClasses} h-10`}
                                {...field}
                              />
                            </FormControl>
                            <div className="min-h-4">
                              <FormMessage />
                            </div>
                          </FormItem>
                        )}
                      />
                    </div>

                    {language === "Other" ? (
                      <FormField
                        control={form.control}
                        name="otherLanguage"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-medium text-slate-600 dark:text-slate-400">
                              {text.otherLanguage}
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder={text.otherPlaceholder}
                                className={`${fieldClasses} h-10`}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    ) : null}

                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem className="flex flex-1 flex-col">
                          <div className="flex items-center justify-between gap-3">
                            <FormLabel className="text-xs font-medium text-slate-600 dark:text-slate-400">
                              {text.description}
                            </FormLabel>
                            <span className="text-[11px] text-slate-500 dark:text-slate-400">
                              {descriptionLength}/500
                            </span>
                          </div>
                          <FormControl>
                            <Textarea
                              rows={5}
                              maxLength={500}
                              placeholder={text.descriptionPlaceholder}
                              className={`${fieldClasses} min-h-32 flex-1 resize-y py-2.5`}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      disabled={form.formState.isSubmitting}
                      aria-busy={form.formState.isSubmitting}
                      className="pf-primary-button h-10 w-full px-5 text-white disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                    >
                      {form.formState.isSubmitting ? (
                        <>
                          <Loader2
                            className="animate-spin"
                            aria-hidden="true"
                          />
                          {text.sending}
                        </>
                      ) : (
                        text.submit
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          )}
            </div>

            <div className="order-4 lg:order-none">
              <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                {text.faqTitle}
              </h3>
              <Accordion className="mt-3 rounded-2xl border border-slate-900/[0.08] bg-white/70 px-4 py-1 backdrop-blur-sm dark:border-white/[0.08] dark:bg-white/[0.02]">
                {text.faqs.map((faq, index) => (
                  <AccordionItem
                    key={faq.question}
                    value={`faq-${index}`}
                    className="border-slate-900/[0.08] dark:border-white/10"
                  >
                    <AccordionTrigger className="text-start text-sm font-medium text-slate-800 hover:no-underline dark:text-slate-200">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm leading-7 text-slate-600 dark:text-slate-400">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
