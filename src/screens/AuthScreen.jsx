import React, { useState } from 'react';
import {
  Landmark,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  UserCheck,
  ShieldCheck,
  AlertCircle,
  Sparkles,
  BookOpen,
  Building2,
  Vote
} from 'lucide-react';
import {
  validateAuthForm,
  getPasswordStrength,
  registerUser,
  loginUser,
  createGuestSession
} from '../utils/authUtils';

export default function AuthScreen({ initialMode = 'login', onAuthenticated, onReplayOnboarding }) {
  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const isRegister = mode === 'register';
  const strength = isRegister ? getPasswordStrength(password) : null;

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setErrors({});
    setFormError('');
    setShowPassword(false);
  };

  const clearFieldError = (field) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (formError) setFormError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateAuthForm({ mode, name, email, password });
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setFormError('');
      return;
    }

    setSubmitting(true);
    setFormError('');
    try {
      const result = isRegister
        ? await registerUser({ name, email, password })
        : await loginUser({ email, password });

      if (!result.ok) {
        if (result.field) {
          setErrors((prev) => ({ ...prev, [result.field]: result.error }));
        } else {
          setFormError(result.error);
        }
        return;
      }

      onAuthenticated?.(result.session);
    } finally {
      setSubmitting(false);
    }
  };

  const handleGuest = () => {
    const session = createGuestSession();
    onAuthenticated?.(session);
  };

  return (
    <div className="auth-shell">
      <div className="ob-bg-blob ob-bg-blob-1" aria-hidden="true" />
      <div className="ob-bg-blob ob-bg-blob-2" aria-hidden="true" />

      <div className="auth-frame">
        {/* Left Navy Hero Panel (visible on wide screens, compact header on mobile) */}
        <aside className="auth-hero">
          <div className="auth-brand-row">
            <div className="brand-logo auth-logo">
              <Landmark size={20} strokeWidth={2.2} />
            </div>
            <div>
              <div className="auth-brand-name">CivNote</div>
              <div className="auth-brand-tag">Civic Participation Journal</div>
            </div>
          </div>

          <div className="auth-hero-copy">
            <span className="ward-pill">
              <ShieldCheck size={13} /> Local &amp; Private by Design
            </span>
            <h1 className="auth-hero-title">Your Voice. Your Neighborhood. Organized.</h1>
            <p className="auth-hero-desc">
              Keep every town hall note, 311 request, government service checklist, and ballot thought in one sleek workspace.
            </p>
          </div>

          <div className="auth-feature-list">
            <div className="auth-feature-item">
              <span className="auth-feature-icon"><BookOpen size={15} /></span>
              <span>Structured civic journal &amp; timeline</span>
            </div>
            <div className="auth-feature-item">
              <span className="auth-feature-icon"><Building2 size={15} /></span>
              <span>City services &amp; 311 issue tracker</span>
            </div>
            <div className="auth-feature-item">
              <span className="auth-feature-icon"><Vote size={15} /></span>
              <span>Polls, officials &amp; voter guide</span>
            </div>
          </div>

          {onReplayOnboarding && (
            <button type="button" className="auth-tour-link" onClick={onReplayOnboarding}>
              <Sparkles size={14} /> Replay app tour
            </button>
          )}
        </aside>

        {/* Right Form Card */}
        <section className="auth-panel">
          {/* Mobile Brand Header */}
          <div className="auth-mobile-brand">
            <div className="brand-mark">
              <div className="brand-logo">
                <Landmark size={18} strokeWidth={2.2} />
              </div>
              <div>
                <div className="brand-name">CivNote</div>
                <div className="brand-tagline">Civic Participation Journal</div>
              </div>
            </div>
            {onReplayOnboarding && (
              <button type="button" className="ob-skip-btn" onClick={onReplayOnboarding}>
                Tour
              </button>
            )}
          </div>

          <div className="auth-heading">
            <h2>{isRegister ? 'Create your account' : 'Welcome back'}</h2>
            <p>
              {isRegister
                ? 'Start tracking your civic participation and government services.'
                : 'Sign in to access your civic journal and saved requests.'}
            </p>
          </div>

          {/* Segmented Mode Toggle */}
          <div className="segmented" role="tablist" aria-label="Authentication mode">
            <button
              type="button"
              role="tab"
              aria-selected={!isRegister}
              className={`segmented-btn ${!isRegister ? 'active' : ''}`}
              onClick={() => switchMode('login')}
            >
              Sign In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isRegister}
              className={`segmented-btn ${isRegister ? 'active' : ''}`}
              onClick={() => switchMode('register')}
            >
              Create Account
            </button>
          </div>

          {formError && (
            <div className="auth-alert" role="alert">
              <AlertCircle size={16} />
              <span>{formError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            {isRegister && (
              <div className="field">
                <label htmlFor="auth-name">Full Name</label>
                <div className={`auth-input-wrap ${errors.name ? 'has-error' : ''}`}>
                  <User size={17} className="auth-input-icon" />
                  <input
                    id="auth-name"
                    type="text"
                    className="auth-input"
                    placeholder="e.g., Maya Patel"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      clearFieldError('name');
                    }}
                  />
                </div>
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>
            )}

            <div className="field">
              <label htmlFor="auth-email">Email Address</label>
              <div className={`auth-input-wrap ${errors.email ? 'has-error' : ''}`}>
                <Mail size={17} className="auth-input-icon" />
                <input
                  id="auth-email"
                  type="email"
                  className="auth-input"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearFieldError('email');
                  }}
                />
              </div>
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            <div className="field">
              <label htmlFor="auth-password">Password</label>
              <div className={`auth-input-wrap ${errors.password ? 'has-error' : ''}`}>
                <Lock size={17} className="auth-input-icon" />
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  className="auth-input has-toggle"
                  placeholder={isRegister ? 'Create a password (min. 6 chars)' : 'Enter your password'}
                  autoComplete={isRegister ? 'new-password' : 'current-password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    clearFieldError('password');
                  }}
                />
                <button
                  type="button"
                  className="auth-pw-toggle"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {errors.password && <span className="field-error">{errors.password}</span>}

              {isRegister && password && strength && (
                <div className="pw-strength">
                  <div className="pw-strength-bars">
                    {[1, 2, 3, 4].map((n) => (
                      <span
                        key={n}
                        className="pw-strength-bar"
                        style={{
                          background: strength.score >= n ? strength.color : 'var(--border)'
                        }}
                      />
                    ))}
                  </div>
                  <span className="pw-strength-label" style={{ color: strength.color }}>
                    {strength.label}
                  </span>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-block auth-submit"
              disabled={submitting}
            >
              {submitting
                ? isRegister
                  ? 'Creating account...'
                  : 'Signing in...'
                : isRegister
                ? 'Create Account'
                : 'Sign In'}
              {!submitting && <ArrowRight size={16} />}
            </button>
          </form>

          <div className="auth-divider">
            <span>or explore right away</span>
          </div>

          <button type="button" className="btn btn-secondary btn-block auth-guest-btn" onClick={handleGuest}>
            <UserCheck size={17} /> Continue as Guest
          </button>

          <p className="auth-switch">
            {isRegister ? 'Already have an account?' : "Don't have an account yet?"}{' '}
            <button
              type="button"
              className="link-btn"
              onClick={() => switchMode(isRegister ? 'login' : 'register')}
            >
              {isRegister ? 'Sign In' : 'Create one'}
            </button>
          </p>

          <p className="auth-note">
            Accounts are stored privately on this device using hashed local credentials.
          </p>
        </section>
      </div>
    </div>
  );
}
