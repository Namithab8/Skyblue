import React, { useEffect, useRef } from 'react';

export default function WeddingCompany() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('wc-open');
          io.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="wedding-company" id="about-us" ref={ref}>
      <div className="wc-doors" aria-hidden="true">
        <div className="wc-door wc-door-l">
          <span className="wc-door-text">About</span>
          <svg className="wc-door-wave" viewBox="0 0 200 12" fill="none" preserveAspectRatio="none">
            <path d="M0 6 C16 1 33 1 50 6 C67 11 83 11 100 6 C117 1 133 1 150 6 C167 11 183 11 200 6" stroke="#D9AC48" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M0 6 C16 1 33 1 50 6 C67 11 83 11 100 6 C117 1 133 1 150 6 C167 11 183 11 200 6" stroke="#D9AC48" strokeWidth="1.4" strokeLinecap="round" transform="translate(0 3.5)" opacity=".4" />
          </svg>
        </div>
        <div className="wc-door wc-door-r">
          <span className="wc-door-text">Us</span>
          <svg className="wc-door-wave" viewBox="0 0 200 12" fill="none" preserveAspectRatio="none">
            <path d="M0 6 C16 1 33 1 50 6 C67 11 83 11 100 6 C117 1 133 1 150 6 C167 11 183 11 200 6" stroke="#D9AC48" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M0 6 C16 1 33 1 50 6 C67 11 83 11 100 6 C117 1 133 1 150 6 C167 11 183 11 200 6" stroke="#D9AC48" strokeWidth="1.4" strokeLinecap="round" transform="translate(0 3.5)" opacity=".4" />
          </svg>
        </div>
      </div>
      <div className="wc-grid">
        <div className="wc-text">
          <h2>Weddings by Dhruva</h2>
          <p>
            Weddings by Dhruva was conceived out of a desire to inspire
            people to live out their fantasy by creating dream weddings.
            Vandana Mohan launched Backstage Productions Pvt. Ltd. in 1989 &amp;
            for over three decades, Vandana Mohan has been at the forefront of
            experience design in India, redefining the way celebrations are
            imagined and executed.
          </p>
          <p>
            Our philosophy is simple — to create weddings that are not just
            beautiful, but deeply personal, meaningful, and unforgettable.
          </p>
        </div>
        <div className="wc-image">
          <img src="/oo.png" alt="Wedding design interior" draggable="false" />
        </div>
      </div>
    </section>
  );
}
