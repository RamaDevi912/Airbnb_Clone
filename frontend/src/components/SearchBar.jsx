import React, { useState } from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ onSearch }) => {
  const [where, setWhere] = useState('');
  const [when, setWhen] = useState('');
  const [who, setWho] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch({ where, when, who });
    }
  };

  return (
    <div className="search-bar-outer-container">
      <form onSubmit={handleSubmit} className="search-bar-form">
        <div className="search-input-section">
          <label className="search-label">Where</label>
          <input
            type="text"
            placeholder="Search destinations"
            value={where}
            onChange={(e) => setWhere(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="search-divider"></div>
        <div className="search-input-section">
          <label className="search-label">When</label>
          <input
            type="text"
            placeholder="Add dates"
            value={when}
            onChange={(e) => setWhen(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="search-divider"></div>
        <div className="search-input-section">
          <label className="search-label">Who</label>
          <input
            type="text"
            placeholder="Add guests"
            value={who}
            onChange={(e) => setWho(e.target.value)}
            className="search-input"
          />
        </div>
        <button type="submit" className="search-submit-button" aria-label="Search">
          <Search size={16} color="white" strokeWidth={3} />
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
