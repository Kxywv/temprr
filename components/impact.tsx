'use client'

import { LeafCanvas } from '@/components/leaf-canvas'

const impacts = [
  {
    tag: 'Lautan',
    title: 'Mengurangi Polusi Plastik di Laut',
    body: 'Setiap tahun, 8 juta ton plastik berakhir di lautan. Dengan mengurangi konsumsi plastik sekali pakai dan mendukung inisiatif daur ulang, kita bisa menyelamatkan ekosistem laut dan jutaan spesies yang bergantung padanya.',
    metric: '8 juta ton',
    metricLabel: 'plastik masuk laut / tahun',
    accent: '#2B5748',
  },
  {
    tag: 'Hutan',
    title: 'Menghentikan Laju Deforestasi',
    body: 'Dunia kehilangan 10 juta hektar hutan setiap tahun — setara dengan 27 lapangan sepak bola per menit. Hutan adalah paru-paru bumi yang menyerap CO₂ dan menjaga iklim tetap stabil.',
    metric: '27 lapangan/menit',
    metricLabel: 'laju deforestasi global',
    accent: '#618764',
  },
  {
    tag: 'Iklim',
    title: 'Membatasi Kenaikan Suhu Global',
    body: 'Suhu bumi sudah naik 1.1°C sejak era pra-industri. Para ilmuwan sepakat kita harus membatasinya di bawah 1.5°C untuk menghindari dampak iklim yang tidak terkendali. Setiap tindakan kecil memberi kontribusi nyata.',
    metric: '1.1°C',
    metricLabel: 'kenaikan suhu sejak 1850',
    accent: '#2B5748',
  },
  {
    tag: 'Energi',
    title: 'Transisi ke Energi Terbarukan',
    body: 'Energi surya dan angin kini menjadi sumber energi termurah dalam sejarah manusia. Indonesia memiliki potensi energi terbarukan terbesar di Asia Tenggara yang belum dimanfaatkan sepenuhnya.',
    metric: '434 GW',
    metricLabel: 'potensi energi surya RI',
    accent: '#618764',
  },
]

export function Impact() {
  return (
    <section id="dampak" style={{
      position: 'relative',
      width: '100%',
      backgroundColor: '#ffffff',
      padding: '100px 24px',
      overflow: 'hidden',
    }}>
      <LeafCanvas />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ maxWidth: '600px', marginBottom: '64px' }}>
          <p style={{
            fontSize: '13px',
            fontWeight: 700,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: '#618764',
            marginBottom: '16px',
          }}>
            Mengapa Ini Penting
          </p>
          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 45px)',
            fontWeight: 400,
            lineHeight: 1.13,
            letterSpacing: '-0.015em',
            color: '#273338',
            marginBottom: '20px',
          }}>
            Krisis Lingkungan yang Tidak Bisa Kita Abaikan
          </h2>
          <p style={{
            fontSize: '17px',
            fontWeight: 400,
            lineHeight: 1.4,
            letterSpacing: '-0.009em',
            color: '#618764',
          }}>
            Data sains menunjukkan situasi mendesak — namun setiap individu memiliki kekuatan untuk membuat perubahan.
          </p>
        </div>

        {/* Impact Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '24px',
        }} className="impact-grid">
          {impacts.map((item, i) => (
            <div
              key={i}
              style={{
                padding: '32px',
                borderRadius: '15px',
                border: '1px solid #d8e4d4',
                backgroundColor: '#ffffff',
                boxShadow: 'rgba(0,0,0,0.03) 0px 2px 8px 0px',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-3px)'
                e.currentTarget.style.boxShadow = 'rgba(43,87,72,0.10) 0px 8px 24px 0px'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'rgba(0,0,0,0.03) 0px 2px 8px 0px'
              }}
            >
              {/* Card Header */}
              <div style={{ marginBottom: '20px' }}>
                <span style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: item.accent,
                  display: 'block',
                  marginBottom: '8px',
                }}>
                  {item.tag}
                </span>
                <h3 style={{
                  fontSize: '19px',
                  fontWeight: 400,
                  lineHeight: 1.3,
                  letterSpacing: '-0.009em',
                  color: '#273338',
                  margin: 0,
                }}>
                  {item.title}
                </h3>
              </div>

              {/* Body */}
              <p style={{
                fontSize: '15px',
                fontWeight: 400,
                lineHeight: 1.6,
                letterSpacing: '-0.005em',
                color: '#618764',
                marginBottom: '24px',
              }}>
                {item.body}
              </p>

              {/* Metric chip */}
              <div style={{
                display: 'inline-flex',
                alignItems: 'baseline',
                gap: '8px',
                padding: '10px 16px',
                borderRadius: '9999px',
                backgroundColor: '#f0f4ef',
                border: `1px solid ${item.accent}30`,
              }}>
                <span style={{
                  fontSize: '17px',
                  fontWeight: 700,
                  letterSpacing: '-0.009em',
                  color: item.accent,
                }}>
                  {item.metric}
                </span>
                <span style={{
                  fontSize: '12px',
                  color: '#618764',
                  letterSpacing: '-0.005em',
                }}>
                  {item.metricLabel}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          .impact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
