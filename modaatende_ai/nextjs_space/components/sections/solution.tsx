'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import { Sparkles } from 'lucide-react'
import WhatsAppButton from '@/components/ui/whatsapp-button'

export default function Solution() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <section ref={ref} className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-[#FFF5F7] px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-5 h-5 text-[#D4AF37]" />
            <span className="text-sm font-semibold text-[#E9A5B3]">A Solução</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-4">
            O assistente que atende, apresenta e{' '}
            <span className="text-[#E9A5B3]">vende suas peças</span> no WhatsApp
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            ModaAtende AI responde automaticamente suas clientes, mostra fotos dos produtos, informa tamanhos, cores e preços, e transfere para você apenas quando necessário.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-2xl bg-gray-100">
              <Image
                src="https://cdn.abacus.ai/images/d97846e5-9d54-43b0-b5b7-106a78ceb812.png"
                alt="Atendimento automático WhatsApp"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[#E9A5B3] flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900">Responde automaticamente</h3>
                  <p className="text-gray-600">Suas clientes recebem resposta instantânea, a qualquer hora do dia</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[#E9A5B3] flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900">Apresenta produtos</h3>
                  <p className="text-gray-600">Envia fotos, mostra tamanhos, cores, tecidos e preços das peças</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[#E9A5B3] flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900">Transfere quando necessário</h3>
                  <p className="text-gray-600">Passa para você apenas as conversas que precisam de atendimento humano</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <WhatsAppButton variant="primary" size="lg">
                Quero vender mais pelo WhatsApp
              </WhatsAppButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
