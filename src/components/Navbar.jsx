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
      <nav className={`nav-main ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-wrap">

          {/* Logo */}
          <Link to="/" className="nav-logo">
            <div className="nav-logo-box">
              <Compass size={18} color="#0e0c0a" strokeWidth={2.5} />
            </div>
            <span className="nav-logo-text">
              Wander<span>lust</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="nav-desktop-links desk-nav">
            {navLinks.map(l => (
              <Link key={l.name} to={l.path} className={`nav-link ${active(l.path) ? 'active' : ''}`}>
                {l.name}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="nav-actions">
            <Link to="/auth" className="nav-signin-btn desk-nav">
              Sign In
            </Link>
            <button onClick={() => setOpen(!open)} className="nav-mob-toggle">
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {open && (
          <div className="nav-mob-drawer">
            {navLinks.map(l => (
              <Link key={l.name} to={l.path} className={`nav-mob-link ${active(l.path) ? 'active' : ''}`}>
                {l.name}
              </Link>
            ))}
            <Link to="/auth" className="nav-mob-signin">Sign In</Link>
          </div>
        )}
      </nav>
    </>
  );
}
