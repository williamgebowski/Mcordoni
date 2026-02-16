import { useEffect, useRef, useState } from 'react';
import { Lightbulb, Hammer, Wrench, CheckCircle } from 'lucide-react';

interface ProcessStep {
  id: number;
  number: string;
  title: string;
  description: string;
  icon: React.ElementType;
  details: string[];
}

const processSteps: ProcessStep[] = [
  {
    id: 1,
    number: '01',
    title: 'Projeto',
    description: 'Entendemos suas necessidades, exploramos possibilidades e desenvolvemos conceitos exclusivos.',
    icon: Lightbulb,
    details: [
      'Consultoria inicial gratuita',
      'Levantamento de necessidades',
      'Desenvolvimento de conceitos',
      'Aprovação do projeto 3D',
    ],
  },
  {
    id: 2,
    number: '02',
    title: 'Produção',
    description: 'Mãos especializadas transformam madeira em arte, com precisão e dedicação em cada etapa.',
    icon: Hammer,
    details: [
      'Seleção de materiais',
      'Corte e usinagem precisa',
      'Montagem artesanal',
      'Controle de qualidade',
    ],
  },
  {
    id: 3,
    number: '03',
    title: 'Instalação',
    description: 'Nossa equipe garante execução impecável, cuidado com seu espaço e atenção a cada detalhe.',
    icon: Wrench,
    details: [
      'Agendamento flexível',
      'Equipe especializada',
      'Cuidado com o ambiente',
      'Ajustes finos no local',
    ],
  },
  {
    id: 4,
    number: '04',
    title: 'Entrega',
    description: 'Momento da realização. Seu projeto completo, perfeito, pronto para ser vivido.',
    icon: CheckCircle,
    details: [
      'Vistoria final',
      'Garantia de 5 anos',
      'Suporte pós-venda',
      'Manutenção preventiva',
    ],
  },
];

