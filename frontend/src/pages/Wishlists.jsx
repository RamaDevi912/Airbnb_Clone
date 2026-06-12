import React, { useState, useEffect } from 'react';
import { getListings } from '../services/api';
import ListingCard from '../components/ListingCard';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Wishlists.css';

function Wishlists() {
  const [wishlistListings, setWishlistListings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchWishlistItems = async () => {
    try {
      setIsLoading(true);
      const saved = localStorage.getItem('airbnb_wishlists');
      const wishlistIds = saved ? JSON.parse(saved) : [];

      if (wishlistIds.length === 0) {
        setWishlistListings([]);
        setIsLoading(false);
        return;
      }

      // Fetch all listings and filter on client side
      const allListings = await getListings({});
      const filtered = allListings.filter(listing => {
        const id = listing.id || listing._id;
        return wishlistIds.includes(id);
      });
      
      setWishlistListings(filtered);
    } catch (err) {
      console.error('Error fetching wishlist items:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlistItems();

    // Listen for updates when hearts are clicked elsewhere
    window.addEventListener('wishlist-updated', fetchWishlistItems);
    return () => {
      window.removeEventListener('wishlist-updated', fetchWishlistItems);
    };
  }, []);

  if (isLoading) {
    return (
      <div className="wishlists-loading-container">
        <div className="spinner"></div>
        <p>Loading your wishlists...</p>
      </div>
    );
  }

  return (
    <main className="main-content">
      <div className="wishlists-page-container">
        <h1 className="wishlists-page-title">Wishlists</h1>

        {wishlistListings.length === 0 ? (
          <div className="wishlists-empty-state">
            <div className="empty-heart-circle">
              <Heart size={48} fill="#ff385c" stroke="#ff385c" />
            </div>
            <h2>Create your first wishlist</h2>
            <p>As you search, click the heart icon on your favorite places or experiences to save them here.</p>
            <Link to="/" className="find-stays-btn">Start exploring</Link>
          </div>
        ) : (
          <div className="wishlists-grid">
            {wishlistListings.map(listing => (
              <ListingCard key={listing.id || listing._id} listing={listing} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default Wishlists;
