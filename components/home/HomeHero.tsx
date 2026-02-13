'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function HomeHero() {
  return (
    <section id="home" className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border">
      <div className="max-w-6xl mx-auto text-center">
        <div className="inline-block mb-4 px-4 py-2 rounded-full bg-secondary border border-border">
          <p className="text-sm text-accent font-semibold">Workspace Made Simple</p>
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
          Unified Workspace for Modern Teams
        </h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty">
          HashOne WorkSuite streamlines team collaboration with integrated project management,
          real-time communication, and powerful analytics-all in one secure platform.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/signup"
            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition flex items-center justify-center gap-2"
          >
            Start Free Trial <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="#pricing"
            className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-secondary transition"
          >
            View Pricing
          </Link>
        </div>
      </div>
    </section>
  )
}
