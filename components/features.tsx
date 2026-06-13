'use client'

const features = [
  {
    title: 'Pelacakan Jejak Karbon',
    description: 'Monitor dan kurangi jejak karbon Anda dengan analitik mendalam dan rekomendasi personal yang disesuaikan dengan kebiasaan harian Anda.',
  },
  {
    title: 'Komunitas Global',
    description: 'Terhubung dengan jutaan orang yang peduli lingkungan di seluruh dunia. Berbagi tips, tantangan, dan pencapaian bersama komunitas yang mendukung.',
  },
  {
    title: 'Energi Terbarukan',
    description: 'Pelajari cara menggunakan energi bersih dan ramah lingkungan untuk rumah Anda. Panduan langkah demi langkah dari para ahli keberlanjutan.',
  },
  {
    title: 'Dampak Global Nyata',
    description: 'Lihat bagaimana kontribusi kecil Anda membuat perbedaan nyata untuk planet kita. Laporan dampak mingguan dan bulanan yang terukur.',
  },
]

function MinimalDot() {
  return (
    <div style={{
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      backgroundColor: '#618764',
      flexShrink: 0,
      marginTop: '4px',
    }} />
  )
}

export function Features() {
  return (
    <section id="fitur" style={{
      width: '100%',
      backgroundColor: '#ffffff',
      padding: '100px 24px',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Section Header */}
        <div style={{ maxWidth: '560px', marginBottom: '60px' }}>
          <p style={{
            fontSize: '13px',
            fontWeight: 700,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: '#618764',
            marginBottom: '16px',
          }}>
            Fitur Platform
          </p>
          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 45px)',
            fontWeight: 400,
            lineHeight: 1.13,
            letterSpacing: '-0.015em',
            color: '#273338',
            marginBottom: '20px',
          }}>
            Semua yang Anda butuhkan untuk hidup berkelanjutan
          </h2>
          <p style={{
            fontSize: '17px',
            fontWeight: 400,
            lineHeight: 1.4,
            letterSpacing: '-0.009em',
            color: '#618764',
          }}>
            Satu platform lengkap untuk memulai dan mempertahankan gaya hidup hijau Anda.
          </p>
        </div>

        {/* Feature List */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {features.map((feature, index) => (
            <div key={index}>
              {/* Hairline divider */}
              <div style={{
                height: '1px',
                backgroundColor: '#d8e4d4',
              }} />

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '40px',
                padding: '32px 0',
                alignItems: 'start',
              }}
                className="feature-row"
              >
                {/* Left: Title with dot */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                  <MinimalDot />
                  <h3 style={{
                    fontSize: '19px',
                    fontWeight: 400,
                    lineHeight: 1.4,
                    letterSpacing: '-0.009em',
                    color: '#273338',
                    margin: 0,
                    paddingTop: '1px',
                  }}>
                    {feature.title}
                  </h3>
                </div>

                {/* Right: Description */}
                <p style={{
                  fontSize: '15px',
                  fontWeight: 400,
                  lineHeight: 1.5,
                  letterSpacing: '-0.005em',
                  color: '#618764',
                  margin: 0,
                }}>
                  {feature.description}
                </p>
              </div>
            </div>
          ))}

          {/* Final divider */}
          <div style={{ height: '1px', backgroundColor: '#d8e4d4' }} />
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .feature-row {
            grid-template-columns: 1fr !important;
            gap: 12px !important;
          }
        }
      `}</style>
    </section>
  )
}
