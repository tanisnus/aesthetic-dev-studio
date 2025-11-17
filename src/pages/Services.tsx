import '../App.css'

function Services() {
  const services = [
    {
      id: 1,
      title: 'Web Development',
      description: 'Custom website development using modern technologies like React, ensuring fast, responsive, and scalable solutions.',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
          <line x1="8" y1="21" x2="16" y2="21"/>
          <line x1="12" y1="17" x2="12" y2="21"/>
        </svg>
      ),
      features: [
        'Responsive Design',
        'Modern React Framework',
        'SEO Optimization',
        'Fast Loading Times',
        'Cross-Browser Compatibility'
      ]
    },
    {
      id: 2,
      title: 'Website Design',
      description: 'Beautiful, user-friendly designs that reflect your brand and engage your audience.',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
          <circle cx="8.5" cy="8.5" r="1.5"/>
          <polyline points="21 15 16 10 5 21"/>
        </svg>
      ),
      features: [
        'Custom UI/UX Design',
        'Brand Identity',
        'User Experience Optimization',
        'Mobile-First Approach',
        'Accessibility Standards'
      ]
    },
    {
      id: 3,
      title: 'Portfolio Websites',
      description: 'Showcase your work with stunning portfolio websites that highlight your talents and achievements.',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="7" height="7"/>
          <rect x="14" y="3" width="7" height="7"/>
          <rect x="14" y="14" width="7" height="7"/>
          <rect x="3" y="14" width="7" height="7"/>
        </svg>
      ),
      features: [
        'Portfolio Showcase',
        'Image Galleries',
        'Project Case Studies',
        'Contact Integration',
        'Social Media Links'
      ]
    },
    {
      id: 4,
      title: 'Business Websites',
      description: 'Professional websites for small businesses that help you establish credibility and attract customers.',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          <polyline points="9 22 9 12 15 12 15 22"/>
        </svg>
      ),
      features: [
        'Business Information Pages',
        'Service Listings',
        'Contact Forms',
        'Google Maps Integration',
        'Social Media Integration'
      ]
    }
  ]

  return (
    <section className="services-section">
      <div className="container">
        <h2 className="section-title">Services</h2>
        <p className="section-subtitle">What we offer</p>
        
        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, index) => (
                  <li key={index} className="service-feature">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services

