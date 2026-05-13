import { useState, useEffect } from 'react'
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaStar, FaTelegramPlane, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaPhone } from 'react-icons/fa'

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' })
  const [newsletter, setNewsletter] = useState('')
  const [contactMsg, setContactMsg] = useState(null)
  const [newsletterMsg, setNewsletterMsg] = useState(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleContactSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm)
      })
      const data = await res.json()
      if (data.success) {
        setContactMsg({ type: 'success', text: 'Message sent successfully!' })
        setContactForm({ name: '', email: '', message: '' })
      } else {
        setContactMsg({ type: 'error', text: 'Failed to send message' })
      }
    } catch (error) {
      setContactMsg({ type: 'error', text: 'Server error. Try again later.' })
    }
    setTimeout(() => setContactMsg(null), 5000)
  }

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsletter })
      })
      const data = await res.json()
      if (data.success) {
        setNewsletterMsg({ type: 'success', text: 'Subscribed successfully!' })
        setNewsletter('')
      } else {
        setNewsletterMsg({ type: 'error', text: data.message || 'Failed to subscribe' })
      }
    } catch (error) {
      setNewsletterMsg({ type: 'error', text: 'Server error. Try again later.' })
    }
    setTimeout(() => setNewsletterMsg(null), 5000)
  }

  return (
    <div className="app">
      {/* Navbar */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <a href="#" className="logo">
          <span>♦</span> COKE
        </a>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#products">Products</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="bubbles">
          <div className="bubble"></div>
          <div className="bubble"></div>
          <div className="bubble"></div>
          <div className="bubble"></div>
          <div className="bubble"></div>
          <div className="bubble"></div>
        </div>
        <div className="hero-content">
          <div className="hero-text">
            <h1>TASTE THE<br />REFRESHMENT</h1>
            <p>Experience the perfect blend of crisp bubbles and bold flavor that has delighted millions around the world for generations.</p>
            <p className="tagline">"Open a Coke, open happiness"</p>
            <a href="#products" className="btn">Explore Products</a>
          </div>
          <div className="hero-image">
            <div className="bottle-container">
              <div className="bottle">
                <div className="bottle-label">
                  <h2>COKE</h2>
                  <span>Original</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features" id="features">
        <h2 className="section-title">Why Choose Coca-Cola?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">❄</div>
            <h3>Ice Cold Refreshment</h3>
            <p>Perfectly chilled to deliver the ultimate refreshing experience with every sip. Feel the chill!</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🌿</div>
            <h3>100% Natural</h3>
            <p>Made with real ingredients and natural flavors for that authentic taste you love.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Energy Boost</h3>
            <p>Refresh your body and mind with natural caffeine from real ingredients.</p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="products" id="products">
        <h2 className="section-title">Our Products</h2>
        <div className="products-grid">
          <div className="product-card">
            <div className="product-bottle" style={{ background: 'linear-gradient(135deg, #F40009 0%, #A60807 100%)' }}></div>
            <h3>Coca-Cola Classic</h3>
            <p>Original signature taste</p>
            <div className="price">$1.99</div>
          </div>
          <div className="product-card">
            <div className="product-bottle" style={{ background: 'linear-gradient(135deg, #1A1A1A 0%, #444 100%)' }}></div>
            <h3>Coca-Cola Zero</h3>
            <p>Zero sugar, full flavor</p>
            <div className="price">$1.99</div>
          </div>
          <div className="product-card">
            <div className="product-bottle" style={{ background: 'linear-gradient(135deg, #FF6B6B 0%, #F40009 100%)' }}></div>
            <h3>Coca-Cola Cherry</h3>
            <p>Sweet cherry twist</p>
            <div className="price">$2.29</div>
          </div>
          <div className="product-card">
            <div className="product-bottle" style={{ background: 'linear-gradient(135deg, #4ECDC4 0%, #2AB7A9 100%)' }}></div>
            <h3>Coca-Cola Light</h3>
            <p>Light & refreshing</p>
            <div className="price">$1.99</div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="about-content">
          <div className="about-text">
            <h2>Our Story</h2>
            <p>Since 1886, Coca-Cola has been bringing happiness to millions of people around the world. What started as a medicinal tonic in Atlanta has become the most iconic beverage brand in history.</p>
            <p>Today, we continue to innovate and bring new products to our customers while maintaining the classic taste that has made us a household name for over a century.</p>
            <a href="#contact" className="btn">Get In Touch</a>
          </div>
          <div className="about-stats">
            <div className="stat-card">
              <h3>138+</h3>
              <p>Years of History</p>
            </div>
            <div className="stat-card">
              <h3>200+</h3>
              <p>Countries Served</p>
            </div>
            <div className="stat-card">
              <h3>2B+</h3>
              <p>Served Daily</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <div className="contact-container">
          <h2>Contact Us</h2>
          <form className="contact-form" onSubmit={handleContactSubmit}>
            <div className="form-group">
              <input
                type="text"
                placeholder="Your Name"
                value={contactForm.name}
                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                placeholder="Your Email"
                value={contactForm.email}
                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <textarea
                placeholder="Your Message"
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                required
              ></textarea>
            </div>
            <button type="submit" className="btn">Send Message</button>
            {contactMsg && (
              <div className={`form-message ${contactMsg.type}`}>
                {contactMsg.text}
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter">
        <h2>Stay Refreshed!</h2>
        <p>Subscribe to get the latest updates and exclusive offers</p>
        <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
          <input
            type="email"
            placeholder="Enter your email"
            value={newsletter}
            onChange={(e) => setNewsletter(e.target.value)}
            required
          />
          <button type="submit" className="btn">Subscribe</button>
        </form>
        {newsletterMsg && (
          <div className={`form-message ${newsletterMsg.type}`} style={{ marginTop: '20px', color: newsletterMsg.type === 'success' ? '#fff' : '#fff' }}>
            {newsletterMsg.text}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-content">
          <div className="footer-section">
            <h3>Coca-Cola</h3>
            <p>Bringing refreshment to the world since 1886. The classic taste that brings people together.</p>
            <div className="social-links">
              <a href="#"><FaFacebookF /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaYoutube /></a>
            </div>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#features">Features</a>
            <a href="#products">Products</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="footer-section">
            <h3>Contact Info</h3>
            <a href="#"><FaPhone /> +1 800 123 4567</a>
            <a href="#"><FaEnvelope /> hello@cocacola.com</a>
            <a href="#"><FaMapMarkerAlt /> 123 Beverage Street, USA</a>
          </div>
          <div className="footer-section">
            <h3>Follow Us</h3>
            <p>Connect with us on social media for the latest updates and offers.</p>
          </div>
        </div>
        <div className="copyright">
          <p>© 2026 Coca-Cola. All rights reserved. Made with ❤️</p>
        </div>
      </footer>
    </div>
  )
}

export default App