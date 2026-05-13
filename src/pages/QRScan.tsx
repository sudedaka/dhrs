import React from 'react';
import BottomNav from '../components/BottomNav';
import './QRScan.css';

export default function QRScan() {
  return (
    <div className="page qr-page">
      <div className="qr-content">
        <h1 className="qr-title">QR Tara</h1>
        <p className="qr-sub">Doktorunuzun ekranındaki QR kodu kameranıza gösterin</p>

        <div className="camera-box">
          <div className="corner tl"/><div className="corner tr"/>
          <div className="corner bl"/><div className="corner br"/>
          <span className="camera-icon">📷</span>
          <p className="camera-hint">Kamera burada açılacak</p>
        </div>

        <div className="info-card">
          <p className="info-title">Nasıl çalışır?</p>
          <p className="info-step">1. Doktorunuz randevunuzu seçer ve QR kod oluşturur</p>
          <p className="info-step">2. Bu ekrandan QR kodu taratın</p>
          <p className="info-step">3. Verileriniz şifreli olarak aktarılır</p>
          <p className="info-step">4. İstediğiniz zaman erişimi kapatabilirsiniz</p>
        </div>

        <button className="scan-btn">Kamerayı Aç</button>
      </div>
      <BottomNav />
    </div>
  );
}