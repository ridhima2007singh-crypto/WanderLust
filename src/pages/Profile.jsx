import React from 'react';
import { User, Settings, Map, Calendar, Heart, Clock, LogOut, ChevronRight, Edit3 } from 'lucide-react';

const Profile = () => {
  const stats = [
    { label: 'Trips', value: '12', icon: <Map size={20} /> },
    { label: 'Countries', value: '8', icon: <Calendar size={20} /> },
    { label: 'Reviews', value: '24', icon: <Heart size={20} /> },
  ];

  const itineraries = [
    { id: 1, title: 'Summer in Santorini', date: 'Aug 2024', status: 'Upcoming' },
    { id: 2, title: 'Kyoto Cultural Tour', date: 'May 2024', status: 'Completed' },
    { id: 3, title: 'Swiss Alps Adventure', date: 'Jan 2024', status: 'Completed' },
  ];

  return (
    <div className="profile-page pt-32">
      <div className="container">
        <div className="profile-layout">
          {/* Left Column - User Info */}
          <div className="profile-sidebar">
            <div className="user-card glass">
              <div className="avatar-wrapper">
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="User" />
                <button className="btn-edit-avatar"><Edit3 size={16} /></button>
              </div>
              <h2>Piyush Jain</h2>
              <p>piyush.jain@example.com</p>
              <button className="btn btn-primary w-full mt-6">Edit Profile</button>
            </div>

            <div className="nav-menu card mt-6">
              <button className="nav-item active"><Settings size={20} /><span>Account Settings</span></button>
              <button className="nav-item"><Map size={20} /><span>Travel Preferences</span></button>
              <button className="nav-item"><Clock size={20} /><span>Security</span></button>
              <div className="divider"></div>
              <button className="nav-item logout"><LogOut size={20} /><span>Sign Out</span></button>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="profile-content">
            <div className="stats-row">
              {stats.map((stat, i) => (
                <div key={i} className="stat-card card">
                  <div className="stat-icon">{stat.icon}</div>
                  <div className="stat-info">
                    <span className="stat-value">{stat.value}</span>
                    <span className="stat-label">{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="content-section card mt-8">
              <div className="section-header">
                <h3>My Itineraries</h3>
                <button className="btn-ghost">View All</button>
              </div>
              <div className="itinerary-list">
                {itineraries.map((itin) => (
                  <div key={itin.id} className="itin-item">
                    <div className="itin-info">
                      <h4>{itin.title}</h4>
                      <span>{itin.date}</span>
                    </div>
                    <div className="itin-status">
                      <span className={`status-badge ${itin.status.toLowerCase()}`}>{itin.status}</span>
                      <ChevronRight size={20} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="content-section card mt-8">
              <div className="section-header">
                <h3>Travel History</h3>
              </div>
              <div className="history-grid">
                <div className="history-item">
                  <img src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=300&q=80" alt="Italy" />
                  <div className="history-overlay">
                    <span>Italy 2023</span>
                  </div>
                </div>
                <div className="history-item">
                  <img src="https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=300&q=80" alt="Venice" />
                  <div className="history-overlay">
                    <span>Venice 2023</span>
                  </div>
                </div>
                <div className="history-item">
                  <img src="https://images.unsplash.com/photo-1493246507139-91e8bef99c02?auto=format&fit=crop&w=300&q=80" alt="Canada" />
                  <div className="history-overlay">
                    <span>Canada 2022</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .profile-page {
          background: var(--background);
          padding-bottom: 5rem;
        }
        .profile-layout {
          display: grid;
          grid-template-columns: 340px 1fr;
          gap: 3rem;
          align-items: start;
        }
        .user-card {
          padding: 2.5rem;
          border-radius: var(--radius-2xl);
          text-align: center;
          border: 1px solid var(--card-border);
        }
        .avatar-wrapper {
          position: relative;
          width: 120px;
          height: 120px;
          margin: 0 auto 1.5rem;
        }
        .avatar-wrapper img {
          width: 100%;
          height: 100%;
          border-radius: var(--radius-full);
          object-fit: cover;
          border: 4px solid var(--primary);
        }
        .btn-edit-avatar {
          position: absolute;
          bottom: 0;
          right: 0;
          background: var(--primary);
          color: white;
          width: 2.25rem;
          height: 2.25rem;
          border-radius: var(--radius-full);
          display: flex-center;
          border: 3px solid var(--card);
        }
        .user-card h2 {
          font-size: 1.5rem;
          font-weight: 800;
          margin-bottom: 0.25rem;
        }
        .user-card p {
          color: var(--muted);
          font-size: 0.9375rem;
        }
        .nav-menu {
          padding: 1rem;
        }
        .nav-item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.875rem 1.25rem;
          border-radius: var(--radius-xl);
          font-weight: 600;
          color: var(--muted);
          transition: var(--transition-fast);
        }
        .nav-item:hover {
          background: var(--background);
          color: var(--foreground);
        }
        .nav-item.active {
          background: var(--primary-light);
          color: var(--primary);
        }
        .nav-item.logout:hover {
          background: #fee2e2;
          color: #ef4444;
        }
        .divider {
          height: 1px;
          background: var(--card-border);
          margin: 1rem 0;
        }
        .stats-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }
        .stat-card {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          padding: 1.5rem;
        }
        .stat-icon {
          width: 3.5rem;
          height: 3.5rem;
          background: var(--primary-light);
          color: var(--primary);
          border-radius: var(--radius-xl);
          display: flex-center;
        }
        .stat-value {
          display: block;
          font-size: 1.5rem;
          font-weight: 800;
        }
        .stat-label {
          font-size: 0.875rem;
          color: var(--muted);
          font-weight: 600;
        }
        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }
        .section-header h3 {
          font-size: 1.25rem;
          font-weight: 800;
        }
        .itinerary-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .itin-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.25rem;
          background: var(--background);
          border-radius: var(--radius-xl);
          border: 1px solid var(--card-border);
          transition: var(--transition-fast);
        }
        .itin-item:hover {
          border-color: var(--primary);
        }
        .itin-info h4 {
          font-weight: 700;
          margin-bottom: 0.25rem;
        }
        .itin-info span {
          font-size: 0.875rem;
          color: var(--muted);
        }
        .itin-status {
          display: flex;
          align-items: center;
          gap: 1rem;
          color: var(--muted-light);
        }
        .status-badge {
          padding: 0.4rem 0.8rem;
          border-radius: var(--radius-full);
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
        }
        .status-badge.upcoming { background: #dcfce7; color: #15803d; }
        .status-badge.completed { background: var(--card-border); color: var(--muted); }
        
        .history-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
        }
        .history-item {
          position: relative;
          height: 160px;
          border-radius: var(--radius-lg);
          overflow: hidden;
        }
        .history-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .history-item:hover img {
          transform: scale(1.1);
        }
        .history-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 1rem;
          background: linear-gradient(transparent, rgba(0,0,0,0.7));
          color: white;
          font-weight: 600;
        }

        @media (max-width: 992px) {
          .profile-layout {
            grid-template-columns: 1fr;
          }
          .stats-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Profile;
