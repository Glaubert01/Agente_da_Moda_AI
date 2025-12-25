'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { CheckCircle2 } from 'lucide-react'
import WhatsAppButton from '@/components/ui/whatsapp-button'
import Logo from '@/components/ui/logo'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <div className="absolute inset-0 z-0">
        <div className="relative w-full h-full">
          <Image
            src="https://cdn.abacus.ai/images/905ec0ca-6a2b-4a5a-bf1f-a54233d98070.png"
            alt="Elegant fashion boutique"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-transparent" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left"
          >
            <Logo className="mb-8 justify-center lg:justify-start" size="lg" altText="ModaAtende AI - Logo Principal" />
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-gray-900 mb-6 leading-tight">
              Seu WhatsApp vendendo roupas por você,{' '}
              <span className="text-[#E9A5B3]">todos os dias</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto lg:mx-0">
              Respostas automáticas, envio de catálogo e atendimento rápido para vender mais moda feminina sem ficar presa no celular.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center lg:justify-start">
              <WhatsAppButton variant="primary" size="lg">
                Testar grátis por 7 dias
              </WhatsAppButton>
              <WhatsAppButton variant="secondary" size="lg">
                Ver demonstração
              </WhatsAppButton>
            </div>

            {/* Trust Elements */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto lg:mx-0">
              {[
                { text: 'Funciona no WhatsApp' },
                { text: 'Feito para lojas de moda' },
                { text: 'Configuração rápida' }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-2 justify-center lg:justify-start"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#D4AF37]" />
                  <span className="text-sm text-gray-700 font-medium">{item?.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Decorative */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 hidden lg:block"
          >
            {/* Intentionally left for balance */}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
