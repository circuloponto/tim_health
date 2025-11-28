import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useLanguage } from '../context/LanguageContext';

const FAQItem = ({ question, answer, isOpen, onClick, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="neu-raised overflow-hidden"
    >
      <button
        onClick={onClick}
        className="w-full p-6 flex items-center justify-between text-left group"
      >
        <span
          className="font-medium pr-4"
          style={{ color: 'var(--color-text-primary)' }}
        >
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0 neu-inset p-2 rounded-lg"
        >
          {isOpen ? (
            <Minus size={16} style={{ color: 'var(--color-accent-primary)' }} />
          ) : (
            <Plus size={16} style={{ color: 'var(--color-accent-primary)' }} />
          )}
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className="px-6 pb-6 text-sm leading-relaxed"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const FAQ = () => {
  const [openItems, setOpenItems] = useState({});
  const [headerRef, headerVisible] = useScrollReveal();
  const [contentRef, contentVisible] = useScrollReveal();
  const { t } = useLanguage();

  const faqs = [
    {
      category: t('faq.category1'),
      questions: [
        { q: t('faq.q1_1'), a: t('faq.a1_1') },
        { q: t('faq.q1_2'), a: t('faq.a1_2') },
        { q: t('faq.q1_3'), a: t('faq.a1_3') },
      ],
    },
    {
      category: t('faq.category2'),
      questions: [
        { q: t('faq.q2_1'), a: t('faq.a2_1') },
        { q: t('faq.q2_2'), a: t('faq.a2_2') },
      ],
    },
    {
      category: t('faq.category3'),
      questions: [
        { q: t('faq.q3_1'), a: t('faq.a3_1') },
        { q: t('faq.q3_2'), a: t('faq.a3_2') },
        { q: t('faq.q3_3'), a: t('faq.a3_3') },
      ],
    },
    {
      category: t('faq.category4'),
      questions: [
        { q: t('faq.q4_1'), a: t('faq.a4_1') },
        { q: t('faq.q4_2'), a: t('faq.a4_2') },
      ],
    },
  ];

  const [activeCategory, setActiveCategory] = useState(faqs[0].category);

  const toggleItem = (category, index) => {
    const key = `${category}-${index}`;
    setOpenItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const currentFaq = faqs.find(f => f.category === activeCategory);

  return (
    <section className="py-24" style={{ backgroundColor: 'var(--color-neu-surface)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center mb-12 transition-all duration-700 ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="neu-flat inline-block px-4 py-2 mb-4">
            <span className="text-sm font-medium uppercase tracking-wider" style={{ color: 'var(--color-accent-primary)' }}>
              {t('faq.badge')}
            </span>
          </div>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              color: 'var(--color-text-primary)'
            }}
          >
            {t('faq.title')} <span className="text-gradient">{t('faq.titleHighlight')}</span>
          </h2>
          <p className="max-w-3xl mx-auto text-lg" style={{ color: 'var(--color-text-secondary)' }}>
            {t('faq.subtitle')}
          </p>
        </div>

        <div
          ref={contentRef}
          className={`transition-all duration-700 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {faqs.map((faq) => (
              <motion.button
                key={faq.category}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveCategory(faq.category)}
                className={`px-5 py-2.5 text-sm font-medium transition-all duration-300 ${activeCategory === faq.category
                    ? 'neu-button-primary'
                    : 'neu-button'
                  }`}
                style={{
                  color: activeCategory === faq.category ? 'white' : 'var(--color-text-secondary)',
                }}
              >
                {faq.category}
              </motion.button>
            ))}
          </div>

          {/* FAQ Items */}
          <div className="max-w-3xl mx-auto space-y-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {currentFaq?.questions.map((item, index) => (
                  <FAQItem
                    key={index}
                    question={item.q}
                    answer={item.a}
                    isOpen={openItems[`${activeCategory}-${index}`]}
                    onClick={() => toggleItem(activeCategory, index)}
                    index={index}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Contact CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <div className="neu-raised inline-flex items-center gap-4 px-6 py-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, var(--color-accent-primary), var(--color-accent-gold))' }}
              >
                <HelpCircle size={24} className="text-white" />
              </div>
              <div className="text-left">
                <p className="font-medium" style={{ color: 'var(--color-text-primary)' }}>
                  {t('faq.ctaTitle')}
                </p>
                <a
                  href="#contact"
                  className="text-sm hover:underline"
                  style={{ color: 'var(--color-accent-primary)' }}
                >
                  {t('faq.ctaLink')}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
