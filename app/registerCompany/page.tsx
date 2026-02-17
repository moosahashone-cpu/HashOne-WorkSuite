'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/Footer'
import { HomePricing } from '@/components/home/HomePricing'
import { toast } from '@/hooks/use-toast'

type Step = 1 | 2 | 3

function RegisterCompanyContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [step, setStep] = useState<Step>(1)

  // Set step based on URL query parameter on mount
  useEffect(() => {
    const formParam = searchParams.get('form')
    if (formParam === '1' || formParam === '2' || formParam === '3') {
      setStep(parseInt(formParam) as Step)
    } else {
      setStep(1)
    }
  }, [searchParams])

  const [companyForm, setCompanyForm] = useState({
    companyName: '',
    subdomain: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [companyErrors, setCompanyErrors] = useState<Record<string, string>>({})

  const [paymentForm, setPaymentForm] = useState({
    cardHolder: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  })
  const [paymentErrors, setPaymentErrors] = useState<Record<string, string>>({})

  const validateCompanyStep = () => {
    const errors: Record<string, string> = {}
    if (!companyForm.companyName.trim()) errors.companyName = 'Company name is required'
    if (!companyForm.subdomain.trim()) {
      errors.subdomain = 'Subdomain is required'
    } else if (!/^[a-z0-9-]{3,30}$/.test(companyForm.subdomain.trim())) {
      errors.subdomain = 'Use 3-30 lowercase letters, numbers, or hyphens only'
    }
    if (!companyForm.email.trim()) errors.email = 'Work email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(companyForm.email.trim())) {
      errors.email = 'Enter a valid email address'
    }
    if (!companyForm.password) errors.password = 'Password is required'
    else if (companyForm.password.length < 8) {
      errors.password = 'Password must be at least 8 characters'
    }
    if (!companyForm.confirmPassword) errors.confirmPassword = 'Please confirm your password'
    else if (companyForm.confirmPassword !== companyForm.password) {
      errors.confirmPassword = 'Passwords do not match'
    }

    setCompanyErrors(errors)
    return Object.keys(errors).length === 0
  }

  const validatePaymentStep = () => {
    const errors: Record<string, string> = {}
    if (!paymentForm.cardHolder.trim()) errors.cardHolder = 'Cardholder name is required'
    if (!paymentForm.cardNumber.replace(/\s/g, '')) errors.cardNumber = 'Card number is required'
    if (!paymentForm.expiry.trim()) errors.expiry = 'Expiry date is required'
    if (!paymentForm.cvv.trim()) errors.cvv = 'CVV is required'

    setPaymentErrors(errors)
    return Object.keys(errors).length === 0
  }

  const formatCardNumber = (value: string) =>
    value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim()

  const handleCompanySubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateCompanyStep()) {
      // In production, send this data securely to your backend before moving on.
      router.push('/registerCompany?form=2')
    }
  }

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validatePaymentStep()) return

    // In production, never handle card data directly – integrate a PCI-compliant provider.
    // Here we only simulate a successful setup and mark the user as authenticated.
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('auth_token', 'session')
        window.localStorage.setItem('auth_user_email', companyForm.email)

        // Inform the user that a portal link has been emailed.
        // In a real implementation this would be based on a secure backend response.
        toast({
          title: 'Workspace created',
          description: `A secure portal link has been sent to ${companyForm.email}. Please check your inbox.`,
        })
      }
    } catch (error) {
      console.error('Failed to persist auth session', error)
    }

    router.push('/')
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar variant="auth" />

      <main className="flex-1 px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Step indicator */}
          <div className="flex items-center justify-center gap-3 mb-10">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${
                step === 1 ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground'
              }`}
            >
              1
            </div>
            <div className="h-px w-10 bg-border" />
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${
                step === 2
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-foreground'
              }`}
            >
              2
            </div>
            <div className="h-px w-10 bg-border" />
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${
                step === 3
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-foreground'
              }`}
            >
              3
            </div>
          </div>

          {step === 1 && (
            <section className="bg-card rounded-lg border border-border p-8 shadow-sm">
              <div className="mb-8 text-center">
                <h1 className="text-3xl font-bold text-foreground mb-2">Create Company</h1>
                <p className="text-muted-foreground">
                  Tell us a bit about your organization to get started.
                </p>
              </div>

              <form onSubmit={handleCompanySubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    value={companyForm.companyName}
                    onChange={(e) =>
                      setCompanyForm((prev) => ({ ...prev, companyName: e.target.value }))
                    }
                    placeholder="Acme Inc."
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition"
                  />
                  {companyErrors.companyName && (
                    <p className="mt-1 text-sm text-destructive">{companyErrors.companyName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Company Subdomain
                  </label>
                  <div className="flex rounded-lg border border-input bg-background overflow-hidden">
                    <span className="px-3 py-3 text-sm text-muted-foreground border-r border-input hidden sm:inline-flex items-center">
                      https://
                    </span>
                    <input
                      type="text"
                      value={companyForm.subdomain}
                      onChange={(e) =>
                        setCompanyForm((prev) => ({
                          ...prev,
                          subdomain: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''),
                        }))
                      }
                      placeholder="yourcompany"
                      className="flex-1 px-3 py-3 bg-transparent text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                    <span className="px-3 py-3 text-sm text-muted-foreground border-l border-input flex items-center">
                      .hashone.com
                    </span>
                  </div>
                  {companyErrors.subdomain && (
                    <p className="mt-1 text-sm text-destructive">{companyErrors.subdomain}</p>
                  )}
                  <p className="mt-1 text-xs text-muted-foreground">
                    This becomes your workspace URL. Only lowercase letters, numbers, and hyphens are allowed.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Work Email
                  </label>
                  <input
                    type="email"
                    value={companyForm.email}
                    onChange={(e) =>
                      setCompanyForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="newadmin@example.com"
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition"
                  />
                  {companyErrors.email && (
                    <p className="mt-1 text-sm text-destructive">{companyErrors.email}</p>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Password
                    </label>
                    <input
                      type="password"
                      value={companyForm.password}
                      onChange={(e) =>
                        setCompanyForm((prev) => ({ ...prev, password: e.target.value }))
                      }
                      placeholder="Create a strong password"
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition"
                    />
                    {companyErrors.password && (
                      <p className="mt-1 text-sm text-destructive">{companyErrors.password}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      value={companyForm.confirmPassword}
                      onChange={(e) =>
                        setCompanyForm((prev) => ({ ...prev, confirmPassword: e.target.value }))
                      }
                      placeholder="Confirm your password"
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition"
                    />
                    {companyErrors.confirmPassword && (
                      <p className="mt-1 text-sm text-destructive">
                        {companyErrors.confirmPassword}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-6 px-4 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition"
                >
                  Continue to Pricing
                </button>
              </form>
            </section>
          )}

          {step === 2 && (
            <section>
              <HomePricing />
              <div className="mt-8 flex justify-end gap-4">
                <button
                  type="button"
                  onClick={() => router.push('/registerCompany?form=1')}
                  className="px-4 py-2 rounded-lg border border-border text-sm text-foreground hover:bg-secondary transition"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => router.push('/registerCompany?form=3')}
                  className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition"
                >
                  Continue to Payment
                </button>
              </div>
            </section>
          )}

          {step === 3 && (
            <section className="bg-card rounded-lg border border-border p-8 shadow-sm">
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold text-foreground mb-2">Payment Details</h2>
                <p className="text-muted-foreground">
                  Enter your payment information securely to activate your workspace.
                </p>
              </div>

              <form onSubmit={handlePaymentSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Cardholder Name
                  </label>
                  <input
                    type="text"
                    value={paymentForm.cardHolder}
                    onChange={(e) =>
                      setPaymentForm((prev) => ({ ...prev, cardHolder: e.target.value }))
                    }
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition"
                  />
                  {paymentErrors.cardHolder && (
                    <p className="mt-1 text-sm text-destructive">{paymentErrors.cardHolder}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Card Number
                  </label>
                  <input
                    type="text"
                    value={paymentForm.cardNumber}
                    onChange={(e) =>
                      setPaymentForm((prev) => ({
                        ...prev,
                        cardNumber: formatCardNumber(e.target.value),
                      }))
                    }
                    maxLength={19}
                    placeholder="4532 1234 5678 9010"
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition font-mono"
                  />
                  {paymentErrors.cardNumber && (
                    <p className="mt-1 text-sm text-destructive">{paymentErrors.cardNumber}</p>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      value={paymentForm.expiry}
                      onChange={(e) => {
                        let value = e.target.value.replace(/\D/g, '')
                        if (value.length >= 2) {
                          value = value.slice(0, 2) + '/' + value.slice(2, 4)
                        }
                        setPaymentForm((prev) => ({ ...prev, expiry: value }))
                      }}
                      maxLength={5}
                      placeholder="MM/YY"
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition"
                    />
                    {paymentErrors.expiry && (
                      <p className="mt-1 text-sm text-destructive">{paymentErrors.expiry}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      CVV
                    </label>
                    <input
                      type="password"
                      value={paymentForm.cvv}
                      onChange={(e) =>
                        setPaymentForm((prev) => ({
                          ...prev,
                          cvv: e.target.value.replace(/\D/g, '').slice(0, 4),
                        }))
                      }
                      maxLength={4}
                      placeholder="123"
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition font-mono"
                    />
                    {paymentErrors.cvv && (
                      <p className="mt-1 text-sm text-destructive">{paymentErrors.cvv}</p>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex justify-end gap-4">
                  <button
                    type="button"
                    onClick={() => router.push('/registerCompany?form=2')}
                    className="px-4 py-2 rounded-lg border border-border text-sm text-foreground hover:bg-secondary transition"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition"
                  >
                    Complete Setup
                  </button>
                </div>
              </form>
            </section>
          )}
        </div>
      </main>

      <Footer variant="minimal" />
    </div>
  )
}

export default function RegisterCompanyPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <RegisterCompanyContent />
    </Suspense>
  )
}

