import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/blog', label: 'Blog' },
  { to: '/about', label: 'About' },
];

export function Header() {
  return (
    <header className="header">
      <div className="container">
        <a href="/" className="logo">
          <span className="logo-mark">PB</span>
          ProductsBlog
        </a>
        <nav aria-label="Main navigation">
          <ul className="nav">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) => (isActive ? 'active' : '')}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            {import.meta.env.DEV && (
              <li>
                <NavLink
                  to="/admin"
                  className={({ isActive }) => (isActive ? 'active' : '')}
                  style={{ color: 'var(--color-warning)' }}
                >
                  Dev Admin
                </NavLink>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}
