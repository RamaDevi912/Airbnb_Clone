import React, { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import ListingCard from '../components/ListingCard';
import { getListings } from '../services/api';
import { Tag, Compass } from 'lucide-react';
import './ServicesHome.css';

function ServicesHome() {
  const [activeCategory, setActiveCategory] = useState('Photography'); // Default category
  const [searchQuery, setSearchQuery] = useState(null);
  const [activeGetawayTab, setActiveGetawayTab] = useState('Popular');

  // Categories definition
  const categories = [
    {
      key: 'Photography',
      title: 'Photography',
      sub: '6 available',
      image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=400&q=80'
    },
    {
      key: 'Chefs',
      title: 'Chefs',
      sub: 'Coming soon',
      image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=400&q=80',
      bannerImage: 'https://images.unsplash.com/photo-1581299894007-aaa50297cf16?auto=format&fit=crop&w=600&q=80', // knife & chopping board look
      tagline: 'Chefs are coming soon to Mumbai',
      description: 'Try choosing a different service type or change the location to find chefs in other areas.'
    },
    {
      key: 'Massage',
      title: 'Massage',
      sub: 'Coming soon',
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=400&q=80',
      bannerImage: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=600&q=80',
      tagline: 'Massage is coming soon to Mumbai',
      description: 'Try choosing a different service type or change the location to find massage in other areas.'
    },
    {
      key: 'Prepared meals',
      title: 'Prepared meals',
      sub: 'Coming soon',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80',
      bannerImage: 'https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&w=600&q=80', // meal prep boxes
      tagline: 'Prepared meals are coming soon to Mumbai',
      description: 'Try choosing a different service type or change the location to find prepared meals in other areas.'
    },
    {
      key: 'Training',
      title: 'Training',
      sub: 'Coming soon',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=400&q=80',
      bannerImage: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80',
      tagline: 'Training is coming soon to Mumbai',
      description: 'Try choosing a different service type or change the location to find fitness training in other areas.'
    },
    {
      key: 'Make-up',
      title: 'Make-up',
      sub: 'Coming soon',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=400&q=80',
      bannerImage: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80',
      tagline: 'Make-up is coming soon to Mumbai',
      description: 'Try choosing a different service type or change the location to find make-up artists in other areas.'
    },
    {
      key: 'Hair',
      title: 'Hair',
      sub: 'Coming soon',
      image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=400&q=80',
      bannerImage: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=600&q=80',
      tagline: 'Hair styling is coming soon to Mumbai',
      description: 'Try choosing a different service type or change the location to find hair stylists in other areas.'
    },
    {
      key: 'Spa treatments',
      title: 'Spa treatments',
      sub: 'Coming soon',
      image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=400&q=80',
      bannerImage: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=600&q=80',
      tagline: 'Spa treatments are coming soon to Mumbai',
      description: 'Try choosing a different service type or change the location to find spa therapies in other areas.'
    },
    {
      key: 'Catering',
      title: 'Catering',
      sub: 'Coming soon',
      image: 'https://images.unsplash.com/photo-1532635241-17e820add50f?auto=format&fit=crop&w=400&q=80',
      bannerImage: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=600&q=80',
      tagline: 'Catering is coming soon to Mumbai',
      description: 'Try choosing a different service type or change the location to find catering teams in other areas.'
    }
  ];

  // Fetch Photography listings dynamically from MongoDB database
  const [photographyListings, setPhotographyListings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPhotographyListings = async () => {
      try {
        setIsLoading(true);
        const data = await getListings({ category: 'Photography' });
        setPhotographyListings(data);
      } catch (err) {
        console.error('Error fetching photography listings:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPhotographyListings();
  }, []);

  const getawayCategories = {
    'Popular': [
      { name: 'Dallas', sub: 'Monthly Rentals' },
      { name: 'Gulf Shores', sub: 'Holiday rentals' },
      { name: 'Niagara Falls', sub: 'Holiday rentals' },
      { name: 'Amsterdam', sub: 'Flat rentals' },
      { name: 'West Palm Beach', sub: 'Flat rentals' },
      { name: 'Oahu', sub: 'Flat rentals' },
      { name: 'San Antonio', sub: 'Villa rentals' },
      { name: 'Montreal', sub: 'Holiday rentals' },
      { name: 'Charlotte', sub: 'Monthly Rentals' },
      { name: 'Philadelphia', sub: 'Monthly Rentals' },
      { name: 'Orange Beach', sub: 'Monthly Rentals' },
      { name: 'Madrid', sub: 'Flat rentals' },
      { name: 'Kauai', sub: 'House rentals' },
      { name: 'Galveston', sub: 'Villa rentals' },
      { name: 'Milan', sub: 'Villa rentals' },
      { name: 'Brooklyn', sub: 'Flat rentals' },
      { name: 'Detroit', sub: 'Holiday rentals' }
    ],
    'Arts & culture': [
      { name: 'Paris', sub: 'Museum rentals' },
      { name: 'Florence', sub: 'Gallery stays' },
      { name: 'New York', sub: 'Art deco flats' },
      { name: 'London', sub: 'Historic houses' }
    ],
    'Beach': [
      { name: 'Malibu', sub: 'Beachfront houses' },
      { name: 'Miami Beach', sub: 'Ocean view flats' },
      { name: 'Goa', sub: 'Coastal villas' },
      { name: 'Bali', sub: 'Tropical bungalows' }
    ]
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.who) {
      // Find matching category to switch immediately
      const matched = categories.find(c => c.key.toLowerCase().includes(query.who.toLowerCase()));
      if (matched) {
        setActiveCategory(matched.key);
      }
    }
  };

  const selectedCategoryData = categories.find(c => c.key === activeCategory);

  // Listen for global searches from the scrolled navbar
  React.useEffect(() => {
    const handleGlobalSearch = (event) => {
      handleSearch(event.detail);
    };
    window.addEventListener('global-search', handleGlobalSearch);
    return () => window.removeEventListener('global-search', handleGlobalSearch);
  }, []);

  return (
    <div className="services-page-container">
      {/* Centered Search Bar */}
      <div className="search-section-wrapper">
        <SearchBar onSearch={handleSearch} isServiceMode={true} />
      </div>

      {/* Dynamic Search Info */}
      {searchQuery && searchQuery.where && (
        <div className="search-results-banner" style={{ marginBottom: '24px' }}>
          <p>
            Showing services in "<strong>{searchQuery.where}</strong>"
            {searchQuery.when && ` • ${searchQuery.when}`}
            {searchQuery.who && ` • ${searchQuery.who}`}
          </p>
          <button className="clear-search-btn" onClick={() => setSearchQuery(null)}>
            Clear filters
          </button>
        </div>
      )}

      {/* Pricing Banner Info */}
      <div className="pricing-banner-wrapper">
        <div className="pricing-banner">
          <Tag size={16} />
          <span>Prices include all fees</span>
        </div>
      </div>

      {/* Category Selection Carousel */}
      <div className="services-carousel-section">
        <h2 className="section-title-services">Services in Mumbai</h2>
        <div className="services-grid-carousel">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.key;
            return (
              <div 
                key={cat.key} 
                className={`service-category-card ${isActive ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.key)}
              >
                <div className="category-image-wrapper">
                  <img src={cat.image} alt={cat.title} />
                </div>
                <div className="category-title">{cat.title}</div>
                <div className="category-availability">{cat.sub}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Dynamic Content Panel */}
      {activeCategory === 'Photography' ? (
        <div className="photography-results-wrapper">
          <h3 className="results-grid-header">Explore 6 photography services</h3>
          
          <div className="services-listings-grid">
            {photographyListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </div>
      ) : (
        /* Coming Soon Banners */
        <div className="coming-soon-banner">
          <div className="coming-soon-image-side">
            <img src={selectedCategoryData.bannerImage || selectedCategoryData.image} alt={selectedCategoryData.title} />
          </div>
          
          <div className="coming-soon-text-side">
            <span className="coming-soon-badge">Coming Soon</span>
            <h1 className="coming-soon-title">{selectedCategoryData.tagline}</h1>
            <p className="coming-soon-desc">{selectedCategoryData.description}</p>
          </div>
        </div>
      )}

      {/* Future Getaways section */}
      <div className="future-getaways-section">
        <h2 className="section-title-services" style={{ fontSize: '24px', marginBottom: '8px' }}>Inspiration for future getaways</h2>
        
        <div className="future-getaways-tabs">
          {Object.keys(getawayCategories).map((tab) => (
            <button 
              key={tab} 
              className={`getaway-tab-btn ${activeGetawayTab === tab ? 'active' : ''}`}
              onClick={() => setActiveGetawayTab(tab)}
            >
              {tab}
            </button>
          ))}
          <button className="getaway-tab-btn">Arts & culture</button>
          <button className="getaway-tab-btn">Beach</button>
          <button className="getaway-tab-btn">Mountains</button>
          <button className="getaway-tab-btn">Outdoors</button>
          <button className="getaway-tab-btn">Things to do</button>
        </div>

        <div className="getaway-destinations-grid">
          {getawayCategories[activeGetawayTab]?.map((dest, idx) => (
            <div key={idx} className="getaway-destination-item">
              <span className="getaway-dest-name">{dest.name}</span>
              <span className="getaway-dest-sub">{dest.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ServicesHome;
