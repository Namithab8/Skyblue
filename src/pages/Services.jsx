import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

const SERVICES = [
  {
    title: 'Planning & Management',
    items: [
      'Wedding Planning',
      'Venue Selection',
      'Destination Wedding',
      'Vendor Coordination',
      'VIP Management',
    ],
  },
  {
    title: 'Decor & Design',
    items: [
      'Decor',
      'Rental Decor',
      'Styling & Designers',
      'Creatives & Gifting',
    ],
  },
  {
    title: 'Hospitality & Logistics',
    items: [
      'Hospitality',
      'Transport & Logistics',
      'Food & Beverage',
    ],
  },
  {
    title: 'Photography & Entertainment',
    items: [
      'Photography & Films',
      'Entertainment',
      'Artist Management',
      'Light & Sound Production',
    ],
  },
  {
    title: 'Beauty & Celebrations',
    items: [
      'Makeup & Mehendi',
      'Bachelor & Spinster Parties',
    ],
  },
  {
    title: 'Guest Experience & Digital',
    items: [
      'Invites & RSVP',
      'Wedding Websites',
    ],
  },
];

export default function Services() {
  const [active, setActive] = useState(-1);
  const cat = active >= 0 ? SERVICES[active] : null;

  useEffect(() => {
    document.body.style.overflow = active >= 0 ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [active]);

  return (
    <section className="page">
      <header className="page-head">
        <small>WHAT WE DO</small>
        <h1>Our Services</h1>
        <p>Full-service wedding design and planning, tailored to celebrations of every scale.</p>
      </header>
      <div className="service-groups">
        {SERVICES.map((c, i) => (
          <button
            type="button"
            className="service-group-head"
            key={c.title}
            onClick={() => setActive(i)}
          >
            <span className="service-num">0{i + 1}</span>
            <h2>{c.title}</h2>
            <span className="service-toggle" aria-hidden="true">+</span>
          </button>
        ))}
      </div>

      {cat && createPortal(
        <div className="service-modal" role="dialog" aria-modal="true" onClick={() => setActive(-1)}>
          <div className="service-modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="service-modal-close"
              onClick={() => setActive(-1)}
              aria-label="Close"
            >
              ×
            </button>
            <h2>{cat.title}</h2>
            <div className="service-grid">
              {cat.items.map((item) => (
                <article className="service-card" key={item}>
                  <h3>{item}</h3>
                  <span className="service-line" aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
