import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Home',      path: '/' },
  { name: 'Search',    path: '/search' },
  { name: 'Itinerary', path: '/itinerary' },
  { name: 'Budget',    path: '/budget' },
  { name: 'Dashboard', path: '/dashboard' },
  { name: 'Profile',   path: '/profile' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const location                = useLocation();

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  const active = (p) => location.pathname === p;

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
        height: 76,
        background: scrolled ? 'rgba(14,12,10,0.96)' : 'rgba(14,12,10,0.72)',
        backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
        borderBottom: `1px solid ${scrolled ? 'rgba(212,175,83,0.14)' : 'rgba(212,175,83,0.07)'}`,
        boxShadow: scrolled ? '0 4px 32px rgba(0,0,0,0.5)' : 'none',
        transition: 'all 0.3s ease',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
            <div style={{
              width: 36, height: 36,
              background: 'linear-gradient(135deg, #d4af57, #b8942e)',
              borderRadius: 8,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 3px 12px rgba(212,175,83,0.35)',
            }}>
              <Compass size={18} color="#0e0c0a" strokeWidth={2.5} />
            </div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.25rem', fontWeight: 700, color: '#f2ede4', letterSpacing: '0.01em' }}>
              Wander<span style={{ color: '#d4af57' }}>lust</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.125rem' }} className="desk-nav">
            {navLinks.map(l => (
              <Link key={l.name} to={l.path} style={{
                padding: '0.45rem 0.875rem',
                borderRadius: 7,
                fontSize: '0.875rem',
                fontWeight: active(l.path) ? 600 : 400,
                color: active(l.path) ? '#d4af57' : 'rgba(242,237,228,0.6)',
                background: active(l.path) ? 'rgba(212,175,83,0.1)' : 'transparent',
                letterSpacing: '0.01em',
                transition: 'all 0.2s ease',
              }}>
                {l.name}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Link to="/auth" className="desk-nav" style={{
              padding: '0.55rem 1.375rem',
              background: 'linear-gradient(135deg, #d4af57, #b8942e)',
              color: '#0e0c0a',
              borderRadius: 8,
              fontWeight: 700,
              fontSize: '0.875rem',
              letterSpacing: '0.02em',
              boxShadow: '0 3px 12px rgba(212,175,83,0.3)',
              transition: 'all 0.2s ease',
            }}>
              Sign In
            </Link>
            <button onClick={() => setOpen(!open)} className="mob-toggle" style={{
              color: 'rgba(242,237,228,0.8)', padding: '0.5rem',
              borderRadius: 7, background: 'rgba(212,175,83,0.07)',
              border: '1px solid rgba(212,175,83,0.14)',
            }}>
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {open && (
          <div style={{
            background: 'rgba(14,12,10,0.98)',
            backdropFilter: 'blur(24px)',
            borderTop: '1px solid rgba(212,175,83,0.1)',
            padding: '1rem 1.5rem 1.5rem',
            display: 'flex', flexDirection: 'column', gap: '0.25rem',
          }}>
            {navLinks.map(l => (
              <Link key={l.name} to={l.path} style={{
                padding: '0.75rem 1rem', borderRadius: 9,
                background: active(l.path) ? 'rgba(212,175,83,0.08)' : 'transparent',
                color: active(l.path) ? '#d4af57' : 'rgba(242,237,228,0.65)',
                fontWeight: active(l.path) ? 600 : 400,
                fontSize: '0.9375rem',
                borderLeft: active(l.path) ? '2px solid #d4af57' : '2px solid transparent',
              }}>{l.name}</Link>
            ))}
            <Link to="/auth" style={{
              marginTop: '0.75rem', padding: '0.875rem', textAlign: 'center',
              background: 'linear-gradient(135deg, #d4af57, #b8942e)',
              borderRadius: 10, color: '#0e0c0a', fontWeight: 700, fontSize: '0.9375rem',
            }}>Sign In</Link>
          </div>
        )}
      </nav>

      <style>{`
        @media (max-width: 900px) { .desk-nav { display: none !important; } .mob-toggle { display: flex !important; } }
        @media (min-width: 901px) { .mob-toggle { display: none !important; } }
        a:hover { opacity: 1; }
      `}</style>
    </>
  );
}
