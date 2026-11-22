import React from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';

const NAV = [
  ['HOME', '/'],
  ['OUR TEAM', '/team'],
  ['OUR SERVICES', '/services'],
  ['GALLERY', '/gallery'],
  ['MEDIA', '/media'],
  ['CONTACT US', '/contact'],
];

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  function scrollToContact(e) {
    e.preventDefault();
    const scroll = () => {
      document.getElementById('contact-us')?.scrollIntoView({ behavior: 'smooth' });
    };
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(scroll, 400);
    } else {
      scroll();
    }
  }

  return (
    <header className="header">
      <button
        className="brand"
        onClick={() => { window.location.href = '/'; }}
        aria-label="Dhruva home"
      >
        <img src="/image.png" alt="Weddings by Dhruva" />
      </button>
      <nav className="nav-list">
        {NAV.map(([name, to]) =>
          to === '/contact' ? (
            <a
              key={to}
              href="#contact-us"
              className="nav"
              onClick={scrollToContact}
            >
              {name}
            </a>
          ) : (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => (isActive ? 'nav active' : 'nav')}
            >
              {name}
            </NavLink>
          )
        )}
      </nav>
    </header>
  );
}
