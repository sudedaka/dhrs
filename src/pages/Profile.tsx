import React from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import './Profile.css';

const MENU = [
  {
    label: 'PROFİLİM',
    path: '/profile',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round">
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    )
  },

  {
    label: 'ERİŞİM KAYITLARI',
    path: '/records',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round">
        <rect x="3" y="11" width="18" height="11" rx="2"/>
        <path d="M7 11V7a5 5 0 0110 0v4"/>
      </svg>
    )
  },

  {
    label: 'REÇETELER',
    path: '/prescriptions',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round">
        <path d="M9 12h6"/>
        <path d="M12 9v6"/>
        <rect x="4" y="3" width="16" height="18" rx="2"/>
      </svg>
    )
  },

  {
    label: 'TANI TAHLİL',
    path: '/tests',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    )
  },

  {
    label: 'KİŞİSEL BİLGİLERİM',
    path: '/identity',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round">
        <rect x="7" y="2" width="10" height="20" rx="2"/>
        <line x1="11" y1="18" x2="13" y2="18"/>
      </svg>
    )
  },

  {
    label: 'GÜVENİLİR KİŞİLER',
    path: '/emergency',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    )
  }
];

export default function Profile() {
  const navigate = useNavigate();

  return (
    <div className="page prof-page">

      <div className="prof-content">

        <h1 className="prof-title">
          PROFİLİM
        </h1>

        
        <div className="prof-avatar-section">

          <div className="prof-avatar">

            <svg
              width="42"
              height="42"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#2563EB"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>

          </div>

          <h2 className="prof-name">
            SUDE T DAKA
          </h2>

        </div>

        
        <div className="prof-grid">

          {MENU.map((item, i) => (
            <button
              key={i}
              className="prof-card"
              onClick={() => navigate(item.path)}
            >

              <div className="prof-icon-wrap">
                {item.icon}
              </div>

              <span className="prof-card-label">
                {item.label}
              </span>

            </button>
          ))}

        </div>

      </div>

      <BottomNav />

    </div>
  );
}