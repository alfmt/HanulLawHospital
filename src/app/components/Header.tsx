'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Phone } from 'lucide-react'

const navItems = [
  { label: '병원소개', href: '#about' },
  { label: '의료진', href: '#doctors' },
  { label: '진료과목', href: '#departments' },
  { label: '치료 프로그램', href: '#treatments' },
  { label: '시설안내', href: '#facilities' },
  { label: '오시는 길', href: '#map' },
  { label: '상담문의', href: '#contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-10 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <img
            src="/images/logo.webp"
            alt="한울법무병원 로고"
            className="w-10 h-10 rounded-full object-cover"
          />
          <span className={`font-serif font-bold text-lg ${scrolled ? 'text-navy' : 'text-white'}`}>
            한울법무병원
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-medium hover:text-gold transition-colors ${
                scrolled ? 'text-navy' : 'text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <a
            href="tel:02-123-4567"
            className={`flex items-center gap-1.5 text-sm font-medium ${
              scrolled ? 'text-navy' : 'text-white'
            }`}
          >
            <Phone size={16} />
            <span className="hidden md:inline">02-123-4567</span>
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`lg:hidden p-2 ${scrolled ? 'text-navy' : 'text-white'}`}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white shadow-lg border-t">
          <nav className="flex flex-col py-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="px-6 py-3 text-navy hover:bg-gray-50 hover:text-gold transition-colors font-medium"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
