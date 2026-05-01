import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Globe, ArrowRight, User, Compass, GitBranch } from 'lucide-react';
import santoriniImg from '../assets/santorini.png';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const card = {
    background: 'rgba(255,255,255,0.08)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: 24,
    padding: 'clamp(2rem, 5vw, 3rem)',
    width: '100%',
    maxWidth: 460,
  };

  const inputWrap = {
    position: 'relative', display: 'flex', alignItems: 'center',
  };

  const inputStyle = {
    width: '100%',
    background: 'rgba(255,255,255,0.06)',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: 12,
    padding: '0.875rem 1rem 0.875rem 3rem',
    color: 'white',
    fontSize: '1rem',
    outline: 'none',
    fontFamily: 'inherit',
    boxSizing: 'border-box',
    transition: 'border-color 0.2s ease',
  };

  const labelStyle = {
    display: 'block',
    color: 'rgba(255,255,255,0.75)',
    fontSize: '0.875rem',
    fontWeight: 600,
    marginBottom: '0.5rem',
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      {/* Background */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0 }}>
        <img src={santoriniImg} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(2,6,23,0.88) 0%, rgba(12,26,61,0.82) 100%)' }} />
      </div>

      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 460 }}>
        <div style={card}>
          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{ width: 56, height: 56, background: 'var(--primary)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', color: 'white' }}>
              <Compass size={28} />
            </div>
            <h1 style={{ fontSize: '1.875rem', fontWeight: 900, color: 'white', marginBottom: '0.5rem' }}>
              {isLogin ? 'Welcome Back' : 'Join Wanderlust'}
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.9375rem' }}>
              {isLogin ? 'Sign in to continue your adventures.' : 'Create your free account today.'}
            </p>
          </div>

          {/* Toggle Tabs */}
          <div style={{ display: 'flex', background: 'rgba(255,255,255,0.06)', borderRadius: 12, padding: '4px', marginBottom: '2rem' }}>
            {['Sign In', 'Sign Up'].map((tab, i) => (
              <button
                key={tab}
                onClick={() => setIsLogin(i === 0)}
                style={{
                  flex: 1, padding: '0.625rem', borderRadius: 10, fontWeight: 700, fontSize: '0.9375rem',
                  background: (i === 0) === isLogin ? 'rgba(255,255,255,0.15)' : 'transparent',
                  color: (i === 0) === isLogin ? 'white' : 'rgba(255,255,255,0.45)',
                  border: 'none', cursor: 'pointer', transition: 'all 0.2s',
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={e => e.preventDefault()}>
            {!isLogin && (
              <div style={{ marginBottom: '1.25rem' }}>
                <label style={labelStyle}>Full Name</label>
                <div style={inputWrap}>
                  <User size={18} style={{ position: 'absolute', left: '1rem', color: 'rgba(255,255,255,0.35)' }} />
                  <input style={inputStyle} type="text" placeholder="John Doe" />
                </div>
              </div>
            )}

            <div style={{ marginBottom: '1.25rem' }}>
              <label style={labelStyle}>Email Address</label>
              <div style={inputWrap}>
                <Mail size={18} style={{ position: 'absolute', left: '1rem', color: 'rgba(255,255,255,0.35)' }} />
                <input style={inputStyle} type="email" placeholder="name@example.com" />
              </div>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <label style={{ ...labelStyle, marginBottom: 0 }}>Password</label>
                {isLogin && (
                  <button type="button" style={{ color: '#7dd3fc', fontSize: '0.875rem', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}>
                    Forgot password?
                  </button>
                )}
              </div>
              <div style={inputWrap}>
                <Lock size={18} style={{ position: 'absolute', left: '1rem', color: 'rgba(255,255,255,0.35)' }} />
                <input style={{ ...inputStyle, paddingRight: '3rem' }} type={showPassword ? 'text' : 'password'} placeholder="••••••••" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ position: 'absolute', right: '1rem', color: 'rgba(255,255,255,0.4)', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {isLogin && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <input type="checkbox" id="remember" style={{ width: 18, height: 18, accentColor: 'var(--primary)', cursor: 'pointer' }} />
                <label htmlFor="remember" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem', cursor: 'pointer' }}>
                  Remember me for 30 days
                </label>
              </div>
            )}

            <button
              type="submit"
              style={{
                width: '100%', padding: '1rem', background: 'var(--primary)',
                color: 'white', borderRadius: 14, fontWeight: 800, fontSize: '1.0625rem',
                border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center',
                justifyContent: 'center', gap: '0.5rem', transition: 'all 0.2s',
                boxShadow: '0 4px 20px rgba(14,165,233,0.4)',
              }}
            >
              {isLogin ? 'Sign In' : 'Create Account'}
              <ArrowRight size={20} />
            </button>
          </form>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: '1.75rem 0' }}>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.1)' }} />
            <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.8125rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>or</span>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.1)' }} />
          </div>

          {/* Social Buttons */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.75rem' }}>
            {[
              { icon: <Globe size={20} />, label: 'Google' },
              { icon: <GitBranch size={20} />, label: 'GitHub' },
            ].map((s) => (
              <button
                key={s.label}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.625rem',
                  padding: '0.75rem', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 12, color: 'white', fontWeight: 600, fontSize: '0.9375rem', cursor: 'pointer', transition: 'all 0.2s',
                }}
              >
                {s.icon}
                {s.label}
              </button>
            ))}
          </div>

          <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.5)', fontSize: '0.9375rem' }}>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              style={{ color: '#7dd3fc', fontWeight: 700, background: 'none', border: 'none', cursor: 'pointer', fontSize: 'inherit' }}
            >
              {isLogin ? 'Sign Up Free' : 'Sign In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
