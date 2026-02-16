import { useEffect, useRef, useState } from 'react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counters, setCounters] = useState({ years: 0, projects: 0, satisfaction: 0 });
  const sectionRef = useRef<HTMLElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          setIsVisible(true);
          hasAnimated.current = true;
          
          // Animate counters
          const duration = 2000;
          const steps = 60;
          const interval = duration / steps;
          
          let step = 0;
          const timer = setInterval(() => {
            step++;
            const progress = step / steps;
            const easeOut = 1 - Math.pow(1 - progress, 3);
            
            setCounters({
              years: Math.round(15 * easeOut),
              projects: Math.round(500 * easeOut),
              satisfaction: Math.round(100 * easeOut),
            });
            
            if (step >= steps) clearInterval(timer);
          }, interval);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    { value: counters.years, suffix: '+', label: 'Anos de experiência' },
    { value: counters.projects, suffix: '+', label: 'Projetos entregues' },
    { value: counters.satisfaction, suffix: '%', label: 'Clientes satisfeitos' },
  ];

  return (
    <section 
      id="sobre" 
      ref={sectionRef}
      className="relative section-padding bg-[#F5F5F0] overflow-hidden"
    >
      {/* Decorative Wood Pattern */}
      <div 
        className={`absolute left-0 top-0 w-20 h-full transition-transform duration-1000 ${
          isVisible ? 'scale-y-100' : 'scale-y-0'
        }`}
        style={{ 
          transformOrigin: 'bottom',
          transitionTimingFunction: 'var(--ease-wood-grain)',
          background: 'linear-gradient(180deg, rgba(139, 111, 78, 0.08) 0%, rgba(139, 111, 78, 0.02) 100%)'
        }}
      />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Column */}
          <div 
            className={`relative transition-all duration-1200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
            style={{ 
              transitionDelay: '200ms',
              transitionTimingFunction: 'var(--ease-dramatic)'
            }}
          >
            <div 
              className="relative"
              style={{ perspective: '1200px' }}
            >
              <div 
                className="relative overflow-hidden rounded-lg shadow-2xl transition-transform duration-600 hover:scale-[1.02]"
                style={{ 
                  transform: 'rotateY(-3deg)',
                  transformStyle: 'preserve-3d'
                }}
              >
                <img
                  src="/images/artesao.jpg"
                  alt="Artesão trabalhando na marcenaria"
                  className="w-full h-[500px] lg:h-[600px] object-cover"
                />
                {/* Subtle overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              
              {/* Floating Badge */}
              <div 
                className={`absolute -bottom-6 -right-6 bg-white rounded-lg shadow-xl p-6 transition-all duration-800 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '600ms' }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-[#8B6F4E] rounded-full flex items-center justify-center">
                    <span className="text-2xl text-white">✦</span>
                  </div>
                  <div>
                    <p 
                      className="text-sm text-[#6B6B6B]"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      Fundada em
                    </p>
                    <p 
                      className="text-2xl font-semibold text-[#2C2C2C]"
                      style={{ fontFamily: 'Cormorant Garamond, serif' }}
                    >
                      2009
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Frame */}
            <div 
              className={`absolute -top-4 -left-4 w-full h-full border-2 border-[#8B6F4E]/20 rounded-lg transition-all duration-1000 ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
              style={{ transitionDelay: '400ms' }}
            />
          </div>

          {/* Content Column */}
          <div className="lg:pl-8">
            {/* Section Label */}
            <div 
              className={`transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '300ms' }}
            >
              <span className="section-label">Sobre Nós</span>
            </div>

            {/* Headline */}
            <h2 
              className={`section-title mb-6 transition-all duration-800 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ 
                transitionDelay: '400ms',
                transitionTimingFunction: 'var(--ease-reveal)'
              }}
            >
              Arte em Cada Detalhe,
              <br />
              <span className="text-[#8B6F4E]">Excelência em Cada Peça</span>
            </h2>

            {/* Body Text */}
            <div 
              className={`space-y-4 mb-8 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ 
                transitionDelay: '500ms',
                transitionTimingFunction: 'var(--ease-wood-grain)'
              }}
            >
              <p className="body-text text-lg">
                Há mais de 15 anos, a M. Cordoni transforma madeira em emoção. Nossa
                marcenaria de precisão une técnica ancestral e design contemporâneo,
                criando móveis que contam histórias e transformam espaços.
              </p>
              <p className="body-text">
                Cada projeto é uma colaboração única. Do conceito à instalação, cuidamos 
                de cada milímetro com obsessão pela perfeição. Madeiras selecionadas, 
                acabamentos impecáveis, execução impecável.
              </p>
            </div>

            {/* Features List */}
            <div 
              className={`grid grid-cols-2 gap-4 mb-10 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: '600ms' }}
            >
              {[
                'Marcenaria de precisão',
                'Materiais premium',
                'Projetos personalizados',
                'Atenção aos detalhes',
              ].map((feature, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-3"
                >
                  <div className="w-2 h-2 bg-[#8B6F4E] rounded-full" />
                  <span 
                    className="text-sm text-[#3D3D3D]"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* Signature */}
            <div 
              className={`flex items-center gap-4 mb-10 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: '700ms' }}
            >
              <div className="w-16 h-[1px] bg-[#8B6F4E]" />
              <div>
                <p 
                  className="text-lg italic text-[#8B6F4E]"
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                >
                  João Silva
                </p>
                <p 
                  className="text-sm text-[#6B6B6B]"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Fundador & Diretor Criativo
                </p>
              </div>
            </div>

            {/* Stats */}
            <div 
              className={`grid grid-cols-3 gap-6 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: '800ms' }}
            >
              {stats.map((stat, index) => (
                <div key={index} className="text-center lg:text-left">
                  <p 
                    className="text-3xl lg:text-4xl font-semibold text-[#8B6F4E]"
                    style={{ fontFamily: 'Cormorant Garamond, serif' }}
                  >
                    {stat.value}{stat.suffix}
                  </p>
                  <p 
                    className="text-xs text-[#6B6B6B] mt-1"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
