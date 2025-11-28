import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useLanguage } from '../context/LanguageContext';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [headerRef, headerVisible] = useScrollReveal();
  const [contentRef, contentVisible] = useScrollReveal();
  const { t } = useLanguage();

  const testimonials = [
    {
      id: 1,
      name: t('testimonials.testimonial1.name'),
      role: t('testimonials.testimonial1.role'),
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
      video: null,
      quote: t('testimonials.testimonial1.quote'),
      rating: 5,
      date: t('testimonials.testimonial1.date'),
    },
    {
      id: 2,
      name: t('testimonials.testimonial2.name'),
      role: t('testimonials.testimonial2.role'),
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      video: null,
      quote: t('testimonials.testimonial2.quote'),
      rating: 5,
      date: t('testimonials.testimonial2.date'),
    },
    {
      id: 3,
      name: t('testimonials.testimonial3.name'),
      role: t('testimonials.testimonial3.role'),
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      video: null,
      quote: t('testimonials.testimonial3.quote'),
      rating: 5,
      date: t('testimonials.testimonial3.date'),
    },
    {
      id: 4,
      name: t('testimonials.testimonial4.name'),
      role: t('testimonials.testimonial4.role'),
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      video: null,
      quote: t('testimonials.testimonial4.quote'),
      rating: 5,
      date: t('testimonials.testimonial4.date'),
    },
  ];

  const TestimonialCard = ({ testimonial, isActive }) => {
    const [isPlaying, setIsPlaying] = useState(false);

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: isActive ? 1 : 0.5, scale: isActive ? 1 : 0.9 }}
        transition={{ duration: 0.5 }}
        className={`neu-raised p-8 md:p-10 relative ${isActive ? '' : 'pointer-events-none'}`}
      >
        {/* Quote icon */}
        <div
          className="absolute -top-4 -left-4 w-12 h-12 rounded-full flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, var(--color-accent-primary), var(--color-accent-gold))',
          }}
        >
          <Quote size={20} className="text-white" />
        </div>

        <div className="flex flex-col md:flex-row gap-6 items-start">
          {/* Video/Image */}
          <div className="relative flex-shrink-0">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl overflow-hidden neu-inset p-1">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            {testimonial.video && (
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, var(--color-accent-primary), var(--color-accent-secondary))',
                }}
              >
                {isPlaying ? (
                  <Pause size={16} className="text-white" />
                ) : (
                  <Play size={16} className="text-white ml-0.5" />
                )}
              </button>
            )}
          </div>

          {/* Content */}
          <div className="flex-1">
            {/* Rating */}
            <div className="flex gap-1 mb-3">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  fill="var(--color-accent-gold)"
                  style={{ color: 'var(--color-accent-gold)' }}
                />
              ))}
            </div>

            {/* Quote */}
            <p
              className="text-lg md:text-xl leading-relaxed mb-4 italic"
              style={{ color: 'var(--color-text-primary)' }}
            >
              "{testimonial.quote}"
            </p>

            {/* Author */}
            <div className="flex items-center justify-between">
              <div>
                <h4
                  className="font-semibold"
                  style={{ color: 'var(--color-text-primary)' }}
                >
                  {testimonial.name}
                </h4>
                <p
                  className="text-sm"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  {testimonial.role}
                </p>
              </div>
              <span
                className="text-sm neu-flat px-3 py-1"
                style={{ color: 'var(--color-accent-primary)' }}
              >
                {testimonial.date}
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 overflow-hidden" style={{ backgroundColor: 'var(--color-neu-surface)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center mb-16 transition-all duration-700 ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="neu-flat inline-block px-4 py-2 mb-4">
            <span className="text-sm font-medium uppercase tracking-wider" style={{ color: 'var(--color-accent-primary)' }}>
              {t('testimonials.badge')}
            </span>
          </div>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              color: 'var(--color-text-primary)'
            }}
          >
            {t('testimonials.title')} <span className="text-gradient">{t('testimonials.titleHighlight')}</span>
          </h2>
          <p className="max-w-3xl mx-auto text-lg" style={{ color: 'var(--color-text-secondary)' }}>
            {t('testimonials.subtitle')}
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div
          ref={contentRef}
          className={`relative transition-all duration-700 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              <TestimonialCard
                key={testimonials[currentIndex].id}
                testimonial={testimonials[currentIndex]}
                isActive={true}
              />
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevTestimonial}
              className="neu-button p-3"
            >
              <ChevronLeft size={20} style={{ color: 'var(--color-accent-primary)' }} />
            </motion.button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentIndex ? 'w-8' : ''
                    }`}
                  style={{
                    backgroundColor: index === currentIndex
                      ? 'var(--color-accent-primary)'
                      : 'var(--color-neu-dark)',
                  }}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextTestimonial}
              className="neu-button p-3"
            >
              <ChevronRight size={20} style={{ color: 'var(--color-accent-primary)' }} />
            </motion.button>
          </div>
        </div>

        {/* Google Reviews Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="neu-raised inline-flex items-center gap-4 px-6 py-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  fill="var(--color-accent-gold)"
                  style={{ color: 'var(--color-accent-gold)' }}
                />
              ))}
            </div>
            <div className="text-left">
              <div className="font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                {t('testimonials.googleReviewsTitle')}
              </div>
              <div className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                {t('testimonials.googleReviewsSubtitle')}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
