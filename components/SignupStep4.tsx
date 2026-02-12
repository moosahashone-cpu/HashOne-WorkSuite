'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { CheckCircle2, Mail, Copy, ArrowRight } from 'lucide-react'

interface SignupStep4Props {
  formData: any
}

export default function SignupStep4({ formData }: SignupStep4Props) {

  return (
    <div className="min-h-screen ">
            {/* Next Steps */}
            <div className="border-t border-border pt-8 bg-primary/5 rounded-xl p-6 border border-primary/20">
              <h3 className="font-bold text-foreground mb-4">What's Next?</h3>
              <ul className="space-y-3 text-sm text-foreground">
                <li className="flex gap-3">
                  <span className="font-bold text-primary">1.</span>
                  <span>Check your email for the confirmation message</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary">2.</span>
                  <span>Click the portal link to set up your admin dashboard</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary">3.</span>
                  <span>Invite team members and start managing your organization</span>
                </li>
              </ul>
            </div>

            </div>  
  )
}
