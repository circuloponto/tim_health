import { useEffect, useState, useRef } from 'react';
import { ArrowRight, Award, Clock, MapPin } from 'lucide-react';

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    setIsLoaded(true);
    
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Text reveal animation component
  const RevealText = ({ children, delay = 0, className = '' }) => (
    <span 
      className={`inline-block transition-all duration-700 ease-out ${className}`}
      style={{
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(40px)',
        transitionDelay: `${delay}ms`
      }}
    >
      {children}
    </span>
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      className="min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
      style={{ backgroundColor: 'var(--color-neu-bg)' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <div 
              className="neu-flat inline-block px-4 py-2 mb-6 transition-all duration-700"
              style={{ 
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
              }}
            >
              <span className="text-sm font-medium" style={{ color: 'var(--color-accent-primary)' }}>
                Board Certified Neurosurgeon
              </span>
            </div>

            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
              style={{ 
                fontFamily: "'Playfair Display', Georgia, serif",
                color: 'var(--color-text-primary)'
              }}
            >
              <RevealText delay={100}>Precision in</RevealText>{' '}
              <RevealText delay={200}><span className="text-gradient">Neurosurgery</span>,</RevealText>{' '}
              <RevealText delay={300}>Excellence in Care</RevealText>
            </h1>

            <p
              className="text-lg md:text-xl mb-8 leading-relaxed transition-all duration-700"
              style={{ 
                color: 'var(--color-text-secondary)',
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
                transitionDelay: '400ms'
              }}
            >
              Dr. Tim Health brings over 20 years of expertise in advanced brain surgery 
              to Manhattan. Combining cutting-edge techniques with compassionate patient care, 
              delivering world-class neurosurgical outcomes.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-10">
              {[
                { number: '2,500+', label: 'Surgeries' },
                { number: '20+', label: 'Years Experience' },
                { number: '98%', label: 'Success Rate' },
              ].map((stat, index) => (
                <div 
                  key={stat.label} 
                  className="neu-inset p-4 text-center transition-all duration-700"
                  style={{
                    opacity: isLoaded ? 1 : 0,
                    transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
                    transitionDelay: `${500 + index * 100}ms`
                  }}
                >
                  <div
                    className="text-2xl md:text-3xl font-bold mb-1"
                    style={{ color: 'var(--color-accent-primary)' }}
                  >
                    {stat.number}
                  </div>
                  <div className="text-xs uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div 
              className="flex flex-wrap gap-4 transition-all duration-700"
              style={{
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
                transitionDelay: '800ms'
              }}
            >
              <a
                href="#contact"
                className="neu-button neu-button-primary px-8 py-4 text-base font-medium inline-flex items-center gap-2 group"
              >
                Schedule Consultation
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#about"
                className="neu-button px-8 py-4 text-base font-medium"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                Learn More
              </a>
            </div>

            {/* Quick Info */}
            <div 
              className="flex flex-wrap gap-6 mt-10 transition-all duration-700"
              style={{
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
                transitionDelay: '900ms'
              }}
            >
              <div className="flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
                <MapPin size={18} style={{ color: 'var(--color-accent-primary)' }} />
                <span className="text-sm">Manhattan, New York</span>
              </div>
              <div className="flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
                <Clock size={18} style={{ color: 'var(--color-accent-primary)' }} />
                <span className="text-sm">Mon-Fri: 9AM - 5PM</span>
              </div>
              <div className="flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
                <Award size={18} style={{ color: 'var(--color-accent-primary)' }} />
                <span className="text-sm">Harvard Medical</span>
              </div>
            </div>
          </div>

          {/* Right Content - Doctor Image with Parallax */}
          <div className="order-1 lg:order-2 flex justify-center">
            <div 
              className="relative transition-all duration-700"
              style={{
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded 
                  ? `translateY(${scrollY * 0.1}px)` 
                  : 'translateY(60px) scale(0.95)',
                transitionDelay: '200ms'
              }}
            >
              {/* Decorative elements with parallax */}
              <div
                className="absolute -top-6 -left-6 w-32 h-32 rounded-full opacity-50 transition-transform duration-100"
                style={{
                  background: 'linear-gradient(135deg, var(--color-accent-primary), var(--color-accent-gold))',
                  opacity: 0.15,
                  transform: `translateY(${scrollY * -0.15}px)`,
                }}
              />
              <div
                className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full transition-transform duration-100"
                style={{
                  background: 'linear-gradient(135deg, var(--color-accent-gold), var(--color-accent-primary))',
                  opacity: 0.15,
                  transform: `translateY(${scrollY * 0.2}px)`,
                }}
              />

              {/* Main Image Container */}
              <div className="neu-raised p-3 relative z-10">
                <div
                  className="w-72 h-96 md:w-80 md:h-[28rem] lg:w-96 lg:h-[32rem] rounded-2xl overflow-hidden"
                  style={{ backgroundColor: 'var(--color-neu-surface)' }}
                >
                  {/* Professional Doctor Image from Unsplash */}
                  <img
                    src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&h=800&fit=crop&crop=face"
                    alt="Dr. Tim Health - Board Certified Neurosurgeon"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>

              {/* Floating Credential Card with parallax */}
              <div
                className="absolute -right-4 bottom-20 neu-raised-sm p-4 z-20 transition-transform duration-100"
                style={{ 
                  maxWidth: '180px',
                  transform: `translateY(${scrollY * -0.08}px)`,
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: 'var(--color-accent-primary)', opacity: 0.2 }}
                  >
                    <Award size={20} style={{ color: 'var(--color-accent-primary)' }} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                      Top Rated
                    </div>
                    <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                      NYC Neurosurgeon
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
