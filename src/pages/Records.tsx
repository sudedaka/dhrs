import React from 'react';
import BottomNav from '../components/BottomNav';
import './Records.css';

const LOG = [
  { doctor:'Dr. Osman Doluca', dept:'İç Hastalıkları', hospital:'İzmir ÜE Hastanesi', time:'8 Mayıs 2026 · 10:30', status:'active' },
  { doctor:'Dr. Ayşe Yılmaz',  dept:'Kardiyoloji',     hospital:'Ege Üni. Hastanesi',  time:'20 Nisan 2026 · 14:45', status:'closed' },
  { doctor:'Dr. Mehmet Kaya',  dept:'Ortopedi',        hospital:'İzmir ÜE Hastanesi',  time:'10 Nisan 2026 · 09:15', status:'closed' },
];

function initials(name: string) {
  return name.replace('Dr. ','').split(' ').map(w=>w[0]).join('').slice(0,2);
}

export default function Records() {
  return (
    <div className="page rec-page">
      <div className="rec-content">

        <div className="rec-header">
          <button className="back-btn" onClick={() => window.history.back()}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>
          <div>
            <h1 className="rec-title">Erişim Kayıtları</h1>
            <p className="rec-sub">Verilerinize erişim geçmişi</p>
          </div>
        </div>

        {LOG.map((entry, i) => (
          <div key={i} className={`rec-card ${entry.status === 'active' ? 'active' : ''}`}>
            <div className="rec-top">
              <div className="rec-avatar"><span>{initials(entry.doctor)}</span></div>
              <div className="rec-info">
                <p className="rec-doctor">{entry.doctor}</p>
                <p className="rec-dept">{entry.dept} · {entry.hospital}</p>
                <p className="rec-time">{entry.time}</p>
              </div>
              <span className={`rec-badge ${entry.status}`}>
                {entry.status === 'active' ? 'Aktif' : 'Kapalı'}
              </span>
            </div>
            {entry.status === 'active' && (
              <button className="revoke-btn">Oturumu Sonlandır</button>
            )}
          </div>
        ))}
      </div>
      <BottomNav />
    </div>
  );
}