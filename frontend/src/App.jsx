import React from 'react';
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

function App() {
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
      </div>
    </Router>
  );
}

export default App;
