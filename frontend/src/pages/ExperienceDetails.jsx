import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getListingById, createBooking } from '../services/api';
import { 
  Star, MapPin, Heart, Share, Shield, ArrowLeft, Loader, Flame, CheckCircle, Calendar, Users
} from 'lucide-react';
import './ListingDetails.css';

function ExperienceDetails() {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Booking Form States
  const [selectedSlot, setSelectedSlot] = useState('');
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [bookingStatus, setBookingStatus] = useState(null); // 'loading', 'success', 'error'

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setIsLoading(true);
        const data = await getListingById(id);
        setListing(data);
        if (data.slots && data.slots.length > 0) {
          setSelectedSlot(data.slots[0].time);
        }
        setError(null);
      } catch (err) {
        console.error('Error fetching experience details:', err);
        setError('Could not retrieve details for this experience.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  // Real-time WebSocket connection to receive spot updates
  useEffect(() => {
    const ws = new WebSocket('ws://localhost:8000/ws');
    
    ws.onopen = () => {
      console.log('Connected to real-time spots updates WebSocket');
    };

    ws.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data);
        if (message.type === 'SPOT_UPDATE' && message.listingId === id) {
          console.log('Received real-time spot update:', message);
          setListing(prev => {
            if (!prev) return prev;
            return {
              ...prev,
              slots: message.slots
            };
          });
        }
      } catch (err) {
        console.error('Failed to parse WebSocket message:', err);
      }
    };

    ws.onerror = (err) => {
      console.error('WebSocket error:', err);
    };

    ws.onclose = () => {
      console.log('WebSocket connection closed');
    };

    return () => {
      ws.close();
    };
  }, [id]);

  if (isLoading) {
    return (
      <div className="details-loading">
        <Loader className="spinner-icon" size={40} />
        <p>Loading experience details...</p>
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div className="details-error">
        <h2>Oops!</h2>
        <p>{error || 'Experience not found.'}</p>
        <Link to="/experiences" className="back-btn"><ArrowLeft size={16} /> Back to experiences</Link>
      </div>
    );
  }

  // Format photo galleries
  const allImages = listing.images && listing.images.length > 0 ? listing.images : [listing.image];
  const placeholderInteriors = [
    "https://images.unsplash.com/photo-1541614101331-1a5a3a194e92?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1511193311914-0346f16efe90?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=600&q=80"
  ];
  
  const finalImages = [...allImages];
  while (finalImages.length < 5) {
    finalImages.push(placeholderInteriors[(finalImages.length - allImages.length) % placeholderInteriors.length]);
  }
  const displayImages = finalImages.slice(0, 5);

  // Extract base price number
  const basePriceText = listing.price.replace("From ", "").split(" /")[0];

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    if (!selectedSlot) {
      alert('Please choose an available slot.');
      return;
    }

    const totalGuests = adults + children + infants;
    try {
      const currentUser = JSON.parse(localStorage.getItem('airbnb_user') || 'null');
      setBookingStatus('loading');
      await createBooking({
        listingId: listing.id || id,
        where: listing.location,
        dates: selectedSlot,
        guests: `${totalGuests} guests`,
        totalPrice: basePriceText,
        userEmail: currentUser ? currentUser.email : 'guest@airbnb-clone.com'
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
        <Link to="/experiences" className="details-back-link">
          <ArrowLeft size={16} /> Back to experiences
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
          <img src={displayImages[0]} alt="Main experience view" />
        </div>
        <div className="grid-small-photos-container">
          <div className="grid-small-photo"><img src={displayImages[1]} alt="Experience view 2" /></div>
          <div className="grid-small-photo"><img src={displayImages[2]} alt="Experience view 3" /></div>
          <div className="grid-small-photo"><img src={displayImages[3]} alt="Experience view 4" /></div>
          <div className="grid-small-photo"><img src={displayImages[4]} alt="Experience view 5" /></div>
        </div>
      </div>

      {/* Two Column Content Layout */}
      <div className="details-content-columns">
        
        {/* Left Column: Specs & Highlights */}
        <div className="details-left-column">
          <div className="host-intro-section">
            <div className="host-text">
              <h2>Experience hosted by {listing.hostName || "Yash"}</h2>
              <p>Fully guided • Includes tickets & local support</p>
            </div>
            <div className="host-avatar">
              <span className="avatar-placeholder">👤</span>
            </div>
          </div>

          <hr className="divider-line" />

          {/* Highlights List */}
          {listing.highlights && listing.highlights.length > 0 && (
            <div className="experience-highlights-section" style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '18px', marginBottom: '16px', fontWeight: 600 }}>What you'll do</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {listing.highlights.map((h, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '16px' }}>
                    <div style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      backgroundColor: '#f7f7f7',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      color: 'var(--primary-color)',
                      flexShrink: 0,
                      fontSize: '13px'
                    }}>
                      {idx + 1}
                    </div>
                    <div>
                      <h4 style={{ fontSize: '15px', fontWeight: 600, margin: '0 0 4px 0' }}>{h.title}</h4>
                      <p style={{ fontSize: '14px', color: 'var(--text-light)', margin: 0, lineHeight: 1.4 }}>{h.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <hr className="divider-line" />

          {/* Description */}
          <div className="description-section">
            <h3>About this experience</h3>
            <p className="description-text">
              {listing.description}
            </p>
          </div>
        </div>

        {/* Right Column: Slot Selection Booking Card */}
        <div className="details-right-column">
          <div className="booking-card-sticky">
            <div className="booking-card-header">
              <span className="booking-price-big">{listing.price}</span>
            </div>

            {bookingStatus === 'success' ? (
              <div className="booking-success-message">
                <CheckCircle size={28} color="#27ae60" />
                <h3>Reservation Confirmed!</h3>
                <p>Your slot has been booked successfully. Prepare for an amazing experience!</p>
                <button onClick={() => setBookingStatus(null)} className="clear-search-btn">Book another slot</button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="booking-form">
                
                {/* Slots List */}
                <div className="slots-selection-container" style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '12px' }}>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-dark)' }}>SELECT A TIME SLOT</label>
                  {listing.slots && listing.slots.map((slot, index) => {
                    const isSelected = selectedSlot === slot.time;
                    return (
                      <div 
                        key={index}
                        onClick={() => setSelectedSlot(slot.time)}
                        style={{
                          border: isSelected ? '2px solid var(--primary-color)' : '1px solid var(--border-light)',
                          borderRadius: '8px',
                          padding: '12px',
                          cursor: 'pointer',
                          backgroundColor: isSelected ? 'rgba(255, 56, 92, 0.04)' : 'transparent',
                          transition: 'all 0.2s ease',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '4px'
                        }}
                      >
                        <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-dark)' }}>{slot.time}</span>
                        <span style={{ 
                          fontSize: '12px', 
                          color: slot.spots > 0 ? '#27ae60' : '#c0392b',
                          fontWeight: 500 
                        }}>
                          {slot.spots > 0 ? `${slot.spots} spots available` : 'Sold out'}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Guest Counter Inputs */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', border: '1px solid #b0b0b0', borderRadius: '8px', padding: '12px' }}>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '4px' }}>GUESTS</label>
                  
                  {/* Adults */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '14px', fontWeight: 600 }}>Adults</span>
                      <span style={{ fontSize: '12px', color: 'var(--text-light)' }}>Age 13+</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <button 
                        type="button" 
                        onClick={() => setAdults(prev => Math.max(1, prev - 1))}
                        style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1px solid #b0b0b0', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >-</button>
                      <span style={{ fontSize: '15px', fontWeight: 600, minWidth: '16px', textAlign: 'center' }}>{adults}</span>
                      <button 
                        type="button" 
                        onClick={() => setAdults(prev => prev + 1)}
                        style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1px solid #b0b0b0', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >+</button>
                    </div>
                  </div>

                  {/* Children */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '14px', fontWeight: 600 }}>Children</span>
                      <span style={{ fontSize: '12px', color: 'var(--text-light)' }}>Ages 2–12</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <button 
                        type="button" 
                        onClick={() => setChildren(prev => Math.max(0, prev - 1))}
                        style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1px solid #b0b0b0', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >-</button>
                      <span style={{ fontSize: '15px', fontWeight: 600, minWidth: '16px', textAlign: 'center' }}>{children}</span>
                      <button 
                        type="button" 
                        onClick={() => setChildren(prev => prev + 1)}
                        style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1px solid #b0b0b0', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >+</button>
                    </div>
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="reserve-button" 
                  disabled={bookingStatus === 'loading' || !selectedSlot || (listing.slots && listing.slots.find(s => s.time === selectedSlot)?.spots <= 0)}
                >
                  {bookingStatus === 'loading' ? 'Processing...' : 'Book Experience'}
                </button>

                <p className="wont-charge-notice">You won't be charged yet</p>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default ExperienceDetails;
