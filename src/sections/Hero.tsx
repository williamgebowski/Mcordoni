import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);
    
    // Parallax effect for hero image
    const handleScroll = () => {
      if (imageRef.current) {
        const scrollY = window.scrollY;
        const parallaxValue = scrollY * 0.4;
        imageRef.current.style.transform = `translateY(${parallaxValue}px) scale(1.1)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToAbout = () => {
    const element = document.getElementById('sobre');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById('contato');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="inicio" 
      ref={heroRef}
      className="relative min-h-screen w-full overflow-hidden flex items-center"
    >
      {/* Background Image with Parallax */}
      <div className="absolute inset-0 z-0">
        <div 
          ref={imageRef}
          className="absolute inset-0 w-full h-[120%] -top-[10%]"
          style={{ willChange: 'transform' }}
        >
          <img
            src="/images/living-room-3.jpg"
            alt="Sala de estar sofisticada com móveis sob medida"
            className="w-full h-full object-cover"
          />
        </div>
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />
      </div>

      {/* Floating Dust Particles (CSS Animation) */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${8 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-20 container-custom pt-32 pb-20">
        <div className="max-w-3xl">
          {/* Trust Indicator */}
          <div 
            className={`flex items-center gap-4 mb-8 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            <div className="flex -space-x-2">
              {[...Array(4)].map((_, i) => (
                <div 
                  key={i}
                  className="w-8 h-8 rounded-full bg-[#8B6F4E] border-2 border-white flex items-center justify-center"
                >
                  <span className="text-xs text-white font-medium">★</span>
                </div>
              ))}
            </div>
            <span className="text-white/80 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
              +500 projetos realizados • 15 anos de experiência
            </span>
          </div>

          {/* Headline */}
          <div className="overflow-hidden mb-4">
            <h1 
              className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white font-medium leading-[0.95] transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'
              }`}
              style={{ 
                fontFamily: 'Cormorant Garamond, serif',
                transitionDelay: '200ms',
                transitionTimingFunction: 'var(--ease-dramatic)'
              }}
            >
              MÓVEIS
            </h1>
          </div>
          <div className="overflow-hidden mb-4">
            <h1 
              className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white font-medium leading-[0.95] transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'
              }`}
              style={{ 
                fontFamily: 'Cormorant Garamond, serif',
                transitionDelay: '350ms',
                transitionTimingFunction: 'var(--ease-dramatic)'
              }}
            >
              SOB MEDIDA
            </h1>
          </div>
          <div className="overflow-hidden mb-10">
            <h1 
              className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-medium leading-[0.95] transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'
              }`}
              style={{ 
                fontFamily: 'Cormorant Garamond, serif',
                transitionDelay: '500ms',
                transitionTimingFunction: 'var(--ease-dramatic)',
                background: 'linear-gradient(135deg, #C9A962 0%, #F5F5F0 50%, #C9A962 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              DE ALTO PADRÃO
            </h1>
          </div>

          {/* Subheadline */}
          <p 
            className={`text-lg md:text-xl text-white/90 max-w-xl mb-10 leading-relaxed transition-all duration-800 ${
              isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-4 blur-sm'
            }`}
            style={{ 
              fontFamily: 'Inter, sans-serif',
              transitionDelay: '700ms',
              transitionTimingFunction: 'var(--ease-reveal)'
            }}
          >
            Transformamos espaços em experiências. Cada peça é uma obra de arte, 
            cada detalhe uma expressão de excelência.
          </p>

          {/* CTA Buttons */}
          <div 
            className={`flex flex-col sm:flex-row gap-4 transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95'
            }`}
            style={{ 
              transitionDelay: '900ms',
              transitionTimingFunction: 'var(--ease-spring)'
            }}
          >
            <button 
              onClick={scrollToContact}
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#8B6F4E] text-white text-sm font-semibold uppercase tracking-wider rounded hover:bg-[#5C4A3A] transition-all duration-300"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Solicitar Orçamento
              <ArrowRight 
                size={18} 
                className="transition-transform duration-300 group-hover:translate-x-1" 
              />
            </button>
            <button 
              onClick={scrollToAbout}
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-white/40 text-white text-sm font-semibold uppercase tracking-wider rounded hover:bg-white hover:text-[#2C2C2C] transition-all duration-300"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Conheça Nosso Trabalho
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div 
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 transition-all duration-600 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
        style={{ transitionDelay: '1200ms' }}
      >
        <span 
          className="text-white/60 text-xs uppercase tracking-widest"
          style={{ fontFamily: 'Montserrat, sans-serif' }}
        >
          Role para explorar
        </span>
        <ChevronDown 
          size={24} 
          className="text-white/60 animate-bounce" 
        />
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#F5F5F0] to-transparent z-10" />

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0.2;
          }
          25% {
            transform: translateY(-20px) translateX(10px);
            opacity: 0.4;
          }
          50% {
            transform: translateY(-10px) translateX(-5px);
            opacity: 0.2;
          }
          75% {
            transform: translateY(-30px) translateX(5px);
            opacity: 0.3;
          }
        }
        .animate-float {
          animation: float linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
