import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, ChevronDown, Plus, SlidersHorizontal } from 'lucide-react';
import DestinationCard from '../components/DestinationCard';
import { fetchPlaces } from '../utils/api';

const FILTERS = ['All','Beach','Mountain','City','Cultural','Adventure'];

const s = {
  page: { background:'var(--bg)', minHeight:'100vh' },
  wrap: { maxWidth:1200, margin:'0 auto', padding:'0 2rem' },
  chip: (active) => ({
    padding:'0.4rem 1rem', borderRadius:99,
    border:`1px solid ${active ? 'var(--gold)' : 'var(--border)'}`,
    background: active ? 'var(--gold-muted)' : 'transparent',
    color: active ? 'var(--gold)' : 'var(--text-2)',
    fontSize:'0.8125rem', fontWeight:600, cursor:'pointer',
    letterSpacing:'0.03em', transition:'var(--transition)', whiteSpace:'nowrap',
  }),
};

export default function SearchPage() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialQuery = queryParams.get('q') || '';

  const [q, setQ] = useState(initialQuery);
  const [filter, setFilter] = useState('All');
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
    <div className="page-root" style={s.page}>
      <div style={s.wrap}>
        {/* Header */}
        <div style={{ paddingTop:'3rem', marginBottom:'2.5rem' }}>
          <div className="section-label">Destination Atlas</div>
          <h1 style={{ fontFamily:'var(--font-serif)', fontSize:'clamp(2rem,4vw,3rem)', fontWeight:700, color:'var(--text)', marginBottom:'0.5rem', letterSpacing:'-0.01em' }}>
            Find Your Destination
          </h1>
          <p style={{ color:'var(--text-2)', fontSize:'0.9375rem' }}>Discover curated escapes matched to your taste and budget.</p>
        </div>

        {/* Search bar */}
        <div style={{ display:'flex', gap:'0.75rem', marginBottom:'2rem', flexWrap:'wrap' }}>
          <div style={{ flex:1, minWidth:260, display:'flex', alignItems:'center', background:'var(--card)', border:'1px solid var(--border)', borderRadius:'var(--r-lg)', padding:'0 1.25rem', gap:'0.75rem' }}>
            <Search size={18} style={{ color:'var(--text-3)', flexShrink:0 }} />
            <input 
              className="input-field" 
              value={q} 
              onChange={e=>setQ(e.target.value)} 
              placeholder="Search cities, regions, or experiences…"
              style={{ border:'none', background:'transparent', padding:'0.9375rem 0', flex:1, boxShadow:'none' }} 
            />
          </div>
          <button style={{ display:'flex', alignItems:'center', gap:'0.625rem', padding:'0 1.5rem', background:'var(--card)', border:'1px solid var(--border)', borderRadius:'var(--r-lg)', color:'var(--text-2)', fontWeight:600, fontSize:'0.875rem', cursor:'pointer', transition:'var(--transition)' }}>
            <SlidersHorizontal size={16} /> Filters
          </button>
        </div>

        {/* Filter chips + sort */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'2.5rem', flexWrap:'wrap', gap:'0.75rem' }}>
          <div style={{ display:'flex', gap:'0.5rem', flexWrap:'wrap' }}>
            {FILTERS.map(f => (
              <button key={f} style={s.chip(filter===f)} onClick={()=>setFilter(f)}>{f}</button>
            ))}
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:'0.375rem', fontSize:'0.875rem', color:'var(--text-2)', cursor:'pointer' }}>
            Sort: <strong style={{ color:'var(--text)' }}>Popularity</strong> <ChevronDown size={15} />
          </div>
        </div>

        {/* Divider */}
        <div className="divider" />

        {/* Grid */}
        <div style={{ minHeight: '400px', paddingBottom:'5rem' }}>
          {loading ? (
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(320px,1fr))', gap:'1.5rem' }}>
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} style={{ height: 400, background: 'var(--bg-2)', borderRadius: 'var(--r-xl)', border: '1px solid var(--border)', opacity: 0.5, animation: 'pulse 1.5s infinite' }} />
              ))}
            </div>
          ) : (
            <>
              {destinations.length > 0 ? (
                <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(320px,1fr))', gap:'1.5rem' }}>
                  {destinations.map(d => (
                    <div key={d.id}>
                      <DestinationCard destination={d} />
                      <button style={{ width:'100%', marginTop:'0.75rem', padding:'0.8125rem', background:'transparent', border:'1px dashed var(--border-2)', borderRadius:'var(--r-md)', color:'var(--text-2)', fontWeight:600, fontSize:'0.875rem', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:'0.5rem', transition:'var(--transition)' }}>
                        <Plus size={16} /> Add to Itinerary
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign:'center', padding:'4rem 0', color:'var(--text-3)' }}>
                  <p style={{ fontSize:'1.125rem' }}>No destinations found for "{q}".</p>
                  <button onClick={() => setQ('')} style={{ color:'var(--gold)', background:'none', border:'none', cursor:'pointer', marginTop:'1rem', fontWeight:600 }}>Clear search</button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
      <style>{`
        @keyframes pulse {
          0% { opacity: 0.4; }
          50% { opacity: 0.6; }
          100% { opacity: 0.4; }
        }
      `}</style>
    </div>
  );
}
