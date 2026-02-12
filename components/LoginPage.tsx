'use client'

import { useState } from 'react'
import { Mail, Lock, Eye, EyeOff, ShieldCheck, Headphones, Clock3 } from 'lucide-react'

interface LoginPageProps {
  onLogin: () => void
  onSignupClick: () => void
}

export default function LoginPage({ onLogin, onSignupClick }: LoginPageProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [companyCode, setCompanyCode] = useState('')
  const [verificationCode, setVerificationCode] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(false)

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (!password) {
      newErrors.password = 'Password is required'
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    if (!companyCode.trim()) {
      newErrors.companyCode = 'Company code is required'
    } else if (!/^[A-Za-z0-9-]{3,20}$/.test(companyCode.trim())) {
      newErrors.companyCode = 'Company code must be 3-20 letters, numbers, or hyphens'
    }

    if (!verificationCode.trim()) {
      newErrors.verificationCode = 'Verification code is required'
    } else if (!/^\d{6}$/.test(verificationCode.trim())) {
      newErrors.verificationCode = 'Verification code must be exactly 6 digits'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (validateForm()) {
      setIsLoading(true)
      setTimeout(() => {
        setIsLoading(false)
        onLogin()
      }, 1500)
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background image + overlays */}
      <div
          className="absolute inset-0 bg-center bg-cover"
          style={{
            backgroundImage: "url('/images/istockphoto-970774120-612x612.jpg')",
            backgroundRepeat: 'no-repeat',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
          aria-hidden="true"
      />
      {/* <div className="absolute inset-0 bg-sky-800/45" aria-hidden="true" /> */}
      {/* <div className="absolute inset-0 bg-gradient-to-br from-sky-600/35 via-blue-700/35 to-indigo-900/55" aria-hidden="true" /> */}

      {/* Form Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center p-6 sm:p-8">
        <div className="w-full max-w-5xl rounded-2xl border border-white/70 bg-white/90 p-7 shadow-xl sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">

            <div>
              <div className="mb-10">
                <h1 className="text-2xl font-bold text-foreground mb-2">Welcome Back</h1>
                <p className="text-muted-foreground">Sign in to your admin account</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email Field */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value)
                        if (errors.email) setErrors({ ...errors, email: '' })
                      }}
                      placeholder="admin@company.com"
                      className="w-full pl-10 pr-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors text-foreground placeholder:text-muted-foreground"
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-2 text-sm text-destructive">{errors.email}</p>
                  )}
                </div>

                {/* Password Field */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value)
                        if (errors.password) setErrors({ ...errors, password: '' })
                      }}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-12 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors text-foreground placeholder:text-muted-foreground"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-2 text-sm text-destructive">{errors.password}</p>
                  )}
                </div>

                {/* Company Code Field */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Company Code
                  </label>
                  <input
                    type="text"
                    value={companyCode}
                    onChange={(e) => {
                      setCompanyCode(e.target.value)
                      if (errors.companyCode) setErrors({ ...errors, companyCode: '' })
                    }}
                    placeholder="ACME-HQ"
                    maxLength={20}
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors text-foreground placeholder:text-muted-foreground"
                  />
                  {errors.companyCode && (
                    <p className="mt-2 text-sm text-destructive">{errors.companyCode}</p>
                  )}
                </div>

                {/* Verification Code Field */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Verification Code
                  </label>
                  <input
                    type="text"
                    value={verificationCode}
                    onChange={(e) => {
                      const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 6)
                      setVerificationCode(digitsOnly)
                      if (errors.verificationCode) setErrors({ ...errors, verificationCode: '' })
                    }}
                    inputMode="numeric"
                    placeholder="123456"
                    maxLength={6}
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors text-foreground placeholder:text-muted-foreground"
                  />
                  {errors.verificationCode && (
                    <p className="mt-2 text-sm text-destructive">{errors.verificationCode}</p>
                  )}
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-border bg-input"
                      defaultChecked
                    />
                    <span className="text-sm text-muted-foreground">Remember me</span>
                  </label>
                  <button
                    type="button"
                    className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                  >
                    Forgot password?
                  </button>
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 px-4 gradient-primary text-white font-semibold rounded-lg hover:opacity-90 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    'Sign in to Dashboard'
                  )}
                </button>

                {/* Divider */}
                <div className="relative my-8">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white/90 text-muted-foreground">or</span>
                  </div>
                </div>

              
              </form>

              {/* Footer */}
              <div className=" border-border">
                <p className="text-center text-xs text-muted-foreground">
                  By signing in, you agree to our{' '}
                  <button className="text-primary hover:text-primary/80 font-medium">
                    Terms of Service
                  </button>
                  {' '}and{' '}
                  <button className="text-primary hover:text-primary/80 font-medium">
                    Privacy Policy
                  </button>
                </p>
              </div>
            </div>

            {/* Right Side Panel */}
            <aside className="hidden max-w-5xl w-full lg:block rounded-xl border  bg-background/70 p-6">
              <h2 className="text-lg font-semibold text-foreground">Quick Access</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Secure login with company code and verification for better protection.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-foreground">
                <li className="rounded-lg bg-white/70 p-3">Use your official work email</li>
                <li className="rounded-lg bg-white/70 p-3">Keep your 2FA code ready</li>
                <li className="rounded-lg bg-white/70 p-3">Contact support if access is locked</li>
              </ul>

              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3 rounded-lg border border-border bg-white/80 p-3">
                  <ShieldCheck className="mt-0.5 h-4 w-4 text-primary" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Security Status</p>
                    <p className="text-xs text-muted-foreground">Multi-factor login is enabled for your organization.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-lg border border-border bg-white/80 p-3">
                  <Clock3 className="mt-0.5 h-4 w-4 text-primary" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Session Timeout</p>
                    <p className="text-xs text-muted-foreground">Idle sessions auto-expire after 15 minutes.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-lg border border-border bg-white/80 p-3">
                  <Headphones className="mt-0.5 h-4 w-4 text-primary" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Priority Support</p>
                    <p className="text-xs text-muted-foreground">Support team is available 24/7 for login issues.</p>
                  </div>
                </div>
              </div>

        
            </aside>
          </div>
        </div>
      </div>
    </div>
  )
}
