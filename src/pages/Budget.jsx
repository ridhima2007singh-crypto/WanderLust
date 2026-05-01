import React, { useState } from 'react';
import { Wallet, Plus, ArrowUpRight, ArrowDownRight, TrendingUp, AlertCircle, Trash2, PieChart as PieIcon, DollarSign } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const EXPENSES = [
  { id: 1, category: 'Accommodation', amount: 1200, date: '15 Aug 2024', status: 'Paid' },
  { id: 2, category: 'Flights', amount: 850, date: '10 Aug 2024', status: 'Paid' },
  { id: 3, category: 'Dining', amount: 450, date: '16 Aug 2024', status: 'Pending' },
  { id: 4, category: 'Activities', amount: 600, date: '17 Aug 2024', status: 'Pending' },
];

const COLORS = ['#d4af57', '#2a9d8f', '#3b82f6', '#8b5cf6', '#c9506a'];

const CATEGORY_DATA = [
  { name: 'Stay', value: 1200 },
  { name: 'Travel', value: 850 },
  { name: 'Food', value: 450 },
  { name: 'Activities', value: 600 },
];

export default function Budget() {
  const [totalBudget, setTotalBudget] = useState(5000);
  const spent = EXPENSES.reduce((acc, curr) => acc + curr.amount, 0);
  const remaining = totalBudget - spent;

  return (
    <div className="page-root" style={{ background: 'var(--bg)' }}>
      <div className="wrap" style={{ paddingTop: '3rem', paddingBottom: '5rem' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <div className="section-label">Financial Overview</div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.01em' }}>
              Travel Budget
            </h1>
            <p style={{ color: 'var(--text-2)', fontSize: '0.9375rem' }}>Manage and track your luxury escape expenses in real-time.</p>
          </div>
          <button className="btn-primary"><Plus size={16} /> Add Expense</button>
        </div>

        {/* Top Cards */}
        <div className="grid-3" style={{ marginBottom: '2.5rem' }}>
          <div className="card" style={{ position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '-20px', right: '-20px', opacity: 0.05 }}><Wallet size={120} /></div>
            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>Total Budget</div>
            <div style={{ fontSize: '2.25rem', fontWeight: 700, color: 'var(--gold)', fontFamily: 'var(--font-serif)', lineHeight: 1 }}>${totalBudget.toLocaleString()}</div>
            <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--teal-light)', fontSize: '0.8125rem', fontWeight: 600 }}>
              <TrendingUp size={14} /> Plan updated today
            </div>
          </div>

          <div className="card" style={{ position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '-20px', right: '-20px', opacity: 0.05 }}><ArrowUpRight size={120} /></div>
            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>Total Spent</div>
            <div style={{ fontSize: '2.25rem', fontWeight: 700, color: 'var(--text)', fontFamily: 'var(--font-serif)', lineHeight: 1 }}>${spent.toLocaleString()}</div>
            <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--rose)', fontSize: '0.8125rem', fontWeight: 600 }}>
              <ArrowUpRight size={14} /> 62% of total budget
            </div>
          </div>

          <div className="card" style={{ position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '-20px', right: '-20px', opacity: 0.05 }}><DollarSign size={120} /></div>
            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>Remaining</div>
            <div style={{ fontSize: '2.25rem', fontWeight: 700, color: 'var(--teal-light)', fontFamily: 'var(--font-serif)', lineHeight: 1 }}>${remaining.toLocaleString()}</div>
            <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gold)', fontSize: '0.8125rem', fontWeight: 600 }}>
              <AlertCircle size={14} /> Stay within limits
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '1.5rem', marginBottom: '2.5rem' }} className="budget-charts">
          <div className="card">
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 600, marginBottom: '2rem' }}>Spending by Category</h3>
            <div style={{ height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={CATEGORY_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="name" stroke="var(--text-3)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--text-3)" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ background: 'var(--card-2)', border: '1px solid var(--border)', borderRadius: 10, color: 'var(--text)' }}
                    itemStyle={{ color: 'var(--gold)' }}
                  />
                  <Bar dataKey="value" fill="var(--gold)" radius={[6, 6, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card">
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 600, marginBottom: '2rem' }}>Allocation</h3>
            <div style={{ height: 300, position: 'relative' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={CATEGORY_DATA}
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {CATEGORY_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-3)', fontWeight: 600, textTransform: 'uppercase' }}>Spent</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text)', fontFamily: 'var(--font-serif)' }}>62%</div>
              </div>
            </div>
          </div>
        </div>

        {/* Expenses Table */}
        <div className="card">
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem' }}>Recent Transactions</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  <th style={{ padding: '1rem', fontSize: '0.8125rem', color: 'var(--text-3)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Description</th>
                  <th style={{ padding: '1rem', fontSize: '0.8125rem', color: 'var(--text-3)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Date</th>
                  <th style={{ padding: '1rem', fontSize: '0.8125rem', color: 'var(--text-3)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Status</th>
                  <th style={{ padding: '1rem', fontSize: '0.8125rem', color: 'var(--text-3)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', textAlign: 'right' }}>Amount</th>
                  <th style={{ padding: '1rem', width: 50 }}></th>
                </tr>
              </thead>
              <tbody>
                {EXPENSES.map(exp => (
                  <tr key={exp.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', transition: 'var(--transition)' }} 
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ padding: '1.25rem 1rem' }}>
                      <div style={{ fontWeight: 600, color: 'var(--text)', fontSize: '0.9375rem' }}>{exp.category}</div>
                    </td>
                    <td style={{ padding: '1.25rem 1rem', color: 'var(--text-2)', fontSize: '0.875rem' }}>{exp.date}</td>
                    <td style={{ padding: '1.25rem 1rem' }}>
                      <span style={{ 
                        padding: '3px 10px', borderRadius: 99, fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em',
                        background: exp.status === 'Paid' ? 'rgba(42,157,143,0.1)' : 'rgba(212,175,83,0.1)',
                        color: exp.status === 'Paid' ? 'var(--teal-light)' : 'var(--gold)'
                      }}>
                        {exp.status}
                      </span>
                    </td>
                    <td style={{ padding: '1.25rem 1rem', textAlign: 'right', fontWeight: 700, color: 'var(--text)', fontFamily: 'var(--font-serif)', fontSize: '1rem' }}>
                      ${exp.amount.toLocaleString()}
                    </td>
                    <td style={{ padding: '1.25rem 1rem', textAlign: 'center' }}>
                      <button style={{ color: 'var(--text-3)', cursor: 'pointer' }}><Trash2 size={16} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .budget-charts { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
