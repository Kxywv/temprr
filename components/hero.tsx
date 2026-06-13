'use client'

import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section style={{ position: 'relative', width: '100%', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
        }}
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260329_050842_be71947f-f16e-4a14-810c-06e83d23ddb5.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark Scrim Overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, rgba(27,43,35,0.60) 0%, rgba(27,43,35,0.35) 50%, rgba(27,43,35,0.70) 100%)',
      }} />

      {/* Content */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        maxWidth: '800px',
        margin: '0 auto',
        padding: '0 24px',
        textAlign: 'center',
      }}>
        {/* Eyebrow label */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '28px',
          padding: '6px 14px',
          borderRadius: '9999px',
          border: '1px solid rgba(156,176,128,0.35)',
          backdropFilter: 'blur(8px)',
          backgroundColor: 'rgba(97,135,100,0.15)',
        }}>
          <span style={{
            width: '6px',
            height: '6px',
            borderRadius: '9999px',
            backgroundColor: '#9CB080',
            flexShrink: 0,
          }} />
          <span style={{
            color: 'rgba(255,255,255,0.85)',
            fontSize: '13px',
            fontWeight: 400,
            letterSpacing: '-0.005em',
          }}>
            Platform Keberlanjutan #1 di Indonesia
          </span>
        </div>

        {/* Display Headline — weight 400, the Superpower signature */}
        <h1 style={{
          fontSize: 'clamp(40px, 7vw, 66px)',
          fontWeight: 400,
          lineHeight: 1.0,
          letterSpacing: '-0.025em',
          color: '#ffffff',
          marginBottom: '24px',
          textWrap: 'balance',
          textShadow: '0 2px 20px rgba(0,0,0,0.3)',
        }}>
          Gaya Hidup Hijau untuk Masa Depan Lebih Baik
        </h1>

        {/* Subheading */}
        <p style={{
          fontSize: '17px',
          fontWeight: 400,
          lineHeight: 1.4,
          letterSpacing: '-0.009em',
          color: 'rgba(255,255,255,0.75)',
          maxWidth: '480px',
          margin: '0 auto 36px',
        }}>
          Bergabunglah dengan komunitas global yang berkomitmen untuk keberlanjutan dan perlindungan lingkungan.
        </p>

        {/* CTA Buttons */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <a href="#dampak" className="btn-coral">
            Lihat Dampak Nyata
            <ArrowRight size={16} strokeWidth={2.5} />
          </a>
          <a href="#fitur" className="btn-ghost-white">
            Pelajari Lebih Lanjut
          </a>
        </div>
      </div>

      {/* Bottom fade to white */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '140px',
        background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.12))',
        pointerEvents: 'none',
      }} />
    </section>
  )
}
