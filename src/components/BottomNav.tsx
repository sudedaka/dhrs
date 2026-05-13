import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './BottomNav.css';

type IconProps = {
  active: boolean;
};

const HomeIcon = ({ active }: IconProps) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#2563EB' : '#CBD5E1'} strokeWidth="2">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const CalendarIcon = ({ active }: IconProps) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#2563EB' : '#CBD5E1'} strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const RecordsIcon = ({ active }: IconProps) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#2563EB' : '#CBD5E1'} strokeWidth="2">
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
  </svg>
);

const ProfileIcon = ({ active }: IconProps) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#2563EB' : '#CBD5E1'} strokeWidth="2">
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

export default function BottomNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <nav className="bottom-nav">

      <button
        className={`nav-btn ${pathname === '/home' ? 'active' : ''}`}
        onClick={() => navigate('/home')}
      >
        <HomeIcon active={pathname === '/home'} />
        <span className="nav-label">ANASAYFA</span>
      </button>

      <button
        className={`nav-btn ${pathname === '/appointments' ? 'active' : ''}`}
        onClick={() => navigate('/appointments')}
      >
        <CalendarIcon active={pathname === '/appointments'} />
        <span className="nav-label">RANDEVU</span>
      </button>

      <button
        className="nav-btn qr-btn"
        onClick={() => navigate('/qr')}
      >
        <div className="qr-fab">

          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="white" strokeWidth="2"/>
            <rect x="14" y="3" width="7" height="7" rx="1.5" stroke="white" strokeWidth="2"/>
            <rect x="3" y="14" width="7" height="7" rx="1.5" stroke="white" strokeWidth="2"/>
            <rect x="15" y="15" width="2" height="2" fill="white"/>
            <rect x="19" y="15" width="2" height="2" fill="white"/>
            <rect x="15" y="19" width="2" height="2" fill="white"/>
            <rect x="19" y="19" width="2" height="2" fill="white"/>
          </svg>

        </div>
      </button>

      <button
        className={`nav-btn ${pathname === '/tests' ? 'active' : ''}`}
        onClick={() => navigate('/tests')}
      >
        <RecordsIcon active={pathname === '/tests'} />
        <span className="nav-label">TAHLİLLER</span>
      </button>

      <button
        className={`nav-btn ${pathname === '/profile' ? 'active' : ''}`}
        onClick={() => navigate('/profile')}
      >
        <ProfileIcon active={pathname === '/profile'} />
        <span className="nav-label">PROFİL</span>
      </button>

    </nav>
  );
}