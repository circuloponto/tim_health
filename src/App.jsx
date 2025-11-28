import { ThemeProvider } from './context/ThemeContext'
import { LanguageProvider, useLanguage } from './context/LanguageContext'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import BrainModel from './components/BrainModel'
import About from './components/About'
import StatsCounter from './components/StatsCounter'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import Credentials from './components/Credentials'
import Blog from './components/Blog'
import FAQ from './components/FAQ'
import Press from './components/Press'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'
import BackToTop from './components/BackToTop'
import NoiseTexture from './components/NoiseTexture'
import GradientMesh from './components/GradientMesh'


function AppContent() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen transition-colors duration-300 relative" style={{ backgroundColor: 'var(--color-neu-bg)' }}>
      {/* Premium Effects */}
      <NoiseTexture opacity={0.02} />
      <CustomCursor />
      <ScrollProgress />

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main>
        {/* Hero with 3D Brain */}
        <Hero />

        {/* Interactive 3D Brain Section */}
        <section className="py-16 relative overflow-hidden" style={{ backgroundColor: 'var(--color-neu-surface)' }}>
          <GradientMesh />
          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
            <div className="text-center mb-8">
              <h2
                className="text-2xl md:text-3xl font-bold kinetic-text"
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  color: 'var(--color-text-primary)'
                }}
              >
                {t('explore.title')} <span className="text-gradient">{t('explore.titleHighlight')}</span>
              </h2>
              <p className="text-sm mt-2" style={{ color: 'var(--color-text-muted)' }}>
                {t('explore.subtitle')}
              </p>
            </div>
            <BrainModel />
          </div>
        </section>

        {/* Stats Counter */}
        <StatsCounter />

        {/* About */}
        <About />

        {/* Services */}
        <Services />

        {/* Testimonials */}
        <Testimonials />

        {/* Credentials */}
        <Credentials />

        {/* Press & Awards */}
        <Press />

        {/* Blog */}
        <Blog />

        {/* FAQ */}
        <FAQ />

        {/* Contact */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Back to Top */}
      <BackToTop />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  )
}

export default App
