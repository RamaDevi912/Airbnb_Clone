import React, { useState } from 'react';
import { Heart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const ListingCard = ({ listing }) => {
  const { id, _id, type, price, rating, isGuestFavorite, image } = listing;
  const listingId = id || _id;
  const [isLiked, setIsLiked] = useState(() => {
    try {
      const saved = localStorage.getItem('airbnb_wishlists');
      const list = saved ? JSON.parse(saved) : [];
      return list.includes(listingId);
    } catch {
      return false;
    }
  });

  const handleHeartClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      const saved = localStorage.getItem('airbnb_wishlists');
      let list = saved ? JSON.parse(saved) : [];
      let newLikedState = false;
      if (list.includes(listingId)) {
        list = list.filter(itemId => itemId !== listingId);
      } else {
        list.push(listingId);
        newLikedState = true;
      }
      localStorage.setItem('airbnb_wishlists', JSON.stringify(list));
      setIsLiked(newLikedState);
      window.dispatchEvent(new CustomEvent('wishlist-updated'));
    } catch (err) {
      console.error('Error saving wishlist:', err);
    }
  };

  const isExperience = listing.isExperience || ['experiences', 'airbnb_originals', 'happening_today', 'experiences_this_weekend'].includes(listing.category);
  const isService = listing.category === 'Photography' || listing.isService;
  const targetPath = isService 
    ? `/service/${listingId}` 
    : (isExperience ? `/experience/${listingId}` : `/listing/${listingId}`);
  const displayTitle = listing.title || type;

  return (
    <Link to={targetPath} className="listing-card-link">
      <div className="listing-card">

        {/* IMAGE */}
        <div className="image-container">
          <img src={image} alt={displayTitle} className="listing-image" />

          {isGuestFavorite && (
            <div className="guest-favorite-badge">
              Guest favorite
            </div>
          )}

          <button
            onClick={handleHeartClick}
            className="heart-button"
          >
            <Heart
              size={22}
              fill={isLiked ? "#FF385C" : "none"}
              stroke={isLiked ? "#FF385C" : "#ffffff"}
              strokeWidth={2}
            />
          </button>
        </div>

        {/* DETAILS */}
        <div className="listing-details">
          <div className="listing-header">
            <h3 className="listing-title">{displayTitle}</h3>

            <span className="listing-rating-inline">
              <Star size={12} fill="currentColor" />
              {rating?.toFixed(2)}
            </span>
          </div>

          <p className="listing-price">{price}</p>
        </div>

      </div>
    </Link>
  );
};

export default ListingCard;