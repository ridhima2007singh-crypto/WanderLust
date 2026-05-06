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
    <div className="page-root pt-0">

      {/* ── HERO ── */}
      <section className="home-hero">
        <div className="home-hero-bg">
          <img src={santoriniImg} alt="hero" className="home-hero-img" />
          <div className="home-hero-overlay" />
          {/* Noise texture */}
          <div className="home-hero-noise" />
        </div>

        <div className="home-hero-content">
          <div className="section-label">Premier Travel Experience</div>

          <h1 className="home-title">
            Discover the World<br />
            <em>in Refined Style</em>
          </h1>

          <p className="home-description">
            Plan bespoke journeys, craft day-by-day itineraries, and manage your travel finances — all within one elegant platform.
          </p>

          {/* Search */}
          <div className="home-search-wrap">
            <div className="home-search-input-box">
              <span className="home-search-icon">✦</span>
              <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search destinations…"
                className="home-search-input" />
            </div>
            <Link to={`/search?q=${q}`} className="home-search-btn">
              Search
            </Link>
          </div>

          <div className="home-hero-actions">
            <Link to="/itinerary" className="btn-primary">Begin Planning</Link>
            <Link to="/search" className="btn-ghost home-browse-btn">Browse Destinations</Link>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="home-scroll-cue">
          <div className="home-scroll-line" />
          Scroll
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="home-stats-section">
        <div className="wrap home-stats-grid">
          {stats.map((s,i) => (
            <div key={i}>
              <div className="home-stat-number">{s.n}</div>
              <div className="home-stat-label">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURED ── */}
      <section className="home-section-padding">
        <div className="wrap">
          <div className="home-section-header">
            <div>
              <div className="section-label">Handpicked Escapes</div>
              <h2 className="home-section-title">Featured Destinations</h2>
            </div>
            <Link to="/search" className="btn-ghost">View All Destinations</Link>
          </div>

          {loading ? (
            <div className="home-destinations-grid">
              {[1, 2, 3].map(i => (
                <div key={i} className="home-skeleton-card" />
              ))}
            </div>
          ) : (
            <div className="home-destinations-grid">
              {destinations.map(d => <DestinationCard key={d.id} destination={d} />)}
            </div>
          )}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="home-how-section">
        <div className="wrap">
          <div className="text-center mb-4">
            <div className="section-label justify-center">Simple Process</div>
            <h2 className="home-section-title">
              Your Journey in Three Steps
            </h2>
          </div>
          <div className="home-how-grid">
            {[
              { n:'I',   title:'Discover',  desc:'Browse our curated atlas of exceptional destinations, filtered by your taste and budget.' },
              { n:'II',  title:'Compose',   desc:'Build a day-by-day itinerary with time slots, activities, and accommodation.' },
              { n:'III', title:'Depart',    desc:'Export your complete plan, track expenditure, and travel with confidence.' },
            ].map((step,i) => (
              <div key={i} className="home-how-card">
                <div className="home-how-number">{step.n}</div>
                <div className="rule-gold" />
                <h3 className="home-how-title">{step.title}</h3>
                <p className="home-how-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="home-section-padding">
        <div className="wrap">
          <div className="home-cta-card">
            <div className="home-cta-glow" />
            <div>
              <div className="section-label">Begin Your Story</div>
              <h2 className="home-cta-title">Ready for Your Next Journey?</h2>
              <p className="home-cta-text">Join over 50,000 discerning travellers who plan with Wanderlust.</p>
            </div>
            <Link to="/auth" className="btn-primary home-cta-btn">Create Free Account</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
