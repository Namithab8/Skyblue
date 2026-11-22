import React, { useState } from 'react';

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section className="page contact-page">
      <header className="page-head">
        <small>LET'S CONNECT</small>
        <h1>Contact Us</h1>
        <p>Tell us about your celebration — we would love to hear from you.</p>
      </header>
      <div className="contact-grid">
        <div className="contact-info">
          <div className="contact-item">
            <h3>Email</h3>
            <a href="mailto:hello@weddingsbydhruva.com">hello@weddingsbydhruva.com</a>
          </div>
          <div className="contact-item">
            <h3>Phone</h3>
            <a href="tel:+910000000000">+91 0000000000</a>
          </div>
          <div className="contact-item">
            <h3>Studio</h3>
            <p>123 Celebration Lane,<br />Mumbai, India</p>
          </div>
          <div className="contact-map-panel">
            <div className="contact-map-frame">
              <iframe
                title="Weddings by Dhruva location map"
                src="https://www.google.com/maps?q=Weddings%20by%20Dhruva%2C%20Bengaluru%2C%20Karnataka&z=17&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                className="contact-map-overlay"
                href="https://maps.app.goo.gl/Hr8kT1pZGJEdSYMF9"
                target="_blank"
                rel="noreferrer"
                aria-label="Open Weddings by Dhruva location in Google Maps"
              ></a>
            </div>
            <p className="contact-map-address">Weddings by Dhruva, Bengaluru, Karnataka, India</p>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          {sent ? (
            <p className="form-success">Thank you — your enquiry has been received. We will be in touch soon.</p>
          ) : (
            <>
              <label>Name<input type="text" name="name" required placeholder="Your full name" /></label>
              <label>Email<input type="email" name="email" required placeholder="you@example.com" /></label>
              <label>Phone<input type="tel" name="phone" placeholder="+91 ..." /></label>
              <label>Message<textarea name="message" rows="5" required placeholder="Tell us about your celebration" /></label>
              <button type="submit" className="submit-btn">Send Enquiry</button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
