import '../App.css'

function About() {
  return (
    <section className="about-section">
      <div className="container">
        <h2 className="section-title">About</h2>
        <p className="section-subtitle">Who we are as a studio</p>
        
        <div className="about-content">
          <div className="about-text">
            <div className="about-block">
              <h3 className="about-heading">Our Mission</h3>
              <p className="about-description">
                At Aesthetic Dev Studio, our mission is to create beautiful, functional websites 
                that help small businesses and individuals establish a strong online presence. 
                We believe that every business deserves a website that not only looks great but 
                also performs flawlessly across all devices.
              </p>
            </div>

            <div className="about-block">
              <h3 className="about-heading">Who We Are</h3>
              <p className="about-description">
                We are a dedicated team of web developers and designers passionate about crafting 
                digital experiences that make a difference. With expertise in modern web technologies 
                and a keen eye for design, we transform ideas into stunning, responsive websites 
                that engage visitors and drive results.
              </p>
            </div>

            <div className="about-block">
              <h3 className="about-heading">Our Values</h3>
              <div className="values-list">
                <div className="value-item">
                  <div className="value-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                      <path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>
                    </svg>
                  </div>
                  <div>
                    <h4>Quality First</h4>
                    <p>We never compromise on quality. Every project is built with attention to detail and best practices.</p>
                  </div>
                </div>
                <div className="value-item">
                  <div className="value-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                      <circle cx="9" cy="7" r="4"/>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
                    </svg>
                  </div>
                  <div>
                    <h4>Client-Focused</h4>
                    <p>Your success is our success. We work closely with you to understand your needs and deliver solutions that exceed expectations.</p>
                  </div>
                </div>
                <div className="value-item">
                  <div className="value-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                    </svg>
                  </div>
                  <div>
                    <h4>Innovation</h4>
                    <p>We stay ahead of the curve with the latest technologies and design trends to keep your website modern and competitive.</p>
                  </div>
                </div>
                <div className="value-item">
                  <div className="value-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                  <div>
                    <h4>Transparency</h4>
                    <p>Clear communication and honest feedback throughout the entire process. No surprises, just results.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

