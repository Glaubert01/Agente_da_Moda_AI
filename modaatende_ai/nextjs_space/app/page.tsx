import Hero from '@/components/sections/hero'
import Problems from '@/components/sections/problems'
import Solution from '@/components/sections/solution'
import HowItWorks from '@/components/sections/how-it-works'
import Benefits from '@/components/sections/benefits'
import Features from '@/components/sections/features'
import ChatMockup from '@/components/sections/chat-mockup'
import Pricing from '@/components/sections/pricing'
import Testimonials from '@/components/sections/testimonials'
import FAQ from '@/components/sections/faq'
import CTAFinal from '@/components/sections/cta-final'
import Footer from '@/components/sections/footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Problems />
      <Solution />
      <HowItWorks />
      <Benefits />
      <Features />
      <ChatMockup />
      <Pricing />
      <Testimonials />
      <FAQ />
      <CTAFinal />
      <Footer />
    </main>
  )
}
