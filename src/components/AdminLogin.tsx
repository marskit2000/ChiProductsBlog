import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export function AdminLogin() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    const result = await login(email, password);
    if (!result.success) {
      setError(result.message ?? 'Incorrect email or password.');
      setPassword('');
    }
    setSubmitting(false);
  };

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: '420px' }}>
        <h1 className="page-title">Admin sign in</h1>
        <p className="page-subtitle">This area is restricted to site administrators.</p>

        <form className="form admin-form" style={{ position: 'static' }} onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="admin-email">Email</label>
            <input
              id="admin-email"
              type="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>
          {error && (
            <p className="card-text" style={{ color: 'var(--color-danger)' }}>
              {error}
            </p>
          )}
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      </div>
    </section>
  );
}
