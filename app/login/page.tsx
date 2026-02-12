'use client'

import { useRouter } from 'next/navigation'
import LoginPage from '@/components/LoginPage'

export default function LoginRoute() {
  const router = useRouter()

  const handleLogin = () => {
    router.push('/registerCompany')
  }

  const handleSignupClick = () => {
    router.push('/registerCompany')
  }

  return (
    <LoginPage onLogin={handleLogin} onSignupClick={handleSignupClick} />
  )
}
