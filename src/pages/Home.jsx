import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DestinationCard from '../components/DestinationCard';
import { fetchPlaces } from '../utils/api';
import santoriniImg from '../assets/santorini.png';

const stats = [
  { n:'500+',  l:'Curated Destinations' },
  { n:'50,000+', l:'Satisfied Travellers' },
  { n:'120',   l:'Countries Covered' },
  { n:'4.9',   l:'Average Rating' },
];

export default function Home() {
  const [q, setQ] = useState('');
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDestinations = async () => {
      setLoading(true);
      const data = await fetchPlaces('', 3); // Fetch 3 featured destinations
      setDestinations(data);
      setLoading(false);
    };
    loadDestinations();
  }, []);

  return (
    <div className="page-root" style={{ paddingTop: 0 }}>

      {/* ── HERO ── */}
      <section style={{ position:'relative', height:'100vh', minHeight:700, display:'flex', alignItems:'center' }}>
        <div style={{ position:'absolute', inset:0, zIndex:0 }}>
          <img src={santoriniImg} alt="hero" style={{ width:'100%', height:'100%', objectFit:'cover' }} />
          <div style={{ position:'absolute', inset:0, background:'linear-gradient(160deg, rgba(14,12,10,0.88) 0%, rgba(14,12,10,0.55) 55%, rgba(14,12,10,0.82) 100%)' }} />
          {/* Noise texture */}
          <div style={{ position:'absolute', inset:0, opacity:0.03, backgroundImage:"url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />
        </div>

        <div style={{ position:'relative', zIndex:1, width:'100%', maxWidth:1200, margin:'0 auto', padding:'0 2rem' }}>
          <div className="section-label" style={{ color:'var(--gold)' }}>Premier Travel Experience</div>

          <h1 style={{ fontFamily:'var(--font-serif)', fontSize:'clamp(2.75rem,6vw,5.5rem)', fontWeight:700, lineHeight:1.08, color:'var(--text)', marginBottom:'1.5rem', maxWidth:720, letterSpacing:'-0.01em' }}>
            Discover the World<br />
            <em style={{ fontStyle:'italic', color:'var(--gold-light)' }}>in Refined Style</em>
          </h1>

          <p style={{ fontSize:'clamp(1rem,2vw,1.1875rem)', color:'rgba(242,237,228,0.7)', maxWidth:520, marginBottom:'3rem', lineHeight:1.75, fontWeight:300 }}>
            Plan bespoke journeys, craft day-by-day itineraries, and manage your travel finances — all within one elegant platform.
          </p>

          {/* Search */}
          <div style={{ display:'flex', gap:'0.75rem', maxWidth:600, marginBottom:'2.5rem', flexWrap:'wrap' }}>
            <div style={{ flex:1, minWidth:220, position:'relative', background:'rgba(242,237,228,0.07)', border:'1px solid rgba(212,175,83,0.25)', borderRadius:10, display:'flex', alignItems:'center', backdropFilter:'blur(12px)' }}>
              <span style={{ padding:'0 1rem', color:'var(--gold)', opacity:0.7, fontSize:'0.9rem' }}>✦</span>
              <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search destinations…"
                style={{ flex:1, background:'transparent', border:'none', outline:'none', color:'var(--text)', fontSize:'0.9375rem', padding:'0.875rem 0', fontFamily:'var(--font-sans)' }} />
            </div>
            <Link to={`/search?q=${q}`} style={{ padding:'0.875rem 2rem', background:'linear-gradient(135deg, #d4af57, #b8942e)', color:'#0e0c0a', borderRadius:10, fontWeight:700, fontSize:'0.9rem', letterSpacing:'0.02em', whiteSpace:'nowrap', boxShadow:'0 4px 20px rgba(212,175,83,0.3)', display:'inline-flex', alignItems:'center' }}>
              Search
            </Link>
          </div>

          <div style={{ display:'flex', gap:'1rem', flexWrap:'wrap' }}>
            <Link to="/itinerary" className="btn-primary">Begin Planning</Link>
            <Link to="/search" className="btn-ghost" style={{ color:'rgba(242,237,228,0.7)', borderColor:'rgba(242,237,228,0.2)' }}>Browse Destinations</Link>
          </div>
        </div>

        {/* Scroll cue */}
        <div style={{ position:'absolute', bottom:'2.5rem', left:'50%', transform:'translateX(-50%)', display:'flex', flexDirection:'column', alignItems:'center', gap:'0.5rem', color:'rgba(212,175,83,0.5)', fontSize:'0.7rem', fontWeight:600, letterSpacing:'0.14em', textTransform:'uppercase' }}>
          <div style={{ width:1, height:40, background:'linear-gradient(to bottom, rgba(212,175,83,0.5), transparent)' }} />
          Scroll
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section style={{ background:'var(--bg-2)', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)', padding:'2.5rem 0' }}>
        <div className="wrap" style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1rem', textAlign:'center' }}>
          {stats.map((s,i) => (
            <div key={i}>
              <div style={{ fontFamily:'var(--font-serif)', fontSize:'clamp(1.75rem,3vw,2.5rem)', fontWeight:700, color:'var(--gold)', lineHeight:1 }}>{s.n}</div>
              <div style={{ fontSize:'0.8rem', color:'var(--text-2)', marginTop:'0.375rem', letterSpacing:'0.04em' }}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURED ── */}
      <section style={{ padding:'6rem 0' }}>
        <div className="wrap">
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:'3rem', flexWrap:'wrap', gap:'1rem' }}>
            <div>
              <div className="section-label">Handpicked Escapes</div>
              <h2 style={{ fontFamily:'var(--font-serif)', fontSize:'clamp(2rem,4vw,3rem)', fontWeight:700, color:'var(--text)', letterSpacing:'-0.01em' }}>Featured Destinations</h2>
            </div>
            <Link to="/search" className="btn-ghost">View All Destinations</Link>
          </div>

          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
              {[1, 2, 3].map(i => (
                <div key={i} style={{ height: 400, background: 'var(--bg-2)', borderRadius: 'var(--r-xl)', border: '1px solid var(--border)', opacity: 0.5, animation: 'pulse 1.5s infinite' }} />
              ))}
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
              {destinations.map(d => <DestinationCard key={d.id} destination={d} />)}
            </div>
          )}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section style={{ padding:'6rem 0', background:'var(--bg-2)', borderTop:'1px solid var(--border)' }}>
        <div className="wrap">
          <div style={{ textAlign:'center', marginBottom:'4rem' }}>
            <div className="section-label" style={{ justifyContent:'center' }}>Simple Process</div>
            <h2 style={{ fontFamily:'var(--font-serif)', fontSize:'clamp(2rem,4vw,2.75rem)', fontWeight:700, color:'var(--text)' }}>
              Your Journey in Three Steps
            </h2>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(280px, 1fr))', gap:'1.5rem' }}>
            {[
              { n:'I',   title:'Discover',  desc:'Browse our curated atlas of exceptional destinations, filtered by your taste and budget.' },
              { n:'II',  title:'Compose',   desc:'Build a day-by-day itinerary with time slots, activities, and accommodation.' },
              { n:'III', title:'Depart',    desc:'Export your complete plan, track expenditure, and travel with confidence.' },
            ].map((step,i) => (
              <div key={i} style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:'var(--r-xl)', padding:'2.25rem 2rem', position:'relative', overflow:'hidden', transition:'var(--transition)' }}>
                <div style={{ position:'absolute', top:'1.5rem', right:'1.75rem', fontFamily:'var(--font-serif)', fontSize:'3rem', fontWeight:700, color:'rgba(212,175,83,0.07)', lineHeight:1 }}>{step.n}</div>
                <div className="rule-gold" />
                <h3 style={{ fontFamily:'var(--font-serif)', fontSize:'1.375rem', fontWeight:600, color:'var(--text)', marginBottom:'0.875rem' }}>{step.title}</h3>
                <p style={{ color:'var(--text-2)', fontSize:'0.9rem', lineHeight:1.75 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding:'6rem 0' }}>
        <div className="wrap">
          <div style={{ border:'1px solid var(--border-2)', borderRadius:'var(--r-2xl)', padding:'clamp(3rem,5vw,5rem)', display:'flex', justifyContent:'space-between', alignItems:'center', gap:'2rem', flexWrap:'wrap', position:'relative', overflow:'hidden', background:'var(--card)' }}>
            <div style={{ position:'absolute', top:'-60px', right:'-60px', width:240, height:240, borderRadius:'50%', background:'radial-gradient(circle, rgba(212,175,83,0.08), transparent 70%)', pointerEvents:'none' }} />
            <div>
              <div className="section-label">Begin Your Story</div>
              <h2 style={{ fontFamily:'var(--font-serif)', fontSize:'clamp(1.75rem,3vw,2.5rem)', fontWeight:700, color:'var(--text)', marginBottom:'0.75rem' }}>Ready for Your Next Journey?</h2>
              <p style={{ color:'var(--text-2)', fontSize:'1rem' }}>Join over 50,000 discerning travellers who plan with Wanderlust.</p>
            </div>
            <Link to="/auth" className="btn-primary" style={{ fontSize:'1rem', padding:'0.875rem 2.5rem' }}>Create Free Account</Link>
          </div>
        </div>
      </section>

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
