import React from 'react';
import { LayoutDashboard, Calendar, Wallet, Map, Bell, ArrowUpRight, TrendingUp, Compass, ChevronRight } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, XAxis, Tooltip } from 'recharts';

const Dashboard = () => {
  const stats = [
    { label: 'Upcoming Trips', value: '3', icon: <Calendar size={24} />, color: '#0ea5e9' },
    { label: 'Total Budget', value: '$12,450', icon: <Wallet size={24} />, color: '#10b981' },
    { label: 'Destinations', value: '8', icon: <Map size={24} />, color: '#f59e0b' },
    { label: 'Travel Hours', value: '142h', icon: <Compass size={24} />, color: '#8b5cf6' },
  ];

  const upcomingTrips = [
    { id: 1, name: 'Santorini Escape', date: '15 Aug 2024', budget: '$3,200', spent: '$1,200', progress: 35 },
    { id: 2, name: 'Kyoto Cultural', date: '10 Oct 2024', budget: '$4,500', spent: '$800', progress: 15 },
  ];

  const chartData = [
    { name: 'Jan', value: 400 },
    { name: 'Feb', value: 300 },
    { name: 'Mar', value: 600 },
    { name: 'Apr', value: 800 },
    { name: 'May', value: 500 },
    { name: 'Jun', value: 900 },
  ];

  return (
    <div className="dashboard-page pt-32">
      <div className="container">
        <div className="dashboard-header">
          <div className="welcome">
            <h1>Welcome back, Piyush! 👋</h1>
            <p>You have 2 upcoming trips planned for this season.</p>
          </div>
          <div className="header-actions">
            <button className="btn-icon-muted glass"><Bell size={20} /></button>
            <button className="btn btn-primary">Create New Trip</button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          {stats.map((stat, i) => (
            <div key={i} className="stat-card card">
              <div className="stat-icon" style={{ backgroundColor: `${stat.color}15`, color: stat.color }}>
                {stat.icon}
              </div>
              <div className="stat-info">
                <span className="stat-label">{stat.label}</span>
                <span className="stat-value">{stat.value}</span>
              </div>
              <div className="stat-trend positive">
                <ArrowUpRight size={16} />
                <span>12%</span>
              </div>
            </div>
          ))}
        </div>

        <div className="dashboard-layout">
          {/* Main Content */}
          <div className="main-col">
            <div className="card trip-overview-card">
              <div className="card-header">
                <h3>Upcoming Trip Overview</h3>
                <button className="btn-ghost">View All</button>
              </div>
              <div className="trip-list">
                {upcomingTrips.map((trip) => (
                  <div key={trip.id} className="trip-item">
                    <div className="trip-info">
                      <h4>{trip.name}</h4>
                      <div className="trip-meta">
                        <Calendar size={14} />
                        <span>{trip.date}</span>
                      </div>
                    </div>
                    <div className="trip-budget-info">
                      <div className="budget-row">
                        <span>Budget: <strong>{trip.budget}</strong></span>
                        <span>Spent: <strong className="text-primary">{trip.spent}</strong></span>
                      </div>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${trip.progress}%` }}></div>
                      </div>
                    </div>
                    <button className="btn-icon-muted"><ChevronRight size={20} /></button>
                  </div>
                ))}
              </div>
            </div>

            <div className="card spending-card">
              <div className="card-header">
                <h3>Travel Spending Analysis</h3>
                <div className="header-select">
                  <span>Last 6 Months</span>
                </div>
              </div>
              <div className="chart-wrapper">
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={chartData}>
                    <Tooltip />
                    <Bar dataKey="value" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="side-col">
            <div className="card suggestions-card">
              <h3>Quick Suggestions</h3>
              <div className="suggestion-item">
                <div className="s-icon"><Compass size={20} /></div>
                <div className="s-text">
                  <p>Check weather for <strong>Santorini</strong></p>
                  <span>Expect sunny skies (28°C)</span>
                </div>
              </div>
              <div className="suggestion-item">
                <div className="s-icon"><Wallet size={20} /></div>
                <div className="s-text">
                  <p>Budget alert: <strong>Kyoto Trip</strong></p>
                  <span>Accommodation prices are rising</span>
                </div>
              </div>
            </div>

            <div className="card stats-visual">
              <div className="visual-header">
                <TrendingUp size={24} className="text-primary" />
                <h3>Yearly Progress</h3>
              </div>
              <div className="circle-progress-wrapper">
                <div className="circle-progress">
                  <div className="inner-content">
                    <span className="p-val">65%</span>
                    <span className="p-label">Goal met</span>
                  </div>
                </div>
              </div>
              <p className="visual-footer">You've visited <strong>5 new countries</strong> this year!</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .dashboard-page {
          background: var(--background);
          padding-bottom: 5rem;
        }
        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 3rem;
        }
        .welcome h1 {
          font-size: 2.25rem;
          font-weight: 800;
          margin-bottom: 0.5rem;
        }
        .welcome p {
          color: var(--muted);
          font-size: 1.125rem;
        }
        .header-actions {
          display: flex;
          gap: 1rem;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          margin-bottom: 3rem;
        }
        .stat-card {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          padding: 1.5rem;
          position: relative;
        }
        .stat-icon {
          width: 3.5rem;
          height: 3.5rem;
          border-radius: var(--radius-xl);
          display: flex-center;
        }
        .stat-info {
          display: flex;
          flex-direction: column;
        }
        .stat-label {
          font-size: 0.8125rem;
          font-weight: 700;
          color: var(--muted);
          text-transform: uppercase;
        }
        .stat-value {
          font-size: 1.5rem;
          font-weight: 800;
        }
        .stat-trend {
          position: absolute;
          top: 1rem;
          right: 1rem;
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.25rem 0.5rem;
          border-radius: var(--radius-full);
        }
        .stat-trend.positive { background: #dcfce7; color: #15803d; }

        .dashboard-layout {
          display: grid;
          grid-template-columns: 1fr 360px;
          gap: 2rem;
        }
        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }
        .trip-item {
          display: flex;
          align-items: center;
          gap: 2rem;
          padding: 1.5rem;
          background: var(--background);
          border-radius: var(--radius-xl);
          margin-bottom: 1rem;
          border: 1px solid var(--card-border);
        }
        .trip-info h4 {
          font-weight: 700;
          margin-bottom: 0.25rem;
        }
        .trip-meta {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.8125rem;
          color: var(--muted);
        }
        .trip-budget-info {
          flex: 1;
        }
        .budget-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.875rem;
          margin-bottom: 0.5rem;
        }
        .progress-bar {
          height: 0.5rem;
          background: var(--card-border);
          border-radius: var(--radius-full);
          overflow: hidden;
        }
        .progress-fill {
          height: 100%;
          background: var(--primary);
        }
        .suggestion-item {
          display: flex;
          gap: 1rem;
          padding: 1.25rem 0;
          border-bottom: 1px solid var(--card-border);
        }
        .suggestion-item:last-child { border-bottom: none; }
        .s-icon {
          width: 2.5rem;
          height: 2.5rem;
          background: var(--background);
          border-radius: var(--radius-lg);
          display: flex-center;
          color: var(--primary);
        }
        .s-text p {
          font-size: 0.9375rem;
          margin-bottom: 0.125rem;
        }
        .s-text span {
          font-size: 0.8125rem;
          color: var(--muted);
        }
        .visual-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 2rem;
        }
        .circle-progress-wrapper {
          display: flex-center;
          margin-bottom: 2rem;
        }
        .circle-progress {
          width: 140px;
          height: 140px;
          border-radius: 50%;
          background: conic-gradient(var(--primary) 234deg, var(--background) 0deg);
          display: flex-center;
          position: relative;
        }
        .circle-progress::after {
          content: '';
          position: absolute;
          width: 110px;
          height: 110px;
          background: var(--card);
          border-radius: 50%;
        }
        .inner-content {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .p-val { font-size: 1.5rem; font-weight: 800; }
        .p-label { font-size: 0.75rem; color: var(--muted); font-weight: 600; }
        .visual-footer {
          text-align: center;
          font-size: 0.9375rem;
          color: var(--muted);
        }

        @media (max-width: 1200px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr); }
          .dashboard-layout { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
