'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { HomeHero } from '@/components/home/HomeHero'
import { HomeFeatures } from '@/components/home/HomeFeatures'
import { HomePricing } from '@/components/home/HomePricing'


export default function Home() {
  const [userName, setUserName] = useState<string | undefined>(undefined)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const token = window.localStorage.getItem('auth_token')
    const storedEmail = window.localStorage.getItem('auth_user_email')
    if (token) {
      setUserName(storedEmail || 'User')
    } else {
      setUserName(undefined)
    }
  }, [])

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar variant={userName ? 'authenticated' : 'landing'} userName={userName} />

      <main className="flex-1">
        <HomeHero />
        <HomeFeatures />
        <HomePricing />

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
              Ready to Transform Your Workspace?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join hundreds of teams already using HashOne WorkSuite to boost productivity.
            </p>
            <Link
              href="/signup"
              className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition"
            >
              Start Your 14-Day Free Trial
            </Link>
          </div>
        </section>
      </main>

      <Footer variant="full" />
    </div>
  )
}
