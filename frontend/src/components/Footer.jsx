import React, { useState } from 'react';
import { Globe, ChevronDown, ChevronUp } from 'lucide-react';

const Footer = () => {
  const [activeTab, setActiveTab] = useState('Popular');
  const [isExpanded, setIsExpanded] = useState(false);

  // Tab definitions
  const tabs = ['Popular', 'Arts & culture', 'Beach', 'Mountains', 'Outdoors', 'Things to do'];

  // Destinations data matching the screenshot and adding high-fidelity alternatives
  const destinations = {
    'Popular': [
      { name: 'Dallas', type: 'Holiday rentals' },
      { name: 'Cleveland', type: 'House rentals' },
      { name: 'Galveston', type: 'Cabin rentals' },
      { name: 'North Myrtle Beach', type: 'Villa rentals' },
      { name: 'Portland', type: 'House rentals' },
      { name: 'Nice', type: 'Cabin rentals' },
      { name: 'Kauai', type: 'Flat rentals' },
      { name: 'Portland', type: 'Villa rentals' },
      { name: 'Minneapolis', type: 'Holiday rentals' },
      { name: 'Amsterdam', type: 'Flat rentals' },
      { name: 'Miramar Beach', type: 'Villa rentals' },
      { name: 'West Palm Beach', type: 'Cottage rentals' },
      { name: 'Tokyo', type: 'Apartment rentals' },
      { name: 'Philadelphia', type: 'Monthly Rentals' },
      { name: 'Orange Beach', type: 'Flat rentals' },
      { name: 'Charlotte', type: 'House rentals' },
      { name: 'Barcelona', type: 'Flat rentals' },
      { name: 'Bengaluru', type: 'Urban villas' },
      { name: 'Goa', type: 'Beachfront villas' },
      { name: 'Lonavala', type: 'Mountain cottages' }
    ],
    'Arts & culture': [
      { name: 'Paris', type: 'Art galleries' },
      { name: 'London', type: 'Museum stays' },
      { name: 'Florence', type: 'Classic apartments' },
      { name: 'Rome', type: 'Historic villas' },
      { name: 'Berlin', type: 'Loft studios' },
      { name: 'Venice', type: 'Canal houses' },
      { name: 'Kyoto', type: 'Traditional stays' },
      { name: 'New York', type: 'Penthouse lofts' },
      { name: 'Vienna', type: 'Opera apartments' }
    ],
    'Beach': [
      { name: 'Goa', type: 'Beach bungalows' },
      { name: 'Maldives', type: 'Ocean villas' },
      { name: 'Ibiza', type: 'Sunset villas' },
      { name: 'Miami', type: 'Condo rentals' },
      { name: 'Bali', type: 'Tropical retreats' },
      { name: 'Maui', type: 'Oceanfront suites' },
      { name: 'Phuket', type: 'Island resorts' },
      { name: 'Santorini', type: 'Cliffside domes' },
      { name: 'Cancun', type: 'Resort rentals' }
    ],
    'Mountains': [
      { name: 'Aspen', type: 'Ski chalets' },
      { name: 'Manali', type: 'Hill cottages' },
      { name: 'Banff', type: 'Alpine cabins' },
      { name: 'Zermatt', type: 'Matterhorn views' },
      { name: 'Whistler', type: 'Mountain lodges' },
      { name: 'Queenstown', type: 'Lake cottages' },
      { name: 'Shimla', type: 'Ridge suites' },
      { name: 'Chamonix', type: 'Glacier cabins' },
      { name: 'Leh', type: 'Highland homestays' }
    ],
    'Outdoors': [
      { name: 'Yellowstone', type: 'Forest cabins' },
      { name: 'Yosemite', type: 'Glamping domes' },
      { name: 'Lake District', type: 'Country cottages' },
      { name: 'Patagonia', type: 'Eco cabins' },
      { name: 'Costa Rica', type: 'Jungle treehouses' },
      { name: 'Grand Canyon', type: 'Ranch stays' },
      { name: 'Swiss Alps', type: 'Hiking huts' },
      { name: 'Iceland', type: 'Northern lights villas' }
    ],
    'Things to do': [
      { name: 'Cooking Classes', type: 'Local experiences' },
      { name: 'Surfing lessons', type: 'Beach experiences' },
      { name: 'Wine Tasting', type: 'Vineyard tours' },
      { name: 'City Bike Tours', type: 'Guided tours' },
      { name: 'Scuba Diving', type: 'Marine adventures' },
      { name: 'Yoga Retreats', type: 'Wellness stays' },
      { name: 'Photography Walks', type: 'Art tours' }
    ]
  };

  const currentList = destinations[activeTab] || [];
  const visibleCount = isExpanded ? currentList.length : 17;
  const displayedDestinations = currentList.slice(0, visibleCount);

  return (
    <footer className="airbnb-footer">
      {/* 1. Inspiration for future getaways */}
      <div className="footer-inspiration-section">
        <h2 className="inspiration-heading">Inspiration for future getaways</h2>

        {/* Tabs */}
        <div className="inspiration-tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                setIsExpanded(false); // Reset collapse when changing tabs
              }}
              className={`inspiration-tab-btn ${activeTab === tab ? 'active' : ''}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Dynamic Grid */}
        <div className="destinations-grid">
          {displayedDestinations.map((dest, index) => (
            <div key={index} className="destination-item">
              <span className="destination-name">{dest.name}</span>
              <span className="destination-type">{dest.type}</span>
            </div>
          ))}

          {/* Show More/Less Button */}
          {currentList.length > 17 && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="show-more-destinations-btn"
            >
              {isExpanded ? (
                <>
                  <span>Show less</span>
                  <ChevronUp size={16} />
                </>
              ) : (
                <>
                  <span>Show more</span>
                  <ChevronDown size={16} />
                </>
              )}
            </button>
          )}
        </div>
      </div>

      <div className="footer-divider"></div>

      {/* 2. Three Columns Section */}
      <div className="footer-columns-section">
        {/* Support Column */}
        <div className="footer-column">
          <h3 className="column-title">Support</h3>
          <ul className="column-links">
            <li><a href="#help">Help Centre</a></li>
            <li><a href="#safety">Get help with a safety issue</a></li>
            <li><a href="#aircover">AirCover</a></li>
            <li><a href="#anti-discrimination">Anti-discrimination</a></li>
            <li><a href="#disability">Disability support</a></li>
            <li><a href="#cancellation">Cancellation options</a></li>
            <li><a href="#neighbourhood">Report neighbourhood concern</a></li>
          </ul>
        </div>

        {/* Hosting Column */}
        <div className="footer-column">
          <h3 className="column-title">Hosting</h3>
          <ul className="column-links">
            <li><a href="#host">Airbnb your home</a></li>
            <li><a href="#experience">Airbnb your experience</a></li>
            <li><a href="#service">Airbnb your service</a></li>
            <li><a href="#aircover-hosts">AirCover for Hosts</a></li>
            <li><a href="#resources">Hosting resources</a></li>
            <li><a href="#forum">Community forum</a></li>
            <li><a href="#responsibly">Hosting responsibly</a></li>
            <li><a href="#class">Join a free hosting class</a></li>
            <li><a href="#co-host">Find a co-host</a></li>
            <li><a href="#refer">Refer a host</a></li>
          </ul>
        </div>

        {/* Airbnb Column */}
        <div className="footer-column">
          <h3 className="column-title">Airbnb</h3>
          <ul className="column-links">
            <li><a href="#summer-release">2026 Summer Release</a></li>
            <li><a href="#newsroom">Newsroom</a></li>
            <li><a href="#careers">Careers</a></li>
            <li><a href="#investors">Investors</a></li>
            <li><a href="#emergency-stays">Airbnb.org emergency stays</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-divider"></div>

      {/* 3. Bottom Bar */}
      <div className="footer-bottom-bar">
        {/* Copyright & Info Links */}
        <div className="footer-bottom-left">
          <span>© 2026 Airbnb, Inc.</span>
          <span className="bullet-dot">·</span>
          <a href="#privacy">Privacy</a>
          <span className="bullet-dot">·</span>
          <a href="#terms">Terms</a>
          <span className="bullet-dot">·</span>
          <a href="#details">Company details</a>
        </div>

        {/* Language, Currency & Social Links */}
        <div className="footer-bottom-right">
          <div className="footer-meta-info">
            <button className="meta-btn">
              <Globe size={16} />
              <span>English (IN)</span>
            </button>
            <button className="meta-btn currency-btn">
              <span>₹ INR</span>
            </button>
          </div>

          <div className="footer-socials">
            <a href="#facebook" aria-label="Facebook" className="social-icon-link">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
            </a>
            <a href="#twitter" aria-label="Twitter" className="social-icon-link">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
            </a>
            <a href="#instagram" aria-label="Instagram" className="social-icon-link">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
