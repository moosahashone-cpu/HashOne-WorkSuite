'use client'

import { useRouter } from 'next/navigation'
import SignupStep2 from '@/components/SignupStep2'

export default function RegisterCompanyPlanRoute() {
  const router = useRouter()

  const handleNext = (stepData: any) => {
    router.push('/registerCompany/payment')
  }

  const handleBack = () => {
    router.back()
  }

  return (
    <SignupStep2 onNext={handleNext} onBack={handleBack} />
  )
}
