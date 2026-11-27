'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e?.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();
      if (res.ok && data.user) {
        // Broadcast login state
        if (typeof window !== 'undefined') {
          sessionStorage.clear();
          localStorage.removeItem('platform_contest_end_time');
          localStorage.setItem('platform_user', JSON.stringify(data.user));
          window.dispatchEvent(new Event('auth_changed'));
        }

        if (data.user.role === 'admin') {
          router.push('/admin');
        } else {
          router.push('/problems');
        }
      } else {
        setError(data.error || 'Invalid credentials');
      }
    } catch (err) {
      setError(`Login failed: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const fillCredentials = (u, p) => {
    setUsername(u);
    setPassword(p);
    setError(null);
  };

  return (
    <div className="container" style={{ maxWidth: '440px', marginTop: '3rem', paddingBottom: '3rem' }}>
      <div className="card" style={{ padding: '2.5rem 2rem', background: '#131b2e', border: '1px solid #1e293b' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', color: '#fff', margin: 0 }}>Contest Login</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
            Enter your credentials to access the assessment environment.
          </p>
        </div>

        {error && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.15)',
            border: '1px solid #ef4444',
            color: '#fca5a5',
            padding: '0.75rem 1rem',
            borderRadius: '6px',
            marginBottom: '1.25rem',
            fontSize: '0.85rem'
          }}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label htmlFor="username" style={{ display: 'block', fontSize: '0.85rem', color: '#94a3b8', marginBottom: '0.35rem' }}>
              Username
            </label>
            <input
              id="username" autoComplete="username" type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              placeholder="e.g. 1, 2, or osl-vvce"
              style={{
                width: '100%',
                padding: '0.65rem 0.85rem',
                background: '#0a0f1d',
                border: '1px solid #334155',
                borderRadius: '6px',
                color: '#fff',
                fontSize: '0.95rem'
              }}
            />
          </div>

          <div>
            <label htmlFor="password" style={{ display: 'block', fontSize: '0.85rem', color: '#94a3b8', marginBottom: '0.35rem' }}>
              Password
            </label>
            <input
              id="password" autoComplete="current-password" type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter password"
              style={{
                width: '100%',
                padding: '0.65rem 0.85rem',
                background: '#0a0f1d',
                border: '1px solid #334155',
                borderRadius: '6px',
                color: '#fff',
                fontSize: '0.95rem'
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="nav-btn primary"
            style={{ padding: '0.75rem', fontSize: '1rem', marginTop: '0.5rem', width: '100%' }}
          >
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        <details style={{ marginTop: '1rem' }}>
          <summary>Use a demo account</summary>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.75rem' }}>
            <button className="nav-btn" onClick={() => fillCredentials('1', '1')}>Participant 1</button>
            <button className="nav-btn" onClick={() => fillCredentials('2', '2')}>Participant 2</button>
            <button className="nav-btn" onClick={() => fillCredentials('osl-vvce', 'OSL')}>Admin</button>
          </div>
        </details>
      </div>
    </div>
  );
}
