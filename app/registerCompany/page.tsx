'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import SignupStep1 from '@/components/SignupStep1'

export default function RegisterCompanyRoute() {
  const router = useRouter()
  const [formData] = useState({
    companyName: '',
    email: '',
    firstName: '',
    lastName: '',
  })

  const handleNext = (stepData: any) => {
    // Store data in session/state management if needed
    router.push('/registerCompany/plan')
  }

  return (
    <SignupStep1 onNext={handleNext} />
  )
}
