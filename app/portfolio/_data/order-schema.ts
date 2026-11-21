import { z } from "zod";

// Edit this list to add or remove programming languages.
export const LANGUAGES = [
  "JavaScript",
  "TypeScript",
  "Python",
  "Java",
  "C#",
  "PHP",
  "Go",
  "Other",
] as const;

export type Language = (typeof LANGUAGES)[number];

export type OrderMessages = {
  emailRequired: string;
  emailInvalid: string;
  phoneInvalid: string;
  languageRequired: string;
  otherLanguageRequired: string;
  projectNameMin: string;
  projectNameMax: string;
  descriptionMax: string;
};

const phonePattern = /^\+?[0-9\s-]+$/;

/**
 * Kept as a factory so the same schema can be reused with localized messages
 * on the server later.
 */
export function createOrderSchema(messages: OrderMessages) {
  return z
    .object({
      email: z
        .string()
        .trim()
        .min(1, messages.emailRequired)
        .refine(
          (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
          messages.emailInvalid,
        ),
      phone: z.string().trim().refine((value) => {
        if (!value) return true;
        const digits = value.replace(/\D/g, "");
        return (
          phonePattern.test(value) && digits.length >= 7 && digits.length <= 15
        );
      }, messages.phoneInvalid),
      language: z
        .string()
        .min(1, messages.languageRequired)
        .refine(
          (value) => LANGUAGES.includes(value as Language),
          messages.languageRequired,
        ),
      otherLanguage: z.string().trim().max(60).optional(),
      projectName: z
        .string()
        .trim()
        .min(3, messages.projectNameMin)
        .max(60, messages.projectNameMax),
      description: z
        .string()
        .trim()
        .max(500, messages.descriptionMax)
        .optional(),
    })
    .superRefine((values, ctx) => {
      if (values.language === "Other" && !values.otherLanguage?.trim()) {
        ctx.addIssue({
          code: "custom",
          path: ["otherLanguage"],
          message: messages.otherLanguageRequired,
        });
      }
    });
}

const defaultMessages: OrderMessages = {
  emailRequired: "Email is required.",
  emailInvalid: "Please enter a valid email address.",
  phoneInvalid:
    "Please enter a valid phone number (7–15 digits, optional leading +).",
  languageRequired: "Please choose a programming language.",
  otherLanguageRequired: "Please enter the programming language.",
  projectNameMin: "Project name must be at least 3 characters.",
  projectNameMax: "Project name must be 60 characters or fewer.",
  descriptionMax: "Description must be 500 characters or fewer.",
};

export const orderSchema = createOrderSchema(defaultMessages);

export type OrderValues = z.infer<typeof orderSchema>;
