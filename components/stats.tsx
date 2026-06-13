'use client'

import { useEffect, useRef, useState } from 'react'
import { LeafCanvas } from '@/components/leaf-canvas'

const stats = [
  {
    value: 140,
    suffix: 'M ton',
    label: 'Penyerapan CO₂e Sektor Kehutanan',
    description: 'Target FOLU Net Sink Indonesia pada tahun 2030',
  },
  {
    value: 1.2,
    suffix: 'M ha',
    label: 'Restorasi Gambut & Mangrove',
    description: 'Target rehabilitasi nasional untuk penyerap karbon alami',
  },
  {
    value: 31.8,
    suffix: '%',
    label: 'Target Penurunan Emisi NDC',
    description: 'Komitmen iklim nasional tanpa syarat pada tahun 2030',
  },
  {
    value: 3.6,
    suffix: 'K GW',
    label: 'Potensi Energi Terbarukan',
    description: 'Total potensi energi bersih surya, angin, air, dan panas bumi',
  },
]

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const [current, setCurrent] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const duration = 1800
          const steps = 60
          const increment = target / steps
          let step = 0
          const timer = setInterval(() => {
            step++
            setCurrent(Math.min(parseFloat((increment * step).toFixed(1)), target))
            if (step >= steps) clearInterval(timer)
          }, duration / steps)
        }
      },
      { threshold: 0.4 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return (
    <span ref={ref}>
      {Number.isInteger(target) ? Math.round(current) : current.toFixed(1)}
      {suffix}
    </span>
  )
}

export function Stats() {
  return (
    <section style={{
      position: 'relative',
      width: '100%',
      backgroundColor: '#ffffff',
      padding: '100px 24px',
      overflow: 'hidden',
    }}>
      <LeafCanvas />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <p style={{
            fontSize: '13px',
            fontWeight: 700,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: '#618764',
            marginBottom: '16px',
          }}>
            Dampak Nyata
          </p>
          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 45px)',
            fontWeight: 400,
            lineHeight: 1.13,
            letterSpacing: '-0.015em',
            color: '#273338',
            marginBottom: '16px',
          }}>
            Angka yang Bicara Sendiri
          </h2>
          <p style={{
            fontSize: '17px',
            fontWeight: 400,
            lineHeight: 1.4,
            letterSpacing: '-0.009em',
            color: '#618764',
            maxWidth: '480px',
            margin: '0 auto',
          }}>
            Bersama-sama, kita telah membuat perubahan nyata yang terukur untuk planet kita.
          </p>
        </div>

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '24px',
        }} className="stats-grid">
          {stats.map((stat, i) => (
            <div
              key={i}
              style={{
                padding: '32px 24px',
                borderRadius: '15px',
                border: '1px solid #d8e4d4',
                backgroundColor: '#ffffff',
                boxShadow: 'rgba(0,0,0,0.04) 0px 2px 8px 0px',
                textAlign: 'center',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = 'rgba(43,87,72,0.12) 0px 8px 24px 0px'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'rgba(0,0,0,0.04) 0px 2px 8px 0px'
              }}
            >
              <div style={{
                fontSize: 'clamp(28px, 3vw, 40px)',
                fontWeight: 700,
                lineHeight: 1.0,
                letterSpacing: '-0.020em',
                color: '#2B5748',
                marginBottom: '8px',
              }}>
                <AnimatedNumber target={stat.value} suffix={stat.suffix} />
              </div>
              <div style={{
                fontSize: '15px',
                fontWeight: 700,
                letterSpacing: '-0.009em',
                color: '#273338',
                marginBottom: '8px',
                lineHeight: 1.3,
              }}>
                {stat.label}
              </div>
              <div style={{
                fontSize: '13px',
                fontWeight: 400,
                letterSpacing: '-0.005em',
                color: '#618764',
                lineHeight: 1.5,
              }}>
                {stat.description}
              </div>
            </div>
          ))}
        </div>

        {/* Source note */}
        <p style={{
          textAlign: 'center',
          fontSize: '12px',
          color: '#9CB080',
          marginTop: '40px',
          letterSpacing: '-0.003em',
        }}>
          Sumber: NDC Indonesia 2022, BRGM, Kementerian ESDM RI, KLHK — data resmi pemerintah Indonesia
        </p>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 540px) {
          .stats-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
