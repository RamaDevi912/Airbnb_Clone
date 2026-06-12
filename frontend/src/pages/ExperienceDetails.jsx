import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getListingById, createBooking, getListings } from '../services/api';
import {
  Star, MapPin, Heart, Share, ArrowLeft, Loader, CheckCircle,
  ChevronLeft, ChevronRight, Receipt, Printer, X
} from 'lucide-react';
import './ExperienceDetails.css';

function ExperienceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [listing, setListing] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [recommendations, setRecommendations] = useState([]);

  const [selectedSlot, setSelectedSlot] = useState('');
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [bookingStatus, setBookingStatus] = useState(null);
  const [activePhoto, setActivePhoto] = useState(null);
  const [isLiked, setIsLiked] = useState(false);
  const [createdBooking, setCreatedBooking] = useState(null);
  const [receipt, setReceipt] = useState(null);

  const [currentUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('airbnb_user')) || { name: 'Guest', email: 'guest@airbnb.com' }; }
    catch { return { name: 'Guest', email: 'guest@airbnb.com' }; }
  });

  /* ── Fetch listing ── */
  useEffect(() => {
    const load = async () => {
      try {
        setIsLoading(true);
        const data = await getListingById(id);
        setListing(data);
        if (data.slots?.length) setSelectedSlot(data.slots[0].time);
        const saved = JSON.parse(localStorage.getItem('airbnb_wishlists') || '[]');
        setIsLiked(saved.includes(data.id || data._id));
      } catch (e) { setError('Could not load this experience.'); }
      finally { setIsLoading(false); }
    };
    load();
  }, [id]);

  /* ── Fetch recommendations ── */
  useEffect(() => {
    getListings({ category: 'experiences' })
      .then(d => setRecommendations(d.filter(x => (x.id || x._id) !== id)))
      .catch(() => {});
  }, [id]);

  /* ── WebSocket Real-Time Spot Updates ── */
  useEffect(() => {
    let ws;
    const connectWS = () => {
      ws = new WebSocket('ws://localhost:8000/ws');
      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          if (data.type === 'SPOT_UPDATE' && data.listingId === id) {
            setListing(prev => {
              if (!prev) return null;
              return { ...prev, slots: data.slots };
            });
          }
        } catch (e) {
          console.error('WebSocket error:', e);
        }
      };
      ws.onclose = () => {
        setTimeout(connectWS, 3000);
      };
    };
    connectWS();
    return () => {
      if (ws) ws.close();
    };
  }, [id]);


  /* ── Wishlist ── */
  const toggleLike = (e) => {
    e.preventDefault(); e.stopPropagation();
    const saved = JSON.parse(localStorage.getItem('airbnb_wishlists') || '[]');
    const lid = listing.id || listing._id;
    const next = saved.includes(lid) ? saved.filter(x => x !== lid) : [...saved, lid];
    localStorage.setItem('airbnb_wishlists', JSON.stringify(next));
    setIsLiked(!isLiked);
    window.dispatchEvent(new Event('wishlist-updated'));
  };

  /* ── Share ── */
  const handleShare = async () => {
    try {
      if (navigator.share) await navigator.share({ title: listing.title, url: location.href });
      else { await navigator.clipboard.writeText(location.href); window.showToast('Link copied!'); }
    } catch {}
  };

  /* ── Booking ── */
  const handleBook = async (e) => {
    e.preventDefault();
    if (!selectedSlot) { window.showToast('Please select a time slot.'); return; }
    setBookingStatus('loading');
    try {
      const res = await createBooking({
        listingId: listing.id || id,
        where: listing.location,
        dates: selectedSlot,
        guests: `${adults + children} guests`,
        totalPrice: listing.price.replace('From ', '').split(' /')[0],
        userEmail: currentUser.email
      });
      setCreatedBooking(res);
      setBookingStatus('success');
      window.showToast('🎉 Experience booked successfully!');
    } catch { setBookingStatus('error'); window.showToast('Booking failed. Please try again.'); }
  };

  const scrollToCard = () => document.getElementById('book-section')?.scrollIntoView({ behavior: 'smooth', block: 'center' });

  if (isLoading) return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', minHeight:'60vh', gap:16 }}>
      <Loader size={40} style={{ animation:'spin 1.5s linear infinite' }} />
      <p style={{ color:'#717171' }}>Loading experience...</p>
    </div>
  );

  if (error || !listing) return (
    <div style={{ textAlign:'center', padding:'60px 20px' }}>
      <h2>Oops!</h2><p>{error || 'Not found.'}</p>
      <Link to="/experiences" style={{ color:'#ff385c' }}>← Back to experiences</Link>
    </div>
  );

  /* ── Derived data ── */
  const photos = (() => {
    const base = listing.images?.length ? listing.images : [listing.image];
    const fill = [
      'https://images.unsplash.com/photo-1541614101331-1a5a3a194e92?w=600&q=80',
      'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&q=80',
      'https://images.unsplash.com/photo-1511193311914-0346f16efe90?w=600&q=80',
      'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=80'
    ];
    const out = [...base];
    while (out.length < 4) out.push(fill[out.length % 4]);
    return out.slice(0, 4);
  })();

  const slots = listing.slots || [];
  const highlights = listing.highlights || [];
  const basePrice = listing.price;
  const rating = listing.rating?.toFixed(2) || '4.90';
  const hostName = listing.hostName || 'Yash';

  return (
    <div className="exp-page">
      <div className="exp-inner">
        {/* Back */}
        <Link to="/experiences" className="exp-back">
          <ArrowLeft size={15} /> Back to experiences
        </Link>

        {/* ── Hero ── */}
        <div className="exp-hero">

          {/* 2×2 photo grid */}
          <div className="exp-gallery">
            {photos.map((src, i) => (
              <div key={i} className="exp-gallery-cell" onClick={() => setActivePhoto(i)}>
                <img src={src} alt={`Experience photo ${i + 1}`} />
              </div>
            ))}
          </div>

          {/* Info panel */}
          <div className="exp-panel">
            <h1 className="exp-panel-title">{listing.title}</h1>
            <p className="exp-panel-sub">{listing.description}</p>

            <div className="exp-panel-meta">
              <Star size={13} fill="#222" stroke="#222" className="star-icon" />
              <span>{rating}</span>
              <span className="dot">·</span>
              <span className="reviews">{listing.reviewsCount || Math.floor(listing.rating * 160)} reviews</span>
              <span className="dot">·</span>
              <span className="cat">{listing.location} · Cultural tours</span>
            </div>

            <div className="exp-panel-actions">
              <button className="exp-panel-btn" onClick={handleShare}><Share size={14} /> Share</button>
              <button className="exp-panel-btn" onClick={toggleLike}>
                <Heart size={14} fill={isLiked ? '#ff385c' : 'none'} stroke={isLiked ? '#ff385c' : 'currentColor'} />
                {isLiked ? 'Saved' : 'Save'}
              </button>
            </div>

            <hr className="exp-divider" />

            {/* Hosted by */}
            <div className="exp-host-row">
              <div className="exp-host-avatar">
                <img
                  src={listing.hostAvatar || "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&q=80"}
                  alt="Host"
                />
              </div>
              <div className="exp-host-info">
                <span className="exp-host-name">Hosted by {hostName}</span>
                <span className="exp-host-role">{listing.hostSub || "Local guide"}</span>
              </div>
            </div>

            {/* Meeting point */}
            <div className="exp-meet-row">
              <div className="exp-meet-icon"><MapPin size={20} /></div>
              <div className="exp-meet-info">
                <span className="exp-meet-name">{listing.meetingPoint || "Meeting location"}</span>
                <span className="exp-meet-loc">{listing.meetingLocation || listing.location}</span>
              </div>
            </div>

            <hr className="exp-divider" />

            {/* Price + Show dates */}
            <div className="exp-price-cta">
              <div className="exp-price-block">
                <span className="exp-price-val">{basePrice}</span>
                <span className="exp-price-free">Free cancellation</span>
              </div>
              <button className="exp-show-dates-btn" onClick={scrollToCard}>Show dates</button>
            </div>
          </div>
        </div>
      </div>{/* /exp-inner */}

      {/* ── Body (left + right columns) ── */}
      <div className="exp-body">

        {/* ── LEFT ── */}
        <div className="exp-left">

          {/* What you'll do */}
          {highlights.length > 0 && (
            <>
              <h2 className="exp-section-title">What you'll do</h2>
              <div className="exp-highlights">
                {highlights.map((h, i) => (
                  <div key={i} className="exp-highlight">
                    <div className="exp-hl-thumb">
                      <img src={h.image || photos[i % photos.length]} alt={h.title} />
                    </div>
                    <div className="exp-hl-text">
                      <h4 className="exp-hl-title">{h.title}</h4>
                      <p className="exp-hl-desc">{h.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          <div className="exp-lang-hint">This experience is hosted in English.</div>

          {/* Gold badge */}
          <div className="exp-badge-box">
            <svg className="exp-badge-icon" viewBox="0 0 32 32" fill="currentColor">
              <path d="M16 1c2.008 0 3.463.963 4.751 3.269l.533 1.025c1.954 3.83 6.114 12.54 7.1 14.836l.145.353c.667 1.591.91 2.472.91 3.397 0 4.347-3.264 7.72-7.716 7.72a7.655 7.655 0 0 1-5.328-2.217l-.396-.406-.396.406A7.655 7.655 0 0 1 10.304 31C5.852 31 2.588 27.627 2.588 23.28c0-.925.243-1.806.91-3.397l.145-.353c.987-2.297 5.147-11.006 7.1-14.836l.533-1.025C12.537 1.963 13.992 1 16 1zm0 2c-1.239 0-2.053.539-3.042 2.303l-.52 1.001C10.75 9.615 6.643 18.214 5.67 20.479l-.151.368c-.569 1.357-.731 2.02-.731 2.433 0 3.149 2.29 5.52 5.516 5.52a5.626 5.626 0 0 0 4.05-1.782l.374-.383.94-.962.94.962.374.383a5.626 5.626 0 0 0 4.05 1.782c3.226 0 5.516-2.371 5.516-5.52 0-.413-.162-1.076-.731-2.433l-.151-.368c-.973-2.265-5.08-10.864-6.769-14.175l-.52-1.001C18.053 3.539 17.24 3 16 3zm0 10a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/>
            </svg>
            <h4 className="exp-badge-title">Cultural tours with knowledgeable hosts</h4>
            <p className="exp-badge-desc">Cultural tours are led by authors, historians and other hosts who showcase what makes the city unique.</p>
          </div>

          {/* About me */}
          <div className="exp-about">
            <h2 className="exp-section-title">About me</h2>
            <div className="exp-about-card">
              <div className="exp-about-avatar">
                <img src={listing.hostAvatar || "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&q=80"} alt="Host" />
              </div>
              <p className="exp-about-bio">
                {listing.aboutMeBio || "I grew up in this city and I know every hidden corner. My tours go beyond the guidebook — I'll show you what locals actually see every day."}
              </p>
            </div>
          </div>

          {/* More experiences */}
          {recommendations.length > 0 && (
            <div className="exp-recs">
              <div className="exp-recs-header">
                <h2 className="exp-recs-title">More experiences in {listing.location?.split(',')[0] || 'Mumbai'}</h2>
                <div className="exp-recs-nav">
                  <button className="exp-recs-nav-btn" onClick={() => { const el = document.getElementById('exp-recs-scroll'); if (el) el.scrollLeft -= 220; }}><ChevronLeft size={16} /></button>
                  <button className="exp-recs-nav-btn" onClick={() => { const el = document.getElementById('exp-recs-scroll'); if (el) el.scrollLeft += 220; }}><ChevronRight size={16} /></button>
                </div>
              </div>
              <div className="exp-recs-list" id="exp-recs-scroll">
                {recommendations.map(item => (
                  <div key={item.id || item._id} className="exp-rec-card" onClick={() => { navigate(`/experience/${item.id || item._id}`); window.scrollTo(0, 0); }}>
                    <div className="exp-rec-img"><img src={item.image || item.images?.[0]} alt={item.title} /></div>
                    <p className="exp-rec-name">{item.title}</p>
                    <p className="exp-rec-loc">{item.location}</p>
                    <div className="exp-rec-bottom">
                      <span>{item.price}</span>
                      <span style={{ display:'flex', alignItems:'center', gap:3 }}><Star size={11} fill="currentColor" /> {item.rating?.toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <p className="exp-report" onClick={() => window.showToast('Thank you. Our team will review this listing.')}>
            See an issue? Report this listing
          </p>
        </div>

        {/* ── RIGHT booking card ── */}
        <div className="exp-right" id="book-section">
          <div className="exp-book-card">
            <div className="exp-book-price">{basePrice}</div>
            <span className="exp-book-free">Free cancellation</span>

            {bookingStatus === 'success' ? (
              <div className="exp-success">
                <CheckCircle size={44} color="#27ae60" />
                <h3>Reservation Confirmed!</h3>
                <p>Your slot is booked. Prepare for an amazing experience!</p>
                {createdBooking && (
                  <button className="exp-receipt-btn" onClick={() => setReceipt(createdBooking)}>
                    <Receipt size={16} /> Download Receipt
                  </button>
                )}
                <button className="exp-again-btn" onClick={() => setBookingStatus(null)}>Book another slot</button>
              </div>
            ) : (
              <form onSubmit={handleBook}>
                <span className="exp-slots-label">SELECT A TIME SLOT</span>

                {slots.map((s, i) => (
                  <div
                    key={i}
                    className={`exp-slot ${selectedSlot === s.time ? 'active' : ''}`}
                    onClick={() => setSelectedSlot(s.time)}
                  >
                    <span className="exp-slot-time">{s.time}</span>
                    <span className="exp-slot-spots" style={{ color: s.spots > 0 ? '#27ae60' : '#c0392b' }}>
                      {s.spots > 0 ? `${s.spots} spots available` : 'Sold out'}
                    </span>
                  </div>
                ))}

                <p className="exp-show-all" onClick={() => window.showToast('All dates are shown above.')}>Show all dates</p>

                {/* Guest picker */}
                <div className="exp-guests-box">
                  <span className="exp-slots-label" style={{ marginBottom:4 }}>GUESTS</span>
                  {[
                    { label:'Adults', age:'Age 13+', val:adults, set:setAdults, min:1 },
                    { label:'Children', age:'Ages 2–12', val:children, set:setChildren, min:0 }
                  ].map(({ label, age, val, set, min }) => (
                    <div key={label} className="exp-guest-row">
                      <div className="exp-guest-label">
                        <span className="exp-guest-name">{label}</span>
                        <span className="exp-guest-age">{age}</span>
                      </div>
                      <div className="exp-guest-ctrl">
                        <button type="button" className="exp-counter-btn" disabled={val <= min} onClick={() => set(v => Math.max(min, v - 1))}>−</button>
                        <span className="exp-counter-val">{val}</span>
                        <button type="button" className="exp-counter-btn" onClick={() => set(v => v + 1)}>+</button>
                      </div>
                    </div>
                  ))}
                </div>

                <button type="submit" className="exp-book-btn" disabled={bookingStatus === 'loading' || !selectedSlot}>
                  {bookingStatus === 'loading' ? 'Processing...' : 'Book Experience'}
                </button>
                <p className="exp-no-charge">You won't be charged yet</p>
              </form>
            )}
          </div>
        </div>
      </div>{/* /exp-body */}

      {/* ── Sticky bottom bar ── */}
      <div className="exp-sticky-bar">
        <div className="exp-sticky-left">
          <div className="exp-sticky-thumb"><img src={photos[0]} alt="preview" /></div>
          <div className="exp-sticky-info">
            <span className="exp-sticky-name">{listing.title}</span>
            <span className="exp-sticky-rating"><Star size={11} fill="currentColor" /> {rating} ({listing.reviewsCount || Math.floor(listing.rating * 160)})</span>
          </div>
        </div>
        <div className="exp-sticky-right">
          <div className="exp-sticky-price">
            <span className="exp-sticky-price-val">{basePrice}</span>
            <span className="exp-sticky-price-lbl">per guest</span>
          </div>
          <button className="exp-sticky-btn" onClick={scrollToCard}>Show dates</button>
        </div>
      </div>

      {/* ── Receipt modal ── */}
      {receipt && (
        <div className="receipt-modal-backdrop" onClick={() => setReceipt(null)}>
          <div className="receipt-modal-card" onClick={e => e.stopPropagation()}>
            <button className="receipt-modal-close" onClick={() => setReceipt(null)}><X size={18} /></button>
            <div id="printable-receipt">
              <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:16 }}>
                <svg viewBox="0 0 32 32" style={{ width:28, height:28, fill:'#ff385c' }}><path d="M16 1c2.008 0 3.463.963 4.751 3.269l.533 1.025c1.954 3.83 6.114 12.54 7.1 14.836l.145.353c.667 1.591.91 2.472.91 3.397 0 4.347-3.264 7.72-7.716 7.72a7.655 7.655 0 0 1-5.328-2.217l-.396-.406-.396.406A7.655 7.655 0 0 1 10.304 31C5.852 31 2.588 27.627 2.588 23.28c0-.925.243-1.806.91-3.397l.145-.353c.987-2.297 5.147-11.006 7.1-14.836l.533-1.025C12.537 1.963 13.992 1 16 1zm0 2c-1.239 0-2.053.539-3.042 2.303l-.52 1.001C10.75 9.615 6.643 18.214 5.67 20.479l-.151.368c-.569 1.357-.731 2.02-.731 2.433 0 3.149 2.29 5.52 5.516 5.52a5.626 5.626 0 0 0 4.05-1.782l.374-.383.94-.962.94.962.374.383a5.626 5.626 0 0 0 4.05 1.782c3.226 0 5.516-2.371 5.516-5.52 0-.413-.162-1.076-.731-2.433l-.151-.368c-.973-2.265-5.08-10.864-6.769-14.175l-.52-1.001C18.053 3.539 17.24 3 16 3zm0 10a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/></svg>
                <span style={{ fontWeight:800, fontSize:20, color:'#ff385c' }}>airbnb</span>
                <div style={{ marginLeft:'auto', textAlign:'right' }}>
                  <div style={{ fontWeight:700 }}>BOOKING RECEIPT</div>
                  <div style={{ fontSize:12, color:'#717171' }}>ID: ARB-{receipt.id || receipt._id || '99841'}</div>
                </div>
              </div>
              <hr style={{ border:0, borderTop:'1px solid #ddd', margin:'12px 0' }} />
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:16 }}>
                <div>
                  <div style={{ fontWeight:700, marginBottom:6 }}>Customer</div>
                  <div style={{ fontSize:13 }}><b>Name:</b> {currentUser.name}</div>
                  <div style={{ fontSize:13 }}><b>Email:</b> {currentUser.email}</div>
                </div>
                <div>
                  <div style={{ fontWeight:700, marginBottom:6 }}>Booking</div>
                  <div style={{ fontSize:13 }}><b>Experience:</b> {listing.title}</div>
                  <div style={{ fontSize:13 }}><b>Slot:</b> {receipt.dates}</div>
                  <div style={{ fontSize:13 }}><b>Guests:</b> {receipt.guests}</div>
                </div>
              </div>
              <hr style={{ border:0, borderTop:'1px solid #ddd', margin:'12px 0' }} />
              <div style={{ display:'flex', justifyContent:'space-between', fontWeight:700, fontSize:14 }}>
                <span>Total Paid</span><span>{receipt.totalPrice}</span>
              </div>
              <p style={{ fontSize:11, color:'#717171', marginTop:16 }}>Thank you for choosing Airbnb! Airbnb India Pvt Ltd, Mumbai.</p>
            </div>
            <div style={{ display:'flex', justifyContent:'flex-end', marginTop:16 }}>
              <button onClick={() => window.print()} style={{ display:'flex', alignItems:'center', gap:6, background:'#222', color:'#fff', border:'none', padding:'8px 16px', borderRadius:6, fontSize:13, fontWeight:600, cursor:'pointer' }}>
                <Printer size={15} /> Print / Save PDF
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Lightbox ── */}
      {activePhoto !== null && (
        <div className="lightbox-backdrop" onClick={() => setActivePhoto(null)}>
          <button className="lightbox-close-btn" onClick={() => setActivePhoto(null)}><X size={24} /></button>
          <div className="lightbox-content-container" onClick={e => e.stopPropagation()}>
            <button className="lightbox-nav-btn prev" onClick={() => setActivePhoto(p => (p === 0 ? photos.length - 1 : p - 1))}><ChevronLeft size={24} /></button>
            <img src={photos[activePhoto]} alt={`Photo ${activePhoto + 1}`} className="lightbox-image" />
            <button className="lightbox-nav-btn next" onClick={() => setActivePhoto(p => (p === photos.length - 1 ? 0 : p + 1))}><ChevronRight size={24} /></button>
          </div>
          <div className="lightbox-counter">{activePhoto + 1} / {photos.length}</div>
        </div>
      )}
    </div>
  );
}

export default ExperienceDetails;
