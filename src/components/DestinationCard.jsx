import React from 'react';
import { Star, ArrowRight } from 'lucide-react';

export default function DestinationCard({ destination }) {
  return (
    <div className="dc">
      <div className="dc-img">
        <img src={destination.image} alt={destination.name} />
        <div className="dc-overlay" />
        <div className="dc-top">
          <span className="dc-region">{destination.location}</span>
          <span className="dc-rating"><Star size={11} fill="#fbbf24" stroke="none" />{destination.rating}</span>
        </div>
      </div>
      <div className="dc-body">
        <p className="dc-desc">{destination.description}</p>
        <h3 className="dc-name">{destination.name}</h3>
        <div className="dc-rule" />
        <div className="dc-foot">
          <div>
            <div className="dc-from">Starting from</div>
            <div className="dc-price">${destination.price.toLocaleString()}<span style={{fontSize:'0.8rem',fontWeight:400,color:'var(--text-2)'}}>/person</span></div>
          </div>
          <button className="dc-btn">Explore <ArrowRight size={14} /></button>
        </div>
      </div>

      <style>{`
        .dc {
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: var(--r-xl);
          overflow: hidden;
          transition: var(--transition);
        }
        .dc:hover {
          border-color: var(--border-2);
          transform: translateY(-4px);
          box-shadow: 0 16px 48px rgba(0,0,0,0.55), 0 0 0 1px rgba(212,175,83,0.12);
        }
        .dc-img {
          position: relative;
          height: 200px;
          overflow: hidden;
        }
        .dc-img img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s ease; }
        .dc:hover .dc-img img { transform: scale(1.05); }
        .dc-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(180deg, rgba(14,12,10,0.25) 0%, rgba(14,12,10,0.65) 100%);
        }
        .dc-top {
          position: absolute; inset: 0;
          display: flex; align-items: flex-start; justify-content: space-between;
          padding: 12px;
        }
        .dc-region {
          font-size: 0.7rem; font-weight: 600; letter-spacing: 0.1em;
          text-transform: uppercase; color: #0e0c0a;
          background: var(--gold); padding: 3px 10px; border-radius: 99px;
        }
        .dc-rating {
          display: flex; align-items: center; gap: 4px;
          background: rgba(14,12,10,0.65); backdrop-filter: blur(8px);
          border: 1px solid rgba(212,175,83,0.25);
          padding: 4px 9px; border-radius: 99px;
          font-size: 0.8125rem; font-weight: 700; color: #f2ede4;
        }
        .dc-body { padding: 1.375rem; }
        .dc-desc {
          font-size: 0.8125rem; color: var(--text-3); margin-bottom: 0.5rem;
          font-style: italic; font-family: var(--font-serif);
          display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden;
        }
        .dc-name {
          font-family: var(--font-serif); font-size: 1.125rem; font-weight: 600;
          color: var(--text); letter-spacing: 0.01em; margin-bottom: 1rem;
        }
        .dc-rule {
          height: 1px;
          background: linear-gradient(90deg, var(--border-2), transparent);
          margin-bottom: 1rem;
        }
        .dc-foot { display: flex; align-items: flex-end; justify-content: space-between; }
        .dc-from { font-size: 0.7rem; color: var(--text-3); text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 2px; }
        .dc-price { font-size: 1.375rem; font-weight: 700; color: var(--gold); font-family: var(--font-serif); }
        .dc-btn {
          display: flex; align-items: center; gap: 5px;
          padding: 0.55rem 1.125rem;
          background: transparent;
          border: 1px solid var(--border-2);
          border-radius: var(--r-md);
          color: var(--text-2); font-size: 0.8375rem; font-weight: 600;
          transition: var(--transition);
        }
        .dc-btn:hover { border-color: var(--gold); color: var(--gold); background: var(--gold-muted); }
      `}</style>
    </div>
  );
}
