'use client'

import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="gradient-primary shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <div className="text-white font-bold text-2xl">
                AdminHub
              </div>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-white hover:text-white/80 transition-colors font-medium">
              Features
            </a>
            <a href="#" className="text-white hover:text-white/80 transition-colors font-medium">
              Pricing
            </a>
            <a href="#" className="text-white hover:text-white/80 transition-colors font-medium">
              Docs
            </a>
            <a href="#" className="text-white hover:text-white/80 transition-colors font-medium">
              Support
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-white/80 transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <a href="#" className="block text-white hover:text-white/80 transition-colors py-2 font-medium">
              Features
            </a>
            <a href="#" className="block text-white hover:text-white/80 transition-colors py-2 font-medium">
              Pricing
            </a>
            <a href="#" className="block text-white hover:text-white/80 transition-colors py-2 font-medium">
              Docs
            </a>
            <a href="#" className="block text-white hover:text-white/80 transition-colors py-2 font-medium">
              Support
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
