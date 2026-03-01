import React from 'react';
import './Navbar.scss';

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar__brand">BrandLogo</div>

      <nav className="navbar__menu" aria-label="Asosiy menyu">
        <a href="#home" className="navbar__link">
          Bosh sahifa
        </a>
        <a href="#catalog" className="navbar__link">
          Katalog
        </a>
        <a href="#about" className="navbar__link">
          Haqimizda
        </a>
        <a href="#contact" className="navbar__link">
          Aloqa
        </a>
      </nav>

      <div className="navbar__actions">
        <label className="navbar__search" aria-label="Qidiruv">
          <input type="text" placeholder="Siz nima qidiryapsiz?" />
          <span className="navbar__search-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" role="img">
              <path d="M10 4a6 6 0 1 1 0 12 6 6 0 0 1 0-12Zm0-2a8 8 0 1 0 4.9 14.3l4.4 4.4 1.4-1.4-4.4-4.4A8 8 0 0 0 10 2Z" />
            </svg>
          </span>
        </label>

        <a href="#call" className="navbar__call-btn">
          <span className="navbar__phone-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" role="img">
              <path d="m19 15.2-3.2-.4a2 2 0 0 0-1.6.6l-2.3 2.3a15.3 15.3 0 0 1-5.6-5.6l2.3-2.3a2 2 0 0 0 .6-1.6L8.8 5a2 2 0 0 0-2-1.8H4.6A1.6 1.6 0 0 0 3 4.8C3 14.2 9.8 21 19.2 21a1.6 1.6 0 0 0 1.6-1.6v-2.2a2 2 0 0 0-1.8-2Z" />
            </svg>
          </span>
          Aloqaga chiqish
        </a>
      </div>
    </header>
  );
};

export default Navbar;
