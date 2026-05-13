import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginWithPassword } from '../services/authService';
import './Login.css';

export default function Login() {
  const navigate = useNavigate();
  const [personalId, setPersonalId] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!personalId || !password) { setError('Tüm alanları doldurunuz.'); return; }
    setLoading(true); setError('');
    try {
      await loginWithPassword(personalId, password);
      navigate('/totp', { state: { personalId } });
    } catch {
      setError('Kimlik bilgileri hatalı.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page login-page">
      <div className="login-inner">

        <div className="logo-block">
          <div className="logo-icon">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round">
              <path d="M12 2a10 10 0 100 20A10 10 0 0012 2z"/>
              <path d="M12 8v8M8 12h8"/>
            </svg>
          </div>
          <h1 className="logo-title">DHRS</h1>
          <p className="logo-sub">DAĞITIK HASTANE RANDEVU SİSTEMİ</p>
        </div>

        <form className="login-card" onSubmit={handleSubmit}>
          {error && <div className="error-box">{error}</div>}

          <div className="field">
            <label>T.C. KİMLİK NO</label>
            <div className="input-row">
              <svg className="input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
              <input
                type="text"
                placeholder="T.C. Kimlik Numaranızı Giriniz"
                value={personalId}
                onChange={e => setPersonalId(e.target.value.replace(/\D/g,'').slice(0,11))}
              />
            </div>
          </div>

          <div className="field">
            <label>ŞİFRE</label>
            <div className="input-row">
              <svg className="input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round">
                <rect x="3" y="11" width="18" height="11" rx="2"/>
                <path d="M7 11V7a5 5 0 0110 0v4"/>
              </svg>
              <input
                type={showPw ? 'text' : 'password'}
                placeholder="Şifreniz"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
              <button type="button" className="eye-btn" onClick={() => setShowPw(v => !v)}>
                {showPw ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/>
                    <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                )}
              </button>
            </div>
          </div>

          <button className="btn-primary" type="submit" disabled={loading}>
            {loading ? <span className="spinner" /> : 'GİRİŞ YAP'}
          </button>

          <button type="button" className="btn-ghost">Şifremi Unuttum</button>
        </form>

        <p className="footer-note">Güvenli bağlantı ile korunmaktadır</p>
      </div>
    </div>
  );
}