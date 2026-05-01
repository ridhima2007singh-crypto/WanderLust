import React, { useState } from 'react';
import { Calendar, Clock, Plus, MapPin, Edit2, Download, Save, MoreVertical } from 'lucide-react';

const DAYS = [
  { id:'d1', label:'Day I', subtitle:'15 August', title:'Arrival & Exploring Fira',
    activities:[
      { id:'a1', time:'09:00', label:'AM', title:'Arrival at Santorini Airport', location:'Santorini International Airport', type:'transport' },
      { id:'a2', time:'11:00', label:'AM', title:'Check-in at Grace Santorini', location:'Imerovigli, Caldera Edge', type:'hotel' },
      { id:'a3', time:'01:00', label:'PM', title:'Lunch at Metaxi Mas', location:'Exo Gonia Village', type:'dining' },
    ]
  },
  { id:'d2', label:'Day II', subtitle:'16 August', title:'Oia & Sunset Sailing',
    activities:[
      { id:'a4', time:'10:00', label:'AM', title:'Private Sailing Tour', location:'Ammoudi Bay', type:'activity' },
      { id:'a5', time:'05:00', label:'PM', title:'Sunset at Oia Castle', location:'Oia, Santorini', type:'sightseeing' },
    ]
  },
];

const TYPE_COLORS = {
  transport:   { bg:'rgba(42,157,143,0.12)', color:'#3dbdae' },
  hotel:       { bg:'rgba(212,175,83,0.1)',  color:'#d4af57' },
  dining:      { bg:'rgba(201,80,106,0.1)',  color:'#c9506a' },
  activity:    { bg:'rgba(59,130,246,0.1)',  color:'#60a5fa' },
  sightseeing: { bg:'rgba(139,92,246,0.1)', color:'#a78bfa' },
};

