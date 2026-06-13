'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

const langkah = [
  {
    nomor: '01',
    judul: 'Kurangi Jejak Karbon Harian',
    deskripsi:
      'Mulai dari kebiasaan kecil: kurangi penggunaan kendaraan bermotor, pilih transportasi umum atau bersepeda, matikan perangkat elektronik saat tidak digunakan, dan kurangi konsumsi daging merah. Setiap langkah kecil berkontribusi nyata terhadap pengurangan emisi CO₂.',
    detail: ['Gunakan transportasi umum atau sepeda', 'Kurangi konsumsi daging merah minimal 2 hari seminggu', 'Matikan listrik dan cabut charger saat tidak digunakan', 'Pilih produk lokal untuk mengurangi emisi pengiriman'],
  },
  {
    nomor: '02',
    judul: 'Kurangi Sampah & Daur Ulang',
    deskripsi:
      'Indonesia menghasilkan sekitar 70 juta ton sampah per tahun. Dengan menerapkan prinsip 3R — Reduce, Reuse, Recycle — Anda dapat membantu mengurangi beban tempat pembuangan akhir dan mencegah sampah plastik masuk ke lautan.',
    detail: ['Bawa tas belanja sendiri dan hindari plastik sekali pakai', 'Pisahkan sampah organik dan anorganik di rumah', 'Kompos sisa makanan sebagai pupuk alami', 'Pilih produk dengan kemasan yang dapat didaur ulang'],
  },
  {
    nomor: '03',
    judul: 'Dukung Energi Terbarukan',
    deskripsi:
      'Indonesia memiliki potensi energi terbarukan sebesar 3.600+ GW — terbesar di Asia Tenggara. Anda dapat berkontribusi dengan beralih ke panel surya untuk rumah, mendukung kebijakan energi bersih, atau memilih produk dari perusahaan yang berkomitmen pada energi hijau.',
    detail: ['Pertimbangkan instalasi panel surya atap rumah', 'Pilih produk dan merek yang menggunakan energi terbarukan', 'Dukung kebijakan dan regulasi energi bersih di daerah Anda', 'Hemat energi dengan perangkat berlabel efisiensi tinggi'],
  },
  {
    nomor: '04',
    judul: 'Ikut Restorasi Alam',
    deskripsi:
      'Bergabunglah dalam program penanaman pohon, rehabilitasi mangrove, dan pemulihan lahan gambut. Pemerintah Indonesia melalui BRGM menargetkan rehabilitasi 1,2 juta hektar mangrove dan gambut. Setiap pohon yang ditanam adalah warisan nyata untuk generasi mendatang.',
    detail: ['Ikut program penanaman pohon komunitas lokal', 'Dukung organisasi restorasi mangrove dan gambut', 'Jaga dan rawat tanaman di lingkungan sekitar Anda', 'Ajak keluarga dan teman untuk terlibat bersama'],
  },
  {
    nomor: '05',
    judul: 'Sebarkan Kesadaran',
    deskripsi:
      'Perubahan besar dimulai dari percakapan kecil. Bagikan informasi tentang krisis iklim dan solusinya kepada orang-orang di sekitar Anda. Edukasi lingkungan yang menyebar dari satu orang ke orang lain memiliki dampak yang jauh lebih besar dari sekadar tindakan individu.',
    detail: ['Bagikan informasi iklim yang akurat dari sumber terpercaya', 'Diskusikan isu lingkungan bersama keluarga dan rekan kerja', 'Jadilah teladan dengan gaya hidup ramah lingkungan', 'Dukung pendidikan lingkungan di sekolah dan komunitas'],
  },
]

const sumber = [
  { nama: 'KLHK — Kementerian Lingkungan Hidup dan Kehutanan RI', url: 'https://www.menlhk.go.id' },
  { nama: 'BRGM — Badan Restorasi Gambut dan Mangrove', url: 'https://brg.go.id' },
  { nama: 'UNEP — Emissions Gap Report 2024', url: 'https://www.unep.org/resources/emissions-gap-report-2024' },
  { nama: 'Kementerian ESDM RI — Potensi Energi Terbarukan', url: 'https://www.esdm.go.id' },
]

