import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getListingById, createBooking } from '../services/api';
import { 
  Star, MapPin, Heart, Share2, Wifi, Tv, Wind, 
  Car, Shield, ArrowLeft, Loader, Flame, CheckCircle, Calendar, Users, Trophy, Sparkles, AlertCircle,
  Receipt, Printer, X, ChevronLeft, ChevronRight
} from 'lucide-react';
import './ListingDetails.css';

function ListingDetails() {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Date booking states
  const [selectedCheckIn, setSelectedCheckIn] = useState(null); // Date object or day number
  const [selectedCheckOut, setSelectedCheckOut] = useState(null); // Date object or day number
  const [guests, setGuests] = useState('1');
  const [bookingStatus, setBookingStatus] = useState(null); // 'loading', 'success', 'error'
  const [createdBooking, setCreatedBooking] = useState(null);
  const [selectedReceiptTrip, setSelectedReceiptTrip] = useState(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);
  
  const [isLiked, setIsLiked] = useState(false);
  const [showToast, setShowToast] = useState(false);
  
  const [currentUser] = useState(() => {
    const saved = localStorage.getItem('airbnb_user');
    return saved ? JSON.parse(saved) : { name: 'Guest User', email: 'guest@airbnb-clone.com' };
  });

  const handlePrintReceipt = () => {
    window.print();
  };
  
  const calendarRef = useRef(null);

  useEffect(() => {
    if (!listing) return;
    const saved = localStorage.getItem('airbnb_wishlists');
    const wishlistIds = saved ? JSON.parse(saved) : [];
    setIsLiked(wishlistIds.includes(listing.id || listing._id));
  }, [listing]);

  const handleToggleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const saved = localStorage.getItem('airbnb_wishlists');
    let wishlistIds = saved ? JSON.parse(saved) : [];
    const listingId = listing.id || listing._id;

    if (wishlistIds.includes(listingId)) {
      wishlistIds = wishlistIds.filter(id => id !== listingId);
      setIsLiked(false);
    } else {
      wishlistIds.push(listingId);
      setIsLiked(true);
    }

    localStorage.setItem('airbnb_wishlists', JSON.stringify(wishlistIds));
    window.dispatchEvent(new Event('wishlist-updated'));
  };

  const handleShare = async () => {
    const shareData = {
      title: listing?.title || 'Airbnb Stay',
      text: `Check out this stay on Airbnb: ${listing?.title || ''}`,
      url: window.location.href
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
      }
    } catch (err) {
      console.error('Error sharing:', err);
    }
  };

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

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (isLoading) {
    return (
      <div className="details-loading" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '50vh', gap: '16px' }}>
        <Loader className="spinner-icon" size={40} style={{ animation: 'spin 1s linear infinite' }} />
        <p>Loading home details...</p>
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div className="details-error" style={{ textAlign: 'center', padding: '40px' }}>
        <h2>Oops!</h2>
        <p>{error || 'Listing not found.'}</p>
        <Link to="/" className="back-btn"><ArrowLeft size={16} /> Back to explore</Link>
      </div>
    );
  }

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

  // Parse price value (remove symbols/words for math calculations)
  const basePriceString = listing.price.replace(/[^\d]/g, '');
  const priceValue = parseInt(basePriceString, 10) || 14003;

  // Nights calculation
  let totalNights = 2; // Default fallback matching screenshots
  if (selectedCheckIn && selectedCheckOut) {
    totalNights = selectedCheckOut - selectedCheckIn;
  }

  const rentTotal = priceValue * totalNights;
  const cleaningFee = 999;
  const serviceFee = 1500;
  const grandTotal = rentTotal + cleaningFee + serviceFee;

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    if (!selectedCheckIn || !selectedCheckOut) {
      // Scroll to calendar
      calendarRef.current?.scrollIntoView({ behavior: 'smooth' });
      window.showToast('Please select check-in and check-out dates on the calendar first.');
      return;
    }

    try {
      const currentUser = JSON.parse(localStorage.getItem('airbnb_user') || 'null');
      setBookingStatus('loading');
      const response = await createBooking({
        listingId: listing.id || id,
        where: listing.location,
        dates: `July ${selectedCheckIn}, 2026 to July ${selectedCheckOut}, 2026`,
        guests: `${guests} guests`,
        totalPrice: `₹${grandTotal.toLocaleString('en-IN')}`,
        userEmail: currentUser ? currentUser.email : 'guest@airbnb-clone.com'
      });
      setCreatedBooking(response);
      setBookingStatus('success');
    } catch (err) {
      console.error(err);
      setBookingStatus('error');
    }
  };

  const scrollSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Calendar render helper (July & August 2026)
  const julyDays = Array.from({ length: 31 }, (_, i) => i + 1);
  const augustDays = Array.from({ length: 31 }, (_, i) => i + 1);

  // Month starts offset (July 2026 starts on Wednesday = 3 empty slots, August starts on Saturday = 6 empty slots)
  const julyOffset = 3;
  const augustOffset = 6;

  const handleDateClick = (day, month) => {
    if (month !== 'july') return; // For simplicity in selection demo
    if (!selectedCheckIn || (selectedCheckIn && selectedCheckOut)) {
      setSelectedCheckIn(day);
      setSelectedCheckOut(null);
    } else if (selectedCheckIn && !selectedCheckOut) {
      if (day > selectedCheckIn) {
        setSelectedCheckOut(day);
      } else {
        setSelectedCheckIn(day);
      }
    }
  };

  const isDaySelected = (day, month) => {
    if (month !== 'july') return false;
    return selectedCheckIn === day || selectedCheckOut === day;
  };

  const isDayInRange = (day, month) => {
    if (month !== 'july') return false;
    if (!selectedCheckIn || !selectedCheckOut) return false;
    return day > selectedCheckIn && day < selectedCheckOut;
  };

  return (
    <div className="details-page-container">
      {/* Back to explore row */}
      <div className="details-header-section">
        <Link to="/" className="details-back-link">
          <ArrowLeft size={16} /> Back to explore
        </Link>
        <h1 className="details-title">{listing.title || listing.type}</h1>
        
        <div className="details-meta-row">
          <div className="details-meta-left">
            <span className="meta-rating">
              <Star size={14} fill="currentColor" /> {listing.rating ? listing.rating.toFixed(2) : '4.98'}
            </span>
            <span className="meta-separator">•</span>
            {listing.isGuestFavorite && (
              <>
                <span className="meta-badge"><Flame size={14} /> Guest favorite</span>
                <span className="meta-separator">•</span>
              </>
            )}
            <span className="meta-location" onClick={() => scrollSection('location-map-section')}>
              <MapPin size={14} /> {listing.location}
            </span>
          </div>
          <div className="details-meta-right">
            <button className="meta-action-btn" onClick={handleShare}><Share2 size={14} /> Share</button>
            <button className="meta-action-btn" onClick={handleToggleLike}>
              <Heart size={14} fill={isLiked ? "#ff385c" : "none"} stroke={isLiked ? "#ff385c" : "currentColor"} />
              <span>{isLiked ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Image Gallery Grid (1 large, 4 small) */}
      <div className="details-image-grid" id="photos-section">
        <div className="grid-large-photo" style={{ cursor: 'pointer' }} onClick={() => setActivePhotoIndex(0)}>
          <img src={displayImages[0]} alt="Main listing view" />
        </div>
        <div className="grid-small-photos-container">
          <div className="grid-small-photo" style={{ cursor: 'pointer' }} onClick={() => setActivePhotoIndex(1)}><img src={displayImages[1]} alt="Interior view" /></div>
          <div className="grid-small-photo" style={{ cursor: 'pointer' }} onClick={() => setActivePhotoIndex(2)}><img src={displayImages[2]} alt="Kitchen view" /></div>
          <div className="grid-small-photo" style={{ cursor: 'pointer' }} onClick={() => setActivePhotoIndex(3)}><img src={displayImages[3]} alt="Bathroom view" /></div>
          <div className="grid-small-photo" style={{ cursor: 'pointer' }} onClick={() => setActivePhotoIndex(4)}><img src={displayImages[4]} alt="Bedroom view" /></div>
        </div>
        <button className="show-all-photos-btn" onClick={() => setActivePhotoIndex(0)}>
          Show all photos
        </button>
      </div>

      {/* Sticky Subnav Tabs */}
      <div className="details-sticky-subnav">
        <span className="subnav-link" onClick={() => scrollSection('photos-section')}>Photos</span>
        <span className="subnav-link" onClick={() => scrollSection('amenities-section')}>Amenities</span>
        <span className="subnav-link" onClick={() => scrollSection('reviews-section')}>Reviews</span>
        <span className="subnav-link" onClick={() => scrollSection('location-map-section')}>Location</span>
        
        <div className="subnav-reserve-widget">
          <div className="subnav-price-info">
            <span className="subnav-price-amt">₹{priceValue.toLocaleString('en-IN')} / night</span>
            <span className="subnav-price-rating"><Star size={10} fill="currentColor" /> 4.98</span>
          </div>
          <button className="subnav-reserve-btn" onClick={() => calendarRef.current?.scrollIntoView({ behavior: 'smooth' })}>
            Reserve
          </button>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="details-content-columns">
        
        {/* Left Column */}
        <div className="details-left-column">
          
          {/* Host Info */}
          <div className="host-intro-section">
            <div className="host-text">
              <h2>Entire home hosted by Geetika</h2>
              <p>
                {listing.guests || 12} guests • {listing.bedrooms || 4} bedrooms • {listing.bedrooms || 4} beds • {listing.bathrooms || 4} bathrooms
              </p>
            </div>
            <div className="host-avatar">
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80" alt="Host avatar" />
            </div>
          </div>

          <hr className="divider-line" />

          {/* Highlight badges matching screenshots */}
          <div className="highlight-item">
            <Trophy className="highlight-icon" size={24} />
            <div>
              <h3>Top 10% of homes</h3>
              <p>This home is highly ranked based on ratings, reviews and reliability.</p>
            </div>
          </div>
          <div className="highlight-item">
            <Sparkles className="highlight-icon" size={24} />
            <div>
              <h3>Amazing outdoor space</h3>
              <p>Guests mention the garden, outdoor area and pool as highlights.</p>
            </div>
          </div>
          <div className="highlight-item">
            <Wind className="highlight-icon" size={24} />
            <div>
              <h3>Designed for staying cool</h3>
              <p>Beat the heat with the smart central A/C and premium ventilation.</p>
            </div>
          </div>

          <hr className="divider-line" />

          {/* About description */}
          <div className="description-section">
            <h3>About this place</h3>
            <p className="description-text">
              {listing.description || "La Dolce villa is where sunshine, sea breeze, and a little everyday magic come together. Just five minutes from the local hotspots, this airy, light-filled home is perfect for slow mornings, beachy afternoons, and starry nights. Enjoy modern features, smart home fixtures, and complete access to private pools and terraces."}
            </p>
            <button className="show-more-btn" onClick={() => window.showToast("Expanding description details...")}>Show more</button>
          </div>

          <hr className="divider-line" />

          {/* Amenities offered */}
          <div className="amenities-section" id="amenities-section">
            <h3>What this place offers</h3>
            <div className="amenities-grid">
              <div className="amenity-item"><Wifi size={18} /> <span>High-speed Wifi</span></div>
              <div className="amenity-item"><Tv size={18} /> <span>HD TV with streaming</span></div>
              <div className="amenity-item"><Wind size={18} /> <span>Air conditioning</span></div>
              <div className="amenity-item"><Car size={18} /> <span>Free private parking</span></div>
              <div className="amenity-item"><Shield size={18} /> <span>Security cameras</span></div>
              <div className="amenity-item"><Calendar size={18} /> <span>Long term stays allowed</span></div>
            </div>
          </div>

          <hr className="divider-line" />

          {/* Interactive Calendar Grid */}
          <div className="calendar-section" ref={calendarRef}>
            <div className="calendar-header-row">
              <h3>
                {selectedCheckIn && selectedCheckOut 
                  ? `${totalNights} nights in Lonavala` 
                  : 'Select dates'}
              </h3>
              <p>
                {selectedCheckIn && selectedCheckOut 
                  ? `July ${selectedCheckIn}, 2026 - July ${selectedCheckOut}, 2026` 
                  : 'Add your travel dates for exact pricing'}
              </p>
            </div>

            <div className="calendar-months-grid">
              {/* July 2026 */}
              <div className="calendar-month">
                <span className="calendar-month-name">July 2026</span>
                <div className="calendar-weekdays">
                  <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
                </div>
                <div className="calendar-days-grid">
                  {/* empty offsets */}
                  {Array.from({ length: julyOffset }).map((_, i) => (
                    <div key={`july-empty-${i}`} className="calendar-day-cell empty"></div>
                  ))}
                  {/* july days */}
                  {julyDays.map((day) => {
                    const isSelected = isDaySelected(day, 'july');
                    const isInRange = isDayInRange(day, 'july');
                    return (
                      <div 
                        key={`july-${day}`} 
                        className={`calendar-day-cell ${isSelected ? 'selected' : ''} ${isInRange ? 'in-range' : ''}`}
                        onClick={() => handleDateClick(day, 'july')}
                      >
                        {day}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* August 2026 */}
              <div className="calendar-month">
                <span className="calendar-month-name">August 2026</span>
                <div className="calendar-weekdays">
                  <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
                </div>
                <div className="calendar-days-grid">
                  {/* empty offsets */}
                  {Array.from({ length: augustOffset }).map((_, i) => (
                    <div key={`aug-empty-${i}`} className="calendar-day-cell empty"></div>
                  ))}
                  {/* august days */}
                  {augustDays.map((day) => (
                    <div 
                      key={`aug-${day}`} 
                      className="calendar-day-cell"
                      onClick={() => window.showToast("August booking is not open for selection yet!")}
                    >
                      {day}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="calendar-footer-row">
              <button className="clear-dates-btn" onClick={() => { setSelectedCheckIn(null); setSelectedCheckOut(null); }}>
                Clear dates
              </button>
            </div>
          </div>

        </div>

        {/* Right Checkout Card Column */}
        <div className="details-right-column">
          <div className="booking-card-sticky">
            <div className="price-include-fees-banner">
              <AlertCircle size={16} />
              <span>Prices include all fees</span>
            </div>

            <div className="booking-card-header">
              <span className="booking-price-big">₹{priceValue.toLocaleString('en-IN')}</span>
              <span className="booking-price-label">night</span>
            </div>

            {bookingStatus === 'success' ? (
              <div className="booking-success-message" style={{ textAlign: 'center', padding: '16px 0' }}>
                <CheckCircle size={40} color="#27ae60" style={{ margin: '0 auto 12px auto' }} />
                <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>Booking Confirmed!</h3>
                <p style={{ fontSize: '13px', color: 'var(--text-light)', lineHeight: '1.4' }}>Your reservation is successful. Have an amazing trip!</p>
                {createdBooking && (
                  <button 
                    onClick={() => setSelectedReceiptTrip(createdBooking)} 
                    className="reserve-button" 
                    style={{ marginTop: '16px', background: '#222222', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', width: '100%' }}
                  >
                    <Receipt size={16} />
                    <span>Download Receipt</span>
                  </button>
                )}
                <button onClick={() => setBookingStatus(null)} className="reserve-button" style={{ marginTop: '12px', background: 'transparent', color: '#222222', border: '1px solid #222222', width: '100%' }}>Book another trip</button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="booking-form">
                <div className="date-inputs-container" onClick={() => calendarRef.current?.scrollIntoView({ behavior: 'smooth' })}>
                  <div className="date-input-box">
                    <label>CHECK-IN</label>
                    <span>{selectedCheckIn ? `10/07/2026` : 'Add date'}</span>
                  </div>
                  <div className="date-input-box">
                    <label>CHECKOUT</label>
                    <span>{selectedCheckOut ? `12/07/2026` : 'Add date'}</span>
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
                    <option value="12">12 guests</option>
                  </select>
                </div>

                <button 
                  type="submit" 
                  className="reserve-button" 
                  style={{ marginTop: '16px' }}
                  disabled={bookingStatus === 'loading'}
                >
                  {bookingStatus === 'loading' ? 'Processing...' : 'Reserve'}
                </button>

                <p className="wont-charge-notice">You won't be charged yet</p>

                <div className="price-breakdown">
                  <div className="price-item">
                    <span style={{ textDecoration: 'underline' }}>₹{priceValue.toLocaleString('en-IN')} x {totalNights} nights</span>
                    <span>₹{rentTotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="price-item">
                    <span style={{ textDecoration: 'underline' }}>Cleaning fee</span>
                    <span>₹{cleaningFee}</span>
                  </div>
                  <div className="price-item">
                    <span style={{ textDecoration: 'underline' }}>Airbnb service fee</span>
                    <span>₹{serviceFee}</span>
                  </div>
                  <hr />
                  <div className="price-item total-item">
                    <span>Total before taxes</span>
                    <span>₹{grandTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>

      </div>

      <hr className="divider-line" />

      {/* Guest Favourite Wreath Banner Row */}
      <div className="rating-wreath-section" id="reviews-section">
        <div className="wreath-container">
          {/* Gold Wreath Olive branch Left */}
          <svg className="wreath-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M6 18c0-3.3 1.3-6.5 3.5-8.8A12.4 12.4 0 0 1 18 6" strokeLinecap="round"/>
            <path d="M8 14c.5-1.5 1.5-2.8 2.8-3.8A10.4 10.4 0 0 1 17 8" strokeLinecap="round"/>
            <path d="M10 11c1-1 2.3-1.8 3.8-2.2A8.4 8.4 0 0 1 16 8.5" strokeLinecap="round"/>
          </svg>
          
          <span className="wreath-score">4.98</span>
          
          {/* Gold Wreath Olive branch Right */}
          <svg className="wreath-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ transform: 'scaleX(-1)' }}>
            <path d="M6 18c0-3.3 1.3-6.5 3.5-8.8A12.4 12.4 0 0 1 18 6" strokeLinecap="round"/>
            <path d="M8 14c.5-1.5 1.5-2.8 2.8-3.8A10.4 10.4 0 0 1 17 8" strokeLinecap="round"/>
            <path d="M10 11c1-1 2.3-1.8 3.8-2.2A8.4 8.4 0 0 1 16 8.5" strokeLinecap="round"/>
          </svg>
        </div>
        
        <h2 className="wreath-badge-title">Guest favourite</h2>
        <p className="wreath-badge-subtitle">
          This home is in the top 10% of eligible listings based on ratings, reviews and reliability.
        </p>
        <span className="wreath-badge-link" onClick={() => window.showToast("Showing full ratings breakdown details...")}>Show all ratings</span>
      </div>

      {/* Review Scroll filter tags */}
      <div className="rating-scroll-container">
        <span className="rating-tag-badge">🏝️ Beach <span style={{ color: 'var(--text-light)', fontSize: '11px' }}>18</span></span>
        <span className="rating-tag-badge">🤝 Hospitality <span style={{ color: 'var(--text-light)', fontSize: '11px' }}>27</span></span>
        <span className="rating-tag-badge">✨ Cleanliness <span style={{ color: 'var(--text-light)', fontSize: '11px' }}>18</span></span>
        <span className="rating-tag-badge">📍 Location <span style={{ color: 'var(--text-light)', fontSize: '11px' }}>15</span></span>
        <span className="rating-tag-badge">🏡 Decor <span style={{ color: 'var(--text-light)', fontSize: '11px' }}>9</span></span>
        <span className="rating-tag-badge">🍳 Kitchen <span style={{ color: 'var(--text-light)', fontSize: '11px' }}>7</span></span>
        <span className="rating-tag-badge">🗺️ Nearby <span style={{ color: 'var(--text-light)', fontSize: '11px' }}>8</span></span>
        <span className="rating-tag-badge">👨‍👩‍👧 Family <span style={{ color: 'var(--text-light)', fontSize: '11px' }}>7</span></span>
      </div>

      {/* Reviews list row */}
      <div className="reviews-grid-row">
        {/* Review 1 */}
        <div className="review-card-box">
          <div className="reviewer-profile-row">
            <div className="reviewer-avatar">
              <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80" alt="Arun" />
            </div>
            <div className="reviewer-info-meta">
              <span className="reviewer-name">Arun</span>
              <span className="reviewer-tenure">2 years on Airbnb</span>
            </div>
          </div>
          <div className="reviewer-rating-row">
            <span style={{ display: 'flex', gap: '2px', color: '#ffb300' }}>
              <Star size={10} fill="currentColor" />
              <Star size={10} fill="currentColor" />
              <Star size={10} fill="currentColor" />
              <Star size={10} fill="currentColor" />
              <Star size={10} fill="currentColor" />
            </span>
            <span style={{ fontWeight: 600 }}>• May 2026</span>
          </div>
          <p className="review-body-text">
            Excellent!! No other words !! Had a peaceful time spent at the home. And super host Antara, supported with good inputs and suggestions as what to do. Well curated home with good attention to detail.
          </p>
          <span className="show-more-btn" onClick={() => window.showToast("Expanding review...")}>Show more</span>
        </div>

        {/* Review 2 */}
        <div className="review-card-box">
          <div className="reviewer-profile-row">
            <div className="reviewer-avatar">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" alt="Abhishek" />
            </div>
            <div className="reviewer-info-meta">
              <span className="reviewer-name">Abhishek</span>
              <span className="reviewer-tenure">9 years on Airbnb</span>
            </div>
          </div>
          <div className="reviewer-rating-row">
            <span style={{ display: 'flex', gap: '2px', color: '#ffb300' }}>
              <Star size={10} fill="currentColor" />
              <Star size={10} fill="currentColor" />
              <Star size={10} fill="currentColor" />
              <Star size={10} fill="currentColor" />
              <Star size={10} fill="currentColor" />
            </span>
            <span style={{ fontWeight: 600 }}>• 2 weeks ago</span>
          </div>
          <p className="review-body-text">
            I came with a family of 7 with age ranging from 40 to 1 year infant. The place is really beautiful with a calm beach just about 400 mts. Kids enjoyed a lot since it was very close. The host Antara was super helpful with local food choices.
          </p>
          <span className="show-more-btn" onClick={() => window.showToast("Expanding review...")}>Show more</span>
        </div>
      </div>

      <div className="show-all-reviews-btn-box">
        <button className="show-all-reviews-btn" onClick={() => window.showToast("Opening all reviews drawer...")}>
          Show all 40 reviews
        </button>
        <span className="reviews-work-link">How reviews work</span>
      </div>

      <hr className="divider-line" />

      {/* Where you'll be Map Section */}
      <div className="map-section" id="location-map-section">
        <h3>Where you'll be</h3>
        <p className="map-subtitle">{listing.location}</p>
        <div className="map-placeholder-box">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15201.2335198944!2d73.4063!3d18.7481!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3beb4eed7d21c3d5%3A0x7d6f0ac1c9a62a!2sLonavala%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1625000000000!5m2!1sen!2sin" 
            className="map-iframe"
            allowFullScreen="" 
            loading="lazy"
            title="Google Maps Location"
          ></iframe>
        </div>
      </div>
      
      {showToast && (
        <div className="toast-notification">
          Link copied to clipboard!
        </div>
      )}

      {/* Booking Receipt Invoice Overlay Modal */}
      {selectedReceiptTrip && (
        <div className="receipt-modal-backdrop" onClick={() => setSelectedReceiptTrip(null)}>
          <div className="receipt-modal-card" onClick={e => e.stopPropagation()}>
            <button className="receipt-modal-close" onClick={() => setSelectedReceiptTrip(null)}>
              <X size={18} />
            </button>

            {/* Print Section wrapper */}
            <div className="receipt-print-section" id="printable-receipt">
              <div className="receipt-brand-row">
                <div className="brand-logo">
                  <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" className="receipt-logo-svg">
                    <path d="M16 1c2.008 0 3.463.963 4.751 3.269l.533 1.025c1.954 3.83 6.114 12.54 7.1 14.836l.145.353c.667 1.591.91 2.472.91 3.397 0 4.347-3.264 7.72-7.716 7.72a7.655 7.655 0 0 1-5.328-2.217l-.396-.406-.396.406A7.655 7.655 0 0 1 10.304 31C5.852 31 2.588 27.627 2.588 23.28c0-.925.243-1.806.91-3.397l.145-.353c.987-2.297 5.147-11.006 7.1-14.836l.533-1.025C12.537 1.963 13.992 1 16 1zm0 2c-1.239 0-2.053.539-3.042 2.303l-.52 1.001C10.75 9.615 6.643 18.214 5.67 20.479l-.151.368c-.569 1.357-.731 2.02-.731 2.433 0 3.149 2.29 5.52 5.516 5.52a5.626 5.626 0 0 0 4.05-1.782l.374-.383.94-.962.94.962.374.383a5.626 5.626 0 0 0 4.05 1.782c3.226 0 5.516-2.371 5.516-5.52 0-.413-.162-1.076-.731-2.433l-.151-.368c-.973-2.265-5.08-10.864-6.769-14.175l-.52-1.001C18.053 3.539 17.24 3 16 3zm0 10a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
                  </svg>
                  <span className="logo-text">airbnb</span>
                </div>
                <div className="receipt-title-box">
                  <h3>BOOKING RECEIPT</h3>
                  <span>Receipt ID: ARB-{selectedReceiptTrip.id || selectedReceiptTrip._id || '99841'}</span>
                </div>
              </div>

              <hr className="receipt-divider" />

              <div className="receipt-details-grid">
                <div className="details-block">
                  <h4>Customer Information</h4>
                  <p><strong>Name:</strong> {currentUser.name}</p>
                  <p><strong>Email:</strong> {currentUser.email}</p>
                </div>
                <div className="details-block">
                  <h4>Reservation Summary</h4>
                  <p><strong>Property:</strong> {listing.title || listing.type}</p>
                  <p><strong>Dates:</strong> {selectedReceiptTrip.dates}</p>
                  <p><strong>Guests:</strong> {selectedReceiptTrip.guests}</p>
                </div>
              </div>

              <hr className="receipt-divider" />

              <div className="receipt-charges-table">
                <div className="table-header-row">
                  <span>Description</span>
                  <span>Total</span>
                </div>
                <div className="table-row">
                  <span>Accommodation / Service Fee</span>
                  <span>{selectedReceiptTrip.totalPrice}</span>
                </div>
                <div className="table-row">
                  <span>Local Occupancy Taxes & VAT</span>
                  <span>Included</span>
                </div>
                <hr className="receipt-inner-divider" />
                <div className="table-row grand-total-row">
                  <span>Grand Total Paid (INR)</span>
                  <span>{selectedReceiptTrip.totalPrice}</span>
                </div>
              </div>

              <div className="receipt-footer-notes">
                <p>Thank you for choosing Airbnb! This receipt is an official proof of payment. For cancellations, modifications, or support, please check our help desk page.</p>
                <span>Airbnb India Private Limited, Mumbai, MH.</span>
              </div>
            </div>

            <div className="receipt-action-footer">
              <button className="receipt-print-action-btn" onClick={handlePrintReceipt}>
                <Printer size={16} />
                <span>Print or Save PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {activePhotoIndex !== null && (
        <div className="lightbox-backdrop" onClick={() => setActivePhotoIndex(null)}>
          <button className="lightbox-close-btn" onClick={() => setActivePhotoIndex(null)}>
            <X size={24} />
          </button>
          
          <div className="lightbox-content-container" onClick={e => e.stopPropagation()}>
            <button 
              className="lightbox-nav-btn prev" 
              onClick={() => setActivePhotoIndex(prev => (prev === 0 ? displayImages.length - 1 : prev - 1))}
            >
              <ChevronLeft size={24} />
            </button>
            
            <img 
              src={displayImages[activePhotoIndex]} 
              alt={`View ${activePhotoIndex + 1}`} 
              className="lightbox-image" 
            />
            
            <button 
              className="lightbox-nav-btn next" 
              onClick={() => setActivePhotoIndex(prev => (prev === displayImages.length - 1 ? 0 : prev + 1))}
            >
              <ChevronRight size={24} />
            </button>
          </div>
          
          <div className="lightbox-counter">
            {activePhotoIndex + 1} / {displayImages.length}
          </div>
        </div>
      )}
    </div>
  );
}

export default ListingDetails;
