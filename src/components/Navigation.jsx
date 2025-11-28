import { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import Logo from './Logo';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Credentials', href: '#credentials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-3' : 'py-5'
      }`}
      style={{
        backgroundColor: isScrolled 
          ? `rgba(${isDark ? '26, 31, 36' : '232, 238, 243'}, 0.95)` 
          : 'transparent',
        backdropFilter: isScrolled ? 'blur(10px)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Logo size={40} />

          {/* Desktop Navigation - Changed from md to xl breakpoint */}
          <div className="hidden xl:flex items-center gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="neu-button px-5 py-2.5 text-sm font-medium transition-all duration-200 hover:scale-[1.02]"
                style={{ 
                  color: 'var(--color-text-secondary)',
                  background: isScrolled ? 'var(--color-neu-bg)' : `rgba(${isDark ? '26, 31, 36' : '232, 238, 243'}, 0.8)`
                }}
              >
                {link.name}
              </a>
            ))}
            
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="neu-button p-3 ml-1"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={18} style={{ color: 'var(--color-accent-gold)' }} /> : <Moon size={18} style={{ color: 'var(--color-accent-primary)' }} />}
            </button>
            
            <a
              href="#contact"
              className="neu-button neu-button-primary px-6 py-2.5 text-sm font-medium ml-2"
            >
              Book Consultation
            </a>
          </div>

          {/* Mobile Menu Button - Now shows earlier (xl breakpoint) */}
          <div className="xl:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="neu-button p-3"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={18} style={{ color: 'var(--color-accent-gold)' }} /> : <Moon size={18} style={{ color: 'var(--color-accent-primary)' }} />}
            </button>
            <button
              className="neu-button p-3"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={20} style={{ color: 'var(--color-text-primary)' }} /> : <Menu size={20} style={{ color: 'var(--color-text-primary)' }} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div 
          className={`xl:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen ? 'max-h-[500px] opacity-100 mt-4' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="neu-raised p-4">
            <div className="flex flex-col gap-2">
              {navLinks.map((link, index) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="neu-button px-5 py-3 text-sm font-medium text-center transition-all duration-300"
                  style={{ 
                    color: 'var(--color-text-secondary)',
                    transitionDelay: isMobileMenuOpen ? `${index * 50}ms` : '0ms'
                  }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                className="neu-button neu-button-primary px-6 py-3 text-sm font-medium text-center mt-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Book Consultation
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
