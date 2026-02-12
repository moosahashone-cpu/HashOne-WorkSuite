'use client'

import { useState } from 'react'
import SignupStep4 from '@/components/SignupStep4'

export default function RegisterCompanyConfirmationRoute() {
  const [formData] = useState({
    companyName: 'Sample Company',
    email: 'admin@company.com',
    firstName: 'John',
    lastName: 'Doe',
    plan: 'Professional',
    cardHolder: 'John Doe',
    cardNumber: '****4242',
    expiryDate: '12/25',
    cvv: '***',
  })

  return (
    <SignupStep4 formData={formData} />
  )
}
