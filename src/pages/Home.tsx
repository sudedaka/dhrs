import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import { revokeSession } from '../services/sessionService';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();

  const [showEndModal, setShowEndModal] = useState(false);
  const [sessionEnded, setSessionEnded] = useState(false);

  return (
    <div className="page home-page">

      <div className="top-brand">DHRS</div>

      <div className="home-content">

        
        <div className="home-header">

          <div>
            <p className="greeting">HOŞ GELDİNİZ</p>
            <h1 className="username">SUDE T DAKA</h1>
          </div>

          <button className="notif-btn">

            <div className="notif-dot"></div>

            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#64748B"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 01-3.46 0"/>
            </svg>

          </button>
        </div>

        
        {!sessionEnded && (
          <div className="session-banner">

            <div className="session-left">

              <div className="session-avatar">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#16A34A"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </div>

              <div>
                <p className="session-label">AKTİF MUAYENE</p>

                <p className="session-doc">
                  Dr. Osman Doluca verilerinize erişiyor
                </p>
              </div>

            </div>

            <button
              className="session-close"
              onClick={() => setShowEndModal(true)}
            >
              ✕
            </button>

          </div>
        )}

        
        <div className="search-bar">

          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>

          <input placeholder="Doktor veya Bölüm Ara..." />

        </div>

        
        <div className="actions-row">

          <button
            className="action-card"
            onClick={() => navigate('/appointments')}
          >
            <div className="action-icon-wrap">

              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#2563EB"
                strokeWidth="1.7"
                strokeLinecap="round"
              >
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
              </svg>

            </div>

            <span className="action-label">
              AİLE HEKİMİ{'\n'}RANDEVUSU
            </span>
          </button>

          <button
            className="action-card"
            onClick={() => navigate('/appointments')}
          >
            <div className="action-icon-wrap">

              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#2563EB"
                strokeWidth="1.7"
                strokeLinecap="round"
              >
                <rect x="3" y="11" width="18" height="11" rx="2"/>
                <path d="M7 11V7a5 5 0 0110 0v4"/>
              </svg>

            </div>

            <span className="action-label">
              HASTANE{'\n'}RANDEVUSU
            </span>
          </button>

        </div>

        
        <div className="section">

          <p className="section-title">
            YAKLAŞAN RANDEVU
          </p>

          <div className="appt-card">

            <div className="appt-top">

              <span className="appt-type">
                CERRAHİ POLİKLİNİĞİ
              </span>

              <span className="appt-hospital">
                İzmir Ekonomi Hastanesi
              </span>

            </div>

            <p className="appt-doctor">
              Dr. Osman Doluca
            </p>

            <p className="appt-dept">
              İç Hastalıkları
            </p>

            <div className="appt-date-row">

              <div className="appt-date-item">

                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>

                <span>15 Mayıs</span>
              </div>

              <div className="appt-date-item">

                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>

                <span>10:30</span>
              </div>

            </div>
          </div>
        </div>

      </div>

      
      {showEndModal && (
        <div className="modal-overlay">

          <div className="end-modal">

            <h3>Oturumu Sonlandır</h3>

            <p>
              Oturumu sonlandırmak istediğinizden emin misiniz?
            </p>

            <div className="modal-actions">

              <button
                className="cancel-btn"
                onClick={() => setShowEndModal(false)}
              >
                Hayır
              </button>

              <button
                className="confirm-btn"
                onClick={async () => {
                  try {
                    await revokeSession('current-session');
                    setSessionEnded(true);
                  } catch (err) {
                    console.error('Failed to revoke session', err);
                  } finally {
                    setShowEndModal(false);
                  }
                }}
              >
                Evet
              </button>

            </div>

          </div>

        </div>
      )}

      <BottomNav />
    </div>
  );
}