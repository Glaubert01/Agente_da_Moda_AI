'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Check } from 'lucide-react'

const chatMessages = [
  {
    type: 'client',
    message: 'Oi! Tem esse vestido no tamanho M?',
    time: '14:32'
  },
  {
    type: 'bot',
    message: 'Olá! 💕 Sim, temos esse vestido disponível no tamanho M! Ele também está disponível nos tamanhos P e G. Quer ver mais fotos ou informações sobre o modelo?',
    time: '14:32'
  },
  {
    type: 'client',
    message: 'Qual o valor?',
    time: '14:33'
  },
  {
    type: 'bot',
    message: 'Esse modelo está por R$ 189,90. Aceitamos PIX, cartão em até 3x sem juros ou dinheiro. Posso te ajudar a reservar?',
    time: '14:33'
  },
  {
    type: 'client',
    message: 'Quero reservar! Como faço?',
    time: '14:34'
  },
  {
    type: 'bot',
    message: 'Que ótimo! 🎉 Vou te transferir para nossa atendente para finalizar sua reserva. Aguarde um momento!',
    time: '14:34'
  }
]

export default function ChatMockup() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <section ref={ref} className="py-20 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-4">
            Veja como funciona na{' '}
            <span className="text-[#E9A5B3]">prática</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Exemplo real de conversa entre cliente e o ModaAtende AI
          </p>
        </motion.div>

        {/* WhatsApp Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gradient-to-b from-[#E9A5B3] to-[#d88fa0] rounded-3xl shadow-2xl p-6 max-w-md mx-auto"
        >
          {/* WhatsApp Header */}
          <div className="bg-white rounded-t-2xl p-4 flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-[#E9A5B3] flex items-center justify-center text-white font-bold">
              MA
            </div>
            <div>
              <h3 className="font-bold text-gray-900">ModaAtende AI</h3>
              <p className="text-xs text-gray-500">Online</p>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="space-y-3 mb-4 h-96 overflow-y-auto bg-[#F5E6D3]/20 rounded-2xl p-4">
            {chatMessages.map((msg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.3, delay: 0.4 + index * 0.2 }}
                className={`flex ${msg?.type === 'client' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[75%] rounded-lg p-3 ${
                    msg?.type === 'client'
                      ? 'bg-[#DCF8C6] text-gray-900'
                      : 'bg-white text-gray-900 shadow-md'
                  }`}
                >
                  <p className="text-sm">{msg?.message}</p>
                  <div className="flex items-center justify-end gap-1 mt-1">
                    <span className="text-xs text-gray-500">{msg?.time}</span>
                    {msg?.type === 'bot' && (
                      <div className="flex">
                        <Check className="w-3 h-3 text-blue-500" />
                        <Check className="w-3 h-3 text-blue-500 -ml-1.5" />
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* WhatsApp Input */}
          <div className="bg-white rounded-full px-4 py-3 flex items-center gap-2">
            <input
              type="text"
              placeholder="Digite uma mensagem"
              className="flex-1 outline-none text-sm"
              disabled
            />
            <div className="w-6 h-6 rounded-full bg-[#E9A5B3] flex items-center justify-center">
              <span className="text-white text-xs">📤</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
