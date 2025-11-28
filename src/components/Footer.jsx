import { Linkedin, Twitter, Mail } from 'lucide-react';
import Logo from './Logo';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  const quickLinks = [
    { nameKey: 'nav.about', href: '#about' },
    { nameKey: 'nav.services', href: '#services' },
    { nameKey: 'nav.credentials', href: '#credentials' },
    { nameKey: 'nav.contact', href: '#contact' },
  ];

  const servicesKeys = [
    'footer.service1',
    'footer.service2',
    'footer.service3',
    'footer.service4',
  ];

  return (
    <footer className="py-16" style={{ backgroundColor: 'var(--color-neu-bg)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Logo size={36} className="mb-4" />
            <p className="text-sm mt-4 leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
              {t('footer.description')}
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href="#"
                className="neu-button p-3"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} style={{ color: 'var(--color-accent-primary)' }} />
              </a>
              <a
                href="#"
                className="neu-button p-3"
                aria-label="Twitter"
              >
                <Twitter size={18} style={{ color: 'var(--color-accent-primary)' }} />
              </a>
              <a
                href="mailto:info@drtimhealth.com"
                className="neu-button p-3"
                aria-label="Email"
              >
                <Mail size={18} style={{ color: 'var(--color-accent-primary)' }} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4" style={{ color: 'var(--color-text-primary)' }}>
              {t('footer.quickLinks')}
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.nameKey}>
                  <a
                    href={link.href}
                    className="text-sm transition-colors hover:opacity-70"
                    style={{ color: 'var(--color-text-secondary)' }}
                  >
                    {t(link.nameKey)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4" style={{ color: 'var(--color-text-primary)' }}>
              {t('footer.services')}
            </h4>
            <ul className="space-y-3">
              {servicesKeys.map((serviceKey) => (
                <li key={serviceKey}>
                  <span className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                    {t(serviceKey)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4" style={{ color: 'var(--color-text-primary)' }}>
              {t('footer.contact')}
            </h4>
            <div className="space-y-3 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
              <p>635 Madison Avenue, Suite 1400</p>
              <p>New York, NY 10022</p>
              <p>(212) 555-0123</p>
              <p>appointments@drtimhealth.com</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="neu-raised p-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
            © {currentYear} {t('footer.copyright')}
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm transition-colors hover:opacity-70" style={{ color: 'var(--color-text-muted)' }}>
              {t('footer.privacy')}
            </a>
            <a href="#" className="text-sm transition-colors hover:opacity-70" style={{ color: 'var(--color-text-muted)' }}>
              {t('footer.terms')}
            </a>
            <a href="#" className="text-sm transition-colors hover:opacity-70" style={{ color: 'var(--color-text-muted)' }}>
              {t('footer.hipaa')}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
