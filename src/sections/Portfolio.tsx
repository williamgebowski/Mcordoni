import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, X, MapPin } from 'lucide-react';

interface PortfolioItem {
  id: number;
  title: string;
  location: string;
  category: string;
  image: string;
  description: string;
}

const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: 'Residência Jardins',
    location: 'São Paulo, SP',
    category: 'Residencial',
    image: '/images/living-room-3.jpg',
    description: 'Projeto completo de marcenaria para sala de estar, incluindo estantes planejadas, painel de TV e mesa de centro em madeira maciça.',
  },
  {
    id: 2,
    title: 'Escritório TechFlow',
    location: 'Rio de Janeiro, RJ',
    category: 'Corporativo',
    image: '/images/corporativo.jpg',
    description: 'Mobiliário corporativo sob medida com mesas de reunião, estações de trabalho e painéis em madeira natural.',
  },
  {
    id: 3,
    title: 'Casa de Campo',
    location: 'Campos do Jordão, SP',
    category: 'Residencial',
    image: '/images/dormitorio.jpg',
    description: 'Dormitórios e áreas comuns com marcenaria em madeira de demolição, criando atmosfera rústica e sofisticada.',
  },
  {
    id: 4,
    title: 'Apartamento Panamby',
    location: 'São Paulo, SP',
    category: 'Residencial',
    image: '/images/kitchen.jpg',
    description: 'Cozinha planejada completa com ilha central, armários em madeira clara e bancadas em mármore.',
  },
  {
    id: 5,
    title: 'Loja Conceito',
    location: 'Curitiba, PR',
    category: 'Comercial',
    image: '/images/closet.jpg',
    description: 'Closet planejado de alto padrão com iluminação LED integrada, organizadores e acabamento em madeira natural.',
  },
  {
    id: 6,
    title: 'Penthouse Ipanema',
    location: 'Rio de Janeiro, RJ',
    category: 'Residencial',
    image: '/images/sala-jantar.jpg',
    description: 'Sala de jantar elegante com mesa em madeira maciça, buffet aparador e detalhes em dourado.',
  },
];

const Portfolio = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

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

  const goToSlide = (index: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex(index);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const nextSlide = () => {
    const next = (currentIndex + 1) % portfolioItems.length;
    goToSlide(next);
  };

  const prevSlide = () => {
    const prev = (currentIndex - 1 + portfolioItems.length) % portfolioItems.length;
    goToSlide(prev);
  };

  const openModal = (item: PortfolioItem) => {
    setSelectedItem(item);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedItem(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <section 
      id="portfolio" 
      ref={sectionRef}
      className="relative section-padding bg-[#F5F5F0] overflow-hidden"
    >
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12">
          <div>
            <span 
              className={`section-label inline-block transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              Portfólio
            </span>
            <h2 
              className={`section-title transition-all duration-800 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: '100ms' }}
            >
              Obras Que <span className="text-[#8B6F4E]">Inspiram</span>
            </h2>
          </div>
          <p 
            className={`body-text max-w-md mt-4 lg:mt-0 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            Cada projeto é uma história de colaboração, criatividade e excelência artesanal
          </p>
        </div>

        {/* Portfolio Slider */}
        <div 
          className={`relative transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
          style={{ transitionDelay: '300ms' }}
        >
          {/* Main Slider */}
          <div 
            ref={sliderRef}
            className="relative overflow-hidden rounded-xl"
          >
            <div 
              className="flex transition-transform duration-500"
              style={{ 
                transform: `translateX(-${currentIndex * 100}%)`,
                transitionTimingFunction: 'var(--ease-wood-grain)'
              }}
            >
              {portfolioItems.map((item) => (
                <div 
                  key={item.id}
                  className="w-full flex-shrink-0 cursor-pointer"
                  onClick={() => openModal(item)}
                >
                  <div className="relative aspect-[16/9] lg:aspect-[21/9] overflow-hidden group">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    
                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-10">
                      <div className="flex items-center gap-2 mb-2">
                        <span 
                          className="px-3 py-1 bg-[#8B6F4E] text-white text-xs font-medium rounded-full"
                          style={{ fontFamily: 'Montserrat, sans-serif' }}
                        >
                          {item.category}
                        </span>
                      </div>
                      <h3 
                        className="text-2xl lg:text-4xl text-white font-medium mb-2"
                        style={{ fontFamily: 'Cormorant Garamond, serif' }}
                      >
                        {item.title}
                      </h3>
                      <div className="flex items-center gap-2 text-white/70">
                        <MapPin size={16} />
                        <span 
                          className="text-sm"
                          style={{ fontFamily: 'Inter, sans-serif' }}
                        >
                          {item.location}
                        </span>
                      </div>
                    </div>

                    {/* Hover Indicator */}
                    <div className="absolute top-6 right-6 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-white text-xs font-medium">Ver</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center justify-between mt-6">
            {/* Progress Indicators */}
            <div className="flex items-center gap-2">
              {portfolioItems.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'w-8 bg-[#8B6F4E]' 
                      : 'w-4 bg-[#D4CFC4] hover:bg-[#8B6F4E]/50'
                  }`}
                />
              ))}
            </div>

            {/* Arrow Buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={prevSlide}
                disabled={isTransitioning}
                className="w-12 h-12 rounded-full border border-[#D4CFC4] flex items-center justify-center text-[#3D3D3D] hover:bg-[#8B6F4E] hover:text-white hover:border-[#8B6F4E] transition-all duration-300 disabled:opacity-50"
              >
                <ArrowLeft size={20} />
              </button>
              <button
                onClick={nextSlide}
                disabled={isTransitioning}
                className="w-12 h-12 rounded-full border border-[#D4CFC4] flex items-center justify-center text-[#3D3D3D] hover:bg-[#8B6F4E] hover:text-white hover:border-[#8B6F4E] transition-all duration-300 disabled:opacity-50"
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Thumbnail Grid */}
        <div 
          className={`grid grid-cols-3 md:grid-cols-6 gap-3 mt-8 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '500ms' }}
        >
          {portfolioItems.map((item, index) => (
            <button
              key={item.id}
              onClick={() => goToSlide(index)}
              className={`relative aspect-square rounded-lg overflow-hidden transition-all duration-300 ${
                index === currentIndex 
                  ? 'ring-2 ring-[#8B6F4E] ring-offset-2' 
                  : 'opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedItem && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" />
          
          {/* Modal Content */}
          <div 
            className="relative bg-white rounded-xl overflow-hidden max-w-4xl w-full max-h-[90vh] animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center text-[#3D3D3D] hover:bg-white transition-colors duration-300"
            >
              <X size={20} />
            </button>

            {/* Image */}
            <div className="aspect-video">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-3">
                <span 
                  className="px-3 py-1 bg-[#8B6F4E]/10 text-[#8B6F4E] text-xs font-medium rounded-full"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  {selectedItem.category}
                </span>
                <div className="flex items-center gap-1 text-[#6B6B6B]">
                  <MapPin size={14} />
                  <span className="text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {selectedItem.location}
                  </span>
                </div>
              </div>
              <h3 
                className="text-2xl lg:text-3xl text-[#2C2C2C] font-medium mb-3"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                {selectedItem.title}
              </h3>
              <p 
                className="text-[#6B6B6B] leading-relaxed"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {selectedItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;
