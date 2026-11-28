import React, { useState } from 'react';

export default function ContactSection() {
  const [sent, setSent] = useState(false);
//appu
  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section className="contact-hero" id="contact-us">
      <div className="contact-hero-inner">
        <div className="contact-panel">
          <div className="contact-panel-head">
            <small>LET'S TALK</small>
            <h2>Contact Us</h2>
          </div>
          <div className="contact-panel-body">
            <form className="contact-panel-form" onSubmit={handleSubmit}>
              {sent ? (
                <p className="form-success">Thank you — your enquiry has been received. We will be in touch soon.</p>
              ) : (
                <>
                  <label>
                    Your E-mail
                    <input type="email" name="email" required placeholder="you@example.com" />
                  </label>
                  <label>
                    Message subject
                    <input type="text" name="subject" required placeholder="Enquiry subject" />
                  </label>
                  <label>
                    Message
                    <textarea name="message" rows="6" required placeholder="Tell us about your celebration" />
                  </label>
                  <button type="submit" className="send-mail-btn">Send Mail</button>
                </>
              )}
            </form>
            <div className="contact-panel-details">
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
          </div>
        </div>
        <div className="contact-visual">
          <img src="/Serene Desk Listening Moment.png" alt="Serene desk listening moment" draggable="false" />
        </div>
      </div>
    </section>
  );
}
