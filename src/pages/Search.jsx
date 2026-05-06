import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, ChevronDown, Plus, SlidersHorizontal } from 'lucide-react';
import DestinationCard from '../components/DestinationCard';
import { fetchPlaces } from '../utils/api';


export default function SearchPage() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialQuery = queryParams.get('q') || '';

  const [q, setQ] = useState(initialQuery);
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const searchDestinations = async () => {
      setLoading(true);
      const data = await fetchPlaces(q, 12); // Fetch 12 results for search
      setDestinations(data);
      setLoading(false);
    };

    const timeoutId = setTimeout(() => {
      searchDestinations();
    }, 500); // Debounce search

    return () => clearTimeout(timeoutId);
  }, [q]);

  return (
    <div className="page-root">
      <div className="wrap">
        {/* Header */}
        <div className="search-header">
          <div className="section-label">Destination Atlas</div>
          <h1 className="search-title">
            Find Your Destination
          </h1>
          <p className="search-desc">Discover curated escapes matched to your taste and budget.</p>
        </div>

        {/* Search bar */}
        <div className="search-bar-wrap">
          <div className="search-input-box">
            <Search size={18} className="search-icon" />
            <input 
              className="search-input-inner" 
              value={q} 
              onChange={e=>setQ(e.target.value)} 
              placeholder="Search cities, regions, or experiences…"
            />
          </div>
        </div>


        {/* Divider */}
        <div className="divider" />

        {/* Grid */}
        <div className="search-grid-container">
          {loading ? (
            <div className="home-destinations-grid">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="home-skeleton-card" />
              ))}
            </div>
          ) : (
            <>
              {destinations.length > 0 ? (
                <div className="home-destinations-grid">
                  {destinations.map(d => (
                    <div key={d.id}>
                      <DestinationCard destination={d} />
                      <button className="add-itinerary-btn">
                        <Plus size={16} /> Add to Itinerary
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="no-results">
                  <p>No destinations found for "{q}".</p>
                  <button onClick={() => setQ('')} className="clear-search-btn">Clear search</button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
