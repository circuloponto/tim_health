import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useLanguage } from '../context/LanguageContext';

const pressLogos = [
  { name: 'The New York Times', abbr: 'NYT' },
  { name: 'Forbes', abbr: 'Forbes' },
  { name: 'CNN Health', abbr: 'CNN' },
  { name: 'WebMD', abbr: 'WebMD' },
  { name: 'Healthline', abbr: 'Healthline' },
  { name: 'Medical News Today', abbr: 'MNT' },
];

const Press = () => {
  const [headerRef, headerVisible] = useScrollReveal();
  const [logosRef, logosVisible] = useScrollReveal();
  const [awardsRef, awardsVisible] = useScrollReveal();
  const { t } = useLanguage();

  const awards = [
    { year: t('press.award1.year'), title: t('press.award1.title'), org: t('press.award1.org') },
    { year: t('press.award2.year'), title: t('press.award2.title'), org: t('press.award2.org') },
    { year: t('press.award3.year'), title: t('press.award3.title'), org: t('press.award3.org') },
    { year: t('press.award4.year'), title: t('press.award4.title'), org: t('press.award4.org') },
  ];

  return (
    <section className="py-24" style={{ backgroundColor: 'var(--color-neu-bg)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center mb-16 transition-all duration-700 ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="neu-flat inline-block px-4 py-2 mb-4">
            <span className="text-sm font-medium uppercase tracking-wider" style={{ color: 'var(--color-accent-primary)' }}>
              {t('press.badge')}
            </span>
          </div>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              color: 'var(--color-text-primary)'
            }}
          >
            {t('press.title')} <span className="text-gradient">{t('press.titleHighlight')}</span>
          </h2>
        </div>

        {/* Press Logos */}
        <div
          ref={logosRef}
          className={`mb-20 transition-all duration-700 ${logosVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="neu-raised p-8 md:p-12">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
              {pressLogos.map((logo, index) => (
                <motion.div
                  key={logo.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={logosVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.1 }}
                  className="text-center group"
                >
                  <div
                    className="neu-inset p-6 transition-all duration-300 group-hover:shadow-none"
                  >
                    <span
                      className="text-xl md:text-2xl font-bold tracking-tight opacity-60 group-hover:opacity-100 transition-opacity"
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                        color: 'var(--color-text-primary)'
                      }}
                    >
                      {logo.abbr}
                    </span>
                  </div>
                  <p
                    className="mt-2 text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {logo.name}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Awards Section */}
        <div
          ref={awardsRef}
          className={`transition-all duration-700 ${awardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <h3
            className="text-2xl font-bold text-center mb-10"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              color: 'var(--color-text-primary)'
            }}
          >
            {t('press.awardsTitle')}
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {awards.map((award, index) => (
              <motion.div
                key={`${award.year}-${award.title}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={awardsVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="neu-raised p-6 text-center group"
              >
                {/* Year badge */}
                <div
                  className="inline-block px-4 py-1 rounded-full text-sm font-bold mb-4"
                  style={{
                    background: 'linear-gradient(135deg, var(--color-accent-primary), var(--color-accent-gold))',
                    color: 'white'
                  }}
                >
                  {award.year}
                </div>

                {/* Award icon */}
                <div className="mb-4">
                  <svg
                    className="w-12 h-12 mx-auto transition-transform duration-300 group-hover:scale-110"
                    viewBox="0 0 24 24"
                    fill="none"
                    style={{ color: 'var(--color-accent-gold)' }}
                  >
                    <path
                      d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                      fill="currentColor"
                      opacity="0.2"
                    />
                    <path
                      d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Title */}
                <h4
                  className="font-semibold mb-2"
                  style={{ color: 'var(--color-text-primary)' }}
                >
                  {award.title}
                </h4>

                {/* Organization */}
                <p
                  className="text-sm"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  {award.org}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Scrolling ticker */}
        <div className="mt-16 overflow-hidden">
          <motion.div
            animate={{ x: [0, -1000] }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="flex gap-8 whitespace-nowrap"
          >
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex gap-8">
                <span className="text-4xl font-bold opacity-10" style={{ color: 'var(--color-text-primary)' }}>
                  {t('press.ticker1')}
                </span>
                <span className="text-4xl opacity-10" style={{ color: 'var(--color-accent-primary)' }}>★</span>
                <span className="text-4xl font-bold opacity-10" style={{ color: 'var(--color-text-primary)' }}>
                  {t('press.ticker2')}
                </span>
                <span className="text-4xl opacity-10" style={{ color: 'var(--color-accent-primary)' }}>★</span>
                <span className="text-4xl font-bold opacity-10" style={{ color: 'var(--color-text-primary)' }}>
                  {t('press.ticker3')}
                </span>
                <span className="text-4xl opacity-10" style={{ color: 'var(--color-accent-primary)' }}>★</span>
                <span className="text-4xl font-bold opacity-10" style={{ color: 'var(--color-text-primary)' }}>
                  {t('press.ticker4')}
                </span>
                <span className="text-4xl opacity-10" style={{ color: 'var(--color-accent-primary)' }}>★</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Press;
