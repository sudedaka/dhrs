import React from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import './Prescriptions.css';

const MOCK = [
  {
    id: 'P001',
    date: '8 Mayıs 2026',
    doctor: 'Dr. Osman Doluca',
    hospital: 'İzmir ÜE Hastanesi',
    medicines: [
      { name: 'Metformin 1000mg', usage: 'Günde 2x1 — Yemekle', days: 90 },
      { name: 'Vitamin D3 1000IU', usage: 'Günde 1x1 — Sabah', days: 30 },
    ]
  },
  {
    id: 'P002',
    date: '10 Mart 2026',
    doctor: 'Dr. Osman Doluca',
    hospital: 'İzmir ÜE Hastanesi',
    medicines: [
      { name: 'Levotiroksin 50mcg', usage: 'Günde 1x1 — Aç karnına', days: 60 },
    ]
  },
];

export default function Prescriptions() {
  const navigate = useNavigate();

  return (
    <div className="page presc-page">
      <div className="presc-content">

        <div className="page-header">
          <button className="back-btn" onClick={() => navigate('/profile')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>
          <h1 className="page-title">Reçeteler</h1>
        </div>

        <div className="presc-list">
          {MOCK.map(presc => (
            <div key={presc.id} className="presc-card">
              <div className="presc-card-header">
                <div>
                  <p className="presc-date">{presc.date}</p>
                  <p className="presc-doctor">{presc.doctor}</p>
                  <p className="presc-hospital">{presc.hospital}</p>
                </div>
                <div className="presc-count">
                  <span>{presc.medicines.length}</span>
                  <p>İlaç</p>
                </div>
              </div>
              <div className="presc-medicines">
                {presc.medicines.map((med, i) => (
                  <div key={i} className="medicine-row">
                    <div className="med-icon">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1A6FD4" strokeWidth="2" strokeLinecap="round">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                      </svg>
                    </div>
                    <div className="med-info">
                      <p className="med-name">{med.name}</p>
                      <p className="med-usage">{med.usage}</p>
                    </div>
                    <span className="med-days">{med.days} gün</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
      <BottomNav />
    </div>
  );
}