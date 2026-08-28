import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/blog', label: 'Blog' },
  { to: '/street', label: 'Street' },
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
          </ul>
        </nav>
      </div>
    </header>
  );
}
