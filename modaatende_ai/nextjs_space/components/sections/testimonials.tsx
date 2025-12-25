'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Juliana Santos',
    location: 'Petrópolis, RJ',
    photo: 'https://cdn.abacus.ai/images/a7c4a8ce-ca57-4a9c-94b6-14237d8674c4.png',
    text: 'Depois que comecei a usar o ModaAtende AI, minhas vendas aumentaram 40%! As clientes adoram receber resposta na hora, principalmente à noite.',
    rating: 5
  },
  {
    name: 'Carla Oliveira',
    location: 'Campos dos Goytacazes, RJ',
    photo: 'https://cdn.abacus.ai/images/d50ec3f8-e2d4-42b0-b0f0-f14458490032.png',
    text: 'Economizo pelo menos 3 horas por dia que gastava respondendo as mesmas perguntas. Agora foco em criar looks e atender quem realmente precisa.',
    rating: 5
  },
  {
    name: 'Fernanda Costa',
    location: 'Nova Friburgo, RJ',
    photo: 'https://cdn.abacus.ai/images/1c4e0cc3-7979-410f-8f6f-ea13750d6e0f.png',
    text: 'Minha loja ficou muito mais profissional! As clientes comentam que adoram o atendimento rápido e organizado. Super recomendo!',
    rating: 5
  },
  {
    name: 'Patricia Almeida',
    location: 'Três Rios, RJ',
    photo: 'https://cdn.abacus.ai/images/290c4768-fb10-4a7e-841b-227fc0ab536d.png',
    text: 'Estava perdendo muitas vendas porque não conseguia responder rápido. Com o ModaAtende AI, nenhuma cliente fica sem resposta. Valeu cada centavo!',
    rating: 5
  }
]

export default function Testimonials() {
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
            O que nossas clientes{' '}
            <span className="text-[#E9A5B3]">dizem</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Donas de lojas que já transformaram suas vendas com o ModaAtende AI
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gradient-to-br from-[#FFF5F7] to-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 relative"
            >
              <Quote className="absolute top-4 right-4 w-12 h-12 text-[#E9A5B3]/20" />
              
              <div className="flex items-center gap-4 mb-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                  <Image
                    src={testimonial?.photo ?? ''}
                    alt={testimonial?.name ?? ''}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-gray-900">{testimonial?.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial?.location}</p>
                  <div className="flex gap-1 mt-1">
                    {Array.from({ length: testimonial?.rating ?? 0 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-gray-700 italic">"{testimonial?.text}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
