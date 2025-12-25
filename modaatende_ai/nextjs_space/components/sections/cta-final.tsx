'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import WhatsAppButton from '@/components/ui/whatsapp-button'
import { Sparkles } from 'lucide-react'

export default function CTAFinal() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <section ref={ref} className="relative py-20 px-6 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-50">
        <Image
          src="https://cdn.abacus.ai/images/e69fe2e0-ef03-4173-8c04-64678ccece77.png"
          alt="Pattern"
          fill
          className="object-cover"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-[#D4AF37]/20 px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-5 h-5 text-[#D4AF37]" />
            <span className="text-sm font-semibold text-gray-700">Comece hoje mesmo</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-6">
            Pronta para vender mais pelo WhatsApp{' '}
            <span className="text-[#E9A5B3]">sem esforço?</span>
          </h2>

          <p className="text-lg md:text-xl text-gray-700 mb-10 max-w-2xl mx-auto">
            Teste grátis por 7 dias e veja como o ModaAtende AI pode transformar suas vendas. Sem compromisso, sem burocracia.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <WhatsAppButton variant="primary" size="lg">
              Começar teste grátis agora
            </WhatsAppButton>
            <WhatsAppButton variant="secondary" size="lg">
              Falar com especialista
            </WhatsAppButton>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-6 shadow-lg">
              <div className="text-3xl font-bold text-[#E9A5B3] mb-2">7 dias</div>
              <p className="text-sm text-gray-700">Teste grátis sem compromisso</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-6 shadow-lg">
              <div className="text-3xl font-bold text-[#E9A5B3] mb-2">24/7</div>
              <p className="text-sm text-gray-700">Atendimento automático</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-6 shadow-lg">
              <div className="text-3xl font-bold text-[#E9A5B3] mb-2">+40%</div>
              <p className="text-sm text-gray-700">Aumento médio em vendas</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
