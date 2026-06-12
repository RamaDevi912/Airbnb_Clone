import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Star, Heart, Map, Settings, Tag, SlidersHorizontal } from 'lucide-react';
import { getListings } from '../services/api';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './SearchResults.css';

// Fix leaflet marker icon issues in raw installations
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const where = searchParams.get('where') || '';
  const when = searchParams.get('when') || '';
  const who = searchParams.get('who') || '';

  const [allListings, setAllListings] = useState([]);
  const [filteredListings, setFilteredListings] = useState([]);
  const [selectedListingId, setSelectedListingId] = useState(null);
  
  // Filter pills state
  const [activeFilters, setActiveFilters] = useState([]);
  const [feesIncluded, setFeesIncluded] = useState(true);
  
  // Pagination
  const [activePage, setActivePage] = useState(1);

  // Map refs
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersGroupRef = useRef(null);

  // Suggested filter pills matching the user screenshot
  const filterPills = [
    { key: 'washing_machine', label: 'Washing machine' },
    { key: 'wifi', label: 'Wifi' },
    { key: 'kitchen', label: 'Kitchen' },
    { key: 'pool', label: 'Pool' },
    { key: 'ac', label: 'Air conditioning' },
    { key: 'tv', label: 'TV' },
    { key: 'pets', label: 'Allows pets' },
    { key: 'parking', label: 'Free parking' },
    { key: 'instant', label: 'Instant Book' },
    { key: 'dryer', label: 'Tumble dryer' }
  ];

  // Helper: map listings to coordinates based on location name
  const getListingCoords = (listing, index) => {
    const loc = (listing.location || listing.title || '').toLowerCase();
    let base = [15.4989, 73.8278]; // default Goa coordinates
    
    if (loc.includes('goa')) {
      base = [15.4989, 73.8278];
    } else if (loc.includes('lonavala')) {
      base = [18.7481, 73.4072];
    } else if (loc.includes('alibag') || loc.includes('alibaug')) {
      base = [18.6584, 72.8777];
    } else if (loc.includes('bengaluru') || loc.includes('bangalore') || loc.includes('karnataka')) {
      base = [12.9716, 77.5946];
    } else if (loc.includes('mumbai') || loc.includes('navi mumbai') || loc.includes('thane')) {
      base = [19.0760, 72.8777];
    } else if (loc.includes('delhi') || loc.includes('new delhi')) {
      base = [28.6139, 77.2090];
    } else if (loc.includes('varanasi')) {
      base = [25.3176, 82.9739];
    } else if (loc.includes('karjat')) {
      base = [18.9102, 73.3281];
    } else if (loc.includes('pune')) {
      base = [18.5204, 73.8567];
    }
    
    // Spread coordinates slightly so markers don't sit directly on top of each other
    const angle = (index * 2 * Math.PI) / 8;
    const offset = 0.012 + (index * 0.002);
    return [
      base[0] + Math.sin(angle) * offset,
      base[1] + Math.cos(angle) * offset
    ];
  };

  // Fetch all listings once
  useEffect(() => {
    const fetchListings = async () => {
      try {
        const data = await getListings({});
        setAllListings(data);
      } catch (err) {
        console.error('Error fetching listings for search results:', err);
      }
    };
    fetchListings();
  }, []);

  // Filter listings based on URL query params + active filter pills
  useEffect(() => {
    let result = [...allListings];

    // Filter by destination search parameter (where)
    if (where.trim()) {
      const q = where.toLowerCase();
      result = result.filter(item => 
        (item.location || '').toLowerCase().includes(q) ||
        (item.title || '').toLowerCase().includes(q) ||
        (item.category || '').toLowerCase().includes(q)
      );
    }

    // Filter by active filter pills
    activeFilters.forEach(filter => {
      const key = filter.toLowerCase();
      result = result.filter(item => {
        const text = ((item.title || '') + ' ' + (item.description || '') + ' ' + (item.type || '')).toLowerCase();
        if (key === 'washing_machine') return text.includes('wash') || text.includes('laundry');
        if (key === 'wifi') return text.includes('wifi') || text.includes('internet');
        if (key === 'kitchen') return text.includes('kitchen') || text.includes('cook');
        if (key === 'pool') return text.includes('pool') || text.includes('swim');
        if (key === 'ac') return text.includes('air') || text.includes('ac');
        if (key === 'tv') return text.includes('tv') || text.includes('television');
        if (key === 'pets') return text.includes('pet') || text.includes('dog') || text.includes('cat');
        if (key === 'parking') return text.includes('park') || text.includes('garage');
        if (key === 'instant') return text.includes('instant') || item.rating > 4.8;
        if (key === 'dryer') return text.includes('dryer') || text.includes('warm');
        return true;
      });
    });

    setFilteredListings(result);
  }, [allListings, where, activeFilters]);

  // Listen for global navbar search event
  useEffect(() => {
    const handleGlobalSearch = (event) => {
      const query = event.detail;
      const params = new URLSearchParams();
      if (query.where) params.set('where', query.where);
      if (query.when) params.set('when', query.when);
      if (query.who) params.set('who', query.who);
      setSearchParams(params);
    };
    window.addEventListener('global-search', handleGlobalSearch);
    return () => window.removeEventListener('global-search', handleGlobalSearch);
  }, [setSearchParams]);

  // Initialize and update Leaflet Map
  useEffect(() => {
    if (!mapRef.current) return;

    // Initialize Map Instance once
    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapRef.current, {
        zoomControl: false,
        attributionControl: false
      }).setView([15.4989, 73.8278], 10);

      // Light CartoDB Voyager tiles (clean Google Maps style)
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        maxZoom: 19
      }).addTo(mapInstanceRef.current);

      L.control.zoom({
        position: 'bottomright'
      }).addTo(mapInstanceRef.current);

      markersGroupRef.current = L.layerGroup().addTo(mapInstanceRef.current);
    }

    // Clear previous markers and plot new ones
    if (markersGroupRef.current && mapInstanceRef.current) {
      markersGroupRef.current.clearLayers();

      if (filteredListings.length > 0) {
        const bounds = [];
        filteredListings.forEach((listing, index) => {
          const coords = getListingCoords(listing, index);
          bounds.push(coords);

          // Get numeric value from price string (e.g. "₹72,000 for 2 nights" -> "₹72,000")
          const priceStr = listing.price || '₹5,000';
          const matchPrice = priceStr.match(/₹[\d,]+/);
          const displayPrice = matchPrice ? matchPrice[0] : priceStr.split(' ')[0];

          const isSelected = selectedListingId === (listing.id || listing._id);
          const customIcon = L.divIcon({
            className: 'custom-price-marker',
            html: `<div class="price-marker-bubble ${isSelected ? 'highlighted' : ''}">${displayPrice}</div>`,
            iconSize: [60, 24],
            iconAnchor: [30, 12]
          });

          const marker = L.marker(coords, { icon: customIcon })
            .addTo(markersGroupRef.current)
            .bindPopup(`
              <div style="font-family: var(--font-sans); width: 140px;">
                <img src="${listing.image}" style="width: 100%; height: 75px; object-fit: cover; border-radius: 6px; margin-bottom: 6px;" />
                <strong style="font-size: 13px; color: var(--text-dark);">${listing.title || listing.type}</strong>
                <div style="font-size: 12px; margin-top: 4px; font-weight: bold; color: var(--primary-color);">${displayPrice}</div>
              </div>
            `);

          marker.on('click', () => {
            setSelectedListingId(listing.id || listing._id);
          });
        });

        if (bounds.length > 0) {
          mapInstanceRef.current.fitBounds(bounds, { padding: [40, 40] });
        }
      }
    }
  }, [filteredListings, selectedListingId]);

  // Clean up Map instance on unmount
  useEffect(() => {
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  const toggleFilterPill = (filterKey) => {
    if (activeFilters.includes(filterKey)) {
      setActiveFilters(activeFilters.filter(k => k !== filterKey));
    } else {
      setActiveFilters([...activeFilters, filterKey]);
    }
  };

  const handleCardClick = (listingId) => {
    setSelectedListingId(listingId);
  };

  // Heart button like toggles
  const [likes, setLikes] = useState({});
  const toggleLike = (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    setLikes(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="search-results-container">
      {/* FILTER PILLS ROW */}
      <div className="filter-bar-wrapper">
        <div className="filter-pills-container">
          <button className="filter-pill" style={{ border: '1px solid var(--text-dark)' }}>
            <SlidersHorizontal size={14} className="filter-pill-icon" />
            Filters
          </button>
          <div style={{ width: '1px', height: '20px', backgroundColor: 'var(--border-light)', margin: '0 4px' }} />
          {filterPills.map(pill => {
            const isActive = activeFilters.includes(pill.key);
            return (
              <button 
                key={pill.key}
                className={`filter-pill ${isActive ? 'active' : ''}`}
                onClick={() => toggleFilterPill(pill.key)}
              >
                {pill.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* SPLIT LAYOUT CONTAINER */}
      <div className="search-split-content">
        
        {/* LEFT LIST COLUMN */}
        <div className="results-list-column">
          
          <div className="results-header-info">
            <span className="results-count-text">
              {filteredListings.length > 0 
                ? `Over ${filteredListings.length} homes within map area` 
                : 'No homes found within map area'}
            </span>

            {/* Taxes toggle banner */}
            <div className="price-fees-banner">
              <div className="fees-left-info">
                <Tag size={16} style={{ color: 'var(--primary-color)' }} />
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '14px', fontWeight: 600 }}>Prices include all fees</span>
                  <span className="fees-desc-text">Select listings may have other fees before taxes.</span>
                </div>
              </div>
              <label className="fee-toggle-switch">
                <input 
                  type="checkbox"
                  checked={feesIncluded}
                  onChange={(e) => setFeesIncluded(e.target.checked)}
                />
                <span className="fee-toggle-slider"></span>
              </label>
            </div>
          </div>

          {/* Stay listings list */}
          {filteredListings.length > 0 ? (
            <div className="search-results-grid">
              {filteredListings.map((listing, index) => {
                const listingId = listing.id || listing._id;
                const isSelected = selectedListingId === listingId;
                const isLiked = !!likes[listingId];
                
                // Construct clean metadata text matching real airbnb layout
                const displayTitle = listing.title || listing.type;
                const displayDesc = listing.description || 'Entire villa hosted by local host';
                const displayRooms = `${listing.bedrooms || 1} bedroom • ${listing.guests || 2} guests • ${listing.bathrooms || 1} bathroom`;

                return (
                  <div 
                    key={listingId}
                    className={`listing-card-link ${isSelected ? 'highlighted' : ''}`}
                    onClick={() => handleCardClick(listingId)}
                    style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
                  >
                    <div className="listing-card" style={{ border: isSelected ? '2px solid var(--primary-color)' : 'none', borderRadius: '12px' }}>
                      <div className="image-container">
                        <img src={listing.image} alt={displayTitle} className="listing-image" />
                        
                        {listing.isGuestFavorite && (
                          <div className="guest-favorite-badge">
                            Guest favorite
                          </div>
                        )}

                        <button 
                          className="heart-button"
                          onClick={(e) => toggleLike(e, listingId)}
                        >
                          <Heart 
                            size={22} 
                            fill={isLiked ? "#FF385C" : "none"} 
                            stroke={isLiked ? "#FF385C" : "#ffffff"} 
                            strokeWidth={2}
                          />
                        </button>
                      </div>

                      <div className="listing-details" style={{ padding: '12px 4px' }}>
                        <div className="listing-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <h3 className="listing-title" style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-dark)' }}>
                            {displayTitle}
                          </h3>
                          <span className="listing-rating-inline" style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '13px' }}>
                            <Star size={12} fill="currentColor" />
                            {listing.rating?.toFixed(2) || '4.95'}
                          </span>
                        </div>
                        <p style={{ fontSize: '13px', color: 'var(--text-light)', margin: '4px 0 2px 0', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                          {displayDesc}
                        </p>
                        <p style={{ fontSize: '12px', color: 'var(--text-light)', marginBottom: '8px' }}>
                          {displayRooms}
                        </p>
                        <p className="listing-price" style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-dark)' }}>
                          {listing.price}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="empty-results-fallback">
              <span className="empty-title">No matching homes found</span>
              <span className="empty-desc">Try clearing your filter pills or expanding your search destination area.</span>
              <button 
                className="empty-reset-btn"
                onClick={() => {
                  setActiveFilters([]);
                  const params = new URLSearchParams();
                  setSearchParams(params);
                }}
              >
                Clear all filters
              </button>
            </div>
          )}

          {/* SEARCH PAGINATION */}
          {filteredListings.length > 0 && (
            <div className="search-pagination-container">
              <button className="pag-btn" disabled>&lt;</button>
              <button className={`pag-btn ${activePage === 1 ? 'active' : ''}`} onClick={() => setActivePage(1)}>1</button>
              <button className={`pag-btn ${activePage === 2 ? 'active' : ''}`} onClick={() => setActivePage(2)}>2</button>
              <button className={`pag-btn ${activePage === 3 ? 'active' : ''}`} onClick={() => setActivePage(3)}>3</button>
              <button className={`pag-btn ${activePage === 4 ? 'active' : ''}`} onClick={() => setActivePage(4)}>4</button>
              <span className="pag-dots">...</span>
              <button className="pag-btn" onClick={() => setActivePage(15)}>15</button>
              <button className="pag-btn" onClick={() => setActivePage(prev => Math.min(prev + 1, 15))}>&gt;</button>
            </div>
          )}

        </div>

        {/* RIGHT MAP COLUMN */}
        <div className="results-map-column">
          <div ref={mapRef} className="results-map-container" id="map-container"></div>
        </div>

      </div>
    </div>
  );
}

export default SearchResults;
