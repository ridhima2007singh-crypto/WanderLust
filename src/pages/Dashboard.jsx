import React from 'react';
import { LayoutDashboard, Calendar, Wallet, Map, Bell, ArrowUpRight, TrendingUp, Compass, ChevronRight, Star, Clock } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import santoriniImg from '../assets/santorini.png';
import kyotoImg from '../assets/kyoto.png';

const SPENDING_DATA = [
  { month: 'Mar', amount: 1200 },
  { month: 'Apr', amount: 2100 },
  { month: 'May', amount: 1800 },
  { month: 'Jun', amount: 2400 },
  { month: 'Jul', amount: 3200 },
  { month: 'Aug', amount: 2800 },
];

const UPCOMING_TRIPS = [
  { id: 1, title: 'Santorini Escape', date: '15 Aug 2024', budget: 3200, spent: 1200, img: santoriniImg },
  { id: 2, title: 'Kyoto Cultural', date: '10 Oct 2024', budget: 4500, spent: 800, img: kyotoImg },
];

export default function Dashboard() {
  return (
    <div className="page-root">
      <div className="wrap dash-page-padding">

        {/* Welcome Section */}
        <div className="dash-header">
          <div>
            <div className="section-label">Member Portal</div>
            <h1 className="dash-title">
              Welcome back, <span className="gold-text">Ridhima</span>
            </h1>
            <p className="dash-subtitle">You have 2 upcoming grand escapes planned for this season.</p>
          </div>
          <div className="dash-actions">
            <button className="dash-notif-btn">
              <Bell size={20} />
              <div className="dash-notif-dot" />
            </button>
            <button className="btn-primary">Create New Trip</button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid-4 dash-stats-grid">
          {[
            { label: 'Upcoming Trips', value: '3', icon: <Calendar size={22} />, cls: 'bg-gold-soft' },
            { label: 'Total Budget', value: '$12,450', icon: <Wallet size={22} />, cls: 'bg-teal-soft' },
            { label: 'Destinations', value: '8', icon: <Map size={22} />, cls: 'bg-blue-soft' },
            { label: 'Travel Hours', value: '142h', icon: <Clock size={22} />, cls: 'bg-purple-soft' },
          ].map((stat, i) => (
            <div key={i} className="card dash-stat-card">
              <div className={`dash-stat-icon-box ${stat.cls}`}>
                {stat.icon}
              </div>
              <div>
                <div className="dash-stat-label">{stat.label}</div>
                <div className="dash-stat-value">{stat.value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Dashboard Layout */}
        <div className="dash-layout">

          {/* Upcoming Trips List */}
          <div className="flex-col gap-15">
            <div className="card">
              <div className="dash-card-header">
                <h3 className="dash-card-title">Upcoming Trip Overview</h3>
                <button className="dash-view-all">View All</button>
              </div>
              <div className="dash-trips-list">
                {UPCOMING_TRIPS.map(trip => (
                  <div key={trip.id} className="dash-trip-row">
                    <div className="dash-trip-img-box">
                      <img src={trip.img} alt="" className="dash-trip-img" />
                    </div>
                    <div className="dash-trip-info">
                      <div className="dash-trip-title">{trip.title}</div>
                      <div className="dash-trip-date">
                        <Calendar size={12} /> {trip.date}
                      </div>
                    </div>
                    <div className="dash-trip-budget-progress">
                      <div className="dash-progress-label">Budget Progress</div>
                      <div className="dash-progress-bar-bg">
                        <div className="dash-progress-bar-fill" style={{ width: `${(trip.spent / trip.budget) * 100}%` }} />
                      </div>
                    </div>
                    <ChevronRight size={18} className="text-muted" />
                  </div>
                ))}
              </div>
            </div>

            {/* Travel Spending Analysis */}
            <div className="card">
              <div className="dash-card-header">
                <h3 className="dash-card-title">Spending Analysis</h3>
                <div className="dash-chart-period">Last 6 Months</div>
              </div>
              <div className="dash-chart-wrap">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={SPENDING_DATA}>
                    <defs>
                      <linearGradient id="colorAmt" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#d4af57" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#d4af57" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="month" stroke="var(--text-3)" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis hide />
                    <Tooltip
                      contentStyle={{ background: 'var(--card-2)', border: '1px solid var(--border)', borderRadius: 10, color: 'var(--text)' }}
                    />
                    <Area type="monotone" dataKey="amount" stroke="#d4af57" strokeWidth={2} fillOpacity={1} fill="url(#colorAmt)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="dash-sidebar">
            <div className="card">
              <h3 className="dash-card-title mb-15">Quick Insights</h3>
              <div className="dash-insights-list">
                {[
                  { title: 'Weather Alert: Santorini', desc: 'Expect clear skies & 28°C for your upcoming visit.', icon: <Compass size={18} />, cls: 'bg-blue-soft' },
                  { title: 'Budget Tip', desc: 'Flights to Kyoto are currently trending 12% lower.', icon: <Wallet size={18} />, cls: 'bg-gold-soft' },
                  { title: 'New Destination', desc: 'We\'ve added 4 new hidden gems in the Amalfi Coast.', icon: <Map size={18} />, cls: 'bg-teal-soft' },
                ].map((item, i) => (
                  <div key={i} className="dash-insight-item">
                    <div className={`dash-insight-icon-box ${item.cls}`}>
                      {item.icon}
                    </div>
                    <div>
                      <div className="dash-insight-title">{item.title}</div>
                      <div className="dash-insight-desc">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card text-center">
              <h3 className="dash-card-title mb-1">Annual Progress</h3>
              <div className="dash-progress-circle-wrap">
                <div className="dash-progress-circle-bg" />
                <div className="dash-progress-circle-content">
                  <div className="dash-progress-circle-value">65%</div>
                  <div className="dash-progress-circle-label">Goal Met</div>
                </div>
              </div>
              <p className="dash-progress-text">You've explored <span className="text-gold font-bold">5 new countries</span> this year. Keep going!</p>
              <button className="btn-ghost w-full mt-15">Full Year Report</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
