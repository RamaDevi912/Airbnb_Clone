import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Award, Briefcase, Calendar, MapPin, X, ArrowLeft, Heart, Share2, ChevronLeft, ChevronRight } from 'lucide-react';
import './ServiceDetails.css';

// Rich details for all 12 photography listings
const servicesDatabase = {
  "s1": {
    title: "Photo shoot in Mumbai by Samuel",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
    hostAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    tagline: "Specialist fashion and portrait photographer based in South Mumbai.",
    location: "Photographer in Colaba • Studio or outdoor locations",
    priceRange: "From ₹7,200 / guest",
    priceValue: "₹7,200",
    packages: [
      {
        id: "p1_s1",
        title: "South Mumbai Portrait Walk",
        description: "A relaxed photo shoot against historical landmarks like Gateway of India.",
        price: "₹7,200 / guest",
        duration: "2 hours",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80"
      },
      {
        id: "p2_s1",
        title: "Fashion Studio Session",
        description: "Studio shoot with professional lighting setup and 3 look changes.",
        price: "₹15,000 / guest",
        duration: "3 hours",
        image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80"
      }
    ],
    qualifications: [
      { title: "6 years of experience", desc: "Featured in fashion magazines and worked with top models." },
      { title: "Professional studio setup", desc: "Equipped with high-end studio lighting and backdrops." }
    ]
  },
  "s2": {
    title: "Get captured with Kaptured Souls by Ayushi",
    image: "https://images.unsplash.com/photo-1520859090588-19d54f3af3c6?auto=format&fit=crop&w=800&q=80",
    hostAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    tagline: "Candid lifestyle and couple storytellers capturing raw emotions.",
    location: "Photographer in Bandra • Provided at chosen scenic spots",
    priceRange: "From ₹5,501 / group",
    priceValue: "₹5,501",
    packages: [
      {
        id: "p1_s2",
        title: "Couple Storytelling Shoot",
        description: "Capture authentic everyday moments at the beach or cozy cafes.",
        price: "₹5,501 / group",
        duration: "1 hr 45 mins",
        image: "https://images.unsplash.com/photo-1520859090588-19d54f3af3c6?auto=format&fit=crop&w=600&q=80"
      }
    ],
    qualifications: [
      { title: "Lifestyle storytelling specialist", desc: "Award-winning couple documentary photographer." }
    ]
  },
  "s3": { // ROBIN - Matching screenshots exactly!
    title: "Event and wedding portraits by Robin",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    hostAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    tagline: "I studied mass media and filmed the Ed Sheeran India tour and many weddings.",
    location: "Photographer in Thane • Provided at your home",
    priceRange: "From ₹10,000 ₹8,000 / guest",
    priceValue: "₹8,000",
    originalPrice: "₹10,000",
    packages: [
      {
        id: "p1_s3",
        title: "City Lights Portraits",
        description: "A mini portrait session for couple around the city!",
        price: "₹10,000 ₹8,000 / guest",
        originalPrice: "₹10,000",
        duration: "2 hrs 45 mins",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80"
      },
      {
        id: "p2_s3",
        title: "Wedding Day Portraits",
        description: "Specialized wedding portraits",
        price: "₹40,000 / guest",
        duration: "5 hrs 30 mins",
        image: "https://images.unsplash.com/photo-1520859090588-19d54f3af3c6?auto=format&fit=crop&w=600&q=80"
      }
    ],
    qualifications: [
      { title: "4 years of experience", desc: "I spent 4 years as Wedding/Event Photographer & Videographer." },
      { title: "Career highlight", desc: "Filmed international artists and massive concerts across India." }
    ]
  },
  "s4": {
    title: "Commercial photos and videos by Chitrafeet",
    image: "https://images.unsplash.com/photo-1616469829581-73993eb86b02?auto=format&fit=crop&w=800&q=80",
    hostAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    tagline: "Corporate, commercial and real-estate visual production house.",
    location: "Photographer in Navi Mumbai • Site visits and studios",
    priceRange: "From ₹15,000 / group",
    priceValue: "₹15,000",
    packages: [
      {
        id: "p1_s4",
        title: "Commercial Property Package",
        description: "High-end interior and exterior shots for Airbnb listings and hotels.",
        price: "₹15,000 / group",
        duration: "3 hours",
        image: "https://images.unsplash.com/photo-1616469829581-73993eb86b02?auto=format&fit=crop&w=600&q=80"
      }
    ],
    qualifications: [
      { title: "Commercial specialist", desc: "Completed over 200 real estate and product shoots." }
    ]
  },
  "s5": {
    title: "Mumbai Photo Session Cinematic Portraits",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    hostAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    tagline: "Cinematic storyboards and artistic street photography.",
    location: "Photographer in Mumbai • Outdoor spaces",
    priceRange: "From ₹3,500 ₹2,800 / guest",
    priceValue: "₹2,800",
    originalPrice: "₹3,500",
    packages: [
      {
        id: "p1_s5",
        title: "Cinematic Street Session",
        description: "Walk the historic streets of Marine Drive and Colaba under golden hour lights.",
        price: "₹3,500 ₹2,800 / guest",
        originalPrice: "₹3,500",
        duration: "2 hours",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
      }
    ],
    qualifications: [
      { title: "Cinematic storytelling", desc: "Worked as assistant cinematographer in Bollywood." }
    ]
  },
  "s6": {
    title: "Creative Candid Photography by Abinash",
    image: "https://images.unsplash.com/photo-1554080353-a576cf803bda?auto=format&fit=crop&w=800&q=80",
    hostAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80",
    tagline: "Capturing details, moments and memories in their truest form.",
    location: "Photographer in Pune • Willing to travel",
    priceRange: "From ₹4,999 / group",
    priceValue: "₹4,999",
    packages: [
      {
        id: "p1_s6",
        title: "Creative Candid Session",
        description: "Perfect for family milestones or creative personal portfolios.",
        price: "₹4,999 / group",
        duration: "2 hours",
        image: "https://images.unsplash.com/photo-1554080353-a576cf803bda?auto=format&fit=crop&w=600&q=80"
      }
    ],
    qualifications: [
      { title: "5+ years in photojournalism", desc: "Expert in natural expressions and candid editing styles." }
    ]
  }
};

function ServiceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isLiked, setIsLiked] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const [lightboxImage, setLightboxImage] = useState(null);

  // Fallback to Samuel (s1) if the ID is not found in database
  const service = servicesDatabase[id] || servicesDatabase["s3"];

  useEffect(() => {
    const saved = localStorage.getItem('airbnb_wishlists');
    const wishlistIds = saved ? JSON.parse(saved) : [];
    setIsLiked(wishlistIds.includes(id));
  }, [id]);

  const handleToggleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const saved = localStorage.getItem('airbnb_wishlists');
    let wishlistIds = saved ? JSON.parse(saved) : [];

    if (wishlistIds.includes(id)) {
      wishlistIds = wishlistIds.filter(item => item !== id);
      setIsLiked(false);
    } else {
      wishlistIds.push(id);
      setIsLiked(true);
    }

    localStorage.setItem('airbnb_wishlists', JSON.stringify(wishlistIds));
    window.dispatchEvent(new Event('wishlist-updated'));
  };

  const handleShare = async () => {
    const shareData = {
      title: service?.title || 'Airbnb Service',
      text: `Check out this service on Airbnb: ${service?.title || ''}`,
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
    window.scrollTo(0, 0);
  }, [id]);

  if (!service) {
    return <div className="service-details-container">Loading service details...</div>;
  }

  return (
    <div className="service-details-container">
      {/* Back & Share Buttons */}
      <div className="back-navigation" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button className="back-link" style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'none', border: 'none', padding: 0 }} onClick={() => navigate(-1)}>
          <ArrowLeft size={16} />
          <span>Back to Services</span>
        </button>
        <div style={{ display: 'flex', gap: '16px' }}>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', fontWeight: 600 }} onClick={handleShare}>
            <Share2 size={16} />
            <span style={{ underline: 'none' }}>Share</span>
          </button>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', fontWeight: 600 }} onClick={handleToggleLike}>
            <Heart size={16} fill={isLiked ? "#FF385C" : "none"} stroke={isLiked ? "#FF385C" : "currentColor"} />
            <span>{isLiked ? 'Saved' : 'Save'}</span>
          </button>
        </div>
      </div>

      <div className="service-details-grid">
        {/* Left Column: Hero & Profile info */}
        <div className="service-hero-column">
          <div className="service-hero-image-wrapper">
            <img 
              src={service.image} 
              alt={service.title} 
              className="service-hero-image" 
              style={{ cursor: 'pointer' }}
              onClick={() => setLightboxImage(service.image)}
            />
            <div className="service-host-avatar-wrapper">
              <img src={service.hostAvatar} alt="Robin" className="service-host-avatar" />
            </div>
          </div>

          <div className="service-host-info-block">
            <h1 className="service-main-title">{service.title}</h1>
            <p className="service-host-tagline">"{service.tagline}"</p>
            <div className="service-host-location">
              <MapPin size={16} />
              <span>{service.location}</span>
            </div>
          </div>

          {/* Floating Booking Widget */}
          <div className="service-booking-panel">
            <div className="service-price-row">
              <span className="service-booking-price-title">Starting Price</span>
              <div className="service-price-text">
                {service.originalPrice && (
                  <span className="original-price-strike">{service.originalPrice}</span>
                )}
                <span>{service.priceValue}</span>
                <span style={{ fontSize: '14px', fontWeight: 400, color: 'var(--text-light)' }}> / guest</span>
              </div>
            </div>
            <div className="cancellation-hint">Free cancellation up to 24 hours before slot</div>
            <button className="show-dates-btn" onClick={() => window.showToast("Calendar dates features coming soon!")}>
              Show dates
            </button>
          </div>
        </div>

        {/* Right Column: Packages & Qualifications */}
        <div className="service-packages-column">
          <h2 className="packages-list-header">Available packages</h2>
          <p style={{ fontSize: '14px', color: 'var(--text-light)', margin: '0 0 16px 0' }}>Select a package to view full inclusions and photos</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {service.packages.map((pkg) => (
              <div 
                key={pkg.id} 
                className="package-card-item"
                onClick={() => setSelectedPackage(pkg)}
              >
                <div className="package-card-thumb-wrapper">
                  <img src={pkg.image} alt={pkg.title} className="package-card-thumb" />
                </div>
                <div className="package-card-details">
                  <div className="package-card-title-row">
                    <h3 className="package-card-title">{pkg.title}</h3>
                    <p className="package-card-desc">{pkg.description}</p>
                  </div>
                  <div className="package-card-footer-row">
                    <span className="package-card-price">
                      {pkg.originalPrice && (
                        <span className="original-price-strike" style={{ fontSize: '12px' }}>{pkg.originalPrice}</span>
                      )}
                      {pkg.price.split(' ')[0]} <span style={{ fontSize: '12px', fontWeight: 400 }}>{pkg.price.substring(pkg.price.indexOf('/'))}</span>
                    </span>
                    <span className="package-card-duration">{pkg.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="package-customization-note">You can message Robin to customise or make changes.</p>

          {/* Qualifications Block */}
          <div className="qualifications-block">
            <h2 className="qualifications-title">My qualifications</h2>
            
            {service.qualifications.map((q, idx) => (
              <div key={idx} className="qualification-item">
                <div className="qualification-icon-box">
                  {idx === 0 ? <Briefcase size={20} /> : <Award size={20} />}
                </div>
                <div className="qualification-text-box">
                  <span className="qualification-title-text">{q.title}</span>
                  <span className="qualification-desc-text">{q.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Package Detail Modal Dialog */}
      {selectedPackage && (
        <div className="package-modal-overlay" onClick={() => setSelectedPackage(null)}>
          <div className="package-modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="package-modal-close-btn" onClick={() => setSelectedPackage(null)}>
              <X size={16} />
            </button>
            
            <div className="package-modal-img-side">
              <img 
                src={selectedPackage.image} 
                alt={selectedPackage.title} 
                className="package-modal-img" 
                style={{ cursor: 'pointer' }}
                onClick={() => setLightboxImage(selectedPackage.image)}
              />
            </div>

            <div className="package-modal-info-side">
              <div className="package-modal-info-top">
                <h2 className="package-modal-title">{selectedPackage.title}</h2>
                <div className="package-modal-price-meta">
                  <div className="package-modal-price-value">
                    {selectedPackage.originalPrice && (
                      <span className="original-price-strike" style={{ marginRight: '8px', fontSize: '15px' }}>{selectedPackage.originalPrice}</span>
                    )}
                    <span>{selectedPackage.price.split(' ')[0]}</span>
                    <span style={{ fontSize: '14px', fontWeight: 400 }}> {selectedPackage.price.substring(selectedPackage.price.indexOf('/'))}</span>
                  </div>
                  <span style={{ fontWeight: 600, color: 'var(--text-dark)' }}>Duration: {selectedPackage.duration}</span>
                </div>
                <p className="package-modal-desc">{selectedPackage.description}</p>
              </div>

              <div className="package-modal-footer">
                <button className="show-dates-btn" style={{ width: '100%' }} onClick={() => window.showToast("Dates schedule feature is coming soon!")}>
                  Show dates
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showToast && (
        <div className="toast-notification">
          Link copied to clipboard!
        </div>
      )}

      {lightboxImage && (
        <div className="lightbox-backdrop" onClick={() => setLightboxImage(null)}>
          <button className="lightbox-close-btn" onClick={() => setLightboxImage(null)}>
            <X size={24} />
          </button>
          
          <div className="lightbox-content-container" onClick={e => e.stopPropagation()}>
            <img 
              src={lightboxImage} 
              alt="Service view detail" 
              className="lightbox-image" 
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default ServiceDetails;
