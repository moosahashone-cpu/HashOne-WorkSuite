'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ArrowRight } from 'lucide-react'

interface SignupStep1Props {
  onNext: (data: any) => void
}

export default function SignupStep1({ onNext }: SignupStep1Props) {
  const [formData, setFormData] = useState({
    companyName: '',
    email: '',
    firstName: '',
    lastName: '',
    phone: '',
    jobTitle: '',
    companySize: '',
    country: '',
    website: '',
    industry: '',
    city: '',
    state: '',
    zipCode: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const phonePattern = /^[0-9+\-\s()]{7,20}$/

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.companyName.trim()) newErrors.companyName = 'Company name is required'
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required'
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    if (formData.email && !emailPattern.test(formData.email.trim())) newErrors.email = 'Valid email is required'
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
    if (formData.phone && !phonePattern.test(formData.phone.trim())) newErrors.phone = 'Valid phone number is required'
    if (!formData.jobTitle.trim()) newErrors.jobTitle = 'Job title is required'
    if (!formData.companySize.trim()) newErrors.companySize = 'Company size is required'
    if (!formData.country.trim()) newErrors.country = 'Country is required'
    if (!formData.industry.trim()) newErrors.industry = 'Industry is required'
    if (!formData.city.trim()) newErrors.city = 'City is required'
    if (!formData.state.trim()) newErrors.state = 'State/Province is required'
    if (!formData.zipCode.trim()) newErrors.zipCode = 'ZIP/Postal code is required'
    if (formData.website.trim()) {
      try {
        const parsedWebsite = new URL(formData.website.trim())
        if (!['http:', 'https:'].includes(parsedWebsite.protocol)) {
          newErrors.website = 'Website must start with http:// or https://'
        }
      } catch {
        newErrors.website = 'Enter a valid website URL'
      }
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      onNext(formData)
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Image */}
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

      {/* Form Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 py-12">
        <div className="w-full max-w-7xl rounded-2xl border border-white/70 bg-white/90 p-8 shadow-xl sm:p-10">
          {/* Step Indicator */}
          <div className="mb-14">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white font-semibold">
                1
              </div>
              <div className="h-1 flex-1 rounded-full bg-primary/30" />
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground font-semibold">
                2
              </div>
              <div className="h-1 flex-1 rounded-full bg-muted" />
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground font-semibold">
                3
              </div>
              <div className="h-1 flex-1 rounded-full bg-muted" />
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground font-semibold">
                4
              </div>
            </div>
          </div>

          {/* Form Header */}
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-foreground">Get Started</h2>
            <p className="mt-2 text-muted-foreground">Create your admin account in just a few steps</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Company Name
              </label>
              <Input
                type="text"
                placeholder="Your Company Inc."
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                className={`h-11 ${errors.companyName ? 'border-destructive' : ''}`}
              />
              {errors.companyName && <p className="text-xs text-destructive mt-1">{errors.companyName}</p>}
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  First Name
                </label>
                <Input
                  type="text"
                  placeholder="John"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className={`h-11 ${errors.firstName ? 'border-destructive' : ''}`}
                />
                {errors.firstName && <p className="text-xs text-destructive mt-1">{errors.firstName}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Last Name
                </label>
                <Input
                  type="text"
                  placeholder="Doe"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className={`h-11 ${errors.lastName ? 'border-destructive' : ''}`}
                />
                {errors.lastName && <p className="text-xs text-destructive mt-1">{errors.lastName}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Work Email
              </label>
              <Input
                type="email"
                placeholder="john@company.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={`h-11 ${errors.email ? 'border-destructive' : ''}`}
              />
              {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Phone Number
                </label>
                <Input
                  type="tel"
                  placeholder="+1 555 123 4567"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className={`h-11 ${errors.phone ? 'border-destructive' : ''}`}
                />
                {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Job Title
                </label>
                <Input
                  type="text"
                  placeholder="Operations Manager"
                  value={formData.jobTitle}
                  onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                  className={`h-11 ${errors.jobTitle ? 'border-destructive' : ''}`}
                />
                {errors.jobTitle && <p className="text-xs text-destructive mt-1">{errors.jobTitle}</p>}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Company Size
                </label>
                <Input
                  type="text"
                  placeholder="51-200 employees"
                  value={formData.companySize}
                  onChange={(e) => setFormData({ ...formData, companySize: e.target.value })}
                  className={`h-11 ${errors.companySize ? 'border-destructive' : ''}`}
                />
                {errors.companySize && <p className="text-xs text-destructive mt-1">{errors.companySize}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Country
                </label>
                <Input
                  type="text"
                  placeholder="United States"
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className={`h-11 ${errors.country ? 'border-destructive' : ''}`}
                />
                {errors.country && <p className="text-xs text-destructive mt-1">{errors.country}</p>}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Industry
                </label>
                <Input
                  type="text"
                  placeholder="Software / IT Services"
                  value={formData.industry}
                  onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                  className={`h-11 ${errors.industry ? 'border-destructive' : ''}`}
                />
                {errors.industry && <p className="text-xs text-destructive mt-1">{errors.industry}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Website (optional)
                </label>
                <Input
                  type="url"
                  placeholder="https://yourcompany.com"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  className={`h-11 ${errors.website ? 'border-destructive' : ''}`}
                />
                {errors.website && <p className="text-xs text-destructive mt-1">{errors.website}</p>}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  City
                </label>
                <Input
                  type="text"
                  placeholder="New York"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className={`h-11 ${errors.city ? 'border-destructive' : ''}`}
                />
                {errors.city && <p className="text-xs text-destructive mt-1">{errors.city}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  State / Province
                </label>
                <Input
                  type="text"
                  placeholder="New York"
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  className={`h-11 ${errors.state ? 'border-destructive' : ''}`}
                />
                {errors.state && <p className="text-xs text-destructive mt-1">{errors.state}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                ZIP / Postal Code
              </label>
              <Input
                type="text"
                placeholder="10001"
                value={formData.zipCode}
                onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                className={`h-11 ${errors.zipCode ? 'border-destructive' : ''}`}
              />
              {errors.zipCode && <p className="text-xs text-destructive mt-1">{errors.zipCode}</p>}
            </div>

            <Button
              type="submit"
              className="h-11 w-full bg-primary hover:bg-primary/90 text-white font-medium flex items-center justify-center gap-2"
            >
              Continue
              <ArrowRight className="h-4 w-4" />
            </Button>

            <p className="text-center text-xs text-muted-foreground mt-4">
              Already have an account? <a href="#" className="text-primary font-semibold hover:underline">Sign in</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
