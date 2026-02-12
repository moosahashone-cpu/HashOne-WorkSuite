'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ArrowRight, ArrowLeft, Check, Lock } from 'lucide-react'

interface SignupStep3Props {
  onNext: (data: any) => void
  onBack: () => void
  formData: any
}

export default function SignupStep3({ onNext, onBack, formData }: SignupStep3Props) {
  const [paymentData, setPaymentData] = useState({
    cardHolder: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    if (!paymentData.cardHolder.trim()) newErrors.cardHolder = 'Cardholder name is required'
    if (!paymentData.cardNumber.replace(/\s/g, '')) newErrors.cardNumber = 'Card number is required'
    if (!paymentData.expiryDate.trim()) newErrors.expiryDate = 'Expiry date is required'
    if (!paymentData.cvv.trim()) newErrors.cvv = 'CVV is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const formatCardNumber = (value: string) => {
    return value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim()
  }

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value)
    setPaymentData({ ...paymentData, cardNumber: formatted })
  }

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '')
    if (value.length >= 2) {
      value = value.slice(0, 2) + '/' + value.slice(2, 4)
    }
    setPaymentData({ ...paymentData, expiryDate: value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      onNext(paymentData)
    }
  }

  const planNames: Record<string, string> = {
    trial: '14-Day Free Trial',
    starter: 'Starter Plan',
    professional: 'Professional Plan',
    enterprise: 'Enterprise Plan',
  }

  const prices: Record<string, number> = {
    trial: 0,
    starter: 29,
    professional: 79,
    enterprise: 299,
  }
  const isTrialPlan = formData.plan === 'trial'

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Step Indicator */}
        <div className="mb-16">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/30 text-primary font-semibold">
              <Check className="h-5 w-5" />
            </div>
            <div className="h-1 flex-1 rounded-full bg-primary" />
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/30 text-primary font-semibold">
              <Check className="h-5 w-5" />
            </div>
            <div className="h-1 flex-1 rounded-full bg-primary" />
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white font-semibold">
              3
            </div>
            <div className="h-1 flex-1 rounded-full bg-primary/30" />
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground font-semibold">
              4
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Payment Form */}
          <div className="lg:col-span-2">
            <div className="bg-card rounded-2xl p-8 border border-border">
              <h2 className="text-3xl font-bold text-foreground mb-2">Payment Details</h2>
              <p className="text-muted-foreground mb-8">Enter your payment information securely</p>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Card Holder */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Cardholder Name
                  </label>
                  <Input
                    type="text"
                    placeholder="John Doe"
                    value={paymentData.cardHolder}
                    onChange={(e) => setPaymentData({ ...paymentData, cardHolder: e.target.value })}
                    className={`h-11 ${errors.cardHolder ? 'border-destructive' : ''}`}
                  />
                  {errors.cardHolder && <p className="text-xs text-destructive mt-1">{errors.cardHolder}</p>}
                </div>

                {/* Card Number */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Card Number
                  </label>
                  <Input
                    type="text"
                    placeholder="4532 1234 5678 9010"
                    value={paymentData.cardNumber}
                    onChange={handleCardNumberChange}
                    maxLength={19}
                    className={`h-11 font-mono ${errors.cardNumber ? 'border-destructive' : ''}`}
                  />
                  {errors.cardNumber && <p className="text-xs text-destructive mt-1">{errors.cardNumber}</p>}
                </div>

                {/* Expiry & CVV */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Expiry Date
                    </label>
                    <Input
                      type="text"
                      placeholder="MM/YY"
                      value={paymentData.expiryDate}
                      onChange={handleExpiryChange}
                      maxLength={5}
                      className={`h-11 ${errors.expiryDate ? 'border-destructive' : ''}`}
                    />
                    {errors.expiryDate && <p className="text-xs text-destructive mt-1">{errors.expiryDate}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      CVV
                    </label>
                    <Input
                      type="text"
                      placeholder="123"
                      value={paymentData.cvv}
                      onChange={(e) => setPaymentData({ ...paymentData, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) })}
                      maxLength={4}
                      className={`h-11 font-mono ${errors.cvv ? 'border-destructive' : ''}`}
                    />
                    {errors.cvv && <p className="text-xs text-destructive mt-1">{errors.cvv}</p>}
                  </div>
                </div>

                {/* Security Note */}
                <div className="flex items-center gap-3 p-4 bg-primary/5 rounded-lg border border-primary/20">
                  <Lock className="h-5 w-5 text-primary flex-shrink-0" />
                  <p className="text-sm text-foreground">
                    Your payment is secure and encrypted with industry-standard SSL
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-4">
                  <Button
                    type="button"
                    onClick={onBack}
                    variant="outline"
                    className="h-11 px-8 flex items-center gap-2"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </Button>
                  <Button
                    type="submit"
                    className="h-11 px-8 bg-primary hover:bg-primary/90 text-white font-medium flex items-center gap-2 flex-1"
                  >
                    Continue
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="gradient-primary rounded-2xl p-8 text-white sticky top-8">
              <h3 className="text-xl font-bold mb-6">Order Summary</h3>
              
              <div className="space-y-4 mb-8 pb-8 border-b border-white/20">
                <div className="flex justify-between text-sm">
                  <span className="text-white/80">Company</span>
                  <span className="font-medium">{formData.companyName}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/80">Plan</span>
                  <span className="font-medium">{planNames[formData.plan] || 'Selected Plan'}</span>
                </div>
              </div>

              <div className="space-y-3 mb-8">
                <div className="flex justify-between">
                  <span className="text-white/80">{isTrialPlan ? 'Trial' : 'Monthly'}</span>
                  <span className="font-semibold">${prices[formData.plan] || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/80">Setup Fee</span>
                  <span className="font-semibold">$0</span>
                </div>
              </div>

              <div className="pt-6 border-t border-white/20 flex justify-between items-center">
                <span className="font-semibold">Total</span>
                <span className="text-3xl font-bold">${prices[formData.plan] || 0}</span>
              </div>
              
              <p className="text-xs text-white/60 mt-6">
                {isTrialPlan
                  ? 'Your 14-day trial starts now. You can upgrade or cancel anytime.'
                  : 'Billing occurs monthly. You can cancel anytime.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
