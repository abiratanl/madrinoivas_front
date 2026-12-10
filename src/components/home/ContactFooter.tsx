import { Instagram, Facebook, MessageSquare, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ContactFooterProps {
  onPrivacyPolicyClick: () => void;
}

export function ContactFooter({ onPrivacyPolicyClick }: ContactFooterProps) {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'Instagram',
      label: '@madrinoivas',
      icon: Instagram,
      url: 'https://www.instagram.com/madrinoivas/',
    },
    {
      name: 'Facebook',
      label: 'Madri Noivas',
      icon: Facebook,
      url: 'https://www.facebook.com/lojamadrinoivas/?locale=pt_BR',
    },
    {
      name: 'WhatsApp',
      label: '(12) 98133-9322',
      icon: MessageSquare,
      url: 'https://wa.me/5512981339322',
    },
  ];

  const quickLinks = [
    { to: '/', label: 'Início' },
    { to: '/colecao', label: 'Coleção' },
    { to: '/contato', label: 'Contato' },
    { to: '/auth/login', label: 'Área Restrita' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-2xl font-bold font-serif mb-4">
              <span className="text-madriGold">Madri</span> Noivas
            </h3>
            <p className="text-gray-400 text-sm max-w-xs leading-relaxed">
              Há quase duas décadas transformando sonhos em realidade. Vestidos de noiva, trajes finos e alta costura para o seu grande dia.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Navegação</h4>
            <nav className="space-y-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="block text-gray-400 hover:text-madriGold transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <div className="space-y-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-400 hover:text-madriGold transition-colors text-sm"
                >
                  <social.icon className="w-4 h-4" aria-hidden="true" />
                  {social.label}
                </a>
              ))}
              <Link
                to="/contato"
                className="inline-flex items-center gap-1 text-madriGold hover:underline text-sm font-medium pt-1"
              >
                Ver todos os canais de atendimento
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <nav className="space-y-2">
              <button
                onClick={onPrivacyPolicyClick}
                className="block text-left text-gray-400 hover:text-madriGold transition-colors text-sm"
              >
                Política de Privacidade (LGPD)
              </button>
              <a href="#" className="block text-gray-400 hover:text-madriGold transition-colors text-sm">Termos de Uso</a>
              <a href="#" className="block text-gray-400 hover:text-madriGold transition-colors text-sm">Política de Cookies</a>
            </nav>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              © {currentYear} Madri Noivas. Todos os direitos reservados.
            </p>
            <p className="text-gray-500 text-sm">
              Desenvolvido com carinho por <a href="#" className="text-madriGold hover:underline">Tech Siblings</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
