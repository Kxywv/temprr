'use client'

import { ArrowRight } from 'lucide-react'

const benefits = [
  'Pantau jejak karbon pribadi Anda secara real-time',
  'Strategi pengurangan emisi yang dipersonalisasi',
  'Bergabung dengan gerakan global untuk keberlanjutan',
  'Dampak terukur untuk setiap aksi Anda',
]

const stats = [
  { value: '140M', label: 'Ton CO₂e Diserap FOLU 2030' },
  { value: '1.2M', label: 'Hektar Gambut Dipulihkan' },
  { value: '31.8%', label: 'Target Emisi Nasional' },
  { value: '3.6K', label: 'GW Energi Terbarukan' },
]

function MinimalDot() {
  return (
    <div style={{
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      backgroundColor: '#618764',
      flexShrink: 0,
      marginTop: '6px',
    }} />
  )
}

export function CTA() {
  return (
    <section id="cta" style={{
      width: '100%',
      backgroundColor: '#ffffff',
      padding: '100px 24px',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Section label */}
        <p style={{
          fontSize: '13px',
          fontWeight: 700,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color: '#618764',
          marginBottom: '16px',
        }}>
          Mulai Perjalanan
        </p>

        {/* Main Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto',
          gap: '80px',
          alignItems: 'start',
        }}
          className="cta-grid"
        >
          {/* Left: Text + CTA */}
          <div>
            <h2 style={{
              fontSize: 'clamp(32px, 4vw, 45px)',
              fontWeight: 400,
              lineHeight: 1.13,
              letterSpacing: '-0.015em',
              color: '#273338',
              marginBottom: '24px',
              maxWidth: '500px',
            }}>
              Mulai Perjalanan Hijau Anda Hari Ini
            </h2>

            <p style={{
              fontSize: '17px',
              fontWeight: 400,
              lineHeight: 1.4,
              letterSpacing: '-0.009em',
              color: '#618764',
              marginBottom: '32px',
              maxWidth: '440px',
            }}>
              Bergabunglah dengan ribuan orang yang telah mengubah gaya hidup mereka. Bersama-sama kita bisa membuat perbedaan nyata untuk planet kita.
            </p>

            {/* Benefits */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '11px', marginBottom: '36px' }}>
              {benefits.map((benefit) => (
                <div key={benefit} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <MinimalDot />
                  <span style={{
                    fontSize: '17px',
                    fontWeight: 400,
                    letterSpacing: '-0.009em',
                    color: '#273338',
                    lineHeight: 1.4,
                  }}>
                    {benefit}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA + Trust row */}
            <div style={{ display: 'flex', alignItems: 'flex-start', flexDirection: 'column', gap: '16px' }}>
              <a href="/cara-berkontribusi" className="btn-coral" style={{ alignSelf: 'flex-start' }}>
                Pelajari Cara Berkontribusi
                <ArrowRight size={16} strokeWidth={2.5} />
              </a>
            </div>
          </div>

          {/* Right: Environmental Impact Stats */}
          <div style={{ flexShrink: 0 }} className="cta-card-wrap">
            {/* Header */}
            <div style={{ marginBottom: '32px' }}>
              <p style={{
                fontSize: '15px',
                fontWeight: 700,
                letterSpacing: '-0.009em',
                color: '#273338',
                marginBottom: '8px',
              }}>
                Dampak Kolaboratif Global
              </p>
              <p style={{
                fontSize: '13px',
                fontWeight: 400,
                letterSpacing: '-0.005em',
                color: '#618764',
              }}>
                Bersama kita telah mencapai milestone lingkungan yang luar biasa.
              </p>
            </div>

            {/* Stats Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '12px',
              width: '320px',
            }}>
              {stats.map(({ value, label }) => (
                <div key={label} style={{
                  padding: '16px',
                  borderRadius: '15px',
                  border: '1px solid #d8e4d4',
                  backgroundColor: '#ffffff',
                  boxShadow: 'rgba(0,0,0,0.04) 0px 2px 2px 0px',
                }}>
                  <p style={{
                    fontSize: '26px',
                    fontWeight: 700,
                    lineHeight: 1.0,
                    letterSpacing: '-0.013em',
                    color: '#273338',
                    margin: '0 0 4px',
                  }}>
                    {value}
                  </p>
                  <p style={{
                    fontSize: '13px',
                    color: '#618764',
                    margin: 0,
                    letterSpacing: '-0.005em',
                  }}>
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .cta-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
          .cta-card-wrap div[style*="width: 320px"] {
            width: 100% !important;
          }
        }
      `}</style>
    </section>
  )
}
