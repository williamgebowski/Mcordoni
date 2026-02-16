import { useState } from 'react';
import { Instagram, Facebook, Linkedin, ArrowRight } from 'lucide-react';
import { BRAND_NAME } from '@/config/brand';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const footerLinks = {
    empresa: [
      { label: 'Sobre Nós', href: 'sobre' },
      { label: 'Processo', href: 'processo' },
      { label: 'Portfólio', href: 'portfolio' },
    ],
    servicos: [
      { label: 'Ambientes', href: 'ambientes' },
      { label: 'Projetos Personalizados', href: 'ambientes' },
      { label: 'Consultoria', href: 'contato' },
    ],
    suporte: [
      { label: 'FAQ', href: '#' },
      { label: 'Garantia', href: '#' },
      { label: 'Manutenção', href: '#' },
    ],
  };

  const socialLinks = [
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
    { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  ];

  return (
    <footer className="relative bg-[#2C2C2C] overflow-hidden">
      {/* Wood Texture Overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Main Footer Content */}
      <div className="relative z-10 container-custom py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <button 
              onClick={() => scrollToSection('inicio')}
              className="block mb-6"
            >
              <span 
                className="text-3xl text-white font-semibold"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                {BRAND_NAME}
              </span>
            </button>
            <p 
              className="text-white/60 mb-6 max-w-sm leading-relaxed"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Transformando madeira em emoção há mais de 15 anos. 
              Cada peça é uma obra de arte, cada detalhe uma expressão de excelência.
            </p>

            {/* Newsletter */}
            <div>
              <h4 
                className="text-white font-medium mb-3"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                Receba Inspiração
              </h4>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Seu email"
                  className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/40 text-sm focus:outline-none focus:border-[#8B6F4E] transition-colors duration-300"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                />
                <button
                  type="submit"
                  className="px-4 py-3 bg-[#8B6F4E] text-white rounded-lg hover:bg-[#5C4A3A] transition-colors duration-300"
                >
                  <ArrowRight size={18} />
                </button>
              </form>
              {isSubscribed && (
                <p 
                  className="text-green-400 text-sm mt-2"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Inscrição realizada com sucesso!
                </p>
              )}
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 
              className="text-white font-medium mb-4"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              Empresa
            </h4>
            <ul className="space-y-3">
              {footerLinks.empresa.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-white/60 hover:text-[#C9A962] transition-colors duration-300 text-sm"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 
              className="text-white font-medium mb-4"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              Serviços
            </h4>
            <ul className="space-y-3">
              {footerLinks.servicos.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-white/60 hover:text-[#C9A962] transition-colors duration-300 text-sm"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 
              className="text-white font-medium mb-4"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              Suporte
            </h4>
            <ul className="space-y-3">
              {footerLinks.suporte.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => link.href !== '#' && scrollToSection(link.href)}
                    className="text-white/60 hover:text-[#C9A962] transition-colors duration-300 text-sm"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 border-t border-white/10">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <div className="text-center md:text-left">
              <p 
                className="text-white/40 text-sm"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                © 2024 M. Cordoni Móveis Sob Medida. Todos os direitos reservados.
              </p>
              <p 
                className="text-white/30 text-xs mt-1"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Crafted with passion in São Paulo, Brazil
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-white/60 hover:bg-[#8B6F4E] hover:text-white transition-all duration-300"
                  >
                    <Icon size={18} strokeWidth={1.5} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
