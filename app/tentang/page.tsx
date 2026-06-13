import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { LeafCanvas } from '@/components/leaf-canvas'
import { ArrowRight, Leaf, Target, Users, Globe, Heart } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Tentang Kami — Go Green',
  description: 'Pelajari lebih lanjut tentang misi, visi, dan tim di balik platform Go Green — gerakan keberlanjutan untuk masa depan yang lebih hijau.',
}

const values = [
  {
    icon: Leaf,
    title: 'Keberlanjutan',
    body: 'Setiap keputusan yang kami ambil mempertimbangkan dampak jangka panjang terhadap bumi. Kami percaya bahwa bisnis yang bertanggung jawab harus menempatkan planet di atas profit.',
  },
  {
    icon: Target,
    title: 'Dampak Terukur',
    body: 'Kami tidak percaya pada greenwashing. Setiap klaim dampak kami didukung data nyata dan diverifikasi oleh pihak ketiga independen. Transparansi adalah nilai inti kami.',
  },
  {
    icon: Users,
    title: 'Komunitas Bersama',
    body: 'Perubahan iklim adalah masalah kolektif yang membutuhkan solusi kolektif. Kami membangun ekosistem di mana setiap individu merasa memiliki peran nyata dalam gerakan ini.',
  },
  {
    icon: Globe,
    title: 'Inklusivitas Global',
    body: 'Krisis lingkungan tidak mengenal batas negara. Platform kami dirancang untuk dapat diakses oleh siapa saja, di mana saja, tanpa memandang latar belakang ekonomi.',
  },
]

const team = [
  { name: 'Rina Kartika', role: 'Co-Founder & CEO', emoji: '👩‍💼' },
  { name: 'Budi Santoso', role: 'Co-Founder & CTO', emoji: '👨‍💻' },
  { name: 'Maya Dewi', role: 'Head of Sustainability', emoji: '🌿' },
  { name: 'Andi Prasetyo', role: 'Head of Community', emoji: '🤝' },
  { name: 'Sari Indah', role: 'Lead Designer', emoji: '🎨' },
  { name: 'Dika Wibowo', role: 'Head of Data', emoji: '📊' },
]

const milestones = [
  { year: '2021', event: 'Go Green didirikan oleh dua mahasiswa ITB yang prihatin dengan krisis iklim.' },
  { year: '2022', event: 'Meluncurkan platform beta dengan 10.000 pengguna pertama di Indonesia.' },
  { year: '2023', event: 'Ekspansi ke 15 negara Asia Tenggara. 500.000 pengguna aktif.' },
  { year: '2024', event: 'Meraih penghargaan Best Green Tech Startup dari ASEAN Sustainability Forum.' },
  { year: '2025', event: '2 juta pengguna aktif. Program reforestasi menanam 12 juta pohon.' },
  { year: '2026', event: 'Hadir di 150+ negara. Target: 10 juta pengguna pada 2027.' },
]

