import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';

type Tab = {
  to: string;
  label: string;
  icon: (props: { className?: string }) => ReactNode;
};

const tabs: Tab[] = [
  {
    to: '/',
    label: 'Home',
    icon: ({ className }) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
        <path d="M3 9.75L12 3l9 6.75" />
        <path d="M5.25 10.5v9.75a.75.75 0 00.75.75h4.5v-6h3v6h4.5a.75.75 0 00.75-.75V10.5" />
      </svg>
    ),
  },
  {
    to: '/products',
    label: 'Products',
    icon: ({ className }) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
        <rect x="3" y="6" width="18" height="13" rx="2" />
        <path d="M3 10h18" />
      </svg>
    ),
  },
  {
    to: '/blog',
    label: 'Blog',
    icon: ({ className }) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
        <path d="M4 4h16v16H4z" />
        <path d="M8 8h8M8 12h5M8 16h3" />
      </svg>
    ),
  },
  {
    to: '/about',
    label: 'About',
    icon: ({ className }) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4M12 8h.01" />
      </svg>
    ),
  },
];

export function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Mobile navigation">
      {tabs.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          className={({ isActive }) => `bottom-nav-tab ${isActive ? 'active' : ''}`}
          end={tab.to === '/'}
        >
          <tab.icon className="bottom-nav-icon" />
          <span className="bottom-nav-label">{tab.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
