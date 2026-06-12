import React, { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import ListingRow from '../components/ListingRow';
import { ListingRowSkeleton } from '../components/ListingSkeleton';
import { getListings } from '../services/api';
import { Tag } from 'lucide-react';

function ExperiencesHome() {
  const [listings, setListings] = useState([]);
  const [searchQuery, setSearchQuery] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchListings = async () => {
      try {
        setIsLoading(true);
        const data = await getListings(searchQuery || {});
        // Filter specifically for experiences
        const experiencesOnly = data.filter(item => 
          item.isExperience || ['experiences', 'airbnb_originals', 'happening_today', 'experiences_this_weekend'].includes(item.category)
        );
        setListings(experiencesOnly);
        setError(null);
      } catch (err) {
        console.error('Error fetching experiences:', err);
        setError('Could not load experiences. Please make sure the backend is running.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchListings();
  }, [searchQuery]);

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  // Listen for global searches from the scrolled navbar
  useEffect(() => {
    const handleGlobalSearch = (event) => {
      setSearchQuery(event.detail);
    };
    window.addEventListener('global-search', handleGlobalSearch);
    return () => window.removeEventListener('global-search', handleGlobalSearch);
  }, []);

  const categories = [
    { key: 'experiences', title: "Popular experiences in Mumbai" },
    { key: 'airbnb_originals', title: "Airbnb Originals" },
    { key: 'happening_today', title: "Happening today in Mumbai" },
    { key: 'experiences_this_weekend', title: "Experiences this weekend" }
  ];

  return (
    <main className="main-content">
      {/* Centered Search Bar */}
      <div className="search-section-wrapper">
        <SearchBar onSearch={handleSearch} isExperienceMode={true} />
      </div>

      {/* Dynamic Search Status */}
      {searchQuery && searchQuery.where && (
        <div className="search-results-banner">
          <p>
            Showing experiences in "<strong>{searchQuery.where}</strong>"
            {searchQuery.when && ` • ${searchQuery.when}`}
            {searchQuery.who && ` • ${searchQuery.who}`}
          </p>
          <button className="clear-search-btn" onClick={() => setSearchQuery(null)}>
            Clear filters
          </button>
        </div>
      )}

      {/* Pricing Info Banner */}
      <div className="pricing-banner-wrapper">
        <div className="pricing-banner">
          <Tag size={16} className="tag-icon" fill="currentColor" />
          <span>Prices include all fees</span>
        </div>
      </div>

      {/* Listings Rows */}
      <div className="listings-sections">
        {isLoading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '48px', width: '100%' }}>
            <ListingRowSkeleton />
            <ListingRowSkeleton />
          </div>
        ) : error ? (
          <div className="error-state">
            <p>{error}</p>
            <button 
              onClick={() => setSearchQuery(null)} 
              className="reset-search-btn" 
              style={{ marginTop: '16px', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer' }}
            >
              Retry Connection
            </button>
          </div>
        ) : (
          <>
            {categories.map((cat) => {
              const catListings = listings.filter((item) => item.category === cat.key);
              return catListings.length > 0 ? (
                <ListingRow key={cat.key} title={cat.title} listings={catListings} />
              ) : null;
            })}

            {listings.length === 0 && (
              <div className="no-results-state">
                <h3>No experiences found matching your search.</h3>
                <p>Try searching for different cities or landmarks.</p>
                <button className="reset-search-btn" onClick={() => setSearchQuery(null)}>
                  Show all experiences
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}

export default ExperiencesHome;
