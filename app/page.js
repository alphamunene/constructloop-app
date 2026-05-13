'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '../lib/store';
import { LogIn, AlertCircle } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const login = useStore(state => state.login);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isDark, setIsDark] = useState(false);

  const demoAccounts = [
    { role: 'Admin', email: 'admin@constructloop.ke', password: 'admin123' },
    { role: 'Contractor', email: 'contractor@example.com', password: 'pass123' },
    { role: 'Customer', email: 'customer@example.com', password: 'pass123' },
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    const result = login(email, password);
    if (result.success) {
      router.push(`/${result.user.role}-dashboard`);
    } else {
      setError(result.error || 'Login failed');
    }
  };

  const fillDemo = (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError('');
  };

  const colors = isDark ? {
    bg: '#0f172a',
    bgSecondary: '#1e293b',
    text: '#f8fafc',
    textSecondary: '#cbd5e1',
    border: '#334155',
    accent: '#10b981',
  } : {
    bg: '#ffffff',
    bgSecondary: '#f8fafc',
    text: '#0f172a',
    textSecondary: '#475569',
    border: '#e2e8f0',
    accent: '#10b981',
  };

  return (
    <div style={{ background: isDark ? '#0f172a' : 'linear-gradient(135deg, #f8fafc 0%, #e0f2fe 100%)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'system-ui, sans-serif' }}>
      {/* Theme Toggle */}
      <button
        onClick={() => setIsDark(!isDark)}
        style={{
          position: 'fixed',
          top: '2rem',
          right: '2rem',
          background: colors.bg,
          border: `1px solid ${colors.border}`,
          borderRadius: '8px',
          padding: '0.5rem',
          cursor: 'pointer',
          color: colors.text,
          fontSize: '20px',
        }}
      >
        {isDark ? '☀️' : '🌙'}
      </button>

      <div style={{ width: '100%', maxWidth: '450px', padding: '2rem' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ fontSize: '48px', marginBottom: '1rem' }}>🌿</div>
          <h1 style={{ fontSize: '32px', fontWeight: '700', color: colors.text, margin: '0 0 0.5rem' }}>ConstructLoop</h1>
          <p style={{ fontSize: '14px', color: colors.textSecondary, margin: '0' }}>Circular Construction Economy Platform</p>
        </div>

        {/* Login Card */}
        <div style={{ background: colors.bg, borderRadius: '12px', border: `1px solid ${colors.border}`, padding: '2rem', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
          <form onSubmit={handleLogin} style={{ marginBottom: '2rem' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: colors.text, marginBottom: '0.5rem' }}>
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(''); }}
                placeholder="your@email.com"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  borderRadius: '8px',
                  border: `1px solid ${colors.border}`,
                  background: colors.bgSecondary,
                  color: colors.text,
                  fontSize: '14px',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: colors.text, marginBottom: '0.5rem' }}>
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(''); }}
                placeholder="••••••••"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  borderRadius: '8px',
                  border: `1px solid ${colors.border}`,
                  background: colors.bgSecondary,
                  color: colors.text,
                  fontSize: '14px',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            {error && (
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'start', padding: '0.75rem', background: '#fee2e2', border: '1px solid #fecaca', borderRadius: '8px', marginBottom: '1.5rem' }}>
                <AlertCircle size={18} style={{ color: '#dc2626', flexShrink: 0, marginTop: '0.125rem' }} />
                <span style={{ fontSize: '13px', color: '#991b1b' }}>{error}</span>
              </div>
            )}

            <button
              type="submit"
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: '8px',
                background: colors.accent,
                color: 'white',
                border: 'none',
                fontWeight: '600',
                fontSize: '14px',
                cursor: 'pointer',
                transition: 'all 0.3s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
              }}
              onMouseEnter={(e) => e.target.style.opacity = '0.9'}
              onMouseLeave={(e) => e.target.style.opacity = '1'}
            >
              <LogIn size={18} />
              Login
            </button>
          </form>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: '2rem 0', color: colors.textSecondary }}>
            <div style={{ flex: 1, height: '0.5px', background: colors.border }} />
            <span style={{ fontSize: '12px' }}>Demo Accounts</span>
            <div style={{ flex: 1, height: '0.5px', background: colors.border }} />
          </div>

          {/* Demo Buttons */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.75rem' }}>
            {demoAccounts.map((account, idx) => (
              <button
                key={idx}
                onClick={() => fillDemo(account.email, account.password)}
                style={{
                  padding: '0.75rem',
                  borderRadius: '8px',
                  background: colors.bgSecondary,
                  border: `1px solid ${colors.border}`,
                  color: colors.text,
                  fontSize: '13px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = colors.accent;
                  e.target.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = colors.bgSecondary;
                  e.target.style.color = colors.text;
                }}
              >
                Try as {account.role}
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <p style={{ textAlign: 'center', fontSize: '12px', color: colors.textSecondary, marginTop: '2rem', lineHeight: '1.6' }}>
          Demo credentials available above. This is a secure platform for trading verified construction materials.
        </p>
      </div>
    </div>
  );
}
