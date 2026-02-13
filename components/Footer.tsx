'use client'

import Link from 'next/link'
import { Facebook, Twitter, Linkedin, Github } from 'lucide-react'

interface FooterProps {
  variant?: 'full' | 'minimal'
  className?: string
}

export function Footer({ variant = 'full', className = '' }: FooterProps) {
  const currentYear = new Date().getFullYear()

  if (variant === 'minimal') {
    return (
      <footer className={`border-t border-border bg-secondary py-6 ${className}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>&copy; {currentYear} HashOne WorkSuite. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="#privacy" className="hover:text-foreground transition">
                Privacy
              </Link>
              <Link href="#terms" className="hover:text-foreground transition">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </footer>
    )
  }

  return (
    <footer className={`bg-secondary border-t border-border ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 font-bold text-lg mb-4">
            <img src="/logo.svg" alt="HashOne WorkSuite" width={100} height={100} />
            </div>
            <p className="text-muted-foreground text-sm">
              Streamline your team collaboration with our unified workspace platform.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#features" className="hover:text-foreground transition">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#pricing" className="hover:text-foreground transition">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="#security" className="hover:text-foreground transition">
                  Security
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#about" className="hover:text-foreground transition">
                  About
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-foreground transition">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="#blog" className="hover:text-foreground transition">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#privacy" className="hover:text-foreground transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#terms" className="hover:text-foreground transition">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="#cookies" className="hover:text-foreground transition">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm">
              &copy; {currentYear} HashOne WorkSuite. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a
                href="#twitter"
                className="text-muted-foreground hover:text-primary transition"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#linkedin"
                className="text-muted-foreground hover:text-primary transition"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#github"
                className="text-muted-foreground hover:text-primary transition"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="#facebook"
                className="text-muted-foreground hover:text-primary transition"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
