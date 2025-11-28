import { Brain, Microscope, Activity, Zap, Shield, Stethoscope } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useLanguage } from '../context/LanguageContext';

const Services = () => {
  const [headerRef, headerVisible] = useScrollReveal();
  const [gridRef, gridVisible] = useScrollReveal();
  const [ctaRef, ctaVisible] = useScrollReveal();
  const { t } = useLanguage();

  const services = [
    {
      icon: Brain,
      titleKey: 'services.service1.title',
      descriptionKey: 'services.service1.description',
      featuresKeys: ['services.service1.feature1', 'services.service1.feature2', 'services.service1.feature3'],
    },
    {
      icon: Activity,
      titleKey: 'services.service2.title',
      descriptionKey: 'services.service2.description',
      featuresKeys: ['services.service2.feature1', 'services.service2.feature2', 'services.service2.feature3'],
    },
    {
      icon: Microscope,
      titleKey: 'services.service3.title',
      descriptionKey: 'services.service3.description',
      featuresKeys: ['services.service3.feature1', 'services.service3.feature2', 'services.service3.feature3'],
    },
    {
      icon: Zap,
      titleKey: 'services.service4.title',
      descriptionKey: 'services.service4.description',
      featuresKeys: ['services.service4.feature1', 'services.service4.feature2', 'services.service4.feature3'],
    },
    {
      icon: Shield,
      titleKey: 'services.service5.title',
      descriptionKey: 'services.service5.description',
      featuresKeys: ['services.service5.feature1', 'services.service5.feature2', 'services.service5.feature3'],
    },
    {
      icon: Stethoscope,
      titleKey: 'services.service6.title',
      descriptionKey: 'services.service6.description',
      featuresKeys: ['services.service6.feature1', 'services.service6.feature2', 'services.service6.feature3'],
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
              {t('services.badge')}
            </span>
          </div>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              color: 'var(--color-text-primary)'
            }}
          >
            {t('services.title')} <span className="text-gradient">{t('services.titleHighlight')}</span> {t('services.title2')}
          </h2>
          <p className="max-w-3xl mx-auto text-lg" style={{ color: 'var(--color-text-secondary)' }}>
            {t('services.subtitle')}
          </p>
        </div>

        {/* Services Grid */}
        <div
          ref={gridRef}
          className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-700 ${gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          {services.map((service, index) => (
            <div
              key={service.titleKey}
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
                {t(service.titleKey)}
              </h3>
              <p className="mb-5 text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                {t(service.descriptionKey)}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-2">
                {service.featuresKeys.map((featureKey) => (
                  <span
                    key={featureKey}
                    className="neu-inset px-3 py-1 text-xs font-medium"
                    style={{ color: 'var(--color-accent-primary)' }}
                  >
                    {t(featureKey)}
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
              {t('services.ctaTitle')}
            </h3>
            <p className="mb-6" style={{ color: 'var(--color-text-secondary)' }}>
              {t('services.ctaSubtitle')}
            </p>
            <a
              href="#contact"
              className="neu-button neu-button-primary px-8 py-4 text-base font-medium"
            >
              {t('services.ctaButton')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
