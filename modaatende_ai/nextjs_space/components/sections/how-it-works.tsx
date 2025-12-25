'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Upload, Settings, Zap } from 'lucide-react'

const steps = [
  {
    icon: Upload,
    number: '1',
    title: 'Você envia fotos e informações',
    description: 'Envie fotos, preços, tamanhos e cores das suas peças. Nós organizamos tudo para você.'
  },
  {
    icon: Settings,
    number: '2',
    title: 'Configuramos seu assistente',
    description: 'Ajustamos o sistema com o estilo da sua loja e as informações que você quer passar.'
  },
  {
    icon: Zap,
    number: '3',
    title: 'WhatsApp começa a vender',
    description: 'Seu WhatsApp passa a atender e vender automaticamente, 24 horas por dia.'
  }
]

export default function HowItWorks() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <section ref={ref} className="py-20 px-6 bg-gradient-to-br from-[#FFF5F7] to-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-4">
            Como funciona em{' '}
            <span className="text-[#E9A5B3]">3 passos simples</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comece a vender mais pelo WhatsApp sem complicação
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step?.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-[#E9A5B3] to-[#D4AF37] rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                  {step?.number}
                </div>
                
                <div className="mt-6 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-[#FFF5F7] rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                    {Icon && <Icon className="w-8 h-8 text-[#E9A5B3]" />}
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {step?.title}
                  </h3>
                  
                  <p className="text-gray-600">
                    {step?.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
