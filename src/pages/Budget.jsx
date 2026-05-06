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
    <div className="page-root">
      <div className="wrap budget-page-padding">
        
        {/* Header */}
        <div className="budget-header">
          <div>
            <div className="section-label">Financial Overview</div>
            <h1 className="budget-title">
              Travel Budget
            </h1>
            <p className="budget-subtitle">Manage and track your luxury escape expenses in real-time.</p>
          </div>
          <button className="btn-primary"><Plus size={16} /> Add Expense</button>
        </div>

        {/* Top Cards */}
        <div className="grid-3 budget-top-cards">
          <div className="card budget-stat-card">
            <div className="budget-stat-bg-icon"><Wallet size={120} /></div>
            <div className="budget-stat-label">Total Budget</div>
            <div className="budget-stat-value text-gold">${totalBudget.toLocaleString()}</div>
            <div className="budget-stat-trend text-teal">
              <TrendingUp size={14} /> Plan updated today
            </div>
          </div>

          <div className="card budget-stat-card">
            <div className="budget-stat-bg-icon"><ArrowUpRight size={120} /></div>
            <div className="budget-stat-label">Total Spent</div>
            <div className="budget-stat-value text-gold">${spent.toLocaleString()}</div>
            <div className="budget-stat-trend text-rose">
              <ArrowUpRight size={14} /> 62% of total budget
            </div>
          </div>

          <div className="card budget-stat-card">
            <div className="budget-stat-bg-icon"><DollarSign size={120} /></div>
            <div className="budget-stat-label">Remaining</div>
            <div className="budget-stat-value text-teal">${remaining.toLocaleString()}</div>
            <div className="budget-stat-trend text-gold">
              <AlertCircle size={14} /> Stay within limits
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="budget-charts-grid">
          <div className="card">
            <h3 className="budget-chart-title">Spending by Category</h3>
            <div className="budget-chart-wrap">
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
            <h3 className="budget-chart-title">Allocation</h3>
            <div className="budget-chart-wrap">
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
              <div className="budget-pie-center">
                <div className="budget-pie-spent-label">Spent</div>
                <div className="budget-pie-spent-value">62%</div>
              </div>
            </div>
          </div>
        </div>

        {/* Expenses Table */}
        <div className="card budget-table-card">
          <h3 className="budget-chart-title mb-15">Recent Transactions</h3>
          <div className="overflow-x-auto">
            <table className="budget-table">
              <thead>
                <tr className="border-b">
                  <th className="budget-table-th">Description</th>
                  <th className="budget-table-th">Date</th>
                  <th className="budget-table-th">Status</th>
                  <th className="budget-table-th text-right">Amount</th>
                  <th className="budget-table-th w-50"></th>
                </tr>
              </thead>
              <tbody>
                {EXPENSES.map(exp => (
                  <tr key={exp.id} className="budget-table-tr">
                    <td className="budget-table-td">
                      <div className="budget-expense-desc">{exp.category}</div>
                    </td>
                    <td className="budget-table-td budget-expense-date">{exp.date}</td>
                    <td className="budget-table-td">
                      <span className={`budget-status-badge ${exp.status === 'Paid' ? 'bg-teal-soft' : 'bg-gold-soft'}`}>
                        {exp.status}
                      </span>
                    </td>
                    <td className="budget-table-td budget-expense-amount">
                      ${exp.amount.toLocaleString()}
                    </td>
                    <td className="budget-table-td text-center">
                      <button className="budget-delete-btn"><Trash2 size={16} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
