import { GraduationCap, Heart, Target, Users } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const About = () => {
  const [headerRef, headerVisible] = useScrollReveal();
  const [contentRef, contentVisible] = useScrollReveal();
  const [valuesRef, valuesVisible] = useScrollReveal();

  const values = [
    {
      icon: Target,
      title: 'Precision',
      description: 'Utilizing the latest microsurgical techniques and advanced imaging for optimal outcomes.',
    },
    {
      icon: Heart,
      title: 'Compassion',
      description: 'Every patient receives personalized attention and care throughout their journey.',
    },
    {
      icon: GraduationCap,
      title: 'Excellence',
      description: 'Continuous pursuit of knowledge through research and advanced training.',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Working with a multidisciplinary team to provide comprehensive care.',
    },
  ];

  return (
    <section id="about" className="py-24" style={{ backgroundColor: 'var(--color-neu-bg)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div 
          ref={headerRef}
          className={`text-center mb-16 transition-all duration-700 ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="neu-flat inline-block px-4 py-2 mb-4">
            <span className="text-sm font-medium uppercase tracking-wider" style={{ color: 'var(--color-accent-primary)' }}>
              About Dr. Health
            </span>
          </div>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
            style={{ 
              fontFamily: "'Playfair Display', Georgia, serif",
              color: 'var(--color-text-primary)'
            }}
          >
            A Legacy of <span className="text-gradient">Neurological Excellence</span>
          </h2>
          <p className="max-w-3xl mx-auto text-lg" style={{ color: 'var(--color-text-secondary)' }}>
            With a distinguished career spanning two decades, Dr. Tim Health has established 
            himself as one of New York's premier neurosurgeons, specializing in complex brain surgeries.
          </p>
        </div>

        <div 
          ref={contentRef}
          className={`grid lg:grid-cols-2 gap-16 items-center transition-all duration-700 delay-200 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          {/* Image Section */}
          <div className="relative">
            <div className="neu-raised p-4">
              <div className="rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop"
                  alt="Advanced neurosurgery operating room"
                  className="w-full h-80 md:h-96 object-cover"
                />
              </div>
            </div>
            
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 neu-raised p-6 text-center">
              <div className="text-4xl font-bold" style={{ color: 'var(--color-accent-primary)' }}>20+</div>
              <div className="text-sm uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
                Years of<br />Excellence
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div>
            <h3
              className="text-2xl md:text-3xl font-bold mb-6"
              style={{ 
                fontFamily: "'Playfair Display', Georgia, serif",
                color: 'var(--color-text-primary)'
              }}
            >
              Pioneering Brain Surgery in the Heart of Manhattan
            </h3>
            
            <div className="space-y-4 mb-8" style={{ color: 'var(--color-text-secondary)' }}>
              <p>
                Dr. Tim Health graduated with honors from Harvard Medical School and completed 
                his neurosurgical residency at Johns Hopkins Hospital. His fellowship in 
                complex cranial surgery at the Mayo Clinic further refined his expertise.
              </p>
              <p>
                Today, Dr. Health leads the Neurosurgery Department at Manhattan Medical Center, 
                where he performs over 200 complex procedures annually. His research in 
                minimally invasive brain surgery techniques has been published in leading 
                medical journals worldwide.
              </p>
              <p>
                Beyond the operating room, Dr. Health is dedicated to patient education and 
                community outreach, believing that informed patients achieve better outcomes.
              </p>
            </div>

            <a
              href="#credentials"
              className="neu-button px-6 py-3 text-sm font-medium inline-flex items-center gap-2"
              style={{ color: 'var(--color-accent-primary)' }}
            >
              View Full Credentials
            </a>
          </div>
        </div>

        {/* Values Grid */}
        <div 
          ref={valuesRef}
          className={`grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20 transition-all duration-700 ${valuesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          {values.map((value, index) => (
            <div 
              key={value.title} 
              className="neu-raised p-6 text-center group hover:scale-[1.02] transition-all duration-300"
              style={{ transitionDelay: valuesVisible ? `${index * 100}ms` : '0ms' }}
            >
              <div
                className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center neu-inset"
              >
                <value.icon size={24} style={{ color: 'var(--color-accent-primary)' }} />
              </div>
              <h4 className="text-lg font-semibold mb-2" style={{ color: 'var(--color-text-primary)' }}>
                {value.title}
              </h4>
              <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