const Process = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Auto-advance steps when visible
  useEffect(() => {
    if (!isVisible) return;
    
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % processSteps.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isVisible]);

  return (
    <section 
      id="processo" 
      ref={sectionRef}
      className="relative section-padding bg-[#E8E4DC] overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <svg className="absolute top-0 left-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(139, 111, 78, 0.1)" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span 
            className={`section-label inline-block transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Processo
          </span>
          <h2 
            className={`section-title mb-4 transition-all duration-800 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            Como <span className="text-[#8B6F4E]">Trabalhamos</span>
          </h2>
          <p 
            className={`body-text text-lg transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            Uma jornada colaborativa do conceito à realização do seu projeto
          </p>
        </div>

        {/* Process Steps - Desktop Timeline */}
        <div className="hidden lg:block">
          {/* Timeline Line */}
          <div className="relative mb-12">
            <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-[#D4CFC4] -translate-y-1/2" />
            <div 
              className="absolute top-1/2 left-0 h-[2px] bg-[#8B6F4E] -translate-y-1/2 transition-all duration-1000"
              style={{ 
                width: `${((activeStep + 1) / processSteps.length) * 100}%`,
                transitionTimingFunction: 'var(--ease-wood-grain)'
              }}
            />
          </div>

          {/* Steps */}
          <div className="grid grid-cols-4 gap-8">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index === activeStep;
              const isCompleted = index < activeStep;

              return (
                <div
                  key={step.id}
                  className={`relative transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                  }`}
                  style={{ 
                    transitionDelay: `${300 + index * 150}ms`,
                    transitionTimingFunction: 'var(--ease-wood-grain)'
                  }}
                  onMouseEnter={() => setActiveStep(index)}
                >
                  {/* Node */}
                  <div className="flex justify-center mb-6">
                    <div 
                      className={`relative w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500 ${
                        isActive 
                          ? 'bg-[#8B6F4E] scale-110' 
                          : isCompleted 
                            ? 'bg-[#5C4A3A]' 
                            : 'bg-white border-2 border-[#D4CFC4]'
                      }`}
                      style={{
                        boxShadow: isActive ? '0 0 30px rgba(139, 111, 78, 0.4)' : 'none'
                      }}
                    >
                      <Icon 
                        size={24} 
                        className={`transition-colors duration-300 ${
                          isActive || isCompleted ? 'text-white' : 'text-[#9B9B9B]'
                        }`}
                        strokeWidth={1.5}
                      />
                      
                      {/* Pulse Effect */}
                      {isActive && (
                        <div className="absolute inset-0 rounded-full bg-[#8B6F4E] animate-ping opacity-30" />
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="text-center">
                    <span 
                      className={`text-4xl font-semibold mb-2 block transition-colors duration-300 ${
                        isActive ? 'text-[#8B6F4E]' : 'text-[#D4CFC4]'
                      }`}
                      style={{ fontFamily: 'Cormorant Garamond, serif' }}
                    >
                      {step.number}
                    </span>
                    <h3 
                      className="text-xl text-[#2C2C2C] font-medium mb-3"
                      style={{ fontFamily: 'Cormorant Garamond, serif' }}
                    >
                      {step.title}
                    </h3>
                    <p 
                      className="text-sm text-[#6B6B6B] leading-relaxed mb-4"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {step.description}
                    </p>

                    {/* Details List */}
                    <ul 
                      className={`space-y-2 transition-all duration-500 ${
                        isActive ? 'opacity-100 max-h-40' : 'opacity-0 max-h-0'
                      }`}
                      style={{ overflow: 'hidden' }}
                    >
                      {step.details.map((detail, i) => (
                        <li 
                          key={i}
                          className="flex items-center justify-center gap-2 text-xs text-[#8B6F4E]"
                          style={{ fontFamily: 'Inter, sans-serif' }}
                        >
                          <span className="w-1 h-1 bg-[#8B6F4E] rounded-full" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Process Steps - Mobile Cards */}
        <div className="lg:hidden space-y-6">
          {processSteps.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === activeStep;

            return (
              <div
                key={step.id}
                className={`relative bg-white rounded-xl p-6 shadow-sm transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                } ${isActive ? 'ring-2 ring-[#8B6F4E]' : ''}`}
                style={{ 
                  transitionDelay: `${300 + index * 100}ms`,
                  transitionTimingFunction: 'var(--ease-wood-grain)'
                }}
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div 
                    className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                      isActive ? 'bg-[#8B6F4E]' : 'bg-[#E8E4DC]'
                    }`}
                  >
                    <Icon 
                      size={20} 
                      className={isActive ? 'text-white' : 'text-[#8B6F4E]'}
                      strokeWidth={1.5}
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span 
                        className="text-2xl text-[#D4CFC4] font-semibold"
                        style={{ fontFamily: 'Cormorant Garamond, serif' }}
                      >
                        {step.number}
                      </span>
                      <h3 
                        className="text-lg text-[#2C2C2C] font-medium"
                        style={{ fontFamily: 'Cormorant Garamond, serif' }}
                      >
                        {step.title}
                      </h3>
                    </div>
                    <p 
                      className="text-sm text-[#6B6B6B] leading-relaxed mb-3"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {step.description}
                    </p>

                    {/* Details */}
                    {isActive && (
                      <ul className="space-y-1">
                        {step.details.map((detail, i) => (
                          <li 
                            key={i}
                            className="flex items-center gap-2 text-xs text-[#8B6F4E]"
                            style={{ fontFamily: 'Inter, sans-serif' }}
                          >
                            <span className="w-1 h-1 bg-[#8B6F4E] rounded-full" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Mobile Step Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {processSteps.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveStep(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === activeStep ? 'w-6 bg-[#8B6F4E]' : 'bg-[#D4CFC4]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div 
          className={`text-center mt-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '1000ms' }}
        >
          <p 
            className="text-[#6B6B6B] mb-4"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Pronto para começar seu projeto?
          </p>
          <a 
            href="#contato"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#8B6F4E] text-white text-sm font-semibold uppercase tracking-wider rounded hover:bg-[#5C4A3A] transition-colors duration-300"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Iniciar Conversa
          </a>
        </div>
      </div>
    </section>
  );
};

export default Process;
