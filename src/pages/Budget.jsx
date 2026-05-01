import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Wallet, Plus, ArrowUpRight, ArrowDownRight, TrendingUp, AlertCircle, Trash2 } from 'lucide-react';

const Budget = () => {
  const [totalBudget, setTotalBudget] = useState(5000);
  const [expenses, setExpenses] = useState([
    { id: 1, category: 'Flights', amount: 1200, color: '#0ea5e9' },
    { id: 2, category: 'Accommodation', amount: 1800, color: '#10b981' },
    { id: 3, category: 'Food & Dining', amount: 600, color: '#f59e0b' },
    { id: 4, category: 'Activities', amount: 800, color: '#8b5cf6' },
    { id: 5, category: 'Shopping', amount: 300, color: '#ec4899' },
  ]);

  const totalSpent = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const remaining = totalBudget - totalSpent;
  const percentSpent = (totalSpent / totalBudget) * 100;

  const data = expenses.map(e => ({ name: e.category, value: e.amount, color: e.color }));

  return (
    <div className="budget-page pt-32">
      <div className="container">
        <div className="page-header">
          <h1>Budget Planner</h1>
          <div className="budget-summary-header glass">
            <div className="stat">
              <span className="label">Total Budget</span>
              <span className="value">${totalBudget.toLocaleString()}</span>
            </div>
            <div className="stat">
              <span className="label">Total Spent</span>
              <span className="value text-primary">${totalSpent.toLocaleString()}</span>
            </div>
            <div className="stat">
              <span className="label">Remaining</span>
              <span className={`value ${remaining < 500 ? 'text-accent' : 'text-secondary'}`}>${remaining.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="budget-grid">
          {/* Main Visuals */}
          <div className="visual-section">
            <div className="card chart-card">
              <h3>Expense Breakdown</h3>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={data}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ background: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                      formatter={(value) => `$${value}`}
                    />
                    <Legend verticalAlign="bottom" height={36}/>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              
              <div className="budget-limit">
                <div className="limit-info">
                  <span>Budget Usage</span>
                  <span>{percentSpent.toFixed(1)}%</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ 
                      width: `${percentSpent}%`,
                      backgroundColor: percentSpent > 90 ? '#ef4444' : percentSpent > 70 ? '#f59e0b' : '#10b981'
                    }}
                  ></div>
                </div>
                {percentSpent > 90 && (
                  <div className="limit-alert">
                    <AlertCircle size={16} />
                    <span>You're approaching your budget limit!</span>
                  </div>
                )}
              </div>
            </div>

            <div className="card bar-chart-card">
              <h3>Budget vs Actual</h3>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Expense Management */}
          <div className="management-section">
            <div className="card add-expense-card">
              <h3>Add New Expense</h3>
              <form className="expense-form">
                <div className="form-group">
                  <label>Category</label>
                  <select>
                    <option>Transportation</option>
                    <option>Accommodation</option>
                    <option>Food</option>
                    <option>Activities</option>
                    <option>Miscellaneous</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Amount ($)</label>
                  <input type="number" placeholder="0.00" />
                </div>
                <button type="button" className="btn btn-primary w-full">
                  <Plus size={20} />
                  <span>Add Expense</span>
                </button>
              </form>
            </div>

            <div className="card expense-list-card">
              <div className="card-header">
                <h3>Recent Expenses</h3>
                <button className="btn-ghost">View All</button>
              </div>
              <div className="expense-list">
                {expenses.map((expense) => (
                  <div key={expense.id} className="expense-item">
                    <div className="category-icon" style={{ backgroundColor: `${expense.color}20`, color: expense.color }}>
                      <TrendingUp size={20} />
                    </div>
                    <div className="expense-details">
                      <h4>{expense.category}</h4>
                      <span>Today, 10:45 AM</span>
                    </div>
                    <div className="expense-amount">
                      <strong>-${expense.amount}</strong>
                      <button className="btn-delete"><Trash2 size={16} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .budget-page {
          background: var(--background);
          padding-bottom: 5rem;
        }
        .budget-summary-header {
          display: flex;
          gap: 3rem;
          padding: 1.5rem 2.5rem;
          border-radius: var(--radius-2xl);
          margin-top: 2rem;
        }
        .stat {
          display: flex;
          flex-direction: column;
        }
        .stat .label {
          font-size: 0.8125rem;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--muted);
          letter-spacing: 0.05em;
        }
        .stat .value {
          font-size: 1.75rem;
          font-weight: 800;
        }
        .text-primary { color: var(--primary); }
        .text-secondary { color: var(--secondary); }
        .text-accent { color: var(--accent); }

        .budget-grid {
          display: grid;
          grid-template-columns: 1fr 400px;
          gap: 2rem;
          margin-top: 3rem;
        }
        .card {
          background: var(--card);
          border-radius: var(--radius-2xl);
          padding: 2rem;
          border: 1px solid var(--card-border);
          box-shadow: var(--shadow-sm);
          margin-bottom: 2rem;
        }
        .card h3 {
          font-size: 1.25rem;
          font-weight: 800;
          margin-bottom: 1.5rem;
        }
        .chart-container {
          margin-bottom: 2rem;
        }
        .budget-limit {
          margin-top: 2rem;
        }
        .limit-info {
          display: flex;
          justify-content: space-between;
          font-weight: 700;
          margin-bottom: 0.75rem;
        }
        .progress-bar {
          height: 0.75rem;
          background: var(--background);
          border-radius: var(--radius-full);
          overflow: hidden;
        }
        .progress-fill {
          height: 100%;
          transition: width 0.5s ease;
        }
        .limit-alert {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #ef4444;
          font-size: 0.875rem;
          margin-top: 1rem;
          font-weight: 600;
        }
        .form-group {
          margin-bottom: 1.5rem;
        }
        .form-group label {
          display: block;
          font-size: 0.875rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }
        .form-group select, .form-group input {
          width: 100%;
          padding: 0.875rem;
          border-radius: var(--radius-lg);
          border: 1px solid var(--card-border);
          background: var(--background);
          color: var(--foreground);
          outline: none;
        }
        .form-group select:focus, .form-group input:focus {
          border-color: var(--primary);
        }
        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1.5rem;
        }
        .expense-list {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        .expense-item {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .category-icon {
          width: 3rem;
          height: 3rem;
          border-radius: var(--radius-xl);
          display: flex-center;
        }
        .expense-details {
          flex: 1;
        }
        .expense-details h4 {
          font-weight: 700;
          margin-bottom: 0.125rem;
        }
        .expense-details span {
          font-size: 0.75rem;
          color: var(--muted);
        }
        .expense-amount {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.25rem;
        }
        .expense-amount strong {
          font-weight: 800;
          color: #ef4444;
        }
        .btn-delete {
          color: var(--muted-light);
          transition: var(--transition-fast);
        }
        .btn-delete:hover {
          color: #ef4444;
        }

        @media (max-width: 1200px) {
          .budget-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Budget;
