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
    <div className="page-root" style={{ background: 'var(--bg)' }}>
      <div className="wrap" style={{ paddingTop: '3rem', paddingBottom: '5rem' }}>
        
        {/* Welcome Section */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '3rem', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <div className="section-label">Member Portal</div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 4vw, 3.25rem)', fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.01em', marginBottom: '0.5rem' }}>
              Welcome back, <span className="gold-text">Piyush</span>
            </h1>
            <p style={{ color: 'var(--text-2)', fontSize: '1.125rem', fontWeight: 300 }}>You have 2 upcoming grand escapes planned for this season.</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button style={{ position: 'relative', width: 44, height: 44, borderRadius: 12, background: 'var(--card)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-2)', cursor: 'pointer' }}>
              <Bell size={20} />
              <div style={{ position: 'absolute', top: 10, right: 10, width: 8, height: 8, borderRadius: '50%', background: 'var(--gold)', border: '2px solid var(--card)' }} />
            </button>
            <button className="btn-primary">Create New Trip</button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid-4" style={{ marginBottom: '2.5rem' }}>
          {[
            { label: 'Upcoming Trips', value: '3', icon: <Calendar size={22} />, color: '#d4af57' },
            { label: 'Total Budget', value: '$12,450', icon: <Wallet size={22} />, color: '#2a9d8f' },
            { label: 'Destinations', value: '8', icon: <Map size={22} />, color: '#3b82f6' },
            { label: 'Travel Hours', value: '142h', icon: <Clock size={22} />, color: '#8b5cf6' },
          ].map((stat, i) => (
            <div key={i} className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', padding: '1.5rem' }}>
              <div style={{ width: 52, height: 52, borderRadius: 12, background: `${stat.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: stat.color, border: `1px solid ${stat.color}25` }}>
                {stat.icon}
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{stat.label}</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text)', fontFamily: 'var(--font-serif)', marginTop: '2px' }}>{stat.value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Dashboard Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '1.5rem', marginBottom: '2.5rem' }} className="dash-layout">
          
          {/* Upcoming Trips List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.375rem', fontWeight: 600 }}>Upcoming Trip Overview</h3>
                <button style={{ color: 'var(--gold)', fontSize: '0.8125rem', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase' }}>View All</button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {UPCOMING_TRIPS.map(trip => (
                  <div key={trip.id} style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', padding: '1rem', background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 'var(--r-lg)', transition: 'var(--transition)', cursor: 'pointer' }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-2)'}
                    onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}>
                    <div style={{ width: 64, height: 64, borderRadius: 10, overflow: 'hidden', flexShrink: 0 }}>
                      <img src={trip.img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '1.0625rem', fontWeight: 600, color: 'var(--text)', marginBottom: '4px' }}>{trip.title}</div>
                      <div style={{ fontSize: '0.8125rem', color: 'var(--text-3)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Calendar size={12} /> {trip.date}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right', marginRight: '1rem' }}>
                      <div style={{ fontSize: '0.8125rem', color: 'var(--text-3)', marginBottom: '4px' }}>Budget Progress</div>
                      <div style={{ width: 120, height: 6, background: 'rgba(255,255,255,0.05)', borderRadius: 10, overflow: 'hidden' }}>
                        <div style={{ width: `${(trip.spent/trip.budget)*100}%`, height: '100%', background: 'var(--gold)' }} />
                      </div>
                    </div>
                    <ChevronRight size={18} style={{ color: 'var(--text-3)' }} />
                  </div>
                ))}
              </div>
            </div>

            {/* Travel Spending Analysis */}
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.375rem', fontWeight: 600 }}>Spending Analysis</h3>
                <div style={{ fontSize: '0.8125rem', color: 'var(--text-3)', fontWeight: 600 }}>Last 6 Months</div>
              </div>
              <div style={{ height: 260 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={SPENDING_DATA}>
                    <defs>
                      <linearGradient id="colorAmt" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#d4af57" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#d4af57" stopOpacity={0}/>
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
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="card">
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem' }}>Quick Insights</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {[
                  { title: 'Weather Alert: Santorini', desc: 'Expect clear skies & 28°C for your upcoming visit.', icon: <Compass size={18} />, color: '#3b82f6' },
                  { title: 'Budget Tip', desc: 'Flights to Kyoto are currently trending 12% lower.', icon: <Wallet size={18} />, color: '#d4af57' },
                  { title: 'New Destination', desc: 'We\'ve added 4 new hidden gems in the Amalfi Coast.', icon: <Map size={18} />, color: '#2a9d8f' },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: '1rem' }}>
                    <div style={{ width: 36, height: 36, borderRadius: 8, background: `${item.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: item.color, flexShrink: 0 }}>
                      {item.icon}
                    </div>
                    <div>
                      <div style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text)', marginBottom: '2px' }}>{item.title}</div>
                      <div style={{ fontSize: '0.8125rem', color: 'var(--text-3)', lineHeight: 1.5 }}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card" style={{ textAlign: 'center' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>Annual Progress</h3>
              <div style={{ position: 'relative', height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: 140, height: 140, borderRadius: '50%', border: '8px solid rgba(212,175,83,0.1)', borderTopColor: 'var(--gold)', transform: 'rotate(-45deg)' }} />
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
                  <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text)', fontFamily: 'var(--font-serif)' }}>65%</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-3)', fontWeight: 600, textTransform: 'uppercase' }}>Goal Met</div>
                </div>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-2)', lineHeight: 1.6 }}>You've explored <span style={{ color: 'var(--gold)', fontWeight: 700 }}>5 new countries</span> this year. Keep going!</p>
              <button className="btn-ghost" style={{ width: '100%', marginTop: '1.5rem' }}>Full Year Report</button>
            </div>
          </div>

        </div>
      </div>
      <style>{`
        @media (max-width: 1024px) {
          .dash-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
