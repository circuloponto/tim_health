import { Brain, Microscope, Activity, Zap, Shield, Stethoscope } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const Services = () => {
  const [headerRef, headerVisible] = useScrollReveal();
  const [gridRef, gridVisible] = useScrollReveal();
  const [ctaRef, ctaVisible] = useScrollReveal();

  const services = [
    {
      icon: Brain,
      title: 'Brain Tumor Surgery',
      description: 'Advanced removal of benign and malignant brain tumors using state-of-the-art microsurgical techniques and intraoperative imaging.',
      features: ['Minimally Invasive', 'Image-Guided', 'Awake Craniotomy'],
    },
    {
      icon: Activity,
      title: 'Cerebrovascular Surgery',
      description: 'Treatment of aneurysms, arteriovenous malformations, and stroke through both open and endovascular approaches.',
      features: ['Aneurysm Repair', 'AVM Treatment', 'Carotid Surgery'],
    },
    {
      icon: Microscope,
      title: 'Skull Base Surgery',
      description: 'Complex procedures for tumors and conditions at the base of the skull, preserving critical neural structures.',
      features: ['Acoustic Neuroma', 'Pituitary Tumors', 'Meningiomas'],
    },
    {
      icon: Zap,
      title: 'Functional Neurosurgery',
      description: 'Surgical treatment for movement disorders, epilepsy, and chronic pain conditions.',
      features: ['Deep Brain Stimulation', 'Epilepsy Surgery', 'Pain Management'],
    },
    {
      icon: Shield,
      title: 'Trauma & Emergency',
      description: 'Rapid response to traumatic brain injuries and emergency neurosurgical conditions.',
      features: ['24/7 Availability', 'Rapid Assessment', 'Critical Care'],
    },
    {
      icon: Stethoscope,
      title: 'Second Opinions',
      description: 'Comprehensive review of complex cases with detailed treatment recommendations.',
      features: ['Case Review', 'Treatment Planning', 'Virtual Consults'],
    },
  ];

  return (
    <section id="services" className="py-24" style={{ backgroundColor: 'var(--color-neu-surface)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div 
          ref={headerRef}
          className={`text-center mb-16 transition-all duration-700 ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="neu-flat inline-block px-4 py-2 mb-4">
            <span className="text-sm font-medium uppercase tracking-wider" style={{ color: 'var(--color-accent-primary)' }}>
              Specialized Services
            </span>
          </div>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
            style={{ 
              fontFamily: "'Playfair Display', Georgia, serif",
              color: 'var(--color-text-primary)'
            }}
          >
            Advanced <span className="text-gradient">Neurosurgical</span> Care
          </h2>
          <p className="max-w-3xl mx-auto text-lg" style={{ color: 'var(--color-text-secondary)' }}>
            Offering a comprehensive range of neurosurgical procedures with a focus on 
            minimally invasive techniques and optimal patient outcomes.
          </p>
        </div>

        {/* Services Grid */}
        <div 
          ref={gridRef}
          className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-700 ${gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          {services.map((service, index) => (
            <div
              key={service.title}
              className="neu-raised p-8 group hover:scale-[1.02] transition-all duration-300"
              style={{
                transitionDelay: gridVisible ? `${index * 100}ms` : '0ms',
              }}
            >
              {/* Icon */}
              <div
                className="w-16 h-16 rounded-2xl mb-6 flex items-center justify-center transition-all duration-300"
                style={{
                  background: 'linear-gradient(145deg, #5a7a8a, #7a9aaa)',
                  boxShadow: '4px 4px 8px #c5cdd4, -4px -4px 8px #ffffff',
                }}
              >
                <service.icon size={28} className="text-white" />
              </div>

              {/* Content */}
              <h3
                className="text-xl font-semibold mb-3"
                style={{ color: 'var(--color-text-primary)' }}
              >
                {service.title}
              </h3>
              <p className="mb-5 text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                {service.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-2">
                {service.features.map((feature) => (
                  <span
                    key={feature}
                    className="neu-inset px-3 py-1 text-xs font-medium"
                    style={{ color: 'var(--color-accent-primary)' }}
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div 
          ref={ctaRef}
          className={`text-center mt-16 transition-all duration-700 ${ctaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="neu-raised inline-block p-8 md:p-10">
            <h3
              className="text-xl md:text-2xl font-semibold mb-4"
              style={{ 
                fontFamily: "'Playfair Display', Georgia, serif",
                color: 'var(--color-text-primary)'
              }}
            >
              Need a Consultation?
            </h3>
            <p className="mb-6" style={{ color: 'var(--color-text-secondary)' }}>
              Schedule a comprehensive evaluation with Dr. Health to discuss your treatment options.
            </p>
            <a
              href="#contact"
              className="neu-button neu-button-primary px-8 py-4 text-base font-medium"
            >
              Request Appointment
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
