import React, { useState, useEffect } from 'react';
import { Globe, Menu, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar-container ${isHomePage ? 'home-navbar' : ''} ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-left">
        {/* SVG Airbnb Logo */}
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="logo-wrapper">
            <svg
              viewBox="0 0 32 32"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Airbnb homepage"
              role="img"
              focusable="false"
              className="airbnb-logo-svg"
            >
              <path d="M16 1c2.008 0 3.463.963 4.751 3.269l.533 1.025c1.954 3.83 6.114 12.54 7.1 14.836l.145.353c.667 1.591.91 2.472.91 3.397 0 4.347-3.264 7.72-7.716 7.72a7.655 7.655 0 0 1-5.328-2.217l-.396-.406-.396.406A7.655 7.655 0 0 1 10.304 31C5.852 31 2.588 27.627 2.588 23.28c0-.925.243-1.806.91-3.397l.145-.353c.987-2.297 5.147-11.006 7.1-14.836l.533-1.025C12.537 1.963 13.992 1 16 1zm0 2c-1.239 0-2.053.539-3.042 2.303l-.52 1.001C10.75 9.615 6.643 18.214 5.67 20.479l-.151.368c-.569 1.357-.731 2.02-.731 2.433 0 3.149 2.29 5.52 5.516 5.52a5.626 5.626 0 0 0 4.05-1.782l.374-.383.94-.962.94.962.374.383a5.626 5.626 0 0 0 4.05 1.782c3.226 0 5.516-2.371 5.516-5.52 0-.413-.162-1.076-.731-2.433l-.151-.368c-.973-2.265-5.08-10.864-6.769-14.175l-.52-1.001C18.053 3.539 17.24 3 16 3zm0 10a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
            </svg>
            <span className="logo-text">airbnb</span>
          </div>
        </Link>
      </div>

      <div className="navbar-center">
        <div className="menu-tabs">
          <div className="menu-tab active">
            <div className="tab-icon-wrapper">
              {/* Colored Sketch Homes Icon */}
              <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" className="tab-svg-icon-colored">
                <circle cx="12" cy="30" r="8" fill="#81C784" opacity="0.6" />
                <circle cx="12" cy="30" r="6" fill="#4CAF50" />
                <rect x="11" y="30" width="2" height="8" fill="#8B5A2B" />
                <rect x="18" y="22" width="22" height="16" fill="#ECEFF1" stroke="#222222" stroke-width="1.8" stroke-linejoin="round" />
                <polygon points="15,22 29,10 43,22" fill="#90A4AE" stroke="#222222" stroke-width="1.8" stroke-linejoin="round" />
                <rect x="25" y="29" width="6" height="9" fill="#FFB74D" stroke="#222222" stroke-width="1.8" />
                <rect x="33" y="25" width="4" height="4" fill="#81D4FA" stroke="#222222" stroke-width="1.5" />
              </svg>
            </div>
            <span className="tab-label">Homes</span>
          </div>

          <div className="menu-tab">
            <span className="badge-new">NEW</span>
            <div className="tab-icon-wrapper">
              {/* Colored Sketch Experiences Balloon Icon */}
              <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" className="tab-svg-icon-colored">
                <path d="M24,4 C14.6,4 7,11.6 7,21 C7,27 12,33.5 17,37 L31,37 C36,33.5 41,27 41,21 C41,11.6 33.4,4 24,4 Z" fill="#FF385C" stroke="#222222" stroke-width="1.8" stroke-linejoin="round" />
                <path d="M24,4 C19.5,4 15.5,11.6 15.5,21 C15.5,27.5 18.5,33.5 21,37 L27,37 C29.5,33.5 32.5,27.5 32.5,21 C32.5,11.6 28.5,4 24,4 Z" fill="#FFFFFF" stroke="#222222" stroke-width="1.8" stroke-linejoin="round" />
                <path d="M24,4 C21.5,4 19.5,11.6 19.5,21 C19.5,27.5 22,33.5 23,37 L25,37 C26,33.5 28.5,27.5 28.5,21 C28.5,11.6 26.5,4 24,4 Z" fill="#FFC107" stroke="#222222" stroke-width="1.8" stroke-linejoin="round" />
                <line x1="19" y1="37" x2="21" y2="42" stroke="#222222" stroke-width="1.8" />
                <line x1="29" y1="37" x2="27" y2="42" stroke="#222222" stroke-width="1.8" />
                <rect x="21" y="42" width="6" height="4" rx="1" fill="#A1887F" stroke="#222222" stroke-width="1.8" />
              </svg>
            </div>
            <span className="tab-label">Experiences</span>
          </div>

          <div className="menu-tab">
            <span className="badge-new">NEW</span>
            <div className="tab-icon-wrapper">
              {/* Colored Sketch Services Bell Icon */}
              <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" className="tab-svg-icon-colored">
                <path d="M8,38 L40,38 A2,2 0 0,1 42,40 L42,41 A1,1 0 0,1 41,42 L7,42 A1,1 0 0,1 6,41 L6,40 A2,2 0 0,1 8,38 Z" fill="#37474F" stroke="#222222" stroke-width="1.8" stroke-linejoin="round" />
                <rect x="10" y="35" width="28" height="3" fill="#FFD54F" stroke="#222222" stroke-width="1.8" />
                <path d="M12,35 C12,22 17.3,16 24,16 C30.7,16 36,22 36,35 Z" fill="#CFD8DC" stroke="#222222" stroke-width="1.8" stroke-linejoin="round" />
                <path d="M15,31 C15,24 18,20 21,19" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" />
                <circle cx="24" cy="12" r="3" fill="#FFD54F" stroke="#222222" stroke-width="1.8" />
                <rect x="23" y="14" width="2" height="2" fill="#FFD54F" stroke="#222222" stroke-width="1.8" />
              </svg>
            </div>
            <span className="tab-label">Services</span>
          </div>
        </div>
      </div>

      <div className="navbar-right">
        <a href="#become-a-host" className="become-host-link">
          Become a host
        </a>
        <button className="globe-button" aria-label="Choose language and currency">
          <Globe size={18} />
        </button>
        <button className="profile-menu-button">
          <Menu size={16} className="hamburger-icon" />
          <div className="avatar-wrapper">
            <User size={18} className="avatar-icon" />
          </div>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