export default function CaraBerkontribusiPage() {
  return (
    <main style={{ minHeight: '100vh', backgroundColor: '#ffffff', color: '#273338' }}>
      <Navbar />

      {/* Hero */}
      <section style={{
        width: '100%',
        backgroundColor: '#f0f4ef',
        padding: '140px 24px 80px',
        borderBottom: '1px solid #d8e4d4',
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <p style={{
            fontSize: '13px',
            fontWeight: 700,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: '#618764',
            marginBottom: '20px',
          }}>
            Panduan Aksi Nyata
          </p>
          <h1 style={{
            fontSize: 'clamp(36px, 5vw, 58px)',
            fontWeight: 400,
            lineHeight: 1.08,
            letterSpacing: '-0.02em',
            color: '#273338',
            marginBottom: '24px',
          }}>
            Cara Berkontribusi untuk Lingkungan
          </h1>
          <p style={{
            fontSize: '18px',
            fontWeight: 400,
            lineHeight: 1.5,
            letterSpacing: '-0.009em',
            color: '#618764',
            maxWidth: '600px',
          }}>
            Setiap individu memiliki peran nyata dalam menjaga keberlangsungan bumi. Berikut adalah langkah-langkah konkret yang dapat Anda ambil mulai hari ini, berdasarkan data dan rekomendasi ilmiah.
          </p>
        </div>
      </section>

      {/* Langkah-langkah */}
      <section style={{ width: '100%', padding: '80px 24px', backgroundColor: '#ffffff' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '0' }}>
          {langkah.map((item, i) => (
            <div key={i} style={{
              borderTop: '1px solid #d8e4d4',
              padding: '48px 0',
            }}>
              <div style={{ display: 'flex', gap: '40px', alignItems: 'flex-start' }}>
                {/* Nomor */}
                <span style={{
                  fontSize: '13px',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  color: '#9CB080',
                  flexShrink: 0,
                  paddingTop: '4px',
                  minWidth: '28px',
                }}>
                  {item.nomor}
                </span>

                {/* Konten */}
                <div style={{ flex: 1 }}>
                  <h2 style={{
                    fontSize: '24px',
                    fontWeight: 700,
                    lineHeight: 1.2,
                    letterSpacing: '-0.012em',
                    color: '#273338',
                    marginBottom: '16px',
                  }}>
                    {item.judul}
                  </h2>
                  <p style={{
                    fontSize: '16px',
                    fontWeight: 400,
                    lineHeight: 1.6,
                    letterSpacing: '-0.005em',
                    color: '#618764',
                    marginBottom: '24px',
                  }}>
                    {item.deskripsi}
                  </p>

                  {/* Detail list */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {item.detail.map((d, j) => (
                      <div key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                        <div style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          backgroundColor: '#618764',
                          flexShrink: 0,
                          marginTop: '7px',
                        }} />
                        <span style={{
                          fontSize: '15px',
                          fontWeight: 400,
                          lineHeight: 1.5,
                          letterSpacing: '-0.005em',
                          color: '#273338',
                        }}>
                          {d}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Final divider */}
          <div style={{ height: '1px', backgroundColor: '#d8e4d4' }} />
        </div>
      </section>

      {/* Sumber Data */}
      <section style={{
        width: '100%',
        backgroundColor: '#f0f4ef',
        padding: '64px 24px',
        borderTop: '1px solid #d8e4d4',
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <p style={{
            fontSize: '13px',
            fontWeight: 700,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: '#618764',
            marginBottom: '24px',
          }}>
            Sumber & Referensi
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {sumber.map((s, i) => (
              <a
                key={i}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: '15px',
                  color: '#2B5748',
                  textDecoration: 'none',
                  letterSpacing: '-0.005em',
                  borderBottom: '1px solid transparent',
                  transition: 'border-color 0.15s ease',
                  display: 'inline-block',
                }}
                onMouseEnter={e => (e.currentTarget.style.borderBottomColor = '#2B5748')}
                onMouseLeave={e => (e.currentTarget.style.borderBottomColor = 'transparent')}
              >
                {s.nama}
              </a>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
