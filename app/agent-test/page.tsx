"use client"

import { Check } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

import { pricingPlans } from "./plans"

export default function AgentTestPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      {/* Ambient backdrop — token-based, purely decorative */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-0 h-72 w-[42rem] max-w-[90vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground/5 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <section
        aria-labelledby="pricing-heading"
        className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-28"
      >
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <Badge
            variant="outline"
            className="h-6 gap-1.5 border-border/80 bg-background/70 px-3 backdrop-blur"
          >
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-primary"
            />
            Pricing
          </Badge>

          <h1
            id="pricing-heading"
            className="mt-5 text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl"
          >
            Simple pricing for every stage
          </h1>

          <p className="mt-4 max-w-xl text-base text-pretty text-muted-foreground sm:text-lg">
            Start free, then upgrade when your team needs more room to build.
            No hidden fees, no long-term contracts.
          </p>
        </div>

        <div className="mx-auto mt-12 grid w-full max-w-md gap-6 sm:mt-16 md:max-w-none md:grid-cols-3 md:items-stretch md:gap-5 lg:gap-6">
          {pricingPlans.map((plan) => (
            <div key={plan.name} className="relative flex h-full">
              {plan.highlighted ? (
                <Badge className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 border-2 border-background px-3 shadow-sm">
                  Most popular
                </Badge>
              ) : null}

              <Card
                className={cn(
                  "h-full w-full shadow-sm ring-1 ring-border transition-shadow duration-300 hover:shadow-md [--card-spacing:--spacing(6)] md:[--card-spacing:--spacing(5)] lg:[--card-spacing:--spacing(6)]",
                  plan.highlighted &&
                    "ring-2 ring-primary shadow-lg shadow-primary/10 hover:shadow-xl hover:shadow-primary/10"
                )}
              >
                <CardHeader className="gap-2">
                  <h2 className="font-heading text-lg leading-snug font-semibold tracking-tight">
                    {plan.name}
                  </h2>
                  <CardDescription className="min-h-10 text-pretty">
                    {plan.tagline}
                  </CardDescription>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl leading-none font-semibold tracking-tight tabular-nums lg:text-[2.5rem]">
                      {plan.price}
                    </span>
                    <span className="text-sm font-medium text-muted-foreground">
                      {plan.period}
                    </span>
                  </div>

                  <ul
                    aria-label={`${plan.name} plan features`}
                    className="mt-6 flex flex-col gap-2.5 border-t border-border/70 pt-6 text-sm"
                  >
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5"
                      >
                        <span
                          aria-hidden="true"
                          className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
                        >
                          <Check className="size-3" strokeWidth={2.5} />
                        </span>
                        <span className="text-muted-foreground">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter
                  className={cn(
                    plan.highlighted &&
                      "border-primary/15 bg-primary/5"
                  )}
                >
                  <Button
                    type="button"
                    variant={plan.highlighted ? "default" : "outline"}
                    size="lg"
                    className="h-10 w-full font-medium"
                  >
                    {plan.cta}
                  </Button>
                </CardFooter>
              </Card>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 sm:mt-14">
          <Separator className="w-12" />
          <p className="text-center text-xs text-muted-foreground">
            All prices in USD. Cancel anytime.
          </p>
        </div>
      </section>
    </main>
  )
}
