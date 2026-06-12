import React, { useState, useEffect, useRef } from 'react';
import { Globe, Menu, User, X, Search } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthModal from './AuthModal';
import SearchBar from './SearchBar';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const isHomePage = location.pathname === '/';

  // Interactive UI states
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isLangModalOpen, setIsLangModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('airbnb_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [activeTab, setActiveTab] = useState('lang'); // 'lang' or 'currency'
  const [selectedLanguage, setSelectedLanguage] = useState('English (India)');
  const [selectedCurrency, setSelectedCurrency] = useState('Indian rupee (INR - ₹)');
  const [translationEnabled, setTranslationEnabled] = useState(true);

  const userMenuRef = useRef(null);
  const profileButtonRef = useRef(null);

  // Close menus on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        userMenuRef.current && 
        !userMenuRef.current.contains(event.target) &&
        profileButtonRef.current &&
        !profileButtonRef.current.contains(event.target)
      ) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
        setIsSearchExpanded(false); // Close dropdown when scrolled back to top
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleGlobeClick = () => {
    setIsLangModalOpen(true);
    setActiveTab('lang');
  };

  const suggestedLanguages = [
    { native: 'English', country: 'United States' },
    { native: 'English', country: 'United Kingdom' },
    { native: 'हिन्दी', country: 'भारत' },
    { native: 'ಕನ್ನಡ', country: 'ಭಾರತ' },
    { native: 'मರಾಠಿ', country: 'ಭಾರತ' }
  ];

  const languagesList = [
    { native: 'English', country: 'India' },
    { native: 'Azərbaycan dili', country: 'Azərbaycan' },
    { native: 'Bahasa Indonesia', country: 'Indonesia' },
    { native: 'Bosanski', country: 'Bosna i Hercegovina' },
    { native: 'Català', country: 'Espanya' },
    { native: 'Čeština', country: 'Česká republika' },
    { native: 'Crnogorski', country: 'Crna Gora' },
    { native: 'Dansk', country: 'Danmark' },
    { native: 'Deutsch', country: 'Deutschland' },
    { native: 'Deutsch', country: 'Österreich' },
    { native: 'Eesti', country: 'Eesti' },
    { native: 'English', country: 'Australia' },
    { native: 'English', country: 'Canada' },
    { native: 'English', country: 'Ireland' },
    { native: 'English', country: 'New Zealand' },
    { native: 'English', country: 'Singapore' },
    { native: 'Español', country: 'España' },
    { native: 'Español', country: 'México' },
    { native: 'Français', country: 'France' },
    { native: 'Italiano', country: 'Italia' }
  ];

  const currenciesList = [
    { name: 'Indian rupee', code: 'INR', symbol: '₹' },
    { name: 'Australian dollar', code: 'AUD', symbol: '$' },
    { name: 'Brazilian real', code: 'BRL', symbol: 'R$' },
    { name: 'Bulgarian lev', code: 'BGN', symbol: 'лв.' },
    { name: 'Canadian dollar', code: 'CAD', symbol: '$' },
    { name: 'Chilean peso', code: 'CLP', symbol: '$' },
    { name: 'Chinese yuan', code: 'CNY', symbol: '￥' },
    { name: 'Colombian peso', code: 'COP', symbol: '$' },
    { name: 'Costa Rican colón', code: 'CRC', symbol: '₡' },
    { name: 'Czech koruna', code: 'CZK', symbol: 'Kč' },
    { name: 'Danish krone', code: 'DKK', symbol: 'kr' },
    { name: 'Egyptian pound', code: 'EGP', symbol: 'ج.م' },
    { name: 'Emirati dirham', code: 'AED', symbol: 'د.إ' },
    { name: 'Euro', code: 'EUR', symbol: '€' },
    { name: 'Ghanaian cedi', code: 'GHS', symbol: 'GH₵' },
    { name: 'Hong Kong dollar', code: 'HKD', symbol: '$' },
    { name: 'Hungarian forint', code: 'HUF', symbol: 'Ft' },
    { name: 'Indonesian rupiah', code: 'IDR', symbol: 'Rp' },
    { name: 'Israeli new shekel', code: 'ILS', symbol: '₪' },
    { name: 'Japanese yen', code: 'JPY', symbol: '￥' },
    { name: 'Kazakhstani tenge', code: 'KZT', symbol: '₸' },
    { name: 'Kenyan shilling', code: 'KES', stroke: 'KSh' },
    { name: 'Malaysian ringgit', code: 'MYR', symbol: 'RM' },
    { name: 'Mexican peso', code: 'MXN', symbol: '$' },
    { name: 'Moroccan dirham', code: 'MAD', symbol: 'د.م.' },
    { name: 'New Taiwan dollar', code: 'TWD', symbol: '$' },
    { name: 'New Zealand dollar', code: 'NZD', symbol: '$' },
    { name: 'Norwegian krone', code: 'NOK', symbol: 'kr' },
    { name: 'Peruvian sol', code: 'PEN', symbol: 'S/' },
    { name: 'Philippine peso', code: 'PHP', symbol: '₱' },
    { name: 'Polish zloty', code: 'PLN', symbol: 'zł' },
    { name: 'Pound sterling', code: 'GBP', symbol: '£' },
    { name: 'Qatari riyal', code: 'QAR', symbol: 'ر.ق' },
    { name: 'Romanian leu', code: 'RON', symbol: 'lei' },
    { name: 'Saudi Arabian riyal', code: 'SAR', symbol: 'SR' }
  ];

  return (
    <>
      <header className={`navbar-container ${isHomePage ? 'home-navbar' : ''} ${isScrolled ? 'scrolled' : ''}`}>
        <div className="navbar-left">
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
          {isScrolled ? (
            <div className="compact-search-pill-wrapper" onClick={() => setIsSearchExpanded(!isSearchExpanded)}>
              <div className="compact-search-pill">
                <span className="compact-search-text-bold">Anywhere</span>
                <div className="compact-search-divider"></div>
                <span className="compact-search-text-bold">Anytime</span>
                <div className="compact-search-divider"></div>
                <span className="compact-search-text-light">Add guests</span>
                <div className="compact-search-icon-btn">
                  <Search size={14} />
                </div>
              </div>
            </div>
          ) : (
            <div className="menu-tabs-wrapper">
              <div className="menu-tabs">
                <Link 
                  to="/" 
                  className={`menu-tab ${location.pathname === '/' ? 'active' : ''}`}
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  <div className="tab-icon-wrapper">
                    <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" className="tab-svg-icon-colored">
                      <circle cx="12" cy="30" r="8" fill="#81C784" opacity="0.6" />
                      <circle cx="12" cy="30" r="6" fill="#4CAF50" />
                      <rect x="11" y="30" width="2" height="8" fill="#8B5A2B" />
                      <rect x="18" y="22" width="22" height="16" fill="#ECEFF1" stroke="#222222" strokeWidth="1.8" strokeLinejoin="round" />
                      <polygon points="15,22 29,10 43,22" fill="#90A4AE" stroke="#222222" strokeWidth="1.8" strokeLinejoin="round" />
                      <rect x="25" y="29" width="6" height="9" fill="#FFB74D" stroke="#222222" strokeWidth="1.8" />
                      <rect x="33" y="25" width="4" height="4" fill="#81D4FA" stroke="#222222" strokeWidth="1.5" />
                    </svg>
                  </div>
                  <span className="tab-label">Homes</span>
                </Link>

                <Link 
                  to="/experiences" 
                  className={`menu-tab ${location.pathname === '/experiences' ? 'active' : ''}`}
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  <span className="badge-new">NEW</span>
                  <div className="tab-icon-wrapper">
                    <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" className="tab-svg-icon-colored">
                      <path d="M24,4 C14.6,4 7,11.6 7,21 C7,27 12,33.5 17,37 L31,37 C36,33.5 41,27 41,21 C41,11.6 33.4,4 24,4 Z" fill="#FF385C" stroke="#222222" strokeWidth="1.8" strokeLinejoin="round" />
                      <path d="M24,4 C19.5,4 15.5,11.6 15.5,21 C15.5,27.5 18.5,33.5 21,37 L27,37 C29.5,33.5 32.5,27.5 32.5,21 C32.5,11.6 28.5,4 24,4 Z" fill="#FFFFFF" stroke="#222222" strokeWidth="1.8" strokeLinejoin="round" />
                      <path d="M24,4 C21.5,4 19.5,11.6 19.5,21 C19.5,27.5 22,33.5 23,37 L25,37 C26,33.5 28.5,27.5 28.5,21 C28.5,11.6 26.5,4 24,4 Z" fill="#FFC107" stroke="#222222" strokeWidth="1.8" strokeLinejoin="round" />
                      <line x1="19" y1="37" x2="21" y2="42" stroke="#222222" strokeWidth="1.8" />
                      <line x1="29" y1="37" x2="27" y2="42" stroke="#222222" strokeWidth="1.8" />
                      <rect x="21" y="42" width="6" height="4" rx="1" fill="#A1887F" stroke="#222222" strokeWidth="1.8" />
                    </svg>
                  </div>
                  <span className="tab-label">Experiences</span>
                </Link>

                <Link 
                  to="/services" 
                  className={`menu-tab ${location.pathname === '/services' ? 'active' : ''}`}
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  <span className="badge-new">NEW</span>
                  <div className="tab-icon-wrapper">
                    <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" className="tab-svg-icon-colored">
                      <path d="M8,38 L40,38 A2,2 0 0,1 42,40 L42,41 A1,1 0 0,1 41,42 L7,42 A1,1 0 0,1 6,41 L6,40 A2,2 0 0,1 8,38 Z" fill="#37474F" stroke="#222222" strokeWidth="1.8" strokeLinejoin="round" />
                      <rect x="10" y="35" width="28" height="3" fill="#FFD54F" stroke="#222222" strokeWidth="1.8" />
                      <path d="M12,35 C12,22 17.3,16 24,16 C30.7,16 36,22 36,35 Z" fill="#CFD8DC" stroke="#222222" strokeWidth="1.8" strokeLinejoin="round" />
                      <path d="M15,31 C15,24 18,20 21,19" fill="none" stroke="#FFFFFF" strokeWidth="2.5" stroke-linecap="round" />
                      <circle cx="24" cy="12" r="3" fill="#FFD54F" stroke="#222222" strokeWidth="1.8" />
                      <rect x="23" y="14" width="2" height="2" fill="#FFD54F" stroke="#222222" strokeWidth="1.8" />
                    </svg>
                  </div>
                  <span className="tab-label">Services</span>
                </Link>
              </div>
            </div>
          )}
        </div>

        <div className="navbar-right">
          <Link to="/" className="become-host-link">
            Become a host
          </Link>
          <button 
            className="globe-button" 
            aria-label="Choose language and currency"
            onClick={handleGlobeClick}
          >
            <Globe size={18} />
          </button>
          
          {/* User profile dropdown wrapper */}
          <div className="user-menu-dropdown-wrapper">
            <button 
              ref={profileButtonRef}
              className="profile-menu-button"
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            >
              <Menu size={16} className="hamburger-icon" />
              <div className="avatar-wrapper">
                {currentUser ? (
                  <img 
                    src={currentUser.avatar} 
                    alt={currentUser.name} 
                    className="navbar-avatar-image" 
                    style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover' }} 
                  />
                ) : (
                  <User size={18} className="avatar-icon" />
                )}
              </div>
            </button>

            {isUserMenuOpen && (
              <div className="user-menu-dropdown" ref={userMenuRef}>
                {currentUser ? (
                  <>
                    <div style={{ padding: '12px 16px', fontSize: '13px', color: 'var(--text-light)', borderBottom: '1px solid var(--border-light)' }}>
                      Hello, <strong>{currentUser.name}</strong>
                    </div>
                    <Link to="/inbox" className="user-menu-item" style={{ display: 'block', textDecoration: 'none' }} onClick={() => setIsUserMenuOpen(false)}>Messages</Link>
                    <Link to="/trips" className="user-menu-item" style={{ display: 'block', textDecoration: 'none' }} onClick={() => setIsUserMenuOpen(false)}>Trips</Link>
                    <Link to="/wishlists" className="user-menu-item" style={{ display: 'block', textDecoration: 'none' }} onClick={() => setIsUserMenuOpen(false)}>Wishlists</Link>
                    <div className="user-menu-divider"></div>
                    <button className="user-menu-item" onClick={() => { setIsUserMenuOpen(false); window.showToast("Host your home guidelines..."); }}>Host your home</button>
                    <button className="user-menu-item" onClick={() => { setIsUserMenuOpen(false); window.showToast("Opening account settings..."); }}>Account</button>
                    <div className="user-menu-divider"></div>
                    <button className="user-menu-item" onClick={() => { setIsUserMenuOpen(false); window.showToast("Help Centre details..."); }}>Help Centre</button>
                    <button className="user-menu-item" style={{ color: '#e53935' }} onClick={() => { 
                      setIsUserMenuOpen(false); 
                      localStorage.removeItem('airbnb_user'); 
                      setCurrentUser(null);
                      window.showToast("Logged out successfully.");
                      if (['/inbox', '/wishlists', '/trips'].includes(location.pathname)) {
                        navigate('/');
                      }
                    }}>Log out</button>
                  </>
                ) : (
                  <>
                    <button className="user-menu-item" onClick={() => { setIsUserMenuOpen(false); window.showToast("Opening Help Centre..."); }}>Help Centre</button>
                    <div 
                      className="user-menu-item become-host-special" 
                      onClick={() => { setIsUserMenuOpen(false); window.showToast("Redirecting to hosting options..."); }}
                    >
                      <div className="user-menu-host-text">
                        <span className="user-menu-host-title">Become a host</span>
                        <span className="user-menu-host-subtitle">It's easy to start hosting and earn extra income.</span>
                      </div>
                      <img 
                        src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=80&h=80&q=80" 
                        alt="Host" 
                        className="user-menu-host-image" 
                      />
                    </div>
                    <button className="user-menu-item" onClick={() => { setIsUserMenuOpen(false); window.showToast("Referral code link copied!"); }}>Refer a host</button>
                    <button className="user-menu-item" onClick={() => { setIsUserMenuOpen(false); window.showToast("Finding co-hosts in your area..."); }}>Find a co-host</button>
                    <div className="user-menu-divider"></div>
                    <button className="user-menu-item" style={{ fontWeight: 600 }} onClick={() => { setIsUserMenuOpen(false); setIsAuthModalOpen(true); }}>Log in or sign up</button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Search Backdrop Overlay */}
      {isScrolled && isSearchExpanded && (
        <div className="search-backdrop" onClick={() => setIsSearchExpanded(false)}></div>
      )}

      {/* Expanded Search Bar Dropdown */}
      {isScrolled && isSearchExpanded && (
        <div className="navbar-expanded-search-wrapper">
          <div style={{ width: '100%', maxWidth: '850px' }}>
            <SearchBar 
              onSearch={(query) => {
                setIsSearchExpanded(false);
                if (location.pathname !== '/search') {
                  const params = new URLSearchParams();
                  if (query.where) params.set('where', query.where);
                  if (query.when) params.set('when', query.when);
                  if (query.who) params.set('who', query.who);
                  navigate(`/search?${params.toString()}`);
                } else {
                  window.dispatchEvent(new CustomEvent('global-search', { detail: query }));
                }
              }}
              isExperienceMode={location.pathname === '/experiences'}
              isServiceMode={location.pathname === '/services'}
            />
          </div>
        </div>
      )}

      {/* Auth Modal popup */}
      {isAuthModalOpen && (
        <AuthModal 
          onClose={() => setIsAuthModalOpen(false)} 
          onLoginSuccess={(user) => setCurrentUser(user)} 
        />
      )}

      {/* Language and Currency Modal overlay */}
      {isLangModalOpen && (
        <div className="lang-currency-modal-backdrop" onClick={() => setIsLangModalOpen(false)}>
          <div className="lang-currency-modal-card" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button className="lang-modal-close-btn" onClick={() => setIsLangModalOpen(false)}>
              <X size={18} />
            </button>

            {/* Modal Tabs Header */}
            <div className="lang-modal-tabs-header">
              <button 
                className={`lang-modal-tab-btn ${activeTab === 'lang' ? 'active' : ''}`}
                onClick={() => setActiveTab('lang')}
              >
                Language and region
              </button>
              <button 
                className={`lang-modal-tab-btn ${activeTab === 'currency' ? 'active' : ''}`}
                onClick={() => setActiveTab('currency')}
              >
                Currency
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="lang-modal-content-scroll">
              {activeTab === 'lang' ? (
                <>
                  {/* Translation Toggle Banner */}
                  <div className="translation-toggle-banner">
                    <div className="translation-toggle-text-side">
                      <span className="translation-toggle-title">
                        <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" style={{ width: '16px', height: '16px', fill: 'currentColor' }}>
                          <path d="m9.1 0-1.8 1.8 3.5 3.5-3.5 3.5 1.8 1.8 5.3-5.3zm-2.2 7.1-1.8-1.8-5.1 5.1v3.5h3.5z"/>
                        </svg>
                        Translation
                      </span>
                      <span className="translation-toggle-desc">Automatically translate descriptions and reviews to English.</span>
                    </div>
                    <label className="toggle-switch-wrapper">
                      <input 
                        type="checkbox" 
                        className="toggle-switch-input"
                        checked={translationEnabled}
                        onChange={(e) => setTranslationEnabled(e.target.checked)}
                      />
                      <span className="toggle-switch-slider"></span>
                    </label>
                  </div>

                  {/* Suggested languages */}
                  <h3 className="lang-section-header">Suggested languages and regions</h3>
                  <div className="lang-options-grid">
                    {suggestedLanguages.map((lang, idx) => {
                      const displayStr = `${lang.native} (${lang.country})`;
                      const isSelected = selectedLanguage === displayStr;
                      return (
                        <div 
                          key={idx} 
                          className={`lang-grid-item ${isSelected ? 'selected' : ''}`}
                          onClick={() => setSelectedLanguage(displayStr)}
                        >
                          <span className="lang-item-native">{lang.native}</span>
                          <span className="lang-item-country">{lang.country}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Choose a language and region */}
                  <h3 className="lang-section-header">Choose a language and region</h3>
                  <div className="lang-options-grid">
                    {languagesList.map((lang, idx) => {
                      const displayStr = `${lang.native} (${lang.country})`;
                      const isSelected = selectedLanguage === displayStr;
                      return (
                        <div 
                          key={idx} 
                          className={`lang-grid-item ${isSelected ? 'selected' : ''}`}
                          onClick={() => setSelectedLanguage(displayStr)}
                        >
                          <span className="lang-item-native">{lang.native}</span>
                          <span className="lang-item-country">{lang.country}</span>
                        </div>
                      );
                    })}
                  </div>
                </>
              ) : (
                <>
                  {/* Currency Selection */}
                  <h3 className="lang-section-header">Choose a currency</h3>
                  <div className="currency-options-grid">
                    {currenciesList.map((cur, idx) => {
                      const displayStr = `${cur.name} (${cur.code} - ${cur.symbol})`;
                      const isSelected = selectedCurrency === displayStr;
                      return (
                        <div 
                          key={idx} 
                          className={`currency-grid-item ${isSelected ? 'selected' : ''}`}
                          onClick={() => setSelectedCurrency(displayStr)}
                        >
                          <span className="currency-item-name">{cur.name}</span>
                          <span className="currency-item-code-symbol">{cur.code} - {cur.symbol}</span>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