export default function TentangPage() {
  return (
    <main style={{ minHeight: '100vh', backgroundColor: '#ffffff', color: '#273338' }}>
      <Navbar />

      {/* Hero Section */}
      <section style={{
        position: 'relative',
        width: '100%',
        backgroundColor: '#2B5748',
        padding: '160px 24px 100px',
        overflow: 'hidden',
      }}>
        {/* Subtle pattern */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(97,135,100,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(156,176,128,0.2) 0%, transparent 40%)',
        }} />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto' }}>
          <p style={{
            fontSize: '13px',
            fontWeight: 700,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: '#9CB080',
            marginBottom: '20px',
          }}>
            Tentang Go Green
          </p>
          <h1 style={{
            fontSize: 'clamp(36px, 5vw, 60px)',
            fontWeight: 400,
            lineHeight: 1.06,
            letterSpacing: '-0.022em',
            color: '#ffffff',
            marginBottom: '28px',
            maxWidth: '700px',
          }}>
            Kami Percaya Bahwa Setiap Individu Bisa Membuat Perbedaan
          </h1>
          <p style={{
            fontSize: '19px',
            fontWeight: 400,
            lineHeight: 1.4,
            letterSpacing: '-0.009em',
            color: 'rgba(255,255,255,0.75)',
            maxWidth: '540px',
          }}>
            Go Green lahir dari keyakinan sederhana: perubahan besar dimulai dari aksi kecil yang konsisten, dilakukan bersama-sama.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section style={{
        position: 'relative',
        width: '100%',
        backgroundColor: '#ffffff',
        padding: '100px 24px',
        overflow: 'hidden',
      }}>
        <LeafCanvas />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '80px',
            alignItems: 'center',
          }} className="about-grid">
            <div>
              <p style={{
                fontSize: '13px',
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: '#618764',
                marginBottom: '16px',
              }}>
                Misi Kami
              </p>
              <h2 style={{
                fontSize: 'clamp(28px, 3.5vw, 40px)',
                fontWeight: 400,
                lineHeight: 1.2,
                letterSpacing: '-0.015em',
                color: '#273338',
                marginBottom: '24px',
              }}>
                Memberdayakan Jutaan Orang untuk Hidup Lebih Hijau
              </h2>
              <p style={{
                fontSize: '17px',
                lineHeight: 1.6,
                letterSpacing: '-0.009em',
                color: '#618764',
                marginBottom: '20px',
              }}>
                Go Green hadir untuk menjembatani jarak antara niat baik dan tindakan nyata. Kami menyediakan alat, pengetahuan, dan komunitas yang dibutuhkan setiap orang untuk menjalani gaya hidup yang lebih berkelanjutan.
              </p>
              <p style={{
                fontSize: '17px',
                lineHeight: 1.6,
                letterSpacing: '-0.009em',
                color: '#618764',
              }}>
                Dengan teknologi data dan kecerdasan buatan, kami membantu setiap pengguna memahami jejak karbon mereka secara personal dan menemukan cara paling efektif untuk menguranginya.
              </p>
            </div>

            {/* Vision card */}
            <div style={{
              padding: '40px',
              borderRadius: '15px',
              background: 'linear-gradient(135deg, #273338 0%, #2B5748 60%, #618764 100%)',
              color: '#ffffff',
            }}>
              <Heart size={32} style={{ color: '#9CB080', marginBottom: '20px' }} />
              <h3 style={{
                fontSize: '22px',
                fontWeight: 400,
                lineHeight: 1.25,
                letterSpacing: '-0.012em',
                marginBottom: '16px',
              }}>
                Visi 2030
              </h3>
              <p style={{
                fontSize: '17px',
                lineHeight: 1.6,
                letterSpacing: '-0.009em',
                color: 'rgba(255,255,255,0.80)',
                marginBottom: '24px',
              }}>
                Menjadi platform keberlanjutan #1 di dunia dengan 10 juta pengguna aktif yang secara kolektif mengurangi 100 juta ton emisi CO₂ setiap tahunnya.
              </p>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}>
                {['10 Juta pengguna aktif', '100+ program reforestasi', 'Hadir di 180 negara'].map(v => (
                  <div key={v} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '9999px', backgroundColor: '#9CB080', flexShrink: 0 }} />
                    <span style={{ fontSize: '15px', color: 'rgba(255,255,255,0.85)' }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section style={{
        position: 'relative',
        width: '100%',
        backgroundColor: '#f0f4ef',
        padding: '100px 24px',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <p style={{
              fontSize: '13px', fontWeight: 700, letterSpacing: '0.06em',
              textTransform: 'uppercase', color: '#618764', marginBottom: '16px',
            }}>Nilai-Nilai Kami</p>
            <h2 style={{
              fontSize: 'clamp(28px, 3.5vw, 40px)', fontWeight: 400,
              lineHeight: 1.2, letterSpacing: '-0.015em', color: '#273338',
            }}>
              Prinsip yang Memandu Setiap Langkah Kami
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '20px',
          }} className="values-grid">
            {values.map(({ icon: Icon, title, body }, i) => (
              <div key={i} style={{
                padding: '28px 24px',
                borderRadius: '15px',
                backgroundColor: '#ffffff',
                border: '1px solid #d8e4d4',
              }}>
                <div style={{
                  width: '44px', height: '44px', borderRadius: '12px',
                  backgroundColor: '#f0f4ef',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '16px',
                }}>
                  <Icon size={20} style={{ color: '#618764' }} />
                </div>
                <h3 style={{
                  fontSize: '17px', fontWeight: 700, letterSpacing: '-0.009em',
                  color: '#273338', marginBottom: '10px',
                }}>{title}</h3>
                <p style={{
                  fontSize: '14px', lineHeight: 1.6, letterSpacing: '-0.005em',
                  color: '#618764', margin: 0,
                }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section style={{
        position: 'relative',
        width: '100%',
        backgroundColor: '#ffffff',
        padding: '100px 24px',
        overflow: 'hidden',
      }}>
        <LeafCanvas />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <p style={{
              fontSize: '13px', fontWeight: 700, letterSpacing: '0.06em',
              textTransform: 'uppercase', color: '#618764', marginBottom: '16px',
            }}>Perjalanan Kami</p>
            <h2 style={{
              fontSize: 'clamp(28px, 3.5vw, 40px)', fontWeight: 400,
              lineHeight: 1.2, letterSpacing: '-0.015em', color: '#273338',
            }}>
              Dari Ide Sederhana ke Gerakan Global
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {milestones.map((m, i) => (
              <div key={i} style={{ display: 'flex', gap: '28px', alignItems: 'flex-start' }}>
                {/* Timeline line */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '9999px',
                    backgroundColor: '#618764',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <span style={{ color: '#fff', fontSize: '11px', fontWeight: 700 }}>{m.year.slice(2)}</span>
                  </div>
                  {i < milestones.length - 1 && (
                    <div style={{ width: '2px', flex: 1, backgroundColor: '#d8e4d4', minHeight: '40px' }} />
                  )}
                </div>

                {/* Content */}
                <div style={{ paddingBottom: i < milestones.length - 1 ? '32px' : 0 }}>
                  <p style={{
                    fontSize: '13px', fontWeight: 700, letterSpacing: '0.04em',
                    color: '#618764', marginBottom: '6px',
                  }}>{m.year}</p>
                  <p style={{
                    fontSize: '17px', lineHeight: 1.5, letterSpacing: '-0.009em',
                    color: '#273338', margin: 0,
                  }}>{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section style={{
        width: '100%',
        backgroundColor: '#f0f4ef',
        padding: '100px 24px',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <p style={{
              fontSize: '13px', fontWeight: 700, letterSpacing: '0.06em',
              textTransform: 'uppercase', color: '#618764', marginBottom: '16px',
            }}>Tim Kami</p>
            <h2 style={{
              fontSize: 'clamp(28px, 3.5vw, 40px)', fontWeight: 400,
              lineHeight: 1.2, letterSpacing: '-0.015em', color: '#273338',
            }}>
              Orang-orang di Balik Go Green
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '20px',
          }} className="team-grid">
            {team.map(({ name, role, emoji }, i) => (
              <div key={i} style={{
                padding: '32px 24px',
                borderRadius: '15px',
                backgroundColor: '#ffffff',
                border: '1px solid #d8e4d4',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>{emoji}</div>
                <h3 style={{
                  fontSize: '17px', fontWeight: 700, letterSpacing: '-0.009em',
                  color: '#273338', marginBottom: '6px',
                }}>{name}</h3>
                <p style={{
                  fontSize: '14px', color: '#618764', letterSpacing: '-0.005em', margin: 0,
                }}>{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section style={{
        width: '100%',
        backgroundColor: '#2B5748',
        padding: '80px 24px',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: 'clamp(28px, 3.5vw, 40px)', fontWeight: 400,
            lineHeight: 1.2, letterSpacing: '-0.015em',
            color: '#ffffff', marginBottom: '20px',
          }}>
            Bergabunglah dalam Misi Kami
          </h2>
          <p style={{
            fontSize: '17px', lineHeight: 1.4, letterSpacing: '-0.009em',
            color: 'rgba(255,255,255,0.75)', marginBottom: '36px',
          }}>
            Setiap orang yang bergabung memperkuat dampak kolektif kita. Mari mulai bersama-sama.
          </p>
          <a href="/#cta" className="btn-coral" style={{ display: 'inline-flex' }}>
            Mulai Sekarang <ArrowRight size={16} strokeWidth={2.5} />
          </a>
        </div>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .values-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .team-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 540px) {
          .values-grid { grid-template-columns: 1fr !important; }
          .team-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  )
}
