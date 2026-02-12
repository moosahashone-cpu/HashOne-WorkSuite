'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { ArrowRight, ArrowLeft, Check } from 'lucide-react'

interface Plan {
  id: string
  name: string
  price: number
  description: string
  features: string[]
  recommended?: boolean
}

interface SignupStep2Props {
  onNext: (data: any) => void
  onBack: () => void
}

export default function SignupStep2({ onNext, onBack }: SignupStep2Props) {
  const [selectedPlan, setSelectedPlan] = useState<string>('')

  const plans: Plan[] = [
    {
      id: 'trial',
      name: 'Free Trial',
      price: 0,
      description: '14-day full access trial',
      features: [
        'Up to 10 users',
        'Core dashboard access',
        'Basic analytics',
        'Email support',
        'No upfront payment',
      ],
    },
    {
      id: 'starter',
      name: 'Starter',
      price: 29,
      description: 'Perfect for small teams',
      features: [
        'Up to 10 users',
        'Basic analytics',
        'Email support',
        'API access',
        '5GB storage',
      ],
    },
    {
      id: 'professional',
      name: 'Professional',
      price: 79,
      description: 'For growing companies',
      features: [
        'Up to 50 users',
        'Advanced analytics',
        'Priority support',
        'API access',
        '100GB storage',
        'Custom integrations',
      ],
      recommended: true,
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 299,
      description: 'For large organizations',
      features: [
        'Unlimited users',
        'Custom analytics',
        '24/7 dedicated support',
        'API access',
        'Unlimited storage',
        'Custom integrations',
        'SLA guarantee',
      ],
    },
  ]

  const handleNext = () => {
    if (selectedPlan) {
      onNext({ plan: selectedPlan })
    }
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Step Indicator */}
        <div className="mb-16">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/30 text-primary font-semibold">
              <Check className="h-5 w-5" />
            </div>
            <div className="h-1 flex-1 rounded-full bg-primary" />
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white font-semibold">
              2
            </div>
            <div className="h-1 flex-1 rounded-full bg-primary/30" />
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground font-semibold">
              3
            </div>
            <div className="h-1 flex-1 rounded-full bg-muted" />
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground font-semibold">
              4
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-3">Choose Your Plan</h2>
          <p className="text-lg text-muted-foreground">
            Select the perfect plan for your organization
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4 mb-12">
          {plans.map((plan) => (
            <div
              key={plan.id}
              onClick={() => setSelectedPlan(plan.id)}
              className={`relative rounded-2xl p-8 cursor-pointer transition-all duration-200 ${
                selectedPlan === plan.id
                  ? 'ring-2 ring-primary bg-white shadow-lg'
                  : 'bg-card border border-border hover:shadow-md'
              } ${plan.recommended ? 'md:scale-105' : ''}`}
            >
              {plan.recommended && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Recommended
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                <p className="text-muted-foreground text-sm">{plan.description}</p>
              </div>

              <div className="mb-8">
                {plan.price === 0 ? (
                  <>
                    <span className="text-5xl font-bold text-primary">Free</span>
                    <span className="text-muted-foreground"> /14 days</span>
                  </>
                ) : (
                  <>
                    <span className="text-5xl font-bold text-primary">${plan.price}</span>
                    <span className="text-muted-foreground">/month</span>
                  </>
                )}
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <div
                className={`w-full py-2.5 px-4 rounded-lg font-medium text-center transition-colors ${
                  selectedPlan === plan.id
                    ? 'bg-primary text-white'
                    : 'bg-muted text-foreground hover:bg-muted'
                }`}
              >
                {selectedPlan === plan.id ? 'Selected' : 'Select Plan'}
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center">
          <Button
            onClick={onBack}
            variant="outline"
            className="h-11 px-8 flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          <Button
            onClick={handleNext}
            disabled={!selectedPlan}
            className="h-11 px-8 bg-primary hover:bg-primary/90 text-white font-medium flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue to Payment
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
