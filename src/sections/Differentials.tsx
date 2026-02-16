import { useEffect, useRef, useState } from 'react';
import { Compass, Gem, Sparkles, Star, Ruler, Headphones } from 'lucide-react';

interface Differential {
  id: number;
  title: string;
  description: string;
  icon: React.ElementType;
}

const differentials: Differential[] = [
  {
    id: 1,
    title: 'Projeto 100% Personalizado',
    description: 'Cada cliente é único. Cada projeto, uma obra exclusiva criada sob medida para atender suas necessidades específicas.',
    icon: Compass,
  },
  {
    id: 2,
    title: 'Materiais de Alto Padrão',
    description: 'Madeiras selecionadas das melhores fontes, ferragens premium importadas, acabamentos que encantam.',
    icon: Gem,
  },
  {
    id: 3,
    title: 'Acabamento Premium',
    description: 'Detalhes que fazem a diferença. Perfeição em cada canto, cada junta, cada superfície acabada.',
    icon: Sparkles,
  },
  {
    id: 4,
    title: 'Design Exclusivo',
    description: 'Projetos autorais que refletem sua personalidade e elevam seus espaços a outro nível.',
    icon: Star,
  },
  {
    id: 5,
    title: 'Execução Sob Medida',
    description: 'Precisão milimétrica do conceito à instalação. Execução impecável, sempre dentro do prazo.',
    icon: Ruler,
  },
  {
    id: 6,
    title: 'Atendimento Especializado',
    description: 'Consultoria personalizada, acompanhamento dedicado em cada etapa, suporte contínuo pós-venda.',
    icon: Headphones,
  },
];

const Differentials = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id="diferenciais" 
      ref={sectionRef}
      className="relative section-padding bg-[#2C2C2C] overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Decorative Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-10"
        style={{
          background: 'radial-gradient(circle, rgba(139, 111, 78, 0.3) 0%, transparent 70%)'
        }}
      />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span 
            className={`inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A962] mb-4 transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Diferenciais
          </span>
          <h2 
            className={`text-4xl md:text-5xl lg:text-6xl text-white font-medium leading-tight mb-4 transition-all duration-800 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ 
              fontFamily: 'Cormorant Garamond, serif',
              transitionDelay: '100ms'
            }}
          >
            Por Que <span className="text-[#C9A962]">Nos Escolher</span>
          </h2>
          <p 
            className={`text-lg text-white/70 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ 
              fontFamily: 'Inter, sans-serif',
              transitionDelay: '200ms'
            }}
          >
            Excelência em cada detalhe, compromisso em cada projeto
          </p>
        </div>

        {/* Differentials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {differentials.map((item, index) => {
            const Icon = item.icon;
            const isHovered = hoveredItem === item.id;
            
            return (
              <div
                key={item.id}
                className={`group relative transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{ 
                  transitionDelay: `${300 + index * 100}ms`,
                  transitionTimingFunction: 'var(--ease-wood-grain)'
                }}
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <div 
                  className={`relative p-8 rounded-xl border transition-all duration-500 ${
                    isHovered 
                      ? 'bg-white/10 border-[#8B6F4E]/50' 
                      : 'bg-white/5 border-white/10'
                  }`}
                  style={{
                    backdropFilter: 'blur(10px)',
                    transform: isHovered ? 'translateY(-5px)' : 'translateY(0)'
                  }}
                >
                  {/* Icon */}
                  <div 
                    className={`relative w-16 h-16 rounded-full flex items-center justify-center mb-6 transition-all duration-500 ${
                      isHovered 
                        ? 'bg-[#8B6F4E] scale-110' 
                        : 'bg-white/10'
                    }`}
                    style={{
                      boxShadow: isHovered ? '0 0 30px rgba(139, 111, 78, 0.4)' : 'none'
                    }}
                  >
                    <Icon 
                      size={28} 
                      className={`transition-colors duration-500 ${
                        isHovered ? 'text-white' : 'text-[#C9A962]'
                      }`}
                      strokeWidth={1.5}
                    />
                    
                    {/* Pulse Effect */}
                    {isHovered && (
                      <div className="absolute inset-0 rounded-full bg-[#8B6F4E] animate-ping opacity-30" />
                    )}
                  </div>

                  {/* Content */}
                  <h3 
                    className="text-xl text-white font-medium mb-3"
                    style={{ fontFamily: 'Cormorant Garamond, serif' }}
                  >
                    {item.title}
                  </h3>
                  <p 
                    className="text-sm text-white/60 leading-relaxed"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {item.description}
                  </p>

                  {/* Connection Line (decorative) */}
                  <div 
                    className={`absolute -right-4 top-1/2 w-8 h-[1px] bg-gradient-to-r from-[#8B6F4E]/50 to-transparent transition-opacity duration-500 hidden lg:block ${
                      (index + 1) % 3 !== 0 ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Stats */}
        <div 
          className={`mt-16 pt-16 border-t border-white/10 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '1000ms' }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '15+', label: 'Anos no mercado' },
              { value: '500+', label: 'Projetos entregues' },
              { value: '50+', label: 'Prêmios recebidos' },
              { value: '100%', label: 'Satisfação garantida' },
            ].map((stat, index) => (
              <div key={index}>
                <p 
                  className="text-3xl md:text-4xl text-[#C9A962] font-semibold mb-2"
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                >
                  {stat.value}
                </p>
                <p 
                  className="text-sm text-white/50"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Differentials;
