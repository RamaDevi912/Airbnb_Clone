import React, { useState, useEffect, useRef } from 'react';
import { Search, Compass, MapPin, Plus, Minus, Calendar, Users } from 'lucide-react';

const SearchBar = ({ onSearch, isExperienceMode = false, isServiceMode = false }) => {
  const [where, setWhere] = useState('');
  const [when, setWhen] = useState('');
  const [who, setWho] = useState('');
  
  // Active dropdown: 'where' | 'when' | 'who' | null
  const [activeDropdown, setActiveDropdown] = useState(null);
  
  // Date selection states
  const [startDate, setStartDate] = useState(null); // { month: 'June'|'July', day: number }
  const [endDate, setEndDate] = useState(null);
  const [calendarTab, setCalendarTab] = useState('Dates'); // 'Dates' | 'Flexible'
  const [dateFlexibility, setDateFlexibility] = useState('Exact dates');
  
  // Guest counter states
  const [adults, setAdults] = useState(0);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [pets, setPets] = useState(0);

  const containerRef = useRef(null);

  // Suggested destinations list matching the screenshot prompt
  const suggestions = [
    { name: 'Nearby', sub: 'Find what’s around you', isNearby: true },
    { name: 'North Goa, Goa', sub: 'Because your wishlist has stays in North Goa' },
    { name: 'Lonavala, Maharashtra', sub: 'For sights like Karla Caves' },
    { name: 'South Goa, Goa', sub: 'Popular beach destination' },
    { name: 'Alibag, Maharashtra', sub: 'Near you' },
    { name: 'Karjat, Maharashtra', sub: 'Great for a weekend getaway' },
    { name: 'Pune, Maharashtra', sub: 'For sights like Dagdusheth Halwai Ganpati Temple' },
    { name: 'Bengaluru, Karnataka', sub: 'For its top-notch dining' },
    { name: 'Candolim, Goa', sub: 'For its seaside allure' },
    { name: 'New Delhi, Delhi', sub: 'For its stunning architecture' },
    { name: 'Navi Mumbai, Maharashtra', sub: 'Near you' },
    { name: 'Thane, Maharashtra', sub: 'Known for its lakes' },
    { name: 'Varanasi, Uttar Pradesh', sub: 'Popular with travellers near you' },
    { name: 'Calangute, Goa', sub: 'For its bustling nightlife' },
    { name: 'Dubai, United Arab Emirates', sub: 'For sights like Burj Khalifa' },
    { name: 'Mahabaleshwar, Maharashtra', sub: 'For nature lovers' },
    { name: 'Siolim, Goa', sub: 'A hidden gem' },
    { name: 'Nashik, Maharashtra', sub: 'Great for a weekend getaway' },
    { name: 'Vagator, Goa', sub: 'Off the beaten path' },
    { name: 'Gurgaon District, Haryana', sub: 'Popular with travellers near you' }
  ];

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Update 'When' input when dates change
  useEffect(() => {
    if (startDate && endDate) {
      const startStr = `${startDate.month.slice(0, 3)} ${startDate.day}`;
      const endStr = `${endDate.month.slice(0, 3)} ${endDate.day}`;
      const flexSuffix = dateFlexibility !== 'Exact dates' ? ` (${dateFlexibility})` : '';
      setWhen(`${startStr} – ${endStr}${flexSuffix}`);
    } else if (startDate) {
      setWhen(`${startDate.month.slice(0, 3)} ${startDate.day} – Add date`);
    } else {
      setWhen('');
    }
  }, [startDate, endDate, dateFlexibility]);

  // Update 'Who' input when guest counters change
  useEffect(() => {
    if (isServiceMode) return;
    const totalGuests = adults + children + infants;
    if (totalGuests > 0) {
      let guestStr = `${totalGuests} guest${totalGuests > 1 ? 's' : ''}`;
      if (pets > 0) {
        guestStr += `, ${pets} pet${pets > 1 ? 's' : ''}`;
      }
      setWho(guestStr);
    } else {
      setWho('');
    }
  }, [adults, children, infants, pets, isServiceMode]);

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    setActiveDropdown(null);
    if (onSearch) {
      // Strip out state info to pass key terms to parent search function
      onSearch({
        where: where === 'Nearby' ? '' : where,
        when,
        who
      });
    }
  };

  const handleSuggestionClick = (name) => {
    setWhere(name);
    setActiveDropdown('when');
  };

  const handleDateClick = (month, day) => {
    const clickedDate = { month, day };
    if (!startDate || (startDate && endDate)) {
      setStartDate(clickedDate);
      setEndDate(null);
    } else {
      // If clicked date is before start date, make it the start date
      const isBefore = (month === 'June' && startDate.month === 'July') || 
                       (month === startDate.month && day < startDate.day);
      if (isBefore) {
        setStartDate(clickedDate);
      } else {
        setEndDate(clickedDate);
        setActiveDropdown('who'); // Go to guests dropdown next
      }
    }
  };

  const isSelected = (month, day) => {
    if (startDate && startDate.month === month && startDate.day === day) return true;
    if (endDate && endDate.month === month && endDate.day === day) return true;
    return false;
  };

  const isInRange = (month, day) => {
    if (!startDate || !endDate) return false;
    
    const startVal = startDate.month === 'June' ? startDate.day : startDate.day + 30;
    const endVal = endDate.month === 'June' ? endDate.day : endDate.day + 30;
    const currentVal = month === 'June' ? day : day + 30;
    
    return currentVal > startVal && currentVal < endVal;
  };

  // Render calendar days helper
  const renderCalendarDays = (month, startDayOfWeek, totalDays) => {
    const days = [];
    // Render blank cells for offset
    for (let i = 0; i < startDayOfWeek; i++) {
      days.push(<div key={`blank-${i}`} className="calendar-day-empty"></div>);
    }
    // Render days
    for (let day = 1; day <= totalDays; day++) {
      const selected = isSelected(month, day);
      const inRange = isInRange(month, day);
      days.push(
        <button
          key={`${month}-${day}`}
          type="button"
          onClick={() => handleDateClick(month, day)}
          className={`calendar-day-btn ${selected ? 'selected' : ''} ${inRange ? 'in-range' : ''}`}
        >
          {day}
        </button>
      );
    }
    return days;
  };

  return (
    <div className="search-bar-outer-container" ref={containerRef}>
      <form onSubmit={handleSubmit} className="search-bar-form">
        {/* Where Input */}
        <div 
          className={`search-input-section ${activeDropdown === 'where' ? 'active' : ''}`}
          onClick={() => setActiveDropdown('where')}
        >
          <label className="search-label">Where</label>
          <input
            type="text"
            placeholder={isExperienceMode ? "Search by city or landmark" : "Search destinations"}
            value={where}
            onChange={(e) => setWhere(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="search-divider"></div>
        
        {/* When Input */}
        <div 
          className={`search-input-section ${activeDropdown === 'when' ? 'active' : ''}`}
          onClick={() => setActiveDropdown('when')}
        >
          <label className="search-label">When</label>
          <input
            type="text"
            placeholder="Add dates"
            value={when}
            readOnly
            className="search-input"
          />
        </div>
        
        <div className="search-divider"></div>
        
        {/* Who Input */}
        <div 
          className={`search-input-section ${activeDropdown === 'who' ? 'active' : ''}`}
          onClick={() => setActiveDropdown('who')}
        >
          <label className="search-label">{isServiceMode ? "Type of service" : "Who"}</label>
          <input
            type="text"
            placeholder={isServiceMode ? "Add service" : "Add guests"}
            value={who}
            readOnly
            className="search-input"
          />
        </div>
        
        <button type="submit" className="search-submit-button" aria-label="Search">
          <Search size={16} color="white" strokeWidth={3} />
          <span className="search-btn-text">Search</span>
        </button>
      </form>

      {/* DROPDOWN 1: WHERE */}
      {activeDropdown === 'where' && (
        <div className="search-dropdown dropdown-where">
          <h4 className="dropdown-section-title">Suggested destinations</h4>
          <div className="suggestions-list">
            {suggestions
              .filter(s => s.name.toLowerCase().includes(where.toLowerCase()) || s.sub.toLowerCase().includes(where.toLowerCase()))
              .map((s, idx) => (
                <div 
                  key={idx} 
                  className="suggestion-item"
                  onClick={() => handleSuggestionClick(s.name)}
                >
                  <div className="suggestion-icon-wrapper">
                    {s.isNearby ? (
                      <Compass size={20} className="suggestion-icon" />
                    ) : (
                      <MapPin size={20} className="suggestion-icon" />
                    )}
                  </div>
                  <div className="suggestion-text">
                    <span className="suggestion-name">{s.name}</span>
                    <span className="suggestion-sub">{s.sub}</span>
                  </div>
                </div>
            ))}
          </div>
        </div>
      )}

      {/* DROPDOWN 2: WHEN */}
      {activeDropdown === 'when' && (
        <div className="search-dropdown dropdown-when">
          {/* Calendar Header Tabs */}
          <div className="calendar-tabs-wrapper">
            <div className="calendar-tabs-pill">
              <button 
                type="button"
                className={`calendar-tab-btn ${calendarTab === 'Dates' ? 'active' : ''}`}
                onClick={() => setCalendarTab('Dates')}
              >
                Dates
              </button>
              <button 
                type="button"
                className={`calendar-tab-btn ${calendarTab === 'Flexible' ? 'active' : ''}`}
                onClick={() => setCalendarTab('Flexible')}
              >
                Flexible
              </button>
            </div>
          </div>

          {calendarTab === 'Dates' ? (
            <>
              {/* Calendars side-by-side */}
              <div className="calendar-months-container">
                {/* June 2026 */}
                <div className="month-calendar">
                  <h5 className="month-title">June 2026</h5>
                  <div className="weekday-headers">
                    <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
                  </div>
                  <div className="calendar-days-grid">
                    {renderCalendarDays('June', 1, 30)}
                  </div>
                </div>

                {/* July 2026 */}
                <div className="month-calendar">
                  <h5 className="month-title">July 2026</h5>
                  <div className="weekday-headers">
                    <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
                  </div>
                  <div className="calendar-days-grid">
                    {renderCalendarDays('July', 3, 31)}
                  </div>
                </div>
              </div>

              {/* Exact/Flexible Pill Controls */}
              <div className="date-flexibility-row">
                {['Exact dates', '± 1 day', '± 2 days', '± 3 days', '± 7 days', '± 14 days'].map((flexOption) => (
                  <button
                    key={flexOption}
                    type="button"
                    className={`flexibility-pill-btn ${dateFlexibility === flexOption ? 'active' : ''}`}
                    onClick={() => setDateFlexibility(flexOption)}
                  >
                    {flexOption}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="flexible-dates-container">
              <h5 className="flexible-heading">Stay for a week, month or more</h5>
              <div className="duration-pill-row">
                <button type="button" className="duration-pill active">Weekend</button>
                <button type="button" className="duration-pill">Week</button>
                <button type="button" className="duration-pill">Month</button>
              </div>
              <p className="flexible-hint">Select months you'd like to travel</p>
              <div className="months-pill-row">
                {['June', 'July', 'August', 'September', 'October', 'November'].map((m) => (
                  <button key={m} type="button" className="month-pill">{m}</button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* DROPDOWN 3: WHO */}
      {activeDropdown === 'who' && (
        <div className="search-dropdown dropdown-who">
          {isServiceMode ? (
            <div className="services-dropdown-list" style={{ padding: '8px 0' }}>
              <h5 style={{ margin: '0 0 12px 16px', fontSize: '11px', color: 'var(--text-light)', fontWeight: 700, letterSpacing: '0.5px' }}>CHOOSE A SERVICE</h5>
              {['Photography', 'Chefs', 'Massage', 'Prepared meals', 'Training', 'Make-up', 'Hair', 'Spa treatments', 'Catering'].map((service) => (
                <div 
                  key={service}
                  onClick={() => {
                    setWho(service);
                    setActiveDropdown(null);
                  }}
                  style={{
                    padding: '10px 20px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: 500,
                    color: 'var(--text-dark)',
                    transition: 'background-color 0.2s',
                    borderRadius: '6px',
                    margin: '0 8px'
                  }}
                  className="dropdown-service-option"
                >
                  {service}
                </div>
              ))}
            </div>
          ) : (
            <div className="guest-rows-list">
              {/* Adults */}
              <div className="guest-row">
                <div className="guest-info">
                  <span className="guest-title">Adults</span>
                  <span className="guest-subtitle">Ages 13 or above</span>
                </div>
                <div className="guest-controls">
                  <button 
                    type="button" 
                    onClick={() => setAdults(Math.max(0, adults - 1))}
                    disabled={adults === 0}
                    className="guest-count-btn"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="guest-count-value">{adults}</span>
                  <button 
                    type="button" 
                    onClick={() => setAdults(adults + 1)}
                    className="guest-count-btn"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              {/* Children */}
              <div className="guest-row">
                <div className="guest-info">
                  <span className="guest-title">Children</span>
                  <span className="guest-subtitle">Ages 2–12</span>
                </div>
                <div className="guest-controls">
                  <button 
                    type="button" 
                    onClick={() => setChildren(Math.max(0, children - 1))}
                    disabled={children === 0}
                    className="guest-count-btn"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="guest-count-value">{children}</span>
                  <button 
                    type="button" 
                    onClick={() => setChildren(children + 1)}
                    className="guest-count-btn"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              {/* Infants */}
              <div className="guest-row">
                <div className="guest-info">
                  <span className="guest-title">Infants</span>
                  <span className="guest-subtitle">Under 2</span>
                </div>
                <div className="guest-controls">
                  <button 
                    type="button" 
                    onClick={() => setInfants(Math.max(0, infants - 1))}
                    disabled={infants === 0}
                    className="guest-count-btn"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="guest-count-value">{infants}</span>
                  <button 
                    type="button" 
                    onClick={() => setInfants(infants + 1)}
                    className="guest-count-btn"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              {/* Pets */}
              <div className="guest-row">
                <div className="guest-info">
                  <span className="guest-title">Pets</span>
                  <span className="guest-subtitle">Bringing a service animal?</span>
                </div>
                <div className="guest-controls">
                  <button 
                    type="button" 
                    onClick={() => setPets(Math.max(0, pets - 1))}
                    disabled={pets === 0}
                    className="guest-count-btn"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="guest-count-value">{pets}</span>
                  <button 
                    type="button" 
                    onClick={() => setPets(pets + 1)}
                    className="guest-count-btn"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
