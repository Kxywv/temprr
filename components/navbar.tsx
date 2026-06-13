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
            width: '28px',
            height: '28px',
            borderRadius: '7.5px',
            background: 'linear-gradient(135deg, #618764, #9CB080)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}>
            <span style={{ color: '#fff', fontSize: '13px', fontWeight: 700 }}>G</span>
          </div>
          <span style={{
            color: '#ffffff',
            fontFamily: "'Inter Tight', sans-serif",
            fontSize: '17px',
            fontWeight: 700,
            letterSpacing: '-0.009em',
            textShadow: '0 1px 4px rgba(0,0,0,0.3)',
          }}>
            Go Green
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
