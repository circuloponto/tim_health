import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useLanguage } from '../context/LanguageContext';

const Blog = () => {
  const [headerRef, headerVisible] = useScrollReveal();
  const [gridRef, gridVisible] = useScrollReveal();
  const { t } = useLanguage();

  const blogPosts = [
    {
      id: 1,
      title: t('blog.post1.title'),
      excerpt: t('blog.post1.excerpt'),
      image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&h=400&fit=crop',
      category: t('blog.post1.category'),
      date: t('blog.post1.date'),
      readTime: t('blog.post1.readTime'),
      featured: true,
    },
    {
      id: 2,
      title: t('blog.post2.title'),
      excerpt: t('blog.post2.excerpt'),
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&h=400&fit=crop',
      category: t('blog.post2.category'),
      date: t('blog.post2.date'),
      readTime: t('blog.post2.readTime'),
      featured: false,
    },
    {
      id: 3,
      title: t('blog.post3.title'),
      excerpt: t('blog.post3.excerpt'),
      image: 'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=600&h=400&fit=crop',
      category: t('blog.post3.category'),
      date: t('blog.post3.date'),
      readTime: t('blog.post3.readTime'),
      featured: false,
    },
    {
      id: 4,
      title: t('blog.post4.title'),
      excerpt: t('blog.post4.excerpt'),
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop',
      category: t('blog.post4.category'),
      date: t('blog.post4.date'),
      readTime: t('blog.post4.readTime'),
      featured: false,
    },
  ];

  const BlogCard = ({ post, index, isVisible }) => {
    const isFeatured = post.featured;

    return (
      <motion.article
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className={`group ${isFeatured ? 'md:col-span-2 md:row-span-2' : ''}`}
      >
        <div className={`neu-raised overflow-hidden h-full ${isFeatured ? 'md:flex' : ''}`}>
          {/* Image */}
          <div className={`relative overflow-hidden ${isFeatured ? 'md:w-1/2' : 'h-48'}`}>
            <motion.img
              src={post.image}
              alt={post.title}
              className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${isFeatured ? 'h-64 md:h-full' : 'h-full'
                }`}
              loading="lazy"
            />
            <div
              className="absolute top-4 left-4 neu-flat px-3 py-1 text-xs font-medium"
              style={{
                color: 'var(--color-accent-primary)',
                backgroundColor: 'var(--color-neu-bg)',
              }}
            >
              {post.category}
            </div>

            {/* Gradient overlay */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: 'linear-gradient(to top, var(--color-neu-bg) 0%, transparent 50%)',
              }}
            />
          </div>

          {/* Content */}
          <div className={`p-6 ${isFeatured ? 'md:w-1/2 md:p-8 flex flex-col justify-center' : ''}`}>
            {/* Meta */}
            <div className="flex items-center gap-4 mb-3">
              <span
                className="flex items-center gap-1 text-xs"
                style={{ color: 'var(--color-text-muted)' }}
              >
                <Calendar size={12} />
                {post.date}
              </span>
              <span
                className="flex items-center gap-1 text-xs"
                style={{ color: 'var(--color-text-muted)' }}
              >
                <Clock size={12} />
                {post.readTime}
              </span>
            </div>

            {/* Title */}
            <h3
              className={`font-semibold mb-3 group-hover:text-gradient transition-all duration-300 ${isFeatured ? 'text-2xl md:text-3xl' : 'text-lg'
                }`}
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                color: 'var(--color-text-primary)'
              }}
            >
              {post.title}
            </h3>

            {/* Excerpt */}
            <p
              className={`mb-4 ${isFeatured ? 'text-base' : 'text-sm'}`}
              style={{ color: 'var(--color-text-secondary)' }}
            >
              {post.excerpt}
            </p>

            {/* Read more */}
            <motion.a
              href="#"
              className="inline-flex items-center gap-2 text-sm font-medium group/link"
              style={{ color: 'var(--color-accent-primary)' }}
              whileHover={{ x: 5 }}
            >
              {t('blog.readArticle')}
              <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
            </motion.a>
          </div>
        </div>
      </motion.article>
    );
  };

  return (
    <section className="py-24" style={{ backgroundColor: 'var(--color-neu-bg)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div
          ref={headerRef}
          className={`flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 transition-all duration-700 ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
        >
          <div>
            <div className="neu-flat inline-block px-4 py-2 mb-4">
              <span className="text-sm font-medium uppercase tracking-wider" style={{ color: 'var(--color-accent-primary)' }}>
                {t('blog.badge')}
              </span>
            </div>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                color: 'var(--color-text-primary)'
              }}
            >
              {t('blog.title')} <span className="text-gradient">{t('blog.titleHighlight')}</span>
            </h2>
          </div>

          <motion.a
            href="#"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="neu-button px-6 py-3 inline-flex items-center gap-2"
            style={{ color: 'var(--color-accent-primary)' }}
          >
            <BookOpen size={18} />
            {t('blog.viewAll')}
          </motion.a>
        </div>

        {/* Blog Grid */}
        <div
          ref={gridRef}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {blogPosts.map((post, index) => (
            <BlogCard
              key={post.id}
              post={post}
              index={index}
              isVisible={gridVisible}
            />
          ))}
        </div>

        {/* Newsletter CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="neu-raised p-8 md:p-12 text-center relative overflow-hidden">
            {/* Background decoration */}
            <div
              className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-10"
              style={{ background: 'linear-gradient(135deg, var(--color-accent-primary), var(--color-accent-gold))' }}
            />
            <div
              className="absolute -bottom-20 -left-20 w-48 h-48 rounded-full opacity-10"
              style={{ background: 'linear-gradient(135deg, var(--color-accent-gold), var(--color-accent-primary))' }}
            />

            <h3
              className="text-2xl md:text-3xl font-bold mb-4 relative z-10"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                color: 'var(--color-text-primary)'
              }}
            >
              {t('blog.newsletterTitle')}
            </h3>
            <p
              className="max-w-xl mx-auto mb-6 relative z-10"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              {t('blog.newsletterSubtitle')}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto relative z-10">
              <input
                type="email"
                placeholder={t('blog.emailPlaceholder')}
                className="flex-1 neu-inset px-4 py-3 text-sm outline-none"
                style={{ color: 'var(--color-text-primary)', backgroundColor: 'transparent' }}
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="neu-button neu-button-primary px-6 py-3 text-sm font-medium whitespace-nowrap"
              >
                {t('blog.subscribe')}
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Blog;
