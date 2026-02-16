import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_NAME } from '@/config/brand';

interface NavigationProps {
  scrollY: number;
}

const Navigation = ({ scrollY }: NavigationProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  
  const isScrolled = scrollY > 50;
  
  const navLinks = [
    { id: 'inicio', label: 'Início' },
    { id: 'sobre', label: 'Sobre' },
    { id: 'ambientes', label: 'Ambientes' },
    { id: 'portfolio', label: 'Portfólio' },
    { id: 'processo', label: 'Processo' },
    { id: 'contato', label: 'Contato' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map(link => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 200;
      
      sections.forEach((section, index) => {
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(navLinks[index].id);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-xl shadow-sm py-4' 
            : 'bg-transparent py-6'
        }`}
        style={{ transitionTimingFunction: 'var(--ease-wood-grain)' }}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button 
              onClick={() => scrollToSection('inicio')}
              className="relative group"
            >
              <span 
                className={`text-2xl md:text-3xl font-semibold tracking-tight transition-colors duration-300 ${
                  isScrolled ? 'text-[#2C2C2C]' : 'text-white'
                }`}
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                {BRAND_NAME}
              </span>
              <span 
                className={`absolute -bottom-1 left-0 h-[2px] bg-[#8B6F4E] transition-all duration-300 ${
                  isScrolled ? 'w-0 group-hover:w-full' : 'w-0 group-hover:w-full bg-white'
                }`}
              />
            </button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`relative text-sm font-medium tracking-wide transition-colors duration-300 ${
                    isScrolled 
                      ? activeSection === link.id ? 'text-[#8B6F4E]' : 'text-[#3D3D3D] hover:text-[#8B6F4E]'
                      : activeSection === link.id ? 'text-white' : 'text-white/80 hover:text-white'
                  }`}
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  {link.label}
                  <span 
                    className={`absolute -bottom-1 left-1/2 -translate-x-1/2 h-[2px] transition-all duration-300 ${
                      activeSection === link.id ? 'w-full' : 'w-0'
                    } ${isScrolled ? 'bg-[#8B6F4E]' : 'bg-white'}`}
                  />
                </button>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <button 
                onClick={() => scrollToSection('contato')}
                className={`px-6 py-3 text-xs font-semibold uppercase tracking-wider rounded transition-all duration-300 ${
                  isScrolled
                    ? 'bg-[#8B6F4E] text-white hover:bg-[#5C4A3A]'
                    : 'bg-white/10 text-white border border-white/30 hover:bg-white hover:text-[#2C2C2C]'
                }`}
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                Solicitar Orçamento
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`lg:hidden p-2 transition-colors duration-300 ${
                isScrolled ? 'text-[#2C2C2C]' : 'text-white'
              }`}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div 
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div 
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={() => setIsMenuOpen(false)}
        />
        <div 
          className={`absolute top-0 right-0 w-full max-w-sm h-full bg-white shadow-2xl transition-transform duration-500 ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          style={{ transitionTimingFunction: 'var(--ease-wood-grain)' }}
        >
          <div className="flex flex-col h-full pt-24 pb-8 px-8">
            <div className="flex flex-col gap-6">
              {navLinks.map((link, index) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-left text-2xl text-[#2C2C2C] hover:text-[#8B6F4E] transition-colors duration-300"
                  style={{ 
                    fontFamily: 'Cormorant Garamond, serif',
                    animationDelay: `${index * 50}ms`
                  }}
                >
                  {link.label}
                </button>
              ))}
            </div>
            <div className="mt-auto">
              <button 
                onClick={() => scrollToSection('contato')}
                className="w-full py-4 bg-[#8B6F4E] text-white text-sm font-semibold uppercase tracking-wider rounded hover:bg-[#5C4A3A] transition-colors duration-300"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                Solicitar Orçamento
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;
