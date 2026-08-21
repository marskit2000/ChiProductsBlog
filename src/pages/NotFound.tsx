import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <section className="centered-page">
      <div className="container">
        <h1>404</h1>
        <p className="page-subtitle" style={{ margin: '0 auto var(--space-xl)' }}>
          This page is still in prototype. Let's get you back to the good stuff.
        </p>
        <Link to="/" className="btn btn-primary btn-lg">
          Go home
        </Link>
      </div>
    </section>
  );
}
