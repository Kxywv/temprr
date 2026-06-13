import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { Stats } from '@/components/stats'
import { Features } from '@/components/features'
import { Impact } from '@/components/impact'
import { About } from '@/components/about'
import { CTA } from '@/components/cta'
import { Footer } from '@/components/footer'

export default function Page() {
  return (
    <main style={{ minHeight: '100vh', backgroundColor: '#ffffff', color: '#273338' }}>
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <Impact />
      <About />
      <CTA />
      <Footer />
    </main>
  )
}