export default function Itinerary() {
  const [activeDay, setActiveDay] = useState('d1');
  const day = DAYS.find(d => d.id === activeDay);

  return (
    <div className="page-root" style={{ background:'var(--bg)' }}>
      <div className="wrap" style={{ paddingTop:'3rem', paddingBottom:'5rem' }}>

        {/* Page header */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'3rem', flexWrap:'wrap', gap:'1.5rem' }}>
          <div>
            <div className="section-label">Trip Planner</div>
            <h1 style={{ fontFamily:'var(--font-serif)', fontSize:'clamp(1.75rem,3vw,2.75rem)', fontWeight:700, color:'var(--text)', letterSpacing:'-0.01em', marginBottom:'0.5rem' }}>
              Summer in Santorini
            </h1>
            <div style={{ display:'flex', gap:'1.5rem', color:'var(--text-2)', fontSize:'0.875rem' }}>
              <span style={{ display:'flex', alignItems:'center', gap:'0.375rem' }}><Calendar size={14} /> 15–22 August 2024</span>
              <span style={{ display:'flex', alignItems:'center', gap:'0.375rem' }}><MapPin size={14} /> Santorini, Greece</span>
            </div>
          </div>
          <div style={{ display:'flex', gap:'0.75rem' }}>
            <button className="btn-ghost"><Save size={15} /> Save</button>
            <button className="btn-primary"><Download size={15} /> Export PDF</button>
          </div>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'220px 1fr', gap:'2rem', alignItems:'start' }}>

          {/* ── Day Sidebar ── */}
          <div style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:'var(--r-xl)', padding:'1.5rem', position:'sticky', top:'96px' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1.25rem' }}>
              <h3 style={{ fontFamily:'var(--font-serif)', fontWeight:600, fontSize:'1rem', color:'var(--text)' }}>Itinerary</h3>
              <button style={{ width:28, height:28, background:'var(--gold-muted)', border:'1px solid var(--border-2)', borderRadius:6, color:'var(--gold)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', fontSize:'1rem', fontWeight:700 }}>+</button>
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap:'0.5rem' }}>
              {DAYS.map(d => (
                <button key={d.id} onClick={()=>setActiveDay(d.id)} style={{
                  display:'flex', flexDirection:'column', alignItems:'flex-start',
                  padding:'0.875rem 1rem', borderRadius:'var(--r-md)',
                  background: activeDay===d.id ? 'linear-gradient(135deg, var(--gold), var(--gold-dark))' : 'transparent',
                  border: `1px solid ${activeDay===d.id ? 'transparent' : 'var(--border)'}`,
                  color: activeDay===d.id ? '#0e0c0a' : 'var(--text-2)',
                  textAlign:'left', cursor:'pointer', transition:'var(--transition)',
                  boxShadow: activeDay===d.id ? 'var(--shadow-gold)' : 'none',
                }}>
                  <span style={{ fontFamily:'var(--font-serif)', fontWeight:700, fontSize:'0.9375rem', color: activeDay===d.id ? '#0e0c0a' : 'var(--text)' }}>{d.label}</span>
                  <span style={{ fontSize:'0.75rem', opacity:0.7 }}>{d.subtitle}</span>
                </button>
              ))}
            </div>
          </div>

          {/* ── Main Area ── */}
          <div style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:'var(--r-xl)', padding:'2.5rem' }}>
            {day && (
              <>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'2rem', paddingBottom:'1.5rem', borderBottom:'1px solid var(--border)' }}>
                  <div>
                    <div style={{ fontSize:'0.75rem', color:'var(--text-3)', fontWeight:600, letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:'0.375rem' }}>{day.subtitle}</div>
                    <h2 style={{ fontFamily:'var(--font-serif)', fontSize:'1.625rem', fontWeight:700, color:'var(--text)' }}>{day.title}</h2>
                  </div>
                  <button style={{ color:'var(--text-3)', padding:'0.5rem', borderRadius:'var(--r-sm)', border:'1px solid var(--border)', background:'transparent', cursor:'pointer', transition:'var(--transition)' }}
                    onMouseEnter={e=>{ e.currentTarget.style.borderColor='var(--border-2)'; e.currentTarget.style.color='var(--text)'; }}
                    onMouseLeave={e=>{ e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.color='var(--text-3)'; }}>
                    <Edit2 size={15} />
                  </button>
                </div>

                {/* Time slot label */}
                <div style={{ display:'flex', alignItems:'center', gap:'1rem', marginBottom:'1.25rem' }}>
                  <span style={{ fontSize:'0.7rem', fontWeight:600, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--gold)', opacity:0.8 }}>Morning</span>
                  <div style={{ flex:1, height:'1px', background:'linear-gradient(to right, var(--border-2), transparent)' }} />
                </div>

                {/* Activities */}
                <div style={{ display:'flex', flexDirection:'column', gap:'0.875rem', marginBottom:'2rem' }}>
                  {day.activities.map(a => {
                    const tc = TYPE_COLORS[a.type] || TYPE_COLORS.activity;
                    return (
                      <div key={a.id} style={{ display:'flex', alignItems:'center', gap:'1.25rem', padding:'1.125rem 1.25rem', background:'var(--bg-2)', border:'1px solid var(--border)', borderRadius:'var(--r-lg)', transition:'var(--transition)' }}
                        onMouseEnter={e=>{ e.currentTarget.style.borderColor='var(--border-2)'; e.currentTarget.style.transform='translateX(3px)'; }}
                        onMouseLeave={e=>{ e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.transform='translateX(0)'; }}>
                        {/* Time */}
                        <div style={{ minWidth:70, textAlign:'center' }}>
                          <div style={{ fontFamily:'var(--font-serif)', fontSize:'1.125rem', fontWeight:600, color:'var(--gold)', lineHeight:1 }}>{a.time}</div>
                          <div style={{ fontSize:'0.6875rem', color:'var(--text-3)', fontWeight:600, letterSpacing:'0.06em' }}>{a.label}</div>
                        </div>
                        {/* Dot */}
                        <div style={{ width:8, height:8, borderRadius:'50%', background:tc.color, flexShrink:0 }} />
                        {/* Info */}
                        <div style={{ flex:1 }}>
                          <div style={{ fontWeight:600, fontSize:'0.9375rem', color:'var(--text)', marginBottom:'0.25rem' }}>{a.title}</div>
                          <div style={{ display:'flex', alignItems:'center', gap:'0.375rem', fontSize:'0.8125rem', color:'var(--text-3)' }}>
                            <MapPin size={12} /> {a.location}
                          </div>
                        </div>
                        {/* Type badge */}
                        <span style={{ padding:'3px 10px', borderRadius:99, fontSize:'0.7rem', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.06em', background:tc.bg, color:tc.color, flexShrink:0 }}>{a.type}</span>
                        <button style={{ color:'var(--text-3)', cursor:'pointer', flexShrink:0 }}><MoreVertical size={16} /></button>
                      </div>
                    );
                  })}

                  {/* Add activity */}
                  <button style={{ padding:'1rem', border:'1px dashed var(--border-2)', borderRadius:'var(--r-lg)', display:'flex', alignItems:'center', justifyContent:'center', gap:'0.625rem', color:'var(--text-3)', fontWeight:600, fontSize:'0.875rem', cursor:'pointer', transition:'var(--transition)' }}
                    onMouseEnter={e=>{ e.currentTarget.style.borderColor='var(--gold)'; e.currentTarget.style.color='var(--gold)'; e.currentTarget.style.background='var(--gold-muted)'; }}
                    onMouseLeave={e=>{ e.currentTarget.style.borderColor='var(--border-2)'; e.currentTarget.style.color='var(--text-3)'; e.currentTarget.style.background='transparent'; }}>
                    <Plus size={16} /> Add Activity
                  </button>
                </div>

                {/* Afternoon section */}
                <div style={{ display:'flex', alignItems:'center', gap:'1rem', marginBottom:'1.25rem' }}>
                  <span style={{ fontSize:'0.7rem', fontWeight:600, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--gold)', opacity:0.8 }}>Afternoon</span>
                  <div style={{ flex:1, height:'1px', background:'linear-gradient(to right, var(--border-2), transparent)' }} />
                </div>
                <div style={{ padding:'2.5rem', border:'1px dashed var(--border)', borderRadius:'var(--r-lg)', textAlign:'center', color:'var(--text-3)' }}>
                  <Clock size={24} style={{ margin:'0 auto 0.75rem', opacity:0.4 }} />
                  <p style={{ fontSize:'0.875rem' }}>No activities scheduled for this afternoon.</p>
                  <button style={{ marginTop:'1rem', fontSize:'0.8125rem', color:'var(--gold)', fontWeight:600, background:'none', border:'none', cursor:'pointer' }}>+ Add Activity</button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <style>{`@media(max-width:768px){.wrap>div>div:first-child{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}
