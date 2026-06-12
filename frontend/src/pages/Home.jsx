import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import ListingRow from '../components/ListingRow';
import { ListingRowSkeleton } from '../components/ListingSkeleton';
import { getListings } from '../services/api';
import { Tag } from 'lucide-react';

function Home() {
  const navigate = useNavigate();
  const [listings, setListings] = useState([]);
  const [searchQuery, setSearchQuery] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch listings from backend using Axios service
  useEffect(() => {
    const fetchListings = async () => {
      try {
        setIsLoading(true);
        const data = await getListings(searchQuery || {});
        setListings(data);
        setError(null);
      } catch (err) {
        console.error('Error fetching listings:', err);
        setError('Could not load listings. Please make sure the backend is running at http://localhost:8000.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchListings();
  }, [searchQuery]);

  const handleSearch = (query) => {
    const params = new URLSearchParams();
    if (query.where) params.set('where', query.where);
    if (query.when) params.set('when', query.when);
    if (query.who) params.set('who', query.who);
    navigate(`/search?${params.toString()}`);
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
    { key: 'goa', title: "Popular homes in North Goa" },
    { key: 'lonavala', title: "Available in Lonavala this weekend" },
    { key: 'south_goa', title: "Stay in South Goa" },
    { key: 'alibag', title: "Available in Alibag this weekend" },
    { key: 'experiences', title: "Popular experiences nearby" },
    { key: 'karjat', title: "Homes in Karjat" },
    { key: 'pune', title: "Available in Pune this weekend" },
    { key: 'bengaluru', title: "Places to stay in Bengaluru" },
    { key: 'candolim', title: "Check out homes in Candolim" },
    { key: 'delhi', title: "Popular homes in New Delhi" }
  ];

  return (
    <main className="main-content">
      {/* Centered Search Bar */}
      <div className="search-section-wrapper">
        <SearchBar onSearch={handleSearch} />
      </div>

      {/* Dynamic Search Status if searching */}
      {searchQuery && searchQuery.where && (
        <div className="search-results-banner">
          <p>
            Showing results for "<strong>{searchQuery.where}</strong>"
            {searchQuery.when && ` • ${searchQuery.when}`}
            {searchQuery.who && ` • ${searchQuery.who} guests`}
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
          // Professional Skeleton Loaders matching Airbnb layout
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
                <h3>No listings found matching your search.</h3>
                <p>Try searching for general types like "Bungalow", "Villa", "Flat", or "Apartment".</p>
                <button className="reset-search-btn" onClick={() => setSearchQuery(null)}>
                  Show all homes
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}

export default Home;
