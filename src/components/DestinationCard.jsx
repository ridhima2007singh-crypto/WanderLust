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
            <div className="dc-price">${destination.price.toLocaleString()}<span className="dc-price-per">/person</span></div>
          </div>
          <button className="dc-btn">Explore <ArrowRight size={14} /></button>
        </div>
      </div>
    </div>
  );
}
