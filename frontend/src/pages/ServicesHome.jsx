import React, { useState } from 'react';
import SearchBar from '../components/SearchBar';
import ListingCard from '../components/ListingCard';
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

  // 12 Photography listings matching exact values from screenshot
  const photographyListings = [
    {
      id: "s1",
      title: "Photo shoot in Mumbai by Samuel",
      type: "Photo shoot in Mumbai by Samuel",
      price: "From ₹7,200 / guest",
      rating: 5.0,
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80",
      isGuestFavorite: true,
      category: "Photography"
    },
    {
      id: "s2",
      title: "Get captured with Kaptured Souls by Ayushi",
      type: "Get captured with Kaptured Souls by Ayushi",
      price: "From ₹5,501 / group",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1520859090588-19d54f3af3c6?auto=format&fit=crop&w=600&q=80",
      isGuestFavorite: false,
      category: "Photography"
    },
    {
      id: "s3",
      title: "Event and wedding portraits by Robin",
      type: "Event and wedding portraits by Robin",
      price: "From ₹8,000 / guest",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80",
      isGuestFavorite: false,
      category: "Photography"
    },
    {
      id: "s4",
      title: "Commercial photos and videos by Chitrafeet",
      type: "Commercial photos and videos by Chitrafeet",
      price: "From ₹15,000 / group",
      rating: 4.95,
      image: "https://images.unsplash.com/photo-1616469829581-73993eb86b02?auto=format&fit=crop&w=600&q=80",
      isGuestFavorite: true,
      category: "Photography"
    },
    {
      id: "s5",
      title: "Mumbai Photo Session Cinematic Portraits",
      type: "Mumbai Photo Session Cinematic Portraits",
      price: "From ₹2,800 / guest",
      rating: 4.75,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
      isGuestFavorite: false,
      category: "Photography"
    },
    {
      id: "s6",
      title: "Creative Candid Photography by Abinash",
      type: "Creative Candid Photography by Abinash",
      price: "From ₹4,999 / group",
      rating: 5.0,
      image: "https://images.unsplash.com/photo-1554080353-a576cf803bda?auto=format&fit=crop&w=600&q=80",
      isGuestFavorite: true,
      category: "Photography"
    },
    {
      id: "s7",
      title: "Holistic yoga class by Manoj",
      type: "Holistic yoga class by Manoj",
      price: "From ₹1,200 / guest",
      rating: 5.0,
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=600&q=80",
      isGuestFavorite: false,
      category: "Photography"
    },
    {
      id: "s8",
      title: "Paperrose Art Studio Photos for all occasions",
      type: "Paperrose Art Studio Photos for all occasions",
      price: "From ₹9,600 / guest",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=600&q=80",
      isGuestFavorite: false,
      category: "Photography"
    },
    {
      id: "s9",
      title: "Strength and mobility training by Shane",
      type: "Strength and mobility training by Shane",
      price: "From ₹480 / guest",
      rating: 4.98,
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80",
      isGuestFavorite: false,
      category: "Photography"
    },
    {
      id: "s10",
      title: "Intimate, raw, honest photos by Bhagyashree",
      type: "Intimate, raw, honest photos by Bhagyashree",
      price: "From ₹15,000 / group",
      rating: 5.0,
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
      isGuestFavorite: false,
      category: "Photography"
    },
    {
      id: "s11",
      title: "Luxury Photography, Video & Drone Service by Emeka",
      type: "Luxury Photography, Video & Drone Service by Emeka",
      price: "From ₹16,000 / guest",
      rating: 4.85,
      image: "https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&w=600&q=80",
      isGuestFavorite: false,
      category: "Photography"
    },
    {
      id: "s12",
      title: "Portrait and fashion shoots by Mayur",
      type: "Portrait and fashion shoots by Mayur",
      price: "From ₹4,000 / guest",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80",
      isGuestFavorite: false,
      category: "Photography"
    }
  ];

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
