import { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';

const WhatsAppButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    // Show button after scrolling 300px
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
        setIsOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Initial animation
    setTimeout(() => {
      setHasAnimated(true);
    }, 3000);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = () => {
    if (!isOpen) {
      setIsOpen(true);
    }
  };

  const handleClose = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsOpen(false);
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent('Olá! Gostaria de solicitar um orçamento para móveis sob medida.');
    window.open(`https://wa.me/5511999999999?text=${message}`, '_blank');
  };

  return (
    <>
      {/* Floating WhatsApp Button */}
      <div 
        className={`fixed bottom-6 right-6 z-50 transition-all duration-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
        style={{ transitionTimingFunction: 'var(--ease-spring)' }}
      >
        {/* Chat Popup */}
        {isOpen && (
          <div 
            className="absolute bottom-20 right-0 w-80 bg-white rounded-2xl shadow-2xl overflow-hidden animate-fade-in-up"
            style={{ animationDuration: '0.3s' }}
          >
            {/* Header */}
            <div className="bg-[#25D366] p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <MessageCircle size={20} className="text-white" />
                </div>
                <div>
                  <p 
                    className="text-white font-medium"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    WhatsApp
                  </p>
                  <p 
                    className="text-white/80 text-xs"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    Online agora
                  </p>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-300"
              >
                <X size={16} />
              </button>
            </div>

            {/* Message */}
            <div className="p-4 bg-[#F5F5F0]">
              <div className="bg-white rounded-lg rounded-tl-none p-4 shadow-sm max-w-[85%]">
                <p 
                  className="text-sm text-[#3D3D3D]"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Olá! 👋 Bem-vindo à M. Cordoni. Como podemos ajudar com seu projeto de móveis sob medida?
                </p>
                <p 
                  className="text-xs text-[#9B9B9B] mt-2"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Agora
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="p-4 bg-white">
              <button
                onClick={handleWhatsAppClick}
                className="w-full py-3 bg-[#25D366] text-white text-sm font-semibold rounded-lg hover:bg-[#128C7E] transition-colors duration-300 flex items-center justify-center gap-2"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                <MessageCircle size={18} />
                Iniciar Conversa
              </button>
            </div>
          </div>
        )}

        {/* Main Button */}
        <button
          onClick={isOpen ? handleWhatsAppClick : handleClick}
          className={`relative w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 ${
            hasAnimated && !isOpen ? 'animate-pulse-subtle' : ''
          }`}
          style={{
            boxShadow: '0 4px 20px rgba(37, 211, 102, 0.4)',
            transform: isOpen ? 'scale(0.9)' : 'scale(1)'
          }}
        >
          <MessageCircle size={28} className="text-white" fill="white" />
          
          {/* Notification Badge */}
          {!isOpen && hasAnimated && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold animate-bounce">
              1
            </span>
          )}

          {/* Ripple Effect */}
          {!isOpen && (
            <>
              <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />
              <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-10" style={{ animationDelay: '0.5s' }} />
            </>
          )}
        </button>
      </div>

      <style>{`
        @keyframes pulse-subtle {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
        .animate-pulse-subtle {
          animation: pulse-subtle 2s ease-in-out infinite;
        }
      `}</style>
    </>
  );
};

export default WhatsAppButton;
