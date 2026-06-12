import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getListingById, createBooking } from '../services/api';
import { 
  Star, MapPin, Heart, Share2, Wifi, Tv, Wind, 
  Car, Shield, ArrowLeft, Loader, Flame, CheckCircle, Calendar, Users, Trophy, Sparkles, AlertCircle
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
  
  const calendarRef = useRef(null);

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
      alert('Please select check-in and check-out dates on the calendar first.');
      return;
    }

    try {
      const currentUser = JSON.parse(localStorage.getItem('airbnb_user') || 'null');
      setBookingStatus('loading');
      await createBooking({
        listingId: listing.id || id,
        where: listing.location,
        dates: `July ${selectedCheckIn}, 2026 to July ${selectedCheckOut}, 2026`,
        guests: `${guests} guests`,
        totalPrice: `₹${grandTotal.toLocaleString('en-IN')}`,
        userEmail: currentUser ? currentUser.email : 'guest@airbnb-clone.com'
      });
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
            <button className="meta-action-btn" onClick={() => alert('Copied listing details link!')}><Share2 size={14} /> Share</button>
            <button className="meta-action-btn"><Heart size={14} /> Save</button>
          </div>
        </div>
      </div>

      {/* Image Gallery Grid (1 large, 4 small) */}
      <div className="details-image-grid" id="photos-section">
        <div className="grid-large-photo">
          <img src={displayImages[0]} alt="Main listing view" />
        </div>
        <div className="grid-small-photos-container">
          <div className="grid-small-photo"><img src={displayImages[1]} alt="Interior view" /></div>
          <div className="grid-small-photo"><img src={displayImages[2]} alt="Kitchen view" /></div>
          <div className="grid-small-photo"><img src={displayImages[3]} alt="Bathroom view" /></div>
          <div className="grid-small-photo"><img src={displayImages[4]} alt="Bedroom view" /></div>
        </div>
        <button className="show-all-photos-btn" onClick={() => alert('Showing all high-resolution images...')}>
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
            <button className="show-more-btn" onClick={() => alert("Expanding description details...")}>Show more</button>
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
                      onClick={() => alert("August booking is not open for selection yet!")}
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
                <button onClick={() => setBookingStatus(null)} className="reserve-button" style={{ marginTop: '16px' }}>Book another trip</button>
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
        <span className="wreath-badge-link" onClick={() => alert("Showing full ratings breakdown details...")}>Show all ratings</span>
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
          <span className="show-more-btn" onClick={() => alert("Expanding review...")}>Show more</span>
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
          <span className="show-more-btn" onClick={() => alert("Expanding review...")}>Show more</span>
        </div>
      </div>

      <div className="show-all-reviews-btn-box">
        <button className="show-all-reviews-btn" onClick={() => alert("Opening all reviews drawer...")}>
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

    </div>
  );
}

export default ListingDetails;
