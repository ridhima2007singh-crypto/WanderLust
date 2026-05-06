import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Globe, ArrowRight, User, Compass, GitBranch } from 'lucide-react';
import santoriniImg from '../assets/santorini.png';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="auth-page">
      {/* Background */}
      <div className="auth-bg">
        <img src={santoriniImg} alt="" className="auth-bg-img" />
        <div className="auth-bg-overlay" />
      </div>

      <div className="auth-content-wrap">
        <div className="auth-card">
          {/* Logo */}
          <div className="auth-logo-section">
            <div className="auth-logo-box">
              <Compass size={28} />
            </div>
            <h1 className="auth-title">
              {isLogin ? 'Welcome Back' : 'Join Wanderlust'}
            </h1>
            <p className="auth-subtitle">
              {isLogin ? 'Sign in to continue your adventures.' : 'Create your free account today.'}
            </p>
          </div>

          {/* Toggle Tabs */}
          <div className="auth-toggle-tabs">
            {['Sign In', 'Sign Up'].map((tab, i) => (
              <button
                key={tab}
                onClick={() => setIsLogin(i === 0)}
                className={`auth-tab-btn ${(i === 0) === isLogin ? 'active' : ''}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={e => e.preventDefault()}>
            {!isLogin && (
              <div className="auth-input-group">
                <label className="auth-label">Full Name</label>
                <div className="auth-input-wrap">
                  <User size={18} className="auth-input-icon" />
                  <input className="auth-input" type="text" placeholder="John Doe" />
                </div>
              </div>
            )}

            <div className="auth-input-group">
              <label className="auth-label">Email Address</label>
              <div className="auth-input-wrap">
                <Mail size={18} className="auth-input-icon" />
                <input className="auth-input" type="email" placeholder="name@example.com" />
              </div>
            </div>

            <div className="auth-input-group">
              <div className="auth-label-wrap">
                <label className="auth-label mb-0">Password</label>
                {isLogin && (
                  <button type="button" className="auth-forgot-btn">
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="auth-input-wrap">
                <Lock size={18} className="auth-input-icon" />
                <input className="auth-input pr-3" type={showPassword ? 'text' : 'password'} placeholder="••••••••" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="auth-pass-toggle"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {isLogin && (
              <div className="auth-remember-wrap">
                <input type="checkbox" id="remember" className="auth-checkbox" />
                <label htmlFor="remember" className="auth-remember-label">
                  Remember me for 30 days
                </label>
              </div>
            )}

            <button
              type="submit"
              className="auth-submit-btn"
            >
              {isLogin ? 'Sign In' : 'Create Account'}
              <ArrowRight size={20} />
            </button>
          </form>

          {/* Divider */}
          <div className="auth-divider">
            <div className="auth-divider-line" />
            <span className="auth-divider-text">or</span>
            <div className="auth-divider-line" />
          </div>

          {/* Social Buttons */}
          <div className="auth-social-grid">
            {[
              { icon: <Globe size={20} />, label: 'Google' },
              { icon: <GitBranch size={20} />, label: 'GitHub' },
            ].map((s) => (
              <button
                key={s.label}
                className="auth-social-btn"
              >
                {s.icon}
                {s.label}
              </button>
            ))}
          </div>

          <p className="auth-switch-text">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="auth-switch-btn"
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
