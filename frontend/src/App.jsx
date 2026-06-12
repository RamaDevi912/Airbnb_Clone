import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ListingDetails from './pages/ListingDetails';
import './index.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Top Navbar Section */}
        <Navbar />

        {/* Dynamic Route Pages */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/listing/:id" element={<ListingDetails />} />
        </Routes>

        {/* Footer */}
        <footer className="airbnb-footer">
          <div className="footer-content">
            <div className="footer-links">
              <span>© 2026 Airbnb, Inc.</span>
              <span className="dot">•</span>
              <a href="#privacy">Privacy</a>
              <span className="dot">•</span>
              <a href="#terms">Terms</a>
              <span className="dot">•</span>
              <a href="#sitemap">Sitemap</a>
              <span className="dot">•</span>
              <a href="#destinations">Destinations</a>
            </div>
            <div className="footer-meta">
              <span className="globe-footer-icon">🌐</span>
              <span className="lang-currency">English (IN) • ₹ INR</span>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
