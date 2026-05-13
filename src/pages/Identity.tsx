import React from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import './Identity.css';

const PROFILE = {
  fullName: 'Sude Teslime Daka',
  personalId: '123••••••01',
  dateOfBirth: '15 Mart 2002',
  bloodType: 'A Rh+',
  height: '172 cm',
  weight: '68 kg',
  contact: '0532 *** ** 07',
  email: 's***@gmail.com',
  allergies: ['Penisilin', 'Polen'],
  lastExam: '8 Mayıs 2026',
};

function FieldRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="field-row">
      <p className="field-label">{label}</p>
      <p className="field-value">{value}</p>
    </div>
  );
}

export default function Identity() {
  const navigate = useNavigate();

  return (
    <div className="page identity-page">
      <div className="identity-content">

        <div className="page-header">
          <button className="back-btn" onClick={() => navigate('/profile')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>
          <h1 className="page-title">Kişisel Bilgilerim</h1>
        </div>

        
        <div className="id-avatar-section">
          <div className="id-avatar">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round">
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </div>
          <p className="id-name">{PROFILE.fullName}</p>
        </div>

        
        <div className="id-section">
          <p className="id-section-title">KİMLİK BİLGİLERİ</p>
          <div className="id-card">
            <FieldRow label="Ad Soyad" value={PROFILE.fullName} />
            <FieldRow label="T.C. Kimlik No" value={PROFILE.personalId} />
            <FieldRow label="Doğum Tarihi" value={PROFILE.dateOfBirth} />
          </div>
        </div>

        
        <div className="id-section">
          <p className="id-section-title">SAĞLIK BİLGİLERİ</p>
          <div className="id-card">
            <FieldRow label="Kan Grubu" value={PROFILE.bloodType} />
            <FieldRow label="Boy" value={PROFILE.height} />
            <FieldRow label="Kilo" value={PROFILE.weight} />
            <FieldRow label="Son Muayene" value={PROFILE.lastExam} />
            <div className="field-row">
              <p className="field-label">Alerjiler</p>
              <div className="allergy-tags">
                {PROFILE.allergies.map(a => (
                  <span key={a} className="allergy-tag">{a}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        
        <div className="id-section">
          <p className="id-section-title">İLETİŞİM</p>
          <div className="id-card">
            <FieldRow label="Telefon" value={PROFILE.contact} />
            <FieldRow label="E-posta" value={PROFILE.email} />
          </div>
        </div>

      </div>
      <BottomNav />
    </div>
  );
}