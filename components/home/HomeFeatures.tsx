'use client'

import { BarChart3, Lock, Users, Zap } from 'lucide-react'
import { featuresData } from '@/lib/home-page-data'

const featureIconMap = {
  users: <Users className="w-6 h-6" />,
  barChart: <BarChart3 className="w-6 h-6" />,
  lock: <Lock className="w-6 h-6" />,
  zap: <Zap className="w-6 h-6" />,
} as const

export function HomeFeatures() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Powerful Features for Every Team
          </h2>
          <p className="text-muted-foreground text-lg">
            Everything you need to succeed in one platform
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuresData.map((feature, index) => (
            <div
              key={index}
              className="p-6 rounded-lg border border-border hover:border-accent hover:shadow-lg transition"
            >
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center text-accent-solid mb-4">
                {featureIconMap[feature.icon]}
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
