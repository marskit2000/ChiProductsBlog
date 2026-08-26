import { Link } from 'react-router-dom';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-brand">
          <Link to="/" className="logo">
            <span className="logo-mark">PB</span>
            ProductsBlog
          </Link>
          <p className="footer-tagline">
            Exploring the newest, funniest and most inventive products coming out of China.
          </p>
        </div>
        <div className="footer-links">
          <h4>Discover</h4>
          <ul>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/about">About</Link></li>
          </ul>
        </div>
        <div className="footer-links">
          <h4>Admin</h4>
          <ul>
            <li><Link to="/admin">Dashboard</Link></li>
          </ul>
        </div>
        <div className="footer-links">
          <h4>Connect</h4>
          <ul>
            <li><a href="https://github.com/marskit2000/ChiProductsBlog" target="_blank" rel="noopener noreferrer">GitHub</a></li>
          </ul>
        </div>
        <div className="footer-bottom">
          <p>© {year} ProductsBlog. Built with React, TypeScript & a cozy hi-tech design system.</p>
        </div>
      </div>
    </footer>
  );
}
