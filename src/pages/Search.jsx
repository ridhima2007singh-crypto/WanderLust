import React, { useState } from 'react';
import { Search, ChevronDown, Plus, SlidersHorizontal } from 'lucide-react';
import DestinationCard from '../components/DestinationCard';
import santoriniImg from '../assets/santorini.png';
import swissAlpsImg from '../assets/swiss_alps.png';
import kyotoImg from '../assets/kyoto.png';

const ALL = [
  { id:1, name:'Santorini, Greece',     location:'Europe', image:santoriniImg, rating:4.9, price:1200, description:'White-washed villages and volcanic caldera views at the edge of the Aegean.' },
  { id:2, name:'Swiss Alps, Switzerland', location:'Europe', image:swissAlpsImg, rating:4.8, price:1500, description:'Alpine meadows, glacier peaks, and timeless chalets amid pristine wilderness.' },
  { id:3, name:'Kyoto, Japan',           location:'Asia',   image:kyotoImg,    rating:4.7, price:900,  description:'Ancient temples, autumn maples, and the quiet poetry of traditional Japan.' },
];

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
  const [q, setQ]           = useState('');
  const [filter, setFilter] = useState('All');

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
            <input className="input-field" value={q} onChange={e=>setQ(e.target.value)} placeholder="Search cities, regions, or experiences…"
              style={{ border:'none', background:'transparent', padding:'0.9375rem 0', flex:1, boxShadow:'none' }} />
          </div>
          <button style={{ display:'flex', alignItems:'center', gap:'0.625rem', padding:'0 1.5rem', background:'var(--card)', border:'1px solid var(--border)', borderRadius:'var(--r-lg)', color:'var(--text-2)', fontWeight:600, fontSize:'0.875rem', cursor:'pointer', transition:'var(--transition)' }}
            onMouseEnter={e=>{ e.currentTarget.style.borderColor='var(--gold)'; e.currentTarget.style.color='var(--gold)'; }}
            onMouseLeave={e=>{ e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.color='var(--text-2)'; }}>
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
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(320px,1fr))', gap:'1.5rem', paddingBottom:'5rem' }}>
          {ALL.map(d => (
            <div key={d.id}>
              <DestinationCard destination={d} />
              <button style={{ width:'100%', marginTop:'0.75rem', padding:'0.8125rem', background:'transparent', border:'1px dashed var(--border-2)', borderRadius:'var(--r-md)', color:'var(--text-2)', fontWeight:600, fontSize:'0.875rem', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:'0.5rem', transition:'var(--transition)' }}
                onMouseEnter={e=>{ e.currentTarget.style.borderColor='var(--gold)'; e.currentTarget.style.color='var(--gold)'; e.currentTarget.style.background='var(--gold-muted)'; }}
                onMouseLeave={e=>{ e.currentTarget.style.borderColor='var(--border-2)'; e.currentTarget.style.color='var(--text-2)'; e.currentTarget.style.background='transparent'; }}>
                <Plus size={16} /> Add to Itinerary
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
