import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { Services } from '@/components/services'
import { CaseStudies } from '@/components/case-studies'
import { Process } from '@/components/process'
import { CTA } from '@/components/cta'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Services />
      <Process />
      <CaseStudies />
      <CTA />
      <Footer />
    </main>
  )
}
