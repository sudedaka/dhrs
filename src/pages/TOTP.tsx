import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { verifyTOTP } from '../services/authService';
import './TOTP.css';

export default function TOTP() {
  const navigate = useNavigate();
  const location = useLocation();
  const personalId = (location.state as any)?.personalId || '';
  const [code, setCode] = useState(['','','','','','']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => { inputs.current[0]?.focus(); }, []);

  const handleChange = (val: string, idx: number) => {
    const digit = val.replace(/\D/g,'').slice(-1);
    const next = [...code];
    next[idx] = digit;
    setCode(next);
    if (digit && idx < 5) inputs.current[idx + 1]?.focus();
    if (next.every(d => d) && idx === 5) handleVerify(next.join(''));
  };

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'Backspace' && !code[idx] && idx > 0) inputs.current[idx - 1]?.focus();
  };

  const handleVerify = async (finalCode?: string) => {
    const c = finalCode ?? code.join('');
    if (c.length < 6) { setError('6 haneli kodu eksiksiz giriniz.'); return; }
    setLoading(true);
    setError('');
    try {
      await verifyTOTP(personalId, c);
      navigate('/home');
    } catch {
      setError('Hatalı kod. Tekrar deneyin.');
      setCode(['','','','','','']);
      inputs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page totp-page">
      <button className="back-link" onClick={() => navigate(-1)}>← Geri</button>

      <div className="totp-inner">
        <div className="totp-icon">🔐</div>
        <h1 className="totp-title">İki Faktörlü Doğrulama</h1>
        <p className="totp-sub">Kimlik doğrulayıcı uygulamanızdaki<br />6 haneli kodu giriniz</p>

        {error && <div className="totp-error">{error}</div>}

        <div className="code-row">
          {code.map((digit, idx) => (
            <input
              key={idx}
              ref={r => { inputs.current[idx] = r; }}
              className={`code-box${digit ? ' filled' : ''}`}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={e => handleChange(e.target.value, idx)}
              onKeyDown={e => handleKeyDown(e, idx)}
            />
          ))}
        </div>

        <button className="btn-primary" onClick={() => handleVerify()} disabled={loading}>
          {loading ? <span className="spinner" /> : 'DOĞRULA'}
        </button>

        <button className="btn-ghost">SMS ile kod al</button>
      </div>
    </div>
  );
}