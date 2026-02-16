import { useEffect, useRef, useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, MessageCircle } from 'lucide-react';

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      projectType: '',
      message: '',
    });

    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const contactInfo = [
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      value: '+55 (11) 99999-9999',
      subtitle: 'Resposta em até 2 horas',
      href: 'https://wa.me/5511999999999',
    },
    {
      icon: Phone,
      title: 'Telefone',
      value: '+55 (11) 3333-3333',
      subtitle: 'Seg-Sex, 9h às 18h',
      href: 'tel:+551133333333',
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'contato@mcordoni.com.br',
      subtitle: 'Respondemos em 24h',
      href: 'mailto:contato@mcordoni.com.br',
    },
    {
      icon: MapPin,
      title: 'Endereço',
      value: 'Rua dos Artesãos, 123',
      subtitle: 'Jardins, São Paulo - SP',
      href: 'https://maps.google.com',
    },
  ];

  return (
    <section 
      id="contato" 
      ref={sectionRef}
      className="relative section-padding bg-[#F5F5F0] overflow-hidden"
    >
      {/* Decorative Elements */}
      <div 
        className="absolute top-0 right-0 w-1/3 h-full opacity-30"
        style={{
          background: 'radial-gradient(ellipse at top right, rgba(139, 111, 78, 0.1) 0%, transparent 70%)'
        }}
      />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span 
            className={`section-label inline-block transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Contato
          </span>
          <h2 
            className={`section-title mb-4 transition-all duration-800 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            Vamos <span className="text-[#8B6F4E]">Criar Juntos</span>
          </h2>
          <p 
            className={`body-text text-lg transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            Cada grande projeto começa com uma conversa. Entre em contato e vamos transformar suas ideias em realidade.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info Cards */}
          <div className="lg:col-span-2 space-y-4">
            {contactInfo.map((item, index) => {
              const Icon = item.icon;
              return (
                <a
                  key={index}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={`group block transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                  }`}
                  style={{ 
                    transitionDelay: `${300 + index * 100}ms`,
                    transitionTimingFunction: 'var(--ease-wood-grain)'
                  }}
                >
                  <div className="flex items-center gap-4 p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                    <div className="w-12 h-12 bg-[#8B6F4E]/10 rounded-full flex items-center justify-center group-hover:bg-[#8B6F4E] transition-colors duration-300">
                      <Icon 
                        size={20} 
                        className="text-[#8B6F4E] group-hover:text-white transition-colors duration-300"
                        strokeWidth={1.5}
                      />
                    </div>
                    <div>
                      <p 
                        className="text-xs text-[#9B9B9B] uppercase tracking-wider mb-1"
                        style={{ fontFamily: 'Montserrat, sans-serif' }}
                      >
                        {item.title}
                      </p>
                      <p 
                        className="text-[#2C2C2C] font-medium"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        {item.value}
                      </p>
                      <p 
                        className="text-xs text-[#9B9B9B]"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                </a>
              );
            })}

            {/* Working Hours */}
            <div 
              className={`mt-8 p-6 bg-[#2C2C2C] rounded-xl transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '700ms' }}
            >
              <div className="flex items-center gap-3 mb-4">
                <Clock size={20} className="text-[#C9A962]" strokeWidth={1.5} />
                <h4 
                  className="text-white font-medium"
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                >
                  Horário de Atendimento
                </h4>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-white/60" style={{ fontFamily: 'Inter, sans-serif' }}>Segunda - Sexta</span>
                  <span className="text-white" style={{ fontFamily: 'Inter, sans-serif' }}>9h - 18h</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/60" style={{ fontFamily: 'Inter, sans-serif' }}>Sábado</span>
                  <span className="text-white" style={{ fontFamily: 'Inter, sans-serif' }}>10h - 14h</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/60" style={{ fontFamily: 'Inter, sans-serif' }}>Domingo</span>
                  <span className="text-[#C9A962]" style={{ fontFamily: 'Inter, sans-serif' }}>Fechado</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div 
            className={`lg:col-span-3 transition-all duration-800 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            <div className="bg-white rounded-2xl shadow-lg p-6 lg:p-10">
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={32} className="text-green-600" />
                  </div>
                  <h3 
                    className="text-2xl text-[#2C2C2C] font-medium mb-2"
                    style={{ fontFamily: 'Cormorant Garamond, serif' }}
                  >
                    Mensagem Enviada!
                  </h3>
                  <p 
                    className="text-[#6B6B6B]"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    Agradecemos seu contato. Retornaremos em breve.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label 
                        className="block text-sm text-[#3D3D3D] mb-2"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        Nome completo
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('name')}
                        onBlur={() => setFocusedField(null)}
                        required
                        className={`input-field transition-all duration-300 ${
                          focusedField === 'name' ? 'border-[#8B6F4E]' : ''
                        }`}
                        placeholder="Seu nome"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label 
                        className="block text-sm text-[#3D3D3D] mb-2"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                        required
                        className={`input-field transition-all duration-300 ${
                          focusedField === 'email' ? 'border-[#8B6F4E]' : ''
                        }`}
                        placeholder="seu@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Phone */}
                    <div>
                      <label 
                        className="block text-sm text-[#3D3D3D] mb-2"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        Telefone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('phone')}
                        onBlur={() => setFocusedField(null)}
                        required
                        className={`input-field transition-all duration-300 ${
                          focusedField === 'phone' ? 'border-[#8B6F4E]' : ''
                        }`}
                        placeholder="(11) 99999-9999"
                      />
                    </div>

                    {/* Project Type */}
                    <div>
                      <label 
                        className="block text-sm text-[#3D3D3D] mb-2"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        Tipo de Projeto
                      </label>
                      <select
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('projectType')}
                        onBlur={() => setFocusedField(null)}
                        required
                        className={`input-field transition-all duration-300 ${
                          focusedField === 'projectType' ? 'border-[#8B6F4E]' : ''
                        }`}
                      >
                        <option value="">Selecione uma opção</option>
                        <option value="residencial">Residencial</option>
                        <option value="corporativo">Corporativo</option>
                        <option value="comercial">Comercial</option>
                        <option value="outro">Outro</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label 
                      className="block text-sm text-[#3D3D3D] mb-2"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      Mensagem
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                      required
                      rows={5}
                      className={`input-field resize-none transition-all duration-300 ${
                        focusedField === 'message' ? 'border-[#8B6F4E]' : ''
                      }`}
                      placeholder="Conte-nos sobre seu projeto..."
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-[#8B6F4E] text-white text-sm font-semibold uppercase tracking-wider rounded-lg hover:bg-[#5C4A3A] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    style={{ fontFamily: 'Montserrat, sans-serif' }}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Enviar Mensagem
                      </>
                    )}
                  </button>

                  <p 
                    className="text-xs text-center text-[#9B9B9B]"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    Ao enviar, você concorda com nossa política de privacidade.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
