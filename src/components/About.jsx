import { GraduationCap, Heart, Target, Users } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useLanguage } from '../context/LanguageContext';

const About = () => {
  const [headerRef, headerVisible] = useScrollReveal();
  const [contentRef, contentVisible] = useScrollReveal();
  const [valuesRef, valuesVisible] = useScrollReveal();
  const { t } = useLanguage();

  const values = [
    {
      icon: Target,
      titleKey: 'about.value1Title',
      descKey: 'about.value1Desc',
    },
    {
      icon: Heart,
      titleKey: 'about.value2Title',
      descKey: 'about.value2Desc',
    },
    {
      icon: GraduationCap,
      titleKey: 'about.value3Title',
      descKey: 'about.value3Desc',
    },
    {
      icon: Users,
      titleKey: 'about.value4Title',
      descKey: 'about.value4Desc',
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
              {t('about.badge')}
            </span>
          </div>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              color: 'var(--color-text-primary)'
            }}
          >
            {t('about.title')}
            <span className="text-gradient"> {t('about.titleHighlight')}</span>
          </h2>
          <p className="max-w-3xl mx-auto text-lg" style={{ color: 'var(--color-text-secondary)' }}>
            {t('about.description')}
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
                {t('about.experienceBadge1')}<br />{t('about.experienceBadge2')}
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
              {t('about.subtitle')}
            </h3>

            <div className="space-y-4 mb-8" style={{ color: 'var(--color-text-secondary)' }}>
              <p>{t('about.bio1')}</p>
              <p>{t('about.bio2')}</p>
              <p>{t('about.bio3')}</p>
            </div>

            <a
              href="#credentials"
              className="neu-button px-6 py-3 text-sm font-medium inline-flex items-center gap-2"
              style={{ color: 'var(--color-accent-primary)' }}
            >
              {t('about.button')}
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
              key={value.titleKey}
              className="neu-raised p-6 text-center group hover:scale-[1.02] transition-all duration-300"
              style={{ transitionDelay: valuesVisible ? `${index * 100}ms` : '0ms' }}
            >
              <div
                className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center neu-inset"
              >
                <value.icon size={24} style={{ color: 'var(--color-accent-primary)' }} />
              </div>
              <h4 className="text-lg font-semibold mb-2" style={{ color: 'var(--color-text-primary)' }}>
                {t(value.titleKey)}
              </h4>
              <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                {t(value.descKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
