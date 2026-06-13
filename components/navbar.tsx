'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'

const navLinks = [
  { label: 'Beranda', href: '#' },
  { label: 'Fitur', href: '#fitur' },
  { label: 'Dampak', href: '#dampak' },
  { label: 'Tentang', href: '#tentang' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const isRoot = pathname === '/'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4">
      <nav
        style={{
          background: scrolled
            ? 'rgba(27, 43, 35, 0.75)'
            : 'rgba(255, 255, 255, 0.08)',
          backdropFilter: 'blur(24px) saturate(160%)',
          WebkitBackdropFilter: 'blur(24px) saturate(160%)',
          borderRadius: '15px',
          padding: '12px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          maxWidth: '900px',
          width: '100%',
          border: scrolled
            ? '1px solid rgba(156, 176, 128, 0.25)'
            : '1px solid rgba(255, 255, 255, 0.18)',
          boxShadow: scrolled
            ? '0 8px 32px rgba(27, 43, 35, 0.3)'
            : '0 4px 24px rgba(0, 0, 0, 0.12)',
          transition: 'background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease',
        }}
      >
        {/* Logo */}
        <a href="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', position: 'absolute', left: '20px' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '9px',
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ display: 'block' }}
            >
              <path
                d="M2 22C2 22 10 21 15 16C20 11 22 4 22 4C22 4 15 6 10 11C5 16 2 22 2 22Z"
                fill="url(#leafGradNav)"
              />
              <path
                d="M2 22C2 22 7 15 12 13"
                stroke="#ffffff"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.85"
              />
              <defs>
                <linearGradient id="leafGradNav" x1="2" y1="22" x2="22" y2="4" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#618764" />
                  <stop offset="100%" stopColor="#9CB080" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span style={{
            color: '#ffffff',
            fontFamily: "'Inter Tight', sans-serif",
            fontSize: '18px',
            fontWeight: 700,
            letterSpacing: '-0.01em',
            textShadow: '0 1px 4px rgba(0,0,0,0.3)',
          }}>
            Hijau
          </span>
        </a>

        {/* Nav Links — centered */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '28px', justifyContent: 'center' }}
          className="hidden md:flex">
          {navLinks.map((link) => {
            const targetHref = isRoot ? link.href : (link.href === '#' ? '/' : `/${link.href}`)
            return (
              <a
                key={link.label}
                href={targetHref}
                onClick={(e) => {
                  if (link.href === '#') {
                    e.preventDefault()
                    if (isRoot) {
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    } else {
                      window.location.href = '/'
                    }
                  } else if (isRoot) {
                    e.preventDefault()
                    const targetElement = document.querySelector(link.href)
                    if (targetElement) {
                      targetElement.scrollIntoView({ behavior: 'smooth' })
                    }
                  }
                }}
                style={{
                  color: 'rgba(255,255,255,0.75)',
                  fontSize: '15px',
                  fontWeight: 400,
                  letterSpacing: '-0.005em',
                  textDecoration: 'none',
                  transition: 'color 0.15s ease',
                  textShadow: '0 1px 3px rgba(0,0,0,0.25)',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.75)')}
              >
                {link.label}
              </a>
            )
          })}
        </div>


      </nav>
    </div>
  )
}
