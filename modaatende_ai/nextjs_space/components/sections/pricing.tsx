'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Check, Sparkles } from 'lucide-react'
import WhatsAppButton from '@/components/ui/whatsapp-button'

const plans = [
  {
    name: 'Essencial',
    price: 197,
    description: 'Ideal para começar',
    features: [
      'Até 500 mensagens/mês',
      'Catálogo com até 50 produtos',
      'Respostas automáticas',
      'Transferência para humano',
      'Suporte por email'
    ],
    popular: false
  },
  {
    name: 'Profissional',
    price: 397,
    description: 'Mais vendido',
    features: [
      'Até 2000 mensagens/mês',
      'Catálogo com até 200 produtos',
      'Respostas automáticas',
      'Transferência para humano',
      'Envio de novidades',
      'Relatórios de vendas',
      'Suporte prioritário'
    ],
    popular: true
  },
  {
    name: 'Premium',
    price: 697,
    description: 'Para quem vende muito',
    features: [
      'Mensagens ilimitadas',
      'Catálogo ilimitado',
      'Respostas automáticas',
      'Transferência para humano',
      'Envio de novidades',
      'Relatórios avançados',
      'Múltiplos atendentes',
      'Suporte 24/7'
    ],
    popular: false
  }
]

export default function Pricing() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <section ref={ref} className="py-20 px-6 bg-gradient-to-br from-[#FFF5F7] to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-4">
            Planos que cabem no seu{' '}
            <span className="text-[#E9A5B3]">bolso</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
            Teste grátis por 7 dias, sem compromisso
          </p>
          <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 px-4 py-2 rounded-full">
            <span className="text-sm font-semibold text-gray-700">Setup único: R$ 397</span>
            <span className="text-xs text-gray-500">• Sem fidelidade</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 ${
                plan?.popular ? 'ring-4 ring-[#E9A5B3] scale-105' : ''
              }`}
            >
              {plan?.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#E9A5B3] to-[#D4AF37] text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Mais vendido
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan?.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{plan?.description}</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-5xl font-bold text-[#E9A5B3]">R$ {plan?.price}</span>
                  <span className="text-gray-600">/mês</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan?.features?.map?.((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <WhatsAppButton
                variant={plan?.popular ? 'primary' : 'secondary'}
                className="w-full"
              >
                Começar teste grátis
              </WhatsAppButton>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-sm text-gray-600">
            Todos os planos incluem 7 dias de teste grátis e podem ser cancelados a qualquer momento
          </p>
        </motion.div>
      </div>
    </section>
  )
}
