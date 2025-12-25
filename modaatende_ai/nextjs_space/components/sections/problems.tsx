'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { AlertCircle, Clock, MessageSquareX, Smartphone } from 'lucide-react'

const problems = [
  {
    icon: MessageSquareX,
    title: 'Clientes perguntam o tempo todo',
    description: 'Preço, tamanho, cor, disponibilidade... as mesmas perguntas se repetem todos os dias'
  },
  {
    icon: Clock,
    title: 'Mensagens fora do horário',
    description: 'Clientes enviam mensagens à noite e nos finais de semana, esperando resposta'
  },
  {
    icon: AlertCircle,
    title: 'Demora faz cliente desistir',
    description: 'Enquanto você não responde, a cliente já foi comprar em outro lugar'
  },
  {
    icon: Smartphone,
    title: 'Muito tempo no WhatsApp',
    description: 'Você passa horas respondendo mensagens quando poderia estar cuidando da loja'
  }
]

export default function Problems() {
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
            Você perde vendas por causa do{' '}
            <span className="text-[#E9A5B3]">atendimento?</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Estes problemas são comuns em lojas de moda que vendem pelo WhatsApp
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {problems.map((problem, index) => {
            const Icon = problem?.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-[#FFF5F7] p-3 rounded-lg">
                    {Icon && <Icon className="w-6 h-6 text-[#E9A5B3]" />}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {problem?.title}
                    </h3>
                    <p className="text-gray-600">
                      {problem?.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
