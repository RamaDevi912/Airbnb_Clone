import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getListingById, createBooking } from '../services/api';
import { 
  Star, MapPin, Heart, Share, Wifi, Tv, Wind, 
  Car, Shield, ArrowLeft, Loader, Flame, CheckCircle, Calendar, Users
} from 'lucide-react';
import './ListingDetails.css';

function ListingDetails() {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Booking Card States
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('1');
  const [bookingStatus, setBookingStatus] = useState(null); // 'loading', 'success', 'error'

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setIsLoading(true);
        const data = await getListingById(id);
        setListing(data);
        setError(null);
      } catch (err) {
        console.error('Error fetching listing details:', err);
        setError('Could not retrieve details for this home.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  if (isLoading) {
    return (
      <div className="details-loading">
        <Loader className="spinner-icon" size={40} />
        <p>Loading home details...</p>
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div className="details-error">
        <h2>Oops!</h2>
        <p>{error || 'Listing not found.'}</p>
        <Link to="/" className="back-btn"><ArrowLeft size={16} /> Back to explore</Link>
      </div>
    );
  }

  // Pad photos to 5 for the grid using curated Unsplash interior shots
  const allImages = listing.images && listing.images.length > 0 ? listing.images : [listing.image];
  const placeholderInteriors = [
    "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=600&q=80"
  ];
  
  const finalImages = [...allImages];
  while (finalImages.length < 5) {
    finalImages.push(placeholderInteriors[(finalImages.length - allImages.length) % placeholderInteriors.length]);
  }
  const displayImages = finalImages.slice(0, 5);

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    if (!checkIn || !checkOut) {
      alert('Please select check-in and check-out dates.');
      return;
    }

    try {
      setBookingStatus('loading');
      await createBooking({
        listingId: listing.id || id,
        where: listing.location,
        dates: `${checkIn} to ${checkOut}`,
        guests: `${guests} guests`,
        totalPrice: listing.price.split(' ')[0] // extract the base price
      });
      setBookingStatus('success');
    } catch (err) {
      console.error(err);
      setBookingStatus('error');
    }
  };

  return (
    <div className="details-page-container">
      {/* Title & Top Metadata */}
      <div className="details-header-section">
        <Link to="/" className="details-back-link">
          <ArrowLeft size={16} /> Back to home
        </Link>
        
        <h1 className="details-title">{listing.title || listing.type}</h1>
        
        <div className="details-meta-row">
          <div className="details-meta-left">
            <span className="meta-rating">
              <Star size={14} fill="currentColor" /> {listing.rating.toFixed(2)}
            </span>
            <span className="meta-separator">•</span>
            {listing.isGuestFavorite && (
              <>
                <span className="meta-badge"><Flame size={14} /> Guest favorite</span>
                <span className="meta-separator">•</span>
              </>
            )}
            <span className="meta-location">
              <MapPin size={14} /> {listing.location}
            </span>
          </div>
          <div className="details-meta-right">
            <button className="meta-action-btn"><Share size={14} /> Share</button>
            <button className="meta-action-btn"><Heart size={14} /> Save</button>
          </div>
        </div>
      </div>

      {/* Image Gallery Grid (1 large, 4 small) */}
      <div className="details-image-grid">
        <div className="grid-large-photo">
          <img src={displayImages[0]} alt="Main listing view" />
        </div>
        <div className="grid-small-photos-container">
          <div className="grid-small-photo"><img src={displayImages[1]} alt="Interior view" /></div>
          <div className="grid-small-photo"><img src={displayImages[2]} alt="Kitchen view" /></div>
          <div className="grid-small-photo"><img src={displayImages[3]} alt="Bathroom view" /></div>
          <div className="grid-small-photo"><img src={displayImages[4]} alt="Bedroom view" /></div>
        </div>
      </div>

      {/* Two Column Content Layout */}
      <div className="details-content-columns">
        
        {/* Left Column: Home Specs & Amenities */}
        <div className="details-left-column">
          <div className="host-intro-section">
            <div className="host-text">
              <h2>Entire home hosted by Superhost</h2>
              <p>
                {listing.guests || 4} guests • {listing.bedrooms || 2} bedrooms • {listing.bathrooms || 2} bathrooms
              </p>
            </div>
            <div className="host-avatar">
              <span className="avatar-placeholder">👤</span>
            </div>
          </div>

          <hr className="divider-line" />

          {/* Highlight features */}
          <div className="highlight-item">
            <Flame className="highlight-icon" />
            <div>
              <h3>Guest favorite</h3>
              <p>One of the most loved homes on Airbnb based on ratings and reviews.</p>
            </div>
          </div>
          <div className="highlight-item">
            <CheckCircle className="highlight-icon" />
            <div>
              <h3>Self check-in</h3>
              <p>Check yourself in with the smart lock/keypad.</p>
            </div>
          </div>

          <hr className="divider-line" />

          {/* Listing Description */}
          <div className="description-section">
            <h3>About this place</h3>
            <p className="description-text">
              {listing.description || 
                "Relax with the whole family at this peaceful place to stay. Designed with modern aesthetics, premium fittings, and absolute comfort in mind. Enjoy beautiful sunset views and proximity to local tourist attractions."}
            </p>
          </div>

          <hr className="divider-line" />

          {/* Amenities Grid */}
          <div className="amenities-section">
            <h3>What this place offers</h3>
            <div className="amenities-grid">
              <div className="amenity-item"><Wifi size={18} /> <span>High-speed Wifi</span></div>
              <div className="amenity-item"><Tv size={18} /> <span>HD TV with Netflix</span></div>
              <div className="amenity-item"><Wind size={18} /> <span>Air conditioning</span></div>
              <div className="amenity-item"><Car size={18} /> <span>Free parking on premises</span></div>
              <div className="amenity-item"><Shield size={18} /> <span>Security cameras</span></div>
              <div className="amenity-item"><Calendar size={18} /> <span>Long term stays allowed</span></div>
            </div>
          </div>
        </div>

        {/* Right Column: Checkout Pricing Card */}
        <div className="details-right-column">
          <div className="booking-card-sticky">
            <div className="booking-card-header">
              <span className="booking-price-big">{listing.price.split(' ')[0]}</span>
              <span className="booking-price-label">night</span>
            </div>

            {bookingStatus === 'success' ? (
              <div className="booking-success-message">
                <CheckCircle size={28} color="#27ae60" />
                <h3>Reservation Confirmed!</h3>
                <p>Your dates have been booked successfully. Have a wonderful stay!</p>
                <button onClick={() => setBookingStatus(null)} className="clear-search-btn">Book another trip</button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="booking-form">
                <div className="date-inputs-container">
                  <div className="date-input-box">
                    <label>CHECK-IN</label>
                    <input 
                      type="date" 
                      required 
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                    />
                  </div>
                  <div className="date-input-box">
                    <label>CHECKOUT</label>
                    <input 
                      type="date" 
                      required 
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                    />
                  </div>
                </div>

                <div className="guests-input-box">
                  <label>GUESTS</label>
                  <select 
                    value={guests} 
                    onChange={(e) => setGuests(e.target.value)}
                  >
                    <option value="1">1 guest</option>
                    <option value="2">2 guests</option>
                    <option value="3">3 guests</option>
                    <option value="4">4 guests</option>
                  </select>
                </div>

                <button 
                  type="submit" 
                  className="reserve-button" 
                  disabled={bookingStatus === 'loading'}
                >
                  {bookingStatus === 'loading' ? 'Processing...' : 'Reserve'}
                </button>

                <p className="wont-charge-notice">You won't be charged yet</p>

                <div className="price-breakdown">
                  <div className="price-item">
                    <span>{listing.price.split(' ')[0]} x 2 nights</span>
                    <span>{listing.price.split(' ')[0]}</span>
                  </div>
                  <div className="price-item">
                    <span>Cleaning fee</span>
                    <span>₹999</span>
                  </div>
                  <div className="price-item">
                    <span>Airbnb service fee</span>
                    <span>₹1,500</span>
                  </div>
                  <hr />
                  <div className="price-item total-item">
                    <span>Total before taxes</span>
                    <span>{listing.price.split(' ')[0]}</span>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default ListingDetails;
