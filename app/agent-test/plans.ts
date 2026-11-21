/**
 * Static content for the temporary /agent-test pricing page.
 * Defines the three plans rendered as cards by page.tsx.
 */

export type PricingPlan = {
  name: string
  tagline: string
  price: string
  period: string
  features: string[]
  cta: string
  highlighted?: boolean
}

export const pricingPlans: PricingPlan[] = [
  {
    name: "Starter",
    tagline: "For side projects and first experiments.",
    price: "$0",
    period: "forever",
    features: [
      "1 project",
      "Community support",
      "Basic usage analytics",
      "1 GB storage",
    ],
    cta: "Start for free",
  },
  {
    name: "Pro",
    tagline: "For growing teams that ship every week.",
    price: "$19",
    period: "per month",
    features: [
      "Unlimited projects",
      "Priority support",
      "Advanced analytics",
      "50 GB storage",
      "Custom domains",
    ],
    cta: "Choose Pro",
    highlighted: true,
  },
  {
    name: "Enterprise",
    tagline: "For organizations with custom needs.",
    price: "$49",
    period: "per month",
    features: [
      "Everything in Pro",
      "SSO and audit logs",
      "Dedicated success manager",
      "Unlimited storage",
      "99.9% uptime SLA",
    ],
    cta: "Talk to sales",
  },
]
