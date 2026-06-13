'use client'

export function About() {
  return (
    <section id="tentang" style={{
      width: '100%',
      backgroundColor: '#f9fbf8',
      padding: '100px 24px',
      borderTop: '1px solid #d8e4d4',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.2fr',
          gap: '80px',
          alignItems: 'start',
        }} className="about-grid">
          {/* Left Side */}
          <div>
            <p style={{
              fontSize: '13px',
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: '#618764',
              marginBottom: '16px',
            }}>
              Tentang Go Green
            </p>
            <h2 style={{
              fontSize: 'clamp(32px, 4vw, 45px)',
              fontWeight: 400,
              lineHeight: 1.13,
              letterSpacing: '-0.015em',
              color: '#273338',
              marginBottom: '24px',
            }}>
              Dedikasi Kami untuk Masa Depan Bumi
            </h2>
            <p style={{
              fontSize: '17px',
              fontWeight: 400,
              lineHeight: 1.4,
              letterSpacing: '-0.009em',
              color: '#618764',
              marginBottom: '24px',
            }}>
              Go Green didirikan atas dasar kesadaran bersama bahwa setiap langkah kecil yang kita ambil hari ini menentukan kelangsungan hidup planet kita di masa depan.
            </p>
          </div>

          {/* Right Side */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div>
              <h3 style={{
                fontSize: '20px',
                fontWeight: 700,
                color: '#273338',
                marginBottom: '12px',
                letterSpacing: '-0.009em',
              }}>
                Visi Kami
              </h3>
              <p style={{
                fontSize: '15px',
                lineHeight: 1.6,
                color: '#618764',
                margin: 0,
              }}>
                Menjadi katalis utama dalam transformasi gaya hidup masyarakat Indonesia menuju kesadaran ekologis yang mendalam, di mana menjaga alam bukan lagi sebuah pilihan melainkan bagian dari identitas.
              </p>
            </div>

            <div>
              <h3 style={{
                fontSize: '20px',
                fontWeight: 700,
                color: '#273338',
                marginBottom: '12px',
                letterSpacing: '-0.009em',
              }}>
                Misi Utama
              </h3>
              <p style={{
                fontSize: '15px',
                lineHeight: 1.6,
                color: '#618764',
                margin: 0,
              }}>
                Menyediakan edukasi yang mudah dipahami, melacak dan menekan emisi karbon secara kolektif, serta menyatukan komunitas peduli lingkungan untuk melakukan restorasi alam secara nyata dan berkelanjutan.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  )
}
