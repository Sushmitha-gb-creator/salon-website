import "./App.css";

function App() {
  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="logo">SHINE LOOK</div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </div>

        <a
          className="nav-button"
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noreferrer"
        >
          Book Appointment
        </a>
      </nav>

      {/* Hero */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <p className="small-title">SHINE LOOK UNISEX SALON</p>

          <h1>
            Look Good.
            <br />
            Feel Amazing.
          </h1>

          <p className="hero-text">
            Professional hair, beauty and styling services designed to help you
            look your best for every occasion.
          </p>

          <div className="hero-buttons">
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noreferrer"
              className="primary-button"
            >
              Book Appointment
            </a>

            <a href="#services" className="secondary-button">
              Explore Services
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1000&q=80"
            alt="Professional salon interior"
          />
        </div>
      </section>

      {/* Services */}
      <section className="services-section" id="services">
        <div className="section-heading">
          <p className="small-title">WHAT WE OFFER</p>
          <h2>Our Services</h2>
          <p>Everything you need for your perfect look, all in one place.</p>
        </div>

        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">✂</div>
            <h3>Hair Styling</h3>
            <p>Haircuts, styling, blow-dry and professional hair treatments.</p>
            <span>From ₹399</span>
          </div>

          <div className="service-card">
            <div className="service-icon">✦</div>
            <h3>Hair Spa</h3>
            <p>
              Relaxing and nourishing treatments for healthy, beautiful hair.
            </p>
            <span>From ₹699</span>
          </div>

          <div className="service-card">
            <div className="service-icon">♡</div>
            <h3>Facial & Skin</h3>
            <p>Refreshing facials and skincare treatments for glowing skin.</p>
            <span>From ₹599</span>
          </div>

          <div className="service-card">
            <div className="service-icon">✿</div>
            <h3>Bridal Beauty</h3>
            <p>Complete bridal makeup and styling for your special day.</p>
            <span>From ₹2,999</span>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="about-section" id="about">
        <div className="about-image">
          <div className="about-placeholder">SHINE LOOK</div>
        </div>

        <div className="about-content">
          <p className="small-title">ABOUT US</p>
          <h2>Where beauty meets confidence.</h2>

          <p>
            At SHINE LOOK, we believe everyone deserves to feel confident and
            beautiful. Our experienced stylists combine modern techniques with
            personalized care to create a look that's uniquely yours.
          </p>

          <p>
            Whether you need a quick haircut, a relaxing spa treatment or
            complete bridal styling, our team is here to help.
          </p>

          <a href="#contact" className="primary-button">
            Visit Us
          </a>
        </div>
      </section>

      {/* Gallery */}
      <section className="gallery-section" id="gallery">
        <div className="section-heading">
          <p className="small-title">OUR WORK</p>
          <h2>Beauty Gallery</h2>
        </div>

        <div className="gallery-grid">
          <div className="gallery-item">
            <img
              src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=800&q=80"
              alt="Hair styling"
            />
            <span>Hair Styling</span>
          </div>

          <div className="gallery-item">
            <img
              src="https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=800&q=80"
              alt="Beauty makeup"
            />
            <span>Makeup</span>
          </div>

          <div className="gallery-item">
            <img
              src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80"
              alt="Hair salon"
            />
            <span>Hair Care</span>
          </div>

          <div className="gallery-item">
            <img
              src="https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=80"
              alt="Salon beauty treatment"
            />
            <span>Beauty Care</span>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="reviews-section">
        <div className="section-heading">
          <p className="small-title">CLIENT LOVE</p>
          <h2>What Our Clients Say</h2>
        </div>

        <div className="reviews-grid">
          <div className="review-card">
            <div className="stars">★★★★★</div>
            <p>
              "Amazing service and very friendly staff. I absolutely loved my
              haircut!"
            </p>
            <strong>— Priya</strong>
          </div>

          <div className="review-card">
            <div className="stars">★★★★★</div>
            <p>
              "The best salon experience I've had. The staff really understood
              what I wanted."
            </p>
            <strong>— Ananya</strong>
          </div>

          <div className="review-card">
            <div className="stars">★★★★★</div>
            <p>
              "Beautiful salon, professional service and great results. Highly
              recommended!"
            </p>
            <strong>— Rahul</strong>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="contact-section" id="contact">
        <div>
          <p className="small-title">READY FOR YOUR NEW LOOK?</p>
          <h2>Let's make you feel amazing.</h2>
          <p>Book your appointment today.</p>
        </div>

        <div className="contact-details">
          <p>📞 +91 98765 43210</p>
          <p>📍 Bangalore, Karnataka</p>
          <p>🕐 Mon – Sun: 9:00 AM – 8:00 PM</p>

          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noreferrer"
            className="primary-button"
          >
            WhatsApp Us
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="logo">SHINE LOOK</div>
        <p>© 2026 Shine Look. All rights reserved.</p>
      </footer>

      {/* Floating WhatsApp */}
      <a
        className="whatsapp"
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
      >
        ☎
      </a>
    </div>
  );
}

export default App;
