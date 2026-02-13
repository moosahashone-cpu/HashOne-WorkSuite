'use client'

import { useState } from 'react'
import { CheckCircle } from 'lucide-react'
import { pricingPlansData } from '@/lib/home-page-data'

export function HomePricing() {
  const defaultSelected =
    pricingPlansData.find((plan) => plan.highlighted)?.name ?? pricingPlansData[0]?.name
  const [selectedPlan, setSelectedPlan] = useState<string | undefined>(defaultSelected)

  return (
    <section
      id="pricing"
      className="py-8 border-border "
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-muted-foreground text-lg">
            Choose the plan that fits your team
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlansData.map((plan, index) => {
            const isSelected = selectedPlan === plan.name

            const cardClasses = isSelected
              ? 'bg-primary text-primary-foreground border-2 border-primary shadow-xl scale-105'
              : 'bg-background border-2 border-border hover:border-accent'

            return (
              <div
                key={index}
                onClick={() => setSelectedPlan(plan.name)}
                className={`cursor-pointer rounded-lg p-8 transition ${cardClasses}`}
              >
                <div className="mb-6">
                  <h3 className={`text-xl font-bold mb-2 ${isSelected ? '' : 'text-foreground'}`}>
                    {plan.name}
                  </h3>
                  <p
                    className={`text-sm ${
                      isSelected ? 'text-primary-foreground/80' : 'text-muted-foreground'
                    }`}
                  >
                    {plan.description}
                  </p>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className={isSelected ? '' : 'text-muted-foreground'}>
                      / {plan.duration}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  className={`w-full py-3 rounded-lg font-semibold mb-6 transition ${
                    isSelected
                      ? 'bg-accent text-accent-foreground hover:opacity-90'
                      : 'bg-secondary text-foreground hover:bg-muted'
                  }`}
                >
                  {plan.name === 'Free Trial' ? 'Start Free Trial' : 'Get Started'}
                </button>

                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <CheckCircle
                        className={`w-5 h-5 flex-shrink-0 ${
                          isSelected ? 'text-accent-foreground' : 'text-accent'
                        }`}
                      />
                      <span className={isSelected ? '' : 'text-foreground'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

