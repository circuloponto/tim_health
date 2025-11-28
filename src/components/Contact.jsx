import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const Contact = () => {
  const [headerRef, headerVisible] = useScrollReveal();
  const [formRef, formVisible] = useScrollReveal();
  const [infoRef, infoVisible] = useScrollReveal();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    reason: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Office Location',
      primary: '635 Madison Avenue, Suite 1400',
      secondary: 'New York, NY 10022',
    },
    {
      icon: Phone,
      title: 'Phone',
      primary: '(212) 555-0123',
      secondary: 'Emergency: (212) 555-0199',
    },
    {
      icon: Mail,
      title: 'Email',
      primary: 'appointments@drtimhealth.com',
      secondary: 'info@drtimhealth.com',
    },
    {
      icon: Clock,
      title: 'Office Hours',
      primary: 'Monday - Friday: 9AM - 5PM',
      secondary: 'Saturday: By Appointment',
    },
  ];

  return (
    <section id="contact" className="py-24" style={{ backgroundColor: 'var(--color-neu-surface)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div 
          ref={headerRef}
          className={`text-center mb-16 transition-all duration-700 ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="neu-flat inline-block px-4 py-2 mb-4">
            <span className="text-sm font-medium uppercase tracking-wider" style={{ color: 'var(--color-accent-primary)' }}>
              Get In Touch
            </span>
          </div>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
            style={{ 
              fontFamily: "'Playfair Display', Georgia, serif",
              color: 'var(--color-text-primary)'
            }}
          >
            Schedule Your <span className="text-gradient">Consultation</span>
          </h2>
          <p className="max-w-3xl mx-auto text-lg" style={{ color: 'var(--color-text-secondary)' }}>
            Take the first step towards expert neurosurgical care. Our team is ready to assist 
            you with scheduling and any questions you may have.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div 
            ref={formRef}
            className={`neu-raised p-8 md:p-10 transition-all duration-700 ${formVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
          >
            <h3
              className="text-xl font-semibold mb-6"
              style={{ color: 'var(--color-text-primary)' }}
            >
              Request an Appointment
            </h3>

            {isSubmitted ? (
              <div className="neu-inset p-8 text-center">
                <CheckCircle size={48} className="mx-auto mb-4" style={{ color: 'var(--color-accent-primary)' }} />
                <h4 className="text-lg font-semibold mb-2" style={{ color: 'var(--color-text-primary)' }}>
                  Request Received
                </h4>
                <p style={{ color: 'var(--color-text-secondary)' }}>
                  We'll contact you within 24 hours to confirm your appointment.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text-secondary)' }}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full neu-inset px-4 py-3 text-sm outline-none"
                      style={{ color: 'var(--color-text-primary)', backgroundColor: 'transparent' }}
                      placeholder="John Smith"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text-secondary)' }}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full neu-inset px-4 py-3 text-sm outline-none"
                      style={{ color: 'var(--color-text-primary)', backgroundColor: 'transparent' }}
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text-secondary)' }}>
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full neu-inset px-4 py-3 text-sm outline-none"
                      style={{ color: 'var(--color-text-primary)', backgroundColor: 'transparent' }}
                      placeholder="(212) 555-0000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text-secondary)' }}>
                      Reason for Visit
                    </label>
                    <select
                      name="reason"
                      value={formData.reason}
                      onChange={handleChange}
                      className="w-full neu-inset px-4 py-3 text-sm outline-none cursor-pointer"
                      style={{ color: 'var(--color-text-primary)', backgroundColor: 'var(--color-neu-bg)' }}
                    >
                      <option value="">Select a reason</option>
                      <option value="consultation">Initial Consultation</option>
                      <option value="second-opinion">Second Opinion</option>
                      <option value="follow-up">Follow-up Visit</option>
                      <option value="surgery">Surgery Discussion</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text-secondary)' }}>
                    Additional Information
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full neu-inset px-4 py-3 text-sm outline-none resize-none"
                    style={{ color: 'var(--color-text-primary)', backgroundColor: 'transparent' }}
                    placeholder="Please describe your condition or any relevant medical history..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full neu-button neu-button-primary py-4 text-base font-medium flex items-center justify-center gap-2"
                >
                  <Send size={18} />
                  Submit Request
                </button>

                <p className="text-xs text-center" style={{ color: 'var(--color-text-muted)' }}>
                  By submitting this form, you agree to our privacy policy. 
                  Your information is secure and will never be shared.
                </p>
              </form>
            )}
          </div>

          {/* Contact Information */}
          <div 
            ref={infoRef}
            className={`space-y-6 transition-all duration-700 ${infoVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
          >
            {contactInfo.map((info, index) => (
              <div 
                key={info.title} 
                className="neu-raised p-6 flex items-start gap-5 transition-all duration-500"
                style={{ transitionDelay: infoVisible ? `${index * 100}ms` : '0ms' }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: 'linear-gradient(145deg, var(--color-accent-primary), var(--color-accent-secondary))',
                    boxShadow: '4px 4px 8px var(--color-neu-dark), -4px -4px 8px var(--color-neu-light)',
                  }}
                >
                  <info.icon size={24} className="text-white" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1" style={{ color: 'var(--color-text-primary)' }}>
                    {info.title}
                  </h4>
                  <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                    {info.primary}
                  </p>
                  <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                    {info.secondary}
                  </p>
                </div>
              </div>
            ))}

            {/* Map Placeholder */}
            <div className="neu-raised p-3">
              <div
                className="w-full h-64 rounded-2xl overflow-hidden relative"
                style={{ backgroundColor: 'var(--color-neu-surface)' }}
              >
                <img
                  src="https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800&h=400&fit=crop"
                  alt="Manhattan, New York City skyline"
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="neu-raised px-4 py-2 text-sm font-medium" style={{ color: 'var(--color-accent-primary)' }}>
                    635 Madison Avenue, NYC
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
