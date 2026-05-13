import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import './EmergencyContacts.css';

const MOCK_RELATIVES = [
  {
    id: '1',
    name: 'Ahmet Daka',
    relation: 'Baba',
    phone: '0532 *** ** 21',
    registered: true,
  },
  {
    id: '2',
    name: 'Fatma Daka',
    relation: 'Anne',
    phone: '0541 *** ** 87',
    registered: true,
  },
  {
    id: '3',
    name: 'Murat Daka',
    relation: 'Kardeş',
    phone: '0555 *** ** 43',
    registered: false,
  },
];

function PersonIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1A6FD4" strokeWidth="2" strokeLinecap="round">
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
      <circle cx="12" cy="7" r="4"/>
    </svg>
  );
}

function ShieldIcon({ color = '#1A6FD4' }: { color?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00C9A7" strokeWidth="2.5" strokeLinecap="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round">
      <polyline points="9 18 15 12 9 6"/>
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
      <line x1="12" y1="5" x2="12" y2="19"/>
      <line x1="5" y1="12" x2="19" y2="12"/>
    </svg>
  );
}

export default function EmergencyContacts() {
  const navigate = useNavigate();
  const [relatives, setRelatives] = useState(MOCK_RELATIVES);
  const [showInfo, setShowInfo] = useState(false);

  const registeredCount = relatives.filter(r => r.registered).length;

  return (
    <div className="page ec-page">
      <div className="ec-content">

        
        <div className="ec-header">
          <button className="back-btn" onClick={() => navigate('/profile')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>
          <h1 className="ec-title">Güvenilir Kişiler</h1>
          <button className="info-btn" onClick={() => setShowInfo(v => !v)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1A6FD4" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
          </button>
        </div>

        
        {showInfo && (
          <div className="info-box">
            <p className="info-text">
              Acil durumda (bilinç kaybı vb.) doktorunuz acil QR oluşturur.
              Güvenilir kişilerinizden <strong>herhangi 2'si</strong> bu QR'ı tarayarak
              tıbbi verilerinize erişim sağlayabilir. Tek kişi yeterli değildir.
            </p>
          </div>
        )}

        
        <div className={`status-card ${registeredCount >= 2 ? 'status-ok' : 'status-warn'}`}>
          <div className="status-icon">
            <ShieldIcon color={registeredCount >= 2 ? '#00C9A7' : '#F5A623'} />
          </div>
          <div className="status-info">
            <p className="status-title">
              {registeredCount >= 2 ? 'Acil Erişim Aktif' : 'Acil Erişim Pasif'}
            </p>
            <p className="status-sub">
              {registeredCount}/3 kişi kayıtlı
              {registeredCount < 2 ? ' — en az 2 kişi gerekli' : ''}
            </p>
          </div>
          <div className={`status-dot ${registeredCount >= 2 ? 'dot-ok' : 'dot-warn'}`} />
        </div>

        
        <p className="section-label">KAYITLI KİŞİLER</p>
        <div className="relatives-list">
          {relatives.map(rel => (
            <div key={rel.id} className="relative-card">
              <div className="rel-avatar">
                <PersonIcon />
              </div>
              <div className="rel-info">
                <p className="rel-name">{rel.name}</p>
                <p className="rel-meta">{rel.relation} · {rel.phone}</p>
              </div>
              <div className="rel-right">
                {rel.registered ? (
                  <div className="reg-badge">
                    <CheckIcon />
                    <span>Kayıtlı</span>
                  </div>
                ) : (
                  <div className="unreg-badge">
                    <span>Bekliyor</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        
        <p className="section-label">ACİL DURUM AKIŞI</p>
        <div className="flow-card">
          {[
            { step: '1', text: 'Doktor acil QR oluşturur' },
            { step: '2', text: 'Güvenilir kişilerden 2\'si QR\'ı tarar' },
            { step: '3', text: 'Veriler şifreli olarak aktarılır' },
            { step: '4', text: 'Doktor verilere erişir' },
          ].map(item => (
            <div key={item.step} className="flow-item">
              <div className="flow-step">{item.step}</div>
              <p className="flow-text">{item.text}</p>
            </div>
          ))}
        </div>

        
        {relatives.length < 3 && (
          <button className="add-relative-btn">
            <PlusIcon />
            <span>Kişi Ekle</span>
          </button>
        )}

      </div>
      <BottomNav />
    </div>
  );
}