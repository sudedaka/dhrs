import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import './Tests.css';

const MOCK_TESTS = [
  {
    id: 'T001',
    type: 'Kan Tahlili',
    date: '8 Mayıs 2026',
    hospital: 'İzmir ÜE Hastanesi',
    doctor: 'Dr. Osman Doluca',
    status: 'normal',
    results: [
      { name: 'Hemoglobin', value: '13.5', unit: 'g/dL', range: '12-16', status: 'normal' },
      { name: 'Lökosit', value: '7.2', unit: 'K/uL', range: '4.5-11', status: 'normal' },
      { name: 'Trombosit', value: '320', unit: 'K/uL', range: '150-400', status: 'normal' },
      { name: 'Şeker (AKŞ)', value: '112', unit: 'mg/dL', range: '70-100', status: 'high' },
    ]
  },
  {
    id: 'T002',
    type: 'Tam İdrar Tahlili',
    date: '20 Nisan 2026',
    hospital: 'Ege Üni. Hastanesi',
    doctor: 'Dr. Ayşe Yılmaz',
    status: 'normal',
    results: []
  },
  {
    id: 'T003',
    type: 'Tiroid (TSH)',
    date: '10 Mart 2026',
    hospital: 'İzmir ÜE Hastanesi',
    doctor: 'Dr. Osman Doluca',
    status: 'attention',
    results: [
      { name: 'TSH', value: '5.8', unit: 'mIU/L', range: '0.4-4.0', status: 'high' },
    ]
  },
];

const MOCK_DIAGNOSES = [
  {
    id: 'D001',
    title: 'Tip 2 Diyabet Riski',
    date: '8 Mayıs 2026',
    doctor: 'Dr. Osman Doluca',
    hospital: 'İzmir ÜE Hastanesi',
    note: 'AKŞ değeri sınır üstünde. Diyet önerildi, 3 ay sonra kontrol.',
  },
  {
    id: 'D002',
    title: 'Subklinik Hipotiroidizm',
    date: '10 Mart 2026',
    doctor: 'Dr. Osman Doluca',
    hospital: 'İzmir ÜE Hastanesi',
    note: 'TSH hafif yüksek. Endokrinoloji konsültasyonu önerildi.',
  },
];

function BackIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round">
      <polyline points="15 18 9 12 15 6"/>
    </svg>
  );
}

export default function Tests() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<'tahlil' | 'tani'>('tahlil');
  const [expanded, setExpanded] = useState<string | null>(null);

  const getStatusColor = (status: string) => {
    if (status === 'high') return '#E84545';
    if (status === 'low') return '#F5A623';
    return '#00C9A7';
  };

  return (
    <div className="page tests-page">
      <div className="tests-content">

        <div className="tests-header">
          <button className="back-btn" onClick={() => navigate('/profile')}>
            <BackIcon />
          </button>
          <h1 className="tests-title">Tanı & Tahlil</h1>
        </div>

        <div className="tabs">
          <button className={`tab ${tab === 'tahlil' ? 'active' : ''}`} onClick={() => setTab('tahlil')}>
            Tahliller ({MOCK_TESTS.length})
          </button>
          <button className={`tab ${tab === 'tani' ? 'active' : ''}`} onClick={() => setTab('tani')}>
            Tanılar ({MOCK_DIAGNOSES.length})
          </button>
        </div>

        {tab === 'tahlil' && (
          <div className="list">
            {MOCK_TESTS.map(test => (
              <div key={test.id} className="test-card">
                <button className="test-card-top" onClick={() => setExpanded(expanded === test.id ? null : test.id)}>
                  <div className="test-icon-wrap">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1A6FD4" strokeWidth="2" strokeLinecap="round">
                      <path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2v-4M9 21H5a2 2 0 01-2-2v-4m0 0h18"/>
                    </svg>
                  </div>
                  <div className="test-info">
                    <p className="test-type">{test.type}</p>
                    <p className="test-meta">{test.date} · {test.hospital}</p>
                  </div>
                  <div className={`test-badge ${test.status}`}>
                    {test.status === 'normal' ? 'Normal' : 'Dikkat'}
                  </div>
                </button>

                {expanded === test.id && test.results.length > 0 && (
                  <div className="test-results">
                    {test.results.map((r, i) => (
                      <div key={i} className="result-row">
                        <span className="result-name">{r.name}</span>
                        <span className="result-range">{r.range} {r.unit}</span>
                        <span className="result-value" style={{ color: getStatusColor(r.status) }}>
                          {r.value} {r.unit}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {tab === 'tani' && (
          <div className="list">
            {MOCK_DIAGNOSES.map(d => (
              <div key={d.id} className="diagnosis-card">
                <div className="diag-top">
                  <div className="diag-icon-wrap">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1A6FD4" strokeWidth="2" strokeLinecap="round">
                      <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
                    </svg>
                  </div>
                  <div className="diag-info">
                    <p className="diag-title">{d.title}</p>
                    <p className="diag-meta">{d.date} · {d.doctor}</p>
                  </div>
                </div>
                <p className="diag-note">{d.note}</p>
              </div>
            ))}
          </div>
        )}

      </div>
      <BottomNav />
    </div>
  );
}