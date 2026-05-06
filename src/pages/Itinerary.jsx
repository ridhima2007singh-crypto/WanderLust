import React, { useState } from 'react';
import { Calendar, Clock, Plus, MapPin, Edit2, Download, Save, MoreVertical } from 'lucide-react';

const DAYS = [
  {
    id: 'd1', label: 'Day I', subtitle: '15 August', title: 'Arrival & Exploring Fira',
    activities: [
      { id: 'a1', time: '09:00', label: 'AM', title: 'Arrival at Santorini Airport', location: 'Santorini International Airport', type: 'transport' },
      { id: 'a2', time: '11:00', label: 'AM', title: 'Check-in at Grace Santorini', location: 'Imerovigli, Caldera Edge', type: 'hotel' },
      { id: 'a3', time: '01:00', label: 'PM', title: 'Lunch at Metaxi Mas', location: 'Exo Gonia Village', type: 'dining' },
    ]
  },
  {
    id: 'd2', label: 'Day II', subtitle: '16 August', title: 'Oia & Sunset Sailing',
    activities: [
      { id: 'a4', time: '10:00', label: 'AM', title: 'Private Sailing Tour', location: 'Ammoudi Bay', type: 'activity' },
      { id: 'a5', time: '05:00', label: 'PM', title: 'Sunset at Oia Castle', location: 'Oia, Santorini', type: 'sightseeing' },
    ]
  },
];

export default function Itinerary() {
  const [activeDay, setActiveDay] = useState('d1');
  const day = DAYS.find(d => d.id === activeDay);

  return (
    <div className="page-root">
      <div className="wrap itin-page-padding">

        {/* Page header */}
        <div className="itin-header">
          <div>
            <div className="section-label">Trip Planner</div>
            <h1 className="itin-title">
              Summer in Santorini
            </h1>
            <div className="itin-meta">
              <span><Calendar size={14} /> 15–22 August 2024</span>
              <span><MapPin size={14} /> Santorini, Greece</span>
            </div>
          </div>
          <div className="flex gap-075">
            <button className="btn-ghost"><Save size={15} /> Save</button>
            <button className="btn-primary"><Download size={15} /> Export PDF</button>
          </div>
        </div>

        <div className="itin-grid">

          {/* ── Day Sidebar ── */}
          <div className="itin-sidebar">
            <div className="itin-sidebar-header">
              <h3 className="itin-sidebar-title">Itinerary</h3>
              <button className="itin-add-day-btn">+</button>
            </div>
            <div className="itin-days-list">
              {DAYS.map(d => (
                <button
                  key={d.id}
                  onClick={() => setActiveDay(d.id)}
                  className={`itin-day-btn ${activeDay === d.id ? 'active' : ''}`}
                >
                  <span className="itin-day-label">{d.label}</span>
                  <span className="itin-day-subtitle">{d.subtitle}</span>
                </button>
              ))}
            </div>
          </div>

          {/* ── Main Area ── */}
          <div className="itin-main">
            {day && (
              <>
                <div className="itin-day-header">
                  <div className="itin-day-title-wrap">
                    <div className="itin-day-date">{day.subtitle}</div>
                    <h2 className="itin-day-title">{day.title}</h2>
                  </div>
                  <button className="itin-edit-btn">
                    <Edit2 size={15} />
                  </button>
                </div>

                {/* Time slot label */}
                <div className="itin-time-divider">
                  <span className="itin-time-label">Morning</span>
                  <div className="itin-time-line" />
                </div>

                {/* Activities */}
                <div className="itin-activities-list">
                  {day.activities.map(a => (
                    <div key={a.id} className="itin-activity-card">
                      {/* Time */}
                      <div className="itin-activity-time-wrap">
                        <div className="itin-activity-time">{a.time}</div>
                        <div className="itin-activity-ampm">{a.label}</div>
                      </div>
                      {/* Dot */}
                      <div className={`itin-activity-dot activity-dot-${a.type}`} />
                      {/* Info */}
                      <div className="itin-activity-info">
                        <div className="itin-activity-title">{a.title}</div>
                        <div className="itin-activity-loc">
                          <MapPin size={12} /> {a.location}
                        </div>
                      </div>
                      {/* Type badge */}
                      <span className={`itin-activity-type activity-type-${a.type}`}>{a.type}</span>
                      <button className="itin-activity-more"><MoreVertical size={16} /></button>
                    </div>
                  ))}

                  {/* Add activity */}
                  <button className="itin-add-activity-btn">
                    <Plus size={16} /> Add Activity
                  </button>
                </div>

                {/* Afternoon section */}
                <div className="itin-time-divider">
                  <span className="itin-time-label">Afternoon</span>
                  <div className="itin-time-line" />
                </div>
                <div className="itin-empty-slot">
                  <Clock size={24} className="itin-empty-icon" />
                  <p className="text-sm">No activities scheduled for this afternoon.</p>
                  <button className="itin-empty-add-btn">+ Add Activity</button>
                </div>
              </>

            )}
          </div>

        </div>

      </div>
    </div>
  );
}
