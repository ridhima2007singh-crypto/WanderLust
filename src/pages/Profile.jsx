import React from 'react';
import { User, Settings, Map, Calendar, Heart, Clock, LogOut, ChevronRight, Edit3, Award, Camera, Star, Wallet } from 'lucide-react';
import santoriniImg from '../assets/santorini.png';
import kyotoImg from '../assets/kyoto.png';
import swissAlpsImg from '../assets/swiss_alps.png';

const PAST_TRIPS = [
  { id: 1, title: 'Amalfi Coast', date: 'June 2023', img: santoriniImg, rating: 5 },
  { id: 2, title: 'Swiss Alps', date: 'Jan 2023', img: swissAlpsImg, rating: 5 },
  { id: 3, title: 'Kyoto Autumn', date: 'Nov 2022', img: kyotoImg, rating: 4 },
];

const MapPin = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

export default function Profile() {
  return (
    <div className="page-root">
      <div className="wrap prof-page-padding">

        {/* Profile Header */}
        <div className="card prof-card-hero">
          <div className="prof-hero-bg" />

          <div className="prof-hero-content">
            {/* Avatar */}
            <div className="prof-avatar-wrap">
              <div className="prof-avatar-box">
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200" alt="Profile" className="prof-avatar-img" />
              </div>
              <button className="prof-avatar-cam-btn">
                <Camera size={18} />
              </button>
            </div>

            {/* Basic Info */}
            <div className="prof-info-box">
              <div className="prof-info-header">
                <div>
                  <h1 className="prof-name">Ridhima Singh</h1>
                  <p className="prof-loc">
                    <MapPin size={16} color="var(--gold)" /> Gurugram, Haryana • Joined in 2026
                  </p>
                </div>
                <div className="prof-header-actions">
                  <button className="btn-ghost prof-edit-btn"><Edit3 size={16} /> Edit Profile</button>
                  <button className="prof-settings-btn">
                    <Settings size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="divider divider-prof" />

          {/* User Stats */}
          <div className="prof-stats-row">
            {[
              { label: 'Journeys', value: '12', icon: <Map size={18} /> },
              { label: 'Countries', value: '8', icon: <Award size={18} /> },
              { label: 'Photos', value: '428', icon: <Camera size={18} /> },
              { label: 'Favorites', value: '24', icon: <Heart size={18} /> },
            ].map((s, i) => (
              <div key={i} className="prof-stat-item">
                <div className="prof-stat-icon">{s.icon}</div>
                <div>
                  <div className="prof-stat-value">{s.value}</div>
                  <div className="prof-stat-label">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="prof-layout">

          {/* Side Panel */}
          <div className="prof-sidebar">
            <div className="card">
              <h3 className="budget-chart-title mb-15">Account</h3>
              <div className="prof-menu-list">
                {[
                  { label: 'Saved Itineraries', icon: <Calendar size={18} /> },
                  { label: 'Payment Methods', icon: <Wallet size={18} /> },
                  { label: 'Preferences', icon: <Settings size={18} /> },
                  { label: 'Sign Out', icon: <LogOut size={18} />, danger: true },
                ].map((item, i) => (
                  <button key={i} className={`prof-menu-btn ${item.danger ? 'text-rose' : 'text-muted'}`}>
                    <div className="prof-menu-label-wrap">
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
            <div className="prof-history-header">
              <h3 className="prof-history-title">Past Adventures</h3>
              <button className="prof-history-view-all">View All History</button>
            </div>

            <div className="prof-history-grid">
              {PAST_TRIPS.map(trip => (
                <div key={trip.id} className="prof-trip-card">
                  <img src={trip.img} alt="" className="prof-avatar-img" />
                  <div className="prof-trip-overlay">
                    <div className="prof-trip-date">{trip.date}</div>
                    <div className="prof-trip-title">{trip.title}</div>
                    <div className="prof-trip-rating">
                      {[...Array(trip.rating)].map((_, i) => <Star key={i} size={10} fill="var(--gold)" stroke="none" />)}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="divider divider-prof-large" />

            <div className="prof-memories-box">
              <div className="prof-memories-icon-box">
                <Clock size={24} />
              </div>
              <h4 className="prof-memories-title">Explore Your Memories</h4>
              <p className="prof-memories-desc">Connect your Google Photos to automatically sync your travel memories.</p>
              <button className="btn-ghost mt-15">Connect Account</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
