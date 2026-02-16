import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface Environment {
  id: number;
  title: string;
  description: string;
  image: string;
}

const environments: Environment[] = [
  {
    id: 1,
    title: 'Móveis Corporativos',
    description: 'Espaços de trabalho que impulsionam produtividade e refletem identidade corporativa.',
    image: '/images/corporativo.jpg',
  },
  {
    id: 2,
    title: 'Salas de Estar',
    description: 'O coração da casa, onde conforto e sofisticação se encontram em perfeita harmonia.',
    image: '/images/sala-estar-2.jpg',
  },
  {
    id: 3,
    title: 'Salas de Jantar',
    description: 'Momentos especiais merecem cenários extraordinários. Elegância em cada detalhe.',
    image: '/images/sala-jantar.jpg',
  },
  {
    id: 4,
    title: 'Banheiros',
    description: 'Sanitários transformados em spas particulares. Luxo e funcionalidade integrados.',
    image: '/images/banheiro-2.jpg',
  },
  {
    id: 5,
    title: 'Lavanderias',
    description: 'Espaços práticos sem abrir mão da beleza. Organização com estilo.',
    image: '/images/lavanderia.jpg',
  },
  {
    id: 6,
    title: 'Cozinhas Planejadas',
    description: 'Onde a culinária encontra o design. Funcionalidade que encanta.',
    image: '/images/kitchen.jpg',
  },
  {
    id: 7,
    title: 'Dormitórios',
    description: 'Seu refúgio particular. Conforto e tranquilidade em cada acabamento.',
    image: '/images/dormitorio.jpg',
  },
  {
    id: 8,
    title: 'Mesas de Centro',
    description: 'Peças statement que definem ambientes. Design autoral, execução impecável.',
    image: '/images/mesa-centro.jpg',
  },
  {
    id: 9,
    title: 'Móveis Personalizados',
    description: 'Sua visão, nossa expertise. Projetos únicos para clientes exclusivos.',
    image: '/images/closet.jpg',
  },
];

const Environments = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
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
      id="ambientes" 
      ref={sectionRef}
      className="relative section-padding bg-[#F5F5F0] overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div 
          className="absolute top-0 right-0 w-1/3 h-full"
          style={{
            background: 'radial-gradient(ellipse at top right, rgba(139, 111, 78, 0.08) 0%, transparent 70%)'
          }}
        />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span 
            className={`section-label inline-block transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Especialidades
          </span>
          <h2 
            className={`section-title mb-4 transition-all duration-800 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            Ambientes <span className="text-[#8B6F4E]">Transformados</span>
          </h2>
          <p 
            className={`body-text text-lg transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            Do conceito à realidade, criamos espaços que inspiram e encantam
          </p>
        </div>

        {/* Cards Grid - Masonry Style */}
        <div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          style={{ perspective: '1500px' }}
        >
          {environments.map((env, index) => {
            // Create staggered effect for masonry look
            const col = index % 3;
            const verticalOffset = col === 1 ? 40 : col === 2 ? 20 : 0;
            
            return (
              <div
                key={env.id}
                className={`transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
                }`}
                style={{ 
                  transitionDelay: `${300 + index * 100}ms`,
                  transitionTimingFunction: 'var(--ease-wood-grain)',
                  marginTop: window.innerWidth >= 1024 ? verticalOffset : 0
                }}
              >
                <div
                  className="card-environment group relative h-[400px] md:h-[450px]"
                  onMouseEnter={() => setHoveredCard(env.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  style={{
                    transform: hoveredCard === env.id 
                      ? 'translateY(-10px) translateZ(40px) rotateX(2deg)' 
                      : 'translateY(0) translateZ(0)',
                    transformStyle: 'preserve-3d'
                  }}
                >
                  {/* Image */}
                  <div className="absolute inset-0 overflow-hidden rounded-lg">
                    <img
                      src={env.image}
                      alt={env.title}
                      className="card-image w-full h-full object-cover"
                    />
                  </div>

                  {/* Overlay */}
                  <div className="card-overlay" />

                  {/* Content */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    {/* Arrow Icon */}
                    <div 
                      className={`absolute top-6 right-6 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-300 ${
                        hoveredCard === env.id 
                          ? 'bg-white scale-110' 
                          : 'opacity-0 scale-90'
                      }`}
                    >
                      <ArrowUpRight 
                        size={20} 
                        className={`transition-colors duration-300 ${
                          hoveredCard === env.id ? 'text-[#8B6F4E]' : 'text-white'
                        }`}
                      />
                    </div>

                    {/* Title & Description */}
                    <div 
                      className={`transform transition-all duration-500 ${
                        hoveredCard === env.id 
                          ? 'translate-y-0' 
                          : 'translate-y-2'
                      }`}
                      style={{ transitionTimingFunction: 'var(--ease-spring)' }}
                    >
                      <h3 
                        className="text-2xl text-white font-medium mb-2"
                        style={{ fontFamily: 'Cormorant Garamond, serif' }}
                      >
                        {env.title}
                      </h3>
                      <p 
                        className={`text-sm text-white/80 leading-relaxed transition-all duration-500 ${
                          hoveredCard === env.id 
                            ? 'opacity-100 max-h-20' 
                            : 'opacity-0 max-h-0'
                        }`}
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        {env.description}
                      </p>
                    </div>
                  </div>

                  {/* Border Effect */}
                  <div 
                    className={`absolute inset-0 rounded-lg border-2 transition-all duration-300 pointer-events-none ${
                      hoveredCard === env.id 
                        ? 'border-[#8B6F4E] opacity-100' 
                        : 'border-transparent opacity-0'
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div 
          className={`text-center mt-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '1200ms' }}
        >
          <p 
            className="text-[#6B6B6B] mb-4"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Não encontrou o que procura?
          </p>
          <a 
            href="#contato"
            className="inline-flex items-center gap-2 text-[#8B6F4E] font-semibold hover:text-[#5C4A3A] transition-colors duration-300"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Fale conosco sobre seu projeto
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Environments;
