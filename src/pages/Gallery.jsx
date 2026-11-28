import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import ballroomImg from '../pic/Grand ballroom reception/WhatsApp Image 2026-11-24 at 4.25.07 PM.jpeg';
import gardenImg from '../pic/2.Garden Ceremony Aisle/02_Garden_Ceremony_Aisle.jpg';
import candleImg from '../pic/3.Candlelit Dinner Tablescape/03_Candlelit_Dinner_Tablescape.jpg';
import bridalImg from '../pic/4.Bridal Portrait/04_Bridal_Portrait_Soft_Light.jpg';
import floralImg from '../pic/5.Floral Installation Arch/05_Floral_Installation_Arch.jpg';
import beachImg from '../pic/6.Destination Beach Vows/06_Destination_Beach_Vows.jpg';
import mehndiImg from '../pic/7.Mehndi Celebration Decor/07_Mehndi_Celebration_Decor.jpg';
import sangeetImg from '../pic/8.Sangeet Stage Design/08_Sangeet_Stage_Design.jpg';
import dinnerImg from '../pic/9.Luxury Welcome Dinner/09_Luxury_Welcome_Dinner.jpg';
import sparklerImg from '../pic/10.Sparkler exit at dusk/10_Sparkler_Exit_at_Dusk.png';

const PHOTOS = [
  { label: 'Grand ballroom reception', img: ballroomImg },
  { label: 'Garden ceremony aisle', img: gardenImg },
  { label: 'Candlelit dinner tablescape', img: candleImg },
  { label: 'Bridal portrait in soft light', img: bridalImg },
  { label: 'Floral installation arch', img: floralImg },
  { label: 'Destination beach vows', img: beachImg },
  { label: 'Mehndi celebration decor', img: mehndiImg },
  { label: 'Sangeet stage design', img: sangeetImg },
  { label: 'Luxury welcome dinner', img: dinnerImg },
  { label: 'Sparkler exit at dusk', img: sparklerImg },
];

export default function Gallery() {
  const location = useLocation();
  const [active, setActive] = useState(-1);
  const current = active >= 0 ? PHOTOS[active] : null;

  useEffect(() => {
    document.body.style.overflow = active >= 0 ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [active]);

  useEffect(() => {
    if (!location.hash) return;
    const el = document.getElementById(location.hash.slice(1));
    if (!el) return;
    setTimeout(() => {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('gallery-card--focus');
      setTimeout(() => el.classList.remove('gallery-card--focus'), 2200);
    }, 150);
  }, [location.hash]);

  return (
    <section className="page">
      <header className="page-head">
        <small>A FEW MOMENTS</small>
        <h1>Gallery</h1>
        <p>Fragments of celebrations we have designed and loved.</p>
      </header>
      <div className="gallery-grid">
        {PHOTOS.map(({ label, img }, i) => (
          <figure
            className="gallery-item"
            key={label}
            id={label.toLowerCase().replace(/\s+/g, '-')}
          >
            <div className={`gallery-card g${i % 3}`}>
              <button
                type="button"
                className="gallery-open"
                onClick={() => setActive(i)}
                aria-label={`View ${label}`}
              >
                <img src={img} alt={label} draggable="false" />
              </button>
            </div>
            <figcaption>{label}</figcaption>
          </figure>
        ))}
      </div>

      {current && createPortal(
        <div className="gallery-modal" role="dialog" aria-modal="true" onClick={() => setActive(-1)}>
          <div className="gallery-modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="service-modal-close"
              onClick={() => setActive(-1)}
              aria-label="Close"
            >
              ×
            </button>
            <h2>{current.label}</h2>
            <div className="gallery-modal-main">
              <img src={current.img} alt={current.label} />
            </div>
            <div className="gallery-modal-grid">
              {PHOTOS.filter((_, i) => i !== active).map(({ label, img }) => (
                <figure className="gallery-modal-item" key={label}>
                  <div className="gallery-card">
                    <img src={img} alt={label} draggable="false" />
                  </div>
                  <figcaption>{label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
