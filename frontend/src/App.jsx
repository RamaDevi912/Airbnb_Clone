import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ListingDetails from './pages/ListingDetails';
import ExperiencesHome from './pages/ExperiencesHome';
import ExperienceDetails from './pages/ExperienceDetails';
import ServicesHome from './pages/ServicesHome';
import ServiceDetails from './pages/ServiceDetails';
import SearchResults from './pages/SearchResults';
import Inbox from './pages/Inbox';
import Wishlists from './pages/Wishlists';
import Trips from './pages/Trips';
import './index.css';

function ToastContainer() {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const handleShowToast = (e) => {
      setToast(e.detail);
    };

    window.addEventListener('show-toast', handleShowToast);
    
    // Bind window.showToast global helper
    window.showToast = (message) => {
      window.dispatchEvent(new CustomEvent('show-toast', { detail: message }));
    };

    return () => {
      window.removeEventListener('show-toast', handleShowToast);
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  if (!toast) return null;

  return (
    <div className="global-toast-message">
      <span>{toast}</span>
    </div>
  );
}

function App() {
  // Define initial window.showToast function just in case
  useEffect(() => {
    if (!window.showToast) {
      window.showToast = (message) => {
        window.dispatchEvent(new CustomEvent('show-toast', { detail: message }));
      };
    }
  }, []);

  return (
    <Router>
      <div className="app-container">
        {/* Top Navbar Section */}
        <Navbar />

        {/* Dynamic Route Pages */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/inbox" element={<Inbox />} />
          <Route path="/wishlists" element={<Wishlists />} />
          <Route path="/trips" element={<Trips />} />
          <Route path="/listing/:id" element={<ListingDetails />} />
          <Route path="/experiences" element={<ExperiencesHome />} />
          <Route path="/experience/:id" element={<ExperienceDetails />} />
          <Route path="/services" element={<ServicesHome />} />
          <Route path="/service/:id" element={<ServiceDetails />} />
        </Routes>

        {/* Footer */}
        <Footer />
        <ToastContainer />
      </div>
    </Router>
  );
}

export default App;
