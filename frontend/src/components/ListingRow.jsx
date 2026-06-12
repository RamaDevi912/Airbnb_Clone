import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import ListingCard from './ListingCard';

const ListingRow = ({ title, listings }) => {
  const scrollContainerRef = useRef(null);

  const scroll = (direction) => {
    const container = scrollContainerRef.current;
    if (container) {
      const scrollAmount = 300 * 2; // Scroll two cards at a time
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="listing-row-container">
      <div className="listing-row-header">
        <h2 className="listing-row-title">
          {title}
          <button className="title-arrow-btn" aria-label="View details">
            <ArrowRight className="title-arrow-icon" size={12} />
          </button>
        </h2>
        <div className="scroll-controls">
          <button 
            className="scroll-btn prev-btn" 
            onClick={() => scroll('left')} 
            aria-label="Scroll left"
          >
            <ChevronLeft size={18} />
          </button>
          <button 
            className="scroll-btn next-btn" 
            onClick={() => scroll('right')} 
            aria-label="Scroll right"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
      <div className="listing-row-scroll-wrapper" ref={scrollContainerRef}>
        {listings.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>
    </div>
  );
};

export default ListingRow;
