'use client'

const footerLinks = {
  produk: [
    { label: 'Fitur', href: '#fitur' },
    { label: 'Harga', href: '#' },
    { label: 'Keamanan', href: '#' },
    { label: 'Roadmap', href: '#' },
  ],
  perusahaan: [
    { label: 'Tentang', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Karir', href: '#' },
    { label: 'Pers', href: '#' },
  ],
  sumber: [
    { label: 'Dokumentasi', href: '#' },
    { label: 'API', href: '#' },
    { label: 'Komunitas', href: '#' },
    { label: 'Status', href: '#' },
  ],
  hukum: [
    { label: 'Privasi', href: '#' },
    { label: 'Syarat', href: '#' },
    { label: 'Cookie', href: '#' },
    { label: 'Lisensi', href: '#' },
  ],
}

const linkGroups = [
  { title: 'Produk', links: footerLinks.produk },
  { title: 'Perusahaan', links: footerLinks.perusahaan },
  { title: 'Sumber', links: footerLinks.sumber },
  { title: 'Hukum', links: footerLinks.hukum },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer style={{
      width: '100%',
      backgroundColor: '#f0f4ef',
      borderTop: '1px solid #d8e4d4',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '64px 24px 0',
      }}>

        {/* Logo + tagline */}
        <div style={{ marginBottom: '48px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <div style={{
              width: '28px',
              height: '28px',
              borderRadius: '7.5px',
              background: 'linear-gradient(135deg, #618764, #9CB080)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <span style={{ color: '#fff', fontSize: '13px', fontWeight: 700 }}>G</span>
            </div>
            <span style={{
              fontSize: '17px',
              fontWeight: 700,
              letterSpacing: '-0.009em',
              color: '#273338',
            }}>
              Go Green
            </span>
          </div>
          <p style={{
            fontSize: '15px',
            fontWeight: 400,
            lineHeight: 1.5,
            letterSpacing: '-0.005em',
            color: '#618764',
            maxWidth: '340px',
            margin: 0,
          }}>
            Platform untuk gaya hidup berkelanjutan. Mari bersama-sama menciptakan masa depan yang lebih hijau untuk generasi mendatang.
          </p>
        </div>

        {/* Links Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '32px',
          marginBottom: '48px',
        }}
          className="footer-grid"
        >
          {linkGroups.map(({ title, links }) => (
            <div key={title}>
              <h4 style={{
                fontSize: '13px',
                fontWeight: 700,
                letterSpacing: '-0.005em',
                color: '#273338',
                marginBottom: '16px',
              }}>
                {title}
              </h4>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      style={{
                        fontSize: '13px',
                        fontWeight: 400,
                        letterSpacing: '-0.005em',
                        color: '#618764',
                        textDecoration: 'none',
                        transition: 'color 0.15s ease',
                      }}
                      onMouseEnter={e => (e.currentTarget.style.color = '#273338')}
                      onMouseLeave={e => (e.currentTarget.style.color = '#618764')}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid #d8e4d4',
          padding: '20px 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
        }}>
          <p style={{
            fontSize: '13px',
            color: '#9CB080',
            margin: 0,
            letterSpacing: '-0.005em',
          }}>
            © {currentYear} Go Green. Semua hak dilindungi.
          </p>
          <p style={{
            fontSize: '13px',
            color: '#9CB080',
            margin: 0,
            letterSpacing: '-0.005em',
          }}>
            Dibuat dengan kepedulian untuk planet kita
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </footer>
  )
}
