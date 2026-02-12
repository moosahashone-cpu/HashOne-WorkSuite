'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import SignupStep3 from '@/components/SignupStep3'

export default function RegisterCompanyPaymentRoute() {
  const router = useRouter()
  const [formData] = useState({
    companyName: 'Sample Company',
    email: 'admin@company.com',
    firstName: 'John',
    lastName: 'Doe',
    plan: 'Professional',
    cardHolder: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  })

  const handleNext = (stepData: any) => {
    router.push('/registerCompany/confirmation')
  }

  const handleBack = () => {
    router.back()
  }

  return (
    <SignupStep3 onNext={handleNext} onBack={handleBack} formData={formData} />
  )
}
