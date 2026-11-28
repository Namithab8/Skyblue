import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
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

export default function GalleryStudio() {
  const gridRef = useRef(null);

  useEffect(() => {
    const el = gridRef.current;
    const section = el?.closest('.gallery-studio');
    if (!el || !section) return;
    let id = null;
    const start = () => {
      if (id) return;
      const card = el.querySelector('.gs-link');
      const step = card ? card.offsetWidth + 26 : 400;
      const half = el.scrollWidth / 2;
      el.scrollLeft = 0;
      id = setInterval(() => {
        if (el.scrollLeft + step >= half) {
          el.scrollLeft -= half;
        }
        el.scrollBy({ left: step, behavior: 'smooth' });
      }, 2000);
    };
    const stop = () => { clearInterval(id); id = null; };
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) start(); else stop();
    }, { threshold: 0.2 });
    io.observe(section);
    return () => { stop(); io.disconnect(); };
  }, []);

  return (
    <section className="gallery-studio" id="gallery-studio">
      <div className="gs-head">
        <span className="wc2-eyebrow">Gallery Studio</span>
        <h2>A glimpse into our world of celebrations</h2>
      </div>
      <div className="gs-grid" ref={gridRef}>
        {[...PHOTOS, ...PHOTOS].map((item, i) => {
          const label = typeof item === 'string' ? item : item.label;
          const img = typeof item === 'string' ? null : item.img;
          return (
          <Link to={`/gallery#${label.toLowerCase().replace(/\s+/g, '-')}`} key={`${label}-${i}`} className="gs-link" aria-hidden={i >= PHOTOS.length}>
            <figure className={`gallery-card g${i % 3}`}>
              {img && <img className="gs-photo" src={img} alt={label} draggable="false" />}
            </figure>
            <span className="gs-caption">{label}</span>
          </Link>
          );
        })}
      </div>
      <div className="gs-more">
        <Link to="/gallery" className="gs-more-btn">View Full Gallery</Link>
      </div>
    </section>
  );
}
