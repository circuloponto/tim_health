import { Award, BookOpen, Building2, GraduationCap } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const Credentials = () => {
  const [headerRef, headerVisible] = useScrollReveal();
  const [contentRef, contentVisible] = useScrollReveal();
  const [pubRef, pubVisible] = useScrollReveal();

  const education = [
    {
      degree: 'Doctor of Medicine (M.D.)',
      institution: 'Harvard Medical School',
      year: '1999',
      honors: 'Magna Cum Laude',
    },
    {
      degree: 'Neurosurgery Residency',
      institution: 'Johns Hopkins Hospital',
      year: '2005',
      honors: 'Chief Resident',
    },
    {
      degree: 'Complex Cranial Surgery Fellowship',
      institution: 'Mayo Clinic',
      year: '2007',
      honors: 'Research Excellence Award',
    },
  ];

  const certifications = [
    'American Board of Neurological Surgery',
    'Fellow, American College of Surgeons (FACS)',
    'Congress of Neurological Surgeons',
    'American Association of Neurological Surgeons',
  ];

  const affiliations = [
    {
      name: 'Manhattan Medical Center',
      role: 'Chief of Neurosurgery',
      logo: Building2,
    },
    {
      name: 'NYU Langone Health',
      role: 'Clinical Professor',
      logo: GraduationCap,
    },
    {
      name: 'Weill Cornell Medicine',
      role: 'Consulting Surgeon',
      logo: Building2,
    },
  ];

  const publications = [
    'Minimally Invasive Approaches to Deep-Seated Brain Tumors - Journal of Neurosurgery, 2022',
    'Outcomes in Awake Craniotomy: A 10-Year Review - Neurosurgical Focus, 2021',
    'Advanced Imaging in Skull Base Surgery - World Neurosurgery, 2020',
  ];

  return (
    <section id="credentials" className="py-24" style={{ backgroundColor: 'var(--color-neu-bg)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div 
          ref={headerRef}
          className={`text-center mb-16 transition-all duration-700 ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="neu-flat inline-block px-4 py-2 mb-4">
            <span className="text-sm font-medium uppercase tracking-wider" style={{ color: 'var(--color-accent-primary)' }}>
              Credentials & Expertise
            </span>
          </div>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
            style={{ 
              fontFamily: "'Playfair Display', Georgia, serif",
              color: 'var(--color-text-primary)'
            }}
          >
            World-Class <span className="text-gradient">Training</span> & Recognition
          </h2>
        </div>

        <div 
          ref={contentRef}
          className={`grid lg:grid-cols-2 gap-12 transition-all duration-700 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          {/* Education Timeline */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="neu-inset p-3 rounded-xl">
                <GraduationCap size={24} style={{ color: 'var(--color-accent-primary)' }} />
              </div>
              <h3 className="text-xl font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                Education & Training
              </h3>
            </div>

            <div className="space-y-6">
              {education.map((item, index) => (
                <div key={item.degree} className="neu-raised p-6 relative">
                  {index < education.length - 1 && (
                    <div
                      className="absolute left-8 top-full w-0.5 h-6"
                      style={{ backgroundColor: 'var(--color-neu-dark)' }}
                    />
                  )}
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                      {item.degree}
                    </h4>
                    <span className="neu-flat px-3 py-1 text-xs font-medium" style={{ color: 'var(--color-accent-primary)' }}>
                      {item.year}
                    </span>
                  </div>
                  <p className="text-sm mb-1" style={{ color: 'var(--color-text-secondary)' }}>
                    {item.institution}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--color-accent-gold)' }}>
                    {item.honors}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications & Affiliations */}
          <div className="space-y-10">
            {/* Certifications */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="neu-inset p-3 rounded-xl">
                  <Award size={24} style={{ color: 'var(--color-accent-primary)' }} />
                </div>
                <h3 className="text-xl font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                  Board Certifications
                </h3>
              </div>

              <div className="neu-raised p-6">
                <ul className="space-y-3">
                  {certifications.map((cert) => (
                    <li key={cert} className="flex items-center gap-3">
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: 'var(--color-accent-primary)' }}
                      />
                      <span className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                        {cert}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Hospital Affiliations */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="neu-inset p-3 rounded-xl">
                  <Building2 size={24} style={{ color: 'var(--color-accent-primary)' }} />
                </div>
                <h3 className="text-xl font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                  Hospital Affiliations
                </h3>
              </div>

              <div className="space-y-4">
                {affiliations.map((affiliation) => (
                  <div key={affiliation.name} className="neu-raised p-5 flex items-center gap-4">
                    <div className="neu-inset p-3 rounded-xl">
                      <affiliation.logo size={20} style={{ color: 'var(--color-accent-primary)' }} />
                    </div>
                    <div>
                      <h4 className="font-medium" style={{ color: 'var(--color-text-primary)' }}>
                        {affiliation.name}
                      </h4>
                      <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                        {affiliation.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Publications */}
        <div 
          ref={pubRef}
          className={`mt-16 transition-all duration-700 ${pubVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="flex items-center gap-3 mb-8 justify-center">
            <div className="neu-inset p-3 rounded-xl">
              <BookOpen size={24} style={{ color: 'var(--color-accent-primary)' }} />
            </div>
            <h3 className="text-xl font-semibold" style={{ color: 'var(--color-text-primary)' }}>
              Selected Publications
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {publications.map((pub, index) => (
              <div 
                key={pub} 
                className="neu-raised p-6 transition-all duration-500"
                style={{ transitionDelay: pubVisible ? `${index * 100}ms` : '0ms' }}
              >
                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                  {pub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Credentials;
