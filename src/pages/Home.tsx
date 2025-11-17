import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import '../App.css'
import blissImage from '../../images/Sample-BlissBodyAndSpa.png'
import lindaImage from '../../images/Sample-LindaLues.png'

// Screenshots data with actual images
const screenshots = [
  {
    id: 1,
    title: 'Bliss Beauty Spa',
    image: blissImage,
  },
  {
    id: 2,
    title: 'Linda Lue\'s Massage',
    image: lindaImage,
  },
]

function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  // Auto-slide functionality
  useEffect(() => {
    if (isPaused) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % screenshots.length)
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(interval)
  }, [isPaused])

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % screenshots.length)
  }

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + screenshots.length) % screenshots.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  return (
    <main className="hero">
      <div className="container">
        <div className="hero-content">
          <h1 className="headline">
            We Build Beautiful & Functional Websites
          </h1>
          
          <p className="subheadline">
            Aesthetic Dev Studio creates responsive React websites that look great and perform even better.
          </p>
          
          <p className="description">
            Modern Web Design & Development for Small Businesses and Portfolio websites for individuals
          </p>

          <div className="cta-buttons">
            <Link to="/contact" className="btn btn-primary">
              Contact Us
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              Get a Free Quote
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div 
            className="carousel-container"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="carousel-wrapper">
              <div 
                className="carousel-track"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {screenshots.map((screenshot) => (
                  <div key={screenshot.id} className="carousel-slide">
                    <div className="website-screenshot">
                      <div className="screenshot-placeholder">
                        <div className="screenshot-content">
                          <div className="browser-bar">
                            <div className="browser-dots">
                              <span></span>
                              <span></span>
                              <span></span>
                            </div>
                          </div>
                          <div className="screenshot-body">
                            <img 
                              src={screenshot.image} 
                              alt={screenshot.title}
                              className="screenshot-image"
                            />
                          </div>
                        </div>
                        <p className="placeholder-text">{screenshot.title}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Arrows */}
            <button 
              className="carousel-arrow carousel-arrow-left"
              onClick={goToPrevious}
              aria-label="Previous slide"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6"/>
              </svg>
            </button>
            <button 
              className="carousel-arrow carousel-arrow-right"
              onClick={goToNext}
              aria-label="Next slide"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6"/>
              </svg>
            </button>

            {/* Dots Indicator */}
            <div className="carousel-dots">
              {screenshots.map((_, index) => (
                <button
                  key={index}
                  className={`carousel-dot ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Home

