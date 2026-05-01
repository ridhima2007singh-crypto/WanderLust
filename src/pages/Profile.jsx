import React from 'react';
import { User, Settings, Map, Calendar, Heart, Clock, LogOut, ChevronRight, Edit3, Award, Camera, Star } from 'lucide-react';
import santoriniImg from '../assets/santorini.png';
import kyotoImg from '../assets/kyoto.png';
import swissAlpsImg from '../assets/swiss_alps.png';

const PAST_TRIPS = [
  { id: 1, title: 'Amalfi Coast', date: 'June 2023', img: santoriniImg, rating: 5 },
  { id: 2, title: 'Swiss Alps', date: 'Jan 2023', img: swissAlpsImg, rating: 5 },
  { id: 3, title: 'Kyoto Autumn', date: 'Nov 2022', img: kyotoImg, rating: 4 },
];

export default function Profile() {
  return (
    <div className="page-root" style={{ background: 'var(--bg)' }}>
      <div className="wrap" style={{ paddingTop: '4rem', paddingBottom: '6rem' }}>
        
        {/* Profile Header */}
        <div className="card" style={{ padding: '3rem', position: 'relative', marginBottom: '3rem', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: 140, background: 'linear-gradient(135deg, var(--bg-3) 0%, var(--gold-muted) 100%)', zIndex: 0 }} />
          
          <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'flex-end', gap: '2.5rem', flexWrap: 'wrap' }}>
            {/* Avatar */}
            <div style={{ position: 'relative' }}>
              <div style={{ width: 140, height: 140, borderRadius: 24, border: '4px solid var(--card)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', background: 'var(--bg-3)' }}>
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200" alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <button style={{ position: 'absolute', bottom: -10, right: -10, width: 36, height: 36, borderRadius: 10, background: 'var(--gold)', color: '#0e0c0a', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-md)', cursor: 'pointer' }}>
                <Camera size={18} />
              </button>
            </div>

            {/* Basic Info */}
            <div style={{ flex: 1, paddingBottom: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.25rem' }}>Piyush Jain</h1>
                  <p style={{ color: 'var(--text-2)', fontSize: '1rem', fontWeight: 300, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <MapPin size={16} color="var(--gold)" /> Mumbai, India • Member since 2022
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <button className="btn-ghost" style={{ padding: '0.625rem 1.25rem' }}><Edit3 size={16} /> Edit Profile</button>
                  <button style={{ width: 44, height: 44, borderRadius: 10, border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-3)', cursor: 'pointer' }}>
                    <Settings size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="divider" style={{ margin: '2.5rem 0 1.5rem' }} />

          {/* User Stats */}
          <div style={{ display: 'flex', gap: '4rem', flexWrap: 'wrap' }}>
            {[
              { label: 'Journeys', value: '12', icon: <Map size={18} /> },
              { label: 'Countries', value: '8', icon: <Award size={18} /> },
              { label: 'Photos', value: '428', icon: <Camera size={18} /> },
              { label: 'Favorites', value: '24', icon: <Heart size={18} /> },
            ].map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ color: 'var(--gold)' }}>{s.icon}</div>
                <div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text)', fontFamily: 'var(--font-serif)' }}>{s.value}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-3)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '0.7fr 1.3fr', gap: '1.5rem' }} className="profile-layout">
          
          {/* Side Panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="card">
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem' }}>Account</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {[
                  { label: 'Saved Itineraries', icon: <Calendar size={18} /> },
                  { label: 'Payment Methods', icon: <Wallet size={18} /> },
                  { label: 'Preferences', icon: <Settings size={18} /> },
                  { label: 'Sign Out', icon: <LogOut size={18} />, danger: true },
                ].map((item, i) => (
                  <button key={i} style={{ 
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.875rem 1rem', 
                    borderRadius: 10, color: item.danger ? 'var(--rose)' : 'var(--text-2)', fontSize: '0.9375rem', fontWeight: 600,
                    transition: 'var(--transition)', cursor: 'pointer' 
                  }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                      {item.icon} {item.label}
                    </div>
                    {!item.danger && <ChevronRight size={16} opacity={0.5} />}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Panel - Travel History */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: 600 }}>Past Adventures</h3>
              <button style={{ color: 'var(--gold)', fontSize: '0.875rem', fontWeight: 700 }}>View All History</button>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
              {PAST_TRIPS.map(trip => (
                <div key={trip.id} style={{ position: 'relative', borderRadius: 16, overflow: 'hidden', height: 200, cursor: 'pointer' }}
                  onMouseEnter={e => e.currentTarget.querySelector('.trip-overlay').style.opacity = '1'}
                  onMouseLeave={e => e.currentTarget.querySelector('.trip-overlay').style.opacity = '0.8'}>
                  <img src={trip.img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div className="trip-overlay" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(14,12,10,0.9) 0%, transparent 70%)', opacity: 0.8, transition: 'var(--transition)', padding: '1.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--gold)', fontWeight: 700, marginBottom: '2px' }}>{trip.date}</div>
                    <div style={{ fontSize: '1.125rem', fontWeight: 700, color: 'white', fontFamily: 'var(--font-serif)' }}>{trip.title}</div>
                    <div style={{ display: 'flex', gap: '2px', marginTop: '6px' }}>
                      {[...Array(trip.rating)].map((_, i) => <Star key={i} size={10} fill="var(--gold)" stroke="none" />)}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="divider" style={{ margin: '2.5rem 0' }} />
            
            <div style={{ textAlign: 'center', padding: '2rem', border: '1px dashed var(--border)', borderRadius: 16 }}>
              <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--gold-muted)', color: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                <Clock size={24} />
              </div>
              <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.5rem' }}>Explore Your Memories</h4>
              <p style={{ color: 'var(--text-3)', fontSize: '0.875rem', maxWidth: 300, margin: '0 auto' }}>Connect your Google Photos to automatically sync your travel memories.</p>
              <button className="btn-ghost" style={{ marginTop: '1.5rem' }}>Connect Account</button>
            </div>
          </div>

        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .profile-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

const MapPin = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);
