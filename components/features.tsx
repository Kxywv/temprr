'use client'

const features = [
  {
    title: 'Pemantauan Jejak Karbon',
    description: 'Pahami dampak nyata aktivitas harian Anda terhadap iklim. Dengan data yang jelas, Anda dapat mengambil langkah konkret untuk mengurangi emisi dan berkontribusi pada target iklim nasional.',
  },
  {
    title: 'Edukasi & Kesadaran Lingkungan',
    description: 'Pelajari kondisi nyata krisis iklim, deforestasi, dan polusi laut melalui konten berbasis data ilmiah. Pengetahuan adalah langkah pertama menuju perubahan yang bermakna.',
  },
  {
    title: 'Transisi Energi Bersih',
    description: 'Dukung percepatan penggunaan energi surya, angin, dan sumber terbarukan lainnya. Indonesia memiliki potensi 3.600+ GW energi bersih yang belum sepenuhnya dimanfaatkan.',
  },
  {
    title: 'Gerakan Restorasi Bersama',
    description: 'Ikut serta dalam program reforestasi, rehabilitasi mangrove, dan pemulihan lahan gambut yang dijalankan bersama komunitas lokal dan mitra konservasi di seluruh Indonesia.',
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
            Pilar Aksi Nyata
          </p>
          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 45px)',
            fontWeight: 400,
            lineHeight: 1.13,
            letterSpacing: '-0.015em',
            color: '#273338',
            marginBottom: '20px',
          }}>
            Cara Kami Mewujudkan Perubahan untuk Bumi
          </h2>
          <p style={{
            fontSize: '17px',
            fontWeight: 400,
            lineHeight: 1.4,
            letterSpacing: '-0.009em',
            color: '#618764',
          }}>
            Melalui edukasi, monitoring emisi, dan kolaborasi global, kami memberdayakan setiap individu untuk mengambil tindakan nyata dalam menjaga keberlanjutan planet.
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
