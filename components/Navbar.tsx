'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Menu, X, Settings, LogOut, ChevronDown } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

interface NavbarProps {
  // 'auth' and 'minimal' variants are accepted for backwards compatibility with existing pages.
  // Behavior is now mostly controlled via the current pathname.
  variant?: 'landing' | 'auth' | 'minimal' | 'authenticated'
  className?: string
  userName?: string
}

export function Navbar({ variant = 'landing', className = '', userName }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const profileRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const hideLinksRoutes = ['/registerCompany', '/signup', '/login']
  const hideLinks = hideLinksRoutes.includes(pathname)
  const isAuthenticated = variant === 'authenticated'

  // Handle Create Company click for unauthenticated users
  const handleCreateCompanyClick = () => {
    if (isAuthenticated) {
      router.push('/registerCompany')
    } else {
      router.push('/login')
    }
  }

  return (
    <nav className={`border-b border-border bg-background ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo always visible */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <img src="/logo.svg" alt="HashOne WorkSuite" width={100} height={100} />
          </Link>

          {/* Links only if not hidden */}
          {!hideLinks && (
            <>
              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center gap-8">
                <Link href="#home" className="text-foreground hover:text-primary transition">
                  Home
                </Link>
                <Link href="#features" className="text-foreground hover:text-primary transition">
                  Features
                </Link>
                <Link href="#pricing" className="text-foreground hover:text-primary transition">
                  Pricing
                </Link>
                <button
                  onClick={handleCreateCompanyClick}
                  className="text-foreground hover:text-primary cursor-pointer transition"
                >
                  Create Company
                </button>
              </div>

              {/* Auth Buttons */}
              {!isAuthenticated && (
                <div className="hidden md:flex items-center gap-4">
                  <Link
                    href="/login"
                    className="px-4 py-2 text-primary font-medium hover:text-accent transition"
                  >
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition"
                  >
                    Sign Up
                  </Link>
                </div>
              )}

              {/* Authenticated User */}
              {isAuthenticated && (
                // Make this container relative so the dropdown positions correctly under the Settings button
                <div className="relative flex items-center gap-4" ref={profileRef}>
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center gap-3 px-4 py-2 rounded-lg border border-border hover:bg-secondary transition"
                  >
                    <Settings className="w-4 h-4" />
                    <span className="hidden sm:inline text-sm font-medium text-foreground">
                      Settings
                    </span>
                    <ChevronDown className="w-4 h-4 text-muted-foreground" />
                  </button>

                  {isProfileOpen && (
                    <div className="absolute right-0 mt-40 w-48 bg-card rounded-lg border border-border shadow-lg z-50">
                      <div className="px-4 py-3 border-b border-border">
                        <p className="text-sm font-medium text-foreground">{userName || 'User'}</p>
                        <p className="text-xs text-muted-foreground">
                          {userName || 'user@company.com'}
                        </p>
                      </div>
                      <div className="py-2">
                        <button
                          onClick={() => {
                            setIsProfileOpen(false)
                            if (typeof window !== 'undefined') {
                              window.localStorage.removeItem('auth_token')
                              window.localStorage.removeItem('auth_user_email')
                            }
                            router.push('/login')
                          }}
                          className="w-full text-left flex items-center gap-3 px-4 py-2 text-sm text-destructive hover:bg-secondary transition"
                        >
                          <LogOut className="w-4 h-4" />
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Mobile Menu Button */}
              {!isAuthenticated && (
                <button
                  className="md:hidden"
                  onClick={() => setIsOpen(!isOpen)}
                  aria-label="Toggle menu"
                >
                  {isOpen ? (
                    <X className="w-6 h-6 text-foreground" />
                  ) : (
                    <Menu className="w-6 h-6 text-foreground" />
                  )}
                </button>
              )}
            </>
          )}
        </div>

        {/* Mobile Navigation */}
        {!hideLinks && !isAuthenticated && isOpen && (
          <div className="md:hidden border-t border-border py-4 space-y-4">
            <Link href="#home" className="block text-foreground hover:text-primary transition py-2">
              Home
            </Link>
            <Link href="#features" className="block text-foreground hover:text-primary transition py-2">
              Features
            </Link>
            <Link href="#pricing" className="block text-foreground hover:text-primary transition py-2">
              Pricing
            </Link>
            <button
              onClick={handleCreateCompanyClick}
              className="block text-foreground hover:text-primary transition py-2 w-full text-left"
            >
              Create Company
            </button>
            <div className="pt-4 space-y-2 border-t border-border">
              <Link
                href="/login"
                className="block px-4 py-2 text-primary font-medium hover:text-accent transition"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="block px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium text-center hover:opacity-90 transition"
              >
                Sign Up
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
