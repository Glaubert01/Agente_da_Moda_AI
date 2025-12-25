'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import { MessageSquare, Image as ImageIcon, Info, UserPlus, Send, History } from 'lucide-react'

const features = [
  {
    icon: MessageSquare,
    title: 'Atendimento automático',
    description: 'Responde perguntas comuns sobre produtos, preços e disponibilidade'
  },
  {
    icon: ImageIcon,
    title: 'Envio de catálogo com fotos',
    description: 'Mostra fotos das peças organizadas por categoria e estilo'
  },
  {
    icon: Info,
    title: 'Informações completas',
    description: 'Detalha tamanhos, cores, tecidos, preços e formas de pagamento'
  },
  {
    icon: UserPlus,
    title: 'Transferência para humano',
    description: 'Identifica quando é necessário atendimento pessoal e transfere'
  },
  {
    icon: Send,
    title: 'Mensagens de novidades',
    description: 'Avisa suas clientes sobre novas coleções e promoções'
  },
  {
    icon: History,
    title: 'Histórico de conversas',
    description: 'Mantém registro de todas as interações para você acompanhar'
  }
]

export default function Features() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <section ref={ref} className="py-20 px-6 bg-[#FFF5F7]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-4">
            Funcionalidades completas para{' '}
            <span className="text-[#E9A5B3]">vender mais</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Tudo que você precisa para automatizar e profissionalizar seu atendimento
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-2xl bg-gray-100">
              <Image
                src="https://cdn.abacus.ai/images/2fd5bd40-efcc-41e6-ba8f-235b064bc5b4.png"
                alt="Recursos 24/7"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {features.slice(0, 3).map((feature, index) => {
              const Icon = feature?.icon
              return (
                <div key={index} className="flex items-start gap-4 bg-white rounded-lg p-4 shadow-md">
                  <div className="bg-[#FFF5F7] p-3 rounded-lg flex-shrink-0">
                    {Icon && <Icon className="w-6 h-6 text-[#E9A5B3]" />}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 mb-1">
                      {feature?.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {feature?.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.slice(3).map((feature, index) => {
            const Icon = feature?.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <div className="bg-[#FFF5F7] w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  {Icon && <Icon className="w-6 h-6 text-[#E9A5B3]" />}
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  {feature?.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {feature?.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
