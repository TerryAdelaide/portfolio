import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { FiMenu, FiX } from 'react-icons/fi';
import './Header.css';

const Header = () => {
  const [, setIsMobile] = useState(window.innerWidth < 768);
  const [isOpen, setIsOpen] = useState(false);
  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) {
        setIsOpen(false); // Assure que le menu est fermé sur grand écran
      }
    };

    const handleScroll = () => setScrolling(window.scrollY > 50);

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false); //
  };

  return (
    <header className={`header ${scrolling ? 'scrolled' : ''}`}>
      <nav>
        <div className="logo">
          <Link
            to="presentation-projet"
            smooth={true}
            duration={500}
            offset={-50}
            onClick={closeMenu}
          >
            Terry Adélaïde
          </Link>
        </div>

        {/* Icône du menu burger */}
        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? <FiX /> : <FiMenu />}
        </div>

        {/* Menu responsive */}
        <div className={`nav-links ${isOpen ? 'open' : ''}`}>
          <ul>
            <li>
              <Link
                to="presentation-projet"
                smooth={true}
                duration={500}
                offset={-50}
                onClick={closeMenu}
              >
                Présentation
              </Link>
            </li>
            <li>
              <Link
                to="realisations-projet"
                smooth={true}
                duration={500}
                offset={50}
                onClick={closeMenu}
              >
                Réalisations
              </Link>
            </li>
            <li>
              <a href="./cv/CV_Terry_ADELAIDE.pdf" download onClick={closeMenu}>
                Mon CV
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;
