export const featuresData = [
  {
    icon: 'users',
    title: 'Team Collaboration',
    description: 'Seamless team management with real-time collaboration tools and instant updates.',
  },
  {
    icon: 'barChart',
    title: 'Advanced Analytics',
    description: 'Comprehensive dashboards with role-based insights and detailed reporting.',
  },
  {
    icon: 'lock',
    title: 'Enterprise Security',
    description: 'Bank-grade security with encryption, SSO, and compliance certifications.',
  },
  {
    icon: 'zap',
    title: 'Lightning Fast',
    description: 'Optimized for performance with instant load times and smooth interactions.',
  },
] as const

export const pricingPlansData = [
  {
    name: 'Free Trial',
    duration: '14 Days',
    price: '$0',
    description: 'Perfect for trying out',
    features: [
      'Up to 5 team members',
      'Basic analytics',
      'Community support',
      'All core features',
    ],
    highlighted: false,
  },
  {
    name: 'Pro',
    duration: 'Monthly',
    price: '$99',
    description: 'For growing teams',
    features: [
      'Up to 50 team members',
      'Advanced analytics',
      'Priority support',
      'Custom integrations',
      'API access',
    ],
    highlighted: true,
  },
  {
    name: 'Enterprise',
    duration: 'Custom',
    price: 'Contact',
    description: 'For large organizations',
    features: [
      'Unlimited team members',
      'Custom analytics',
      'Dedicated support',
      'SSO & advanced security',
      'SLA guarantee',
      'Custom contracts',
    ],
    highlighted: false,
  },
] as const
