'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Zap, TrendingUp, Clock, Users, Award, HeartHandshake } from 'lucide-react'

const benefits = [
  {
    icon: Zap,
    title: 'Resposta imediata',
    description: 'Suas clientes não esperam mais, recebem resposta na hora'
  },
  {
    icon: TrendingUp,
    title: 'Mais vendas sem aumentar equipe',
    description: 'Atenda muito mais clientes sem contratar mais pessoas'
  },
  {
    icon: Clock,
    title: 'Atendimento 24/7',
    description: 'Seu WhatsApp funciona dia e noite, fins de semana e feriados'
  },
  {
    icon: Users,
    title: 'Menos abandono',
    description: 'Clientes não desistem porque a resposta sempre chega rápido'
  },
  {
    icon: Award,
    title: 'Experiência profissional',
    description: 'Sua loja passa imagem de organização e eficiência'
  },
  {
    icon: HeartHandshake,
    title: 'Mais tempo para você',
    description: 'Foque em outras áreas enquanto o sistema cuida do atendimento'
  }
]

export default function Benefits() {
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
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-4">
            Benefícios que{' '}
            <span className="text-[#E9A5B3]">transformam sua loja</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Veja como o ModaAtende AI melhora suas vendas e sua rotina
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit?.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-[#FFF5F7] to-white rounded-xl p-6 hover:shadow-xl transition-all duration-300 border border-gray-100 group"
              >
                <div className="bg-white w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md">
                  {Icon && <Icon className="w-7 h-7 text-[#E9A5B3]" />}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {benefit?.title}
                </h3>
                <p className="text-gray-600">
                  {benefit?.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
