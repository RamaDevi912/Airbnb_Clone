import React, { useState, useEffect } from 'react';
import { getBookings, getListings } from '../services/api';
import { Calendar, Users, MapPin, Receipt, Download, X, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Trips.css';

function Trips() {
  const [currentUser] = useState(() => {
    const saved = localStorage.getItem('airbnb_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [trips, setTrips] = useState([]);
  const [listingsMap, setListingsMap] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Receipt Modal State
  const [selectedReceiptTrip, setSelectedReceiptTrip] = useState(null);

  useEffect(() => {
    if (!currentUser) {
      setIsLoading(false);
      return;
    }

    const fetchTripsAndProperties = async () => {
      try {
        setIsLoading(true);
        // Fetch all bookings for the user
        const bookingsData = await getBookings(currentUser.email);
        
        // Fetch listings to get pictures and details
        const listingsData = await getListings({});
        const map = {};
        listingsData.forEach(l => {
          map[l.id || l._id] = l;
        });
        setListingsMap(map);
        
        // Sort trips (newest booking first)
        const sorted = bookingsData.sort((a, b) => new Date(b.timestamp || 0) - new Date(a.timestamp || 0));
        setTrips(sorted);
      } catch (err) {
        console.error('Error fetching trips:', err);
        setError('Could not load your trips. Please check if your backend is running.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchTripsAndProperties();
  }, [currentUser]);

  const handlePrintReceipt = () => {
    window.print();
  };

  if (!currentUser) {
    return (
      <div className="trips-login-placeholder">
        <Calendar size={64} className="placeholder-icon" />
        <h2>No trips booked yet?</h2>
        <p>Log in to view your reservations, modify dates, and download booking invoices or receipts.</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="trips-loading-container">
        <div className="spinner"></div>
        <p>Loading your trips and reservations...</p>
      </div>
    );
  }

  return (
    <main className="main-content">
      <div className="trips-page-container">
        <h1 className="trips-page-title">Trips</h1>
  
        {trips.length === 0 ? (
        <div className="trips-empty-state">
          <h2>No trips booked... yet!</h2>
          <p>Time to dust off your bags and start planning your next adventure.</p>
          <Link to="/" className="explore-btn">Start searching</Link>
        </div>
      ) : (
        <div className="trips-list-grid">
          {trips.map(trip => {
            const property = listingsMap[trip.listingId];
            const propertyTitle = property ? (property.title || property.type) : trip.where;
            const propertyImage = property ? property.image : 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80';
            
            return (
              <div key={trip.id || trip._id} className="trip-card">
                <div className="trip-card-image-box">
                  <img src={propertyImage} alt={propertyTitle} />
                </div>
                
                <div className="trip-card-details-box">
                  <div className="trip-meta-header">
                    <span className="trip-location">
                      <MapPin size={14} /> {trip.where}
                    </span>
                  </div>
                  
                  <h3 className="trip-title">{propertyTitle}</h3>
                  
                  <div className="trip-info-row">
                    <div className="info-item">
                      <Calendar size={16} />
                      <span>{trip.dates}</span>
                    </div>
                    <div className="info-item">
                      <Users size={16} />
                      <span>{trip.guests}</span>
                    </div>
                  </div>

                  <div className="trip-card-footer">
                    <div className="trip-price-summary">
                      <span className="price-label">Amount Paid</span>
                      <span className="price-value">{trip.totalPrice}</span>
                    </div>
                    
                    <button 
                      className="receipt-download-btn"
                      onClick={() => setSelectedReceiptTrip(trip)}
                    >
                      <Receipt size={16} />
                      <span>View Receipt</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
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
                  <p><strong>Property:</strong> {listingsMap[selectedReceiptTrip.listingId]?.title || selectedReceiptTrip.where}</p>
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
      </div>
    </main>
  );
}

export default Trips;
