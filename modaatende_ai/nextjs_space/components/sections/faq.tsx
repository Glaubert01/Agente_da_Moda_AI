'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'Preciso instalar algo no meu celular?',
    answer: 'Não! O ModaAtende AI funciona na nuvem e se integra diretamente ao seu WhatsApp Business. Você não precisa instalar nenhum aplicativo adicional.'
  },
  {
    question: 'O sistema funciona fora do horário comercial?',
    answer: 'Sim! Essa é uma das maiores vantagens. O ModaAtende AI atende suas clientes 24 horas por dia, 7 dias por semana, inclusive aos finais de semana e feriados.'
  },
  {
    question: 'Posso falar com a cliente se preferir?',
    answer: 'Claro! Você pode assumir a conversa a qualquer momento, e o sistema também identifica quando é necessário atendimento humano e transfere automaticamente para você.'
  },
  {
    question: 'Funciona com meu WhatsApp atual?',
    answer: 'Sim! O sistema se integra ao seu WhatsApp Business existente. Você não precisa criar um novo número ou conta.'
  },
  {
    question: 'Existe período de fidelidade?',
    answer: 'Não! Nossos planos são mensais e podem ser cancelados a qualquer momento, sem multas ou taxas de cancelamento. Você tem 7 dias de teste grátis para conhecer o sistema.'
  },
  {
    question: 'Como faço para adicionar meus produtos?',
    answer: 'É muito simples! Durante a configuração inicial, você nos envia fotos e informações dos seus produtos. Nossa equipe organiza tudo e configura o sistema para você.'
  },
  {
    question: 'Posso atualizar o catálogo depois?',
    answer: 'Sim! Você pode adicionar, remover ou atualizar produtos sempre que quiser através do painel de controle ou nos enviando as informações.'
  },
  {
    question: 'Quanto tempo leva para começar?',
    answer: 'Após a contratação e envio das informações dos seus produtos, o sistema fica pronto em até 3 dias úteis. Durante esse período, nossa equipe configura tudo para sua loja.'
  }
]

function FAQItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="bg-white rounded-lg shadow-md overflow-hidden"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-[#FFF5F7] transition-colors duration-200"
      >
        <span className="font-bold text-gray-900 pr-4">{question}</span>
        <ChevronDown
          className={`w-5 h-5 text-[#E9A5B3] flex-shrink-0 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <div className="p-6 pt-0 text-gray-600">{answer}</div>
      </div>
    </motion.div>
  )
}

export default function FAQ() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <section ref={ref} className="py-20 px-6 bg-[#FFF5F7]">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-4">
            Perguntas{' '}
            <span className="text-[#E9A5B3]">frequentes</span>
          </h2>
          <p className="text-lg text-gray-600">
            Tire suas dúvidas sobre o ModaAtende AI
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq?.question ?? ''}
              answer={faq?.answer ?? ''}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
