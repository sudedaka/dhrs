import React, { useState } from 'react';
import BottomNav from '../components/BottomNav';
import './Appointments.css';

const MOCK = [
  { id:'1', doctor:'Dr. Osman Doluca', dept:'İç Hastalıkları', hospital:'İzmir ÜE Hastanesi', date:'15 Mayıs', time:'10:30', status:'BOOKED' },
  { id:'2', doctor:'Dr. Ayşe Yılmaz',  dept:'Kardiyoloji',     hospital:'Ege Üni. Hastanesi', date:'20 Mayıs', time:'14:00', status:'BOOKED' },
  { id:'3', doctor:'Dr. Mehmet Kaya',  dept:'Ortopedi',        hospital:'İzmir ÜE Hastanesi', date:'10 Nisan', time:'09:00', status:'COMPLETED' },
];

const STATUS: any = {
  BOOKED:    { label: 'Bekliyor',    color: '#1A6FD4' },
  COMPLETED: { label: 'Tamamlandı', color: '#00C9A7' },
  CANCELLED: { label: 'İptal',      color: '#E84545' },
};

export default function Appointments() {
  const [tab, setTab] = useState<'upcoming'|'past'>('upcoming');
  const list = MOCK.filter(a => tab === 'upcoming' ? a.status === 'BOOKED' : a.status !== 'BOOKED');

  return (
    <div className="page appt-page">
      <div className="appt-content">
        <div className="appt-header">
          <h1>Randevularım</h1>
          <button className="add-btn">+ Yeni</button>
        </div>

        <div className="tabs">
          <button className={`tab ${tab==='upcoming'?'active':''}`} onClick={()=>setTab('upcoming')}>
            Yaklaşan ({MOCK.filter(a=>a.status==='BOOKED').length})
          </button>
          <button className={`tab ${tab==='past'?'active':''}`} onClick={()=>setTab('past')}>
            Geçmiş ({MOCK.filter(a=>a.status!=='BOOKED').length})
          </button>
        </div>

        <div className="appt-list">
          {list.map(item => {
            const s = STATUS[item.status];
            return (
              <div key={item.id} className="appt-item">
                <div className="item-bar" style={{background: s.color}} />
                <div className="item-info">
                  <p className="item-doctor">{item.doctor}</p>
                  <p className="item-dept">{item.dept}</p>
                  <p className="item-hospital">{item.hospital}</p>
                </div>
                <div className="item-right">
                  <p className="item-time">{item.time}</p>
                  <p className="item-date">{item.date}</p>
                  <span className="item-badge" style={{background: s.color+'20', color: s.color}}>
                    {s.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}