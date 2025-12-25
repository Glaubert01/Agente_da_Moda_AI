import { Mail, MessageCircle, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="font-display text-2xl font-bold text-white">
                Moda<span className="text-[#E9A5B3]">Atende</span> <span className="text-[#D4AF37]">AI</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm">
              Automatize seu atendimento no WhatsApp e venda mais moda feminina sem esforço.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contato</h3>
            <div className="space-y-3">
              <a
                href="https://wa.me/5524999843158"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-400 hover:text-[#E9A5B3] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span className="text-sm">(24) 99984-3158</span>
              </a>
              <a
                href="mailto:glaubert@outlook.com"
                className="flex items-center gap-2 text-gray-400 hover:text-[#E9A5B3] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span className="text-sm">glaubert@outlook.com</span>
              </a>
              <div className="flex items-center gap-2 text-gray-400">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">Brasil</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-[#E9A5B3] transition-colors text-sm">
                  Termos de Uso
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#E9A5B3] transition-colors text-sm">
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/5524999843158"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-[#E9A5B3] transition-colors text-sm"
                >
                  Suporte
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 ModaAtende AI. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
