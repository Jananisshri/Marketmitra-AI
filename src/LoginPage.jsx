import React, { useState, useEffect, useRef } from 'react';

export default function LoginPage({ onLoginSuccess }) {
  const [activeTab, setActiveTab] = useState('email');
  const [state, setState] = useState('input');
  const [emailValue, setEmailValue] = useState('');
  const [phoneValue, setPhoneValue] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [isVerifying, setIsVerifying] = useState(false);
  const otpRefs = useRef([]);

  useEffect(() => {
    if (state === 'otp' && timer > 0) {
      const interval = setInterval(() => setTimer(t => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [state, timer]);

  const handleSendOTP = () => {
    setState('otp');
    setTimer(30);
  };

  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOTP = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      onLoginSuccess?.();
    }, 800);
  };

  const handleChangeNumber = () => {
    setState('input');
    setOtp(['', '', '', '', '', '']);
    setTimer(30);
  };

  const handleResendOTP = () => {
    setTimer(30);
    setOtp(['', '', '', '', '', '']);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
        
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'DM Sans', sans-serif; }
        
        .login-container { display: flex; height: 100vh; width: 100vw; overflow: hidden; }
        
        .left-column {
          width: 50%;
          background: linear-gradient(145deg, #FF6B00 0%, #FF8C38 40%, #1B5E20 100%);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 60px 48px;
          position: relative;
          overflow: hidden;
          animation: slideInLeft 0.5s ease;
        }
        
        @keyframes slideInLeft {
          from { transform: translateX(-40px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        
        .left-column::before {
          content: '';
          position: absolute;
          width: 400px;
          height: 400px;
          background: rgba(255,255,255,0.07);
          border-radius: 50%;
          top: -100px;
          left: -100px;
        }
        
        .left-column::after {
          content: '';
          position: absolute;
          width: 300px;
          height: 300px;
          background: rgba(255,255,255,0.06);
          border-radius: 50%;
          bottom: -80px;
          right: -80px;
        }
        
        .circle-decoration {
          position: absolute;
          width: 200px;
          height: 200px;
          background: rgba(255,255,255,0.05);
          border-radius: 50%;
          top: 40%;
          left: 60%;
        }
        
        .grid-overlay {
          position: absolute;
          inset: 0;
          background-image: 
            repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(255,255,255,0.03) 40px, rgba(255,255,255,0.03) 41px),
            repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(255,255,255,0.03) 40px, rgba(255,255,255,0.03) 41px);
        }
        
        .left-content { z-index: 1; position: relative; max-width: 480px; }
        
        .logo-circle {
          width: 72px;
          height: 72px;
          background: rgba(255,255,255,0.2);
          border: 2px solid rgba(255,255,255,0.4);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 32px;
          font-family: 'Baloo 2', cursive;
          font-size: 28px;
          font-weight: 800;
          color: white;
        }
        
        .tagline-1 {
          font-family: 'Baloo 2', cursive;
          font-size: 42px;
          font-weight: 800;
          color: white;
          line-height: 1.1;
          margin: 0;
        }
        
        .tagline-2 {
          font-family: 'Baloo 2', cursive;
          font-size: 42px;
          font-weight: 800;
          color: rgba(255,255,255,0.9);
          line-height: 1.1;
          margin: 0 0 16px 0;
        }
        
        .subtitle {
          font-size: 16px;
          color: rgba(255,255,255,0.8);
          font-weight: 400;
          margin-bottom: 48px;
          max-width: 320px;
          line-height: 1.6;
        }
        
        .lang-label {
          font-size: 12px;
          color: rgba(255,255,255,0.6);
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 12px;
        }
        
        .lang-badges {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 48px;
        }
        
        .lang-badge {
          background: rgba(255,255,255,0.15);
          border: 1px solid rgba(255,255,255,0.3);
          border-radius: 20px;
          padding: 6px 14px;
          color: white;
          font-size: 13px;
          font-weight: 500;
          animation: fadeInStagger 0.5s ease backwards;
        }
        
        .lang-badge:nth-child(1) { animation-delay: 0.1s; }
        .lang-badge:nth-child(2) { animation-delay: 0.2s; }
        .lang-badge:nth-child(3) { animation-delay: 0.3s; }
        .lang-badge:nth-child(4) { animation-delay: 0.4s; }
        .lang-badge:nth-child(5) { animation-delay: 0.5s; }
        .lang-badge:nth-child(6) { animation-delay: 0.6s; }
        
        @keyframes fadeInStagger {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .feature-pills {
          display: flex;
          gap: 12px;
          margin-top: 48px;
        }
        
        .feature-pill {
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 12px;
          padding: 12px 16px;
          color: white;
          text-align: center;
          flex: 1;
        }
        
        .feature-icon { font-size: 20px; margin-bottom: 4px; }
        .feature-text { font-size: 12px; }
        
        .right-column {
          width: 50%;
          background: #FFF8F0;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 48px 40px;
          overflow-y: auto;
        }
        
        .login-card {
          background: white;
          border-radius: 24px;
          padding: 40px 36px;
          width: 100%;
          max-width: 420px;
          box-shadow: 0 4px 40px rgba(0,0,0,0.08);
          animation: slideUp 0.5s ease 0.2s backwards;
        }
        
        @keyframes slideUp {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        
        .card-title {
          font-family: 'Baloo 2', cursive;
          font-size: 28px;
          font-weight: 700;
          color: #1A1A1A;
          margin-bottom: 6px;
        }
        
        .card-subtitle {
          font-size: 14px;
          color: #888888;
          margin-bottom: 32px;
        }
        
        .tab-container {
          background: #F5F5F5;
          border-radius: 12px;
          padding: 4px;
          display: flex;
          margin-bottom: 28px;
        }
        
        .tab-button {
          flex: 1;
          padding: 10px;
          border-radius: 10px;
          border: none;
          cursor: pointer;
          font-size: 14px;
          font-weight: 500;
          font-family: 'DM Sans', sans-serif;
          transition: all 0.2s ease;
        }
        
        .tab-button.active {
          background: white;
          color: #FF6B00;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
        
        .tab-button.inactive {
          background: transparent;
          color: #888888;
        }
        
        .input-section {
          transition: opacity 0.2s ease;
        }
        
        .input-label {
          font-size: 13px;
          font-weight: 600;
          color: #555555;
          margin-bottom: 8px;
          display: block;
        }
        
        .input-field {
          width: 100%;
          padding: 14px 16px;
          border: 2px solid #E8E8E8;
          border-radius: 12px;
          font-size: 15px;
          font-family: 'DM Sans', sans-serif;
          outline: none;
          transition: border-color 0.2s;
        }
        
        .input-field:focus {
          border-color: #FF6B00;
        }
        
        .phone-wrapper {
          display: flex;
        }
        
        .phone-prefix {
          padding: 14px 12px;
          background: #F5F5F5;
          border: 2px solid #E8E8E8;
          border-right: none;
          border-radius: 12px 0 0 12px;
          font-size: 15px;
          font-weight: 600;
          color: #555;
        }
        
        .phone-input {
          flex: 1;
          padding: 14px 16px;
          border: 2px solid #E8E8E8;
          border-left: none;
          border-radius: 0 12px 12px 0;
          font-size: 15px;
          font-family: 'DM Sans', sans-serif;
          outline: none;
        }
        
        .phone-input:focus {
          border-color: #E8E8E8;
        }
        
        .phone-wrapper:focus-within .phone-prefix {
          border-color: #FF6B00;
        }
        
        .phone-wrapper:focus-within .phone-input {
          border-color: #FF6B00;
        }
        
        .send-otp-btn {
          width: 100%;
          margin-top: 20px;
          padding: 16px;
          background: linear-gradient(135deg, #FF6B00, #FF8C38);
          color: white;
          border: none;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          font-family: 'Baloo 2', cursive;
          cursor: pointer;
          letter-spacing: 0.3px;
          box-shadow: 0 4px 20px rgba(255,107,0,0.35);
          transition: transform 0.15s, box-shadow 0.15s;
        }
        
        .send-otp-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 24px rgba(255,107,0,0.4);
        }
        
        .success-banner {
          background: #E8F5E9;
          border: 1px solid #A5D6A7;
          border-radius: 8px;
          padding: 10px 14px;
          color: #2E7D32;
          font-size: 13px;
          margin-bottom: 20px;
          animation: slideDown 0.3s ease;
        }
        
        @keyframes slideDown {
          from { transform: translateY(-10px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        
        .otp-boxes {
          display: flex;
          gap: 10px;
          justify-content: space-between;
        }
        
        .otp-box {
          width: 48px;
          height: 56px;
          border: 2px solid #E8E8E8;
          border-radius: 10px;
          text-align: center;
          font-size: 22px;
          font-weight: 700;
          font-family: 'Baloo 2', cursive;
          color: #FF6B00;
          outline: none;
          transition: all 0.2s;
        }
        
        .otp-box:focus {
          border-color: #FF6B00;
          background: #FFF3E8;
          transform: scale(1.05);
        }
        
        .otp-footer {
          margin-top: 12px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .timer-text {
          font-size: 13px;
          color: #888;
        }
        
        .resend-btn {
          font-size: 13px;
          color: #FF6B00;
          font-weight: 600;
          cursor: pointer;
          background: none;
          border: none;
          text-decoration: none;
        }
        
        .resend-btn:hover {
          text-decoration: underline;
        }
        
        .change-btn {
          font-size: 13px;
          color: #FF6B00;
          cursor: pointer;
          background: none;
          border: none;
        }
        
        .verify-btn {
          width: 100%;
          margin-top: 20px;
          padding: 16px;
          background: linear-gradient(135deg, #FF6B00, #FF8C38);
          color: white;
          border: none;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          font-family: 'Baloo 2', cursive;
          cursor: pointer;
          letter-spacing: 0.3px;
          box-shadow: 0 4px 20px rgba(255,107,0,0.35);
          transition: transform 0.15s, box-shadow 0.15s;
        }
        
        .verify-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 24px rgba(255,107,0,0.4);
        }
        
        .verify-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
        
        .spinner {
          display: inline-block;
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.6s linear infinite;
          margin-right: 8px;
        }
        
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        
        .divider-container {
          margin-top: 24px;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .divider-line {
          flex: 1;
          height: 1px;
          background: #E8E8E8;
        }
        
        .divider-text {
          font-size: 13px;
          color: #BBBBBB;
        }
        
        .footer-text {
          font-size: 13px;
          color: #888;
          text-align: center;
          margin-top: 12px;
        }
        
        .terms-text {
          margin-top: 16px;
          font-size: 11px;
          color: #BBBBBB;
          text-align: center;
        }
        
        .terms-link {
          color: #FF6B00;
          text-decoration: none;
        }
        
        .mobile-header {
          display: none;
        }
        
        @media (max-width: 768px) {
          .left-column { display: none; }
          .right-column { width: 100%; }
          .login-card { padding: 28px 20px; }
          
          .mobile-header {
            display: flex;
            flex-direction: column;
            align-items: center;
            margin-bottom: 32px;
          }
          
          .mobile-logo {
            width: 48px;
            height: 48px;
            background: #FF6B00;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: 'Baloo 2', cursive;
            font-size: 20px;
            font-weight: 800;
            color: white;
            margin-bottom: 12px;
          }
          
          .mobile-brand {
            font-family: 'Baloo 2', cursive;
            font-size: 22px;
            font-weight: 700;
            color: #FF6B00;
            margin-bottom: 4px;
          }
          
          .mobile-tagline {
            font-size: 13px;
            color: #888;
            text-align: center;
          }
        }
      `}</style>

      <div className="login-container">
        <div className="left-column">
          <div className="circle-decoration"></div>
          <div className="grid-overlay"></div>
          <div className="left-content">
            <div className="logo-circle">MM</div>
            <h1 className="tagline-1">Apna Business,</h1>
            <h1 className="tagline-2">AI ki Taakat</h1>
            <p className="subtitle">Create stunning marketing posters in seconds</p>

            <div className="lang-label">Supported in 6 languages</div>
            <div className="lang-badges">
              <div className="lang-badge">🇬🇧 English</div>
              <div className="lang-badge">🇮🇳 हिंदी</div>
              <div className="lang-badge">🇮🇳 தமிழ்</div>
              <div className="lang-badge">🇮🇳 తెలుగు</div>
              <div className="lang-badge">🇮🇳 ಕನ್ನಡ</div>
              <div className="lang-badge">🇮🇳 മലയാളം</div>
            </div>

            <div className="feature-pills">
              <div className="feature-pill">
                <div className="feature-icon">✨</div>
                <div className="feature-text">AI Powered</div>
              </div>
              <div className="feature-pill">
                <div className="feature-icon">⚡</div>
                <div className="feature-text">30 Seconds</div>
              </div>
              <div className="feature-pill">
                <div className="feature-icon">📱</div>
                <div className="feature-text">Easy Share</div>
              </div>
            </div>
          </div>
        </div>

        <div className="right-column">
          <div className="login-card">
            <div className="mobile-header">
              <div className="mobile-logo">MM</div>
              <div className="mobile-brand">MarketMitra AI</div>
              <div className="mobile-tagline">Apna Business, AI ki Taakat</div>
            </div>

            <h2 className="card-title">Welcome Back! 👋</h2>
            <p className="card-subtitle">Login or create your account</p>

            <div className="tab-container">
              <button
                className={`tab-button ${activeTab === 'email' ? 'active' : 'inactive'}`}
                onClick={() => { setActiveTab('email'); setState('input'); }}
              >
                📧 Email
              </button>
              <button
                className={`tab-button ${activeTab === 'phone' ? 'active' : 'inactive'}`}
                onClick={() => { setActiveTab('phone'); setState('input'); }}
              >
                📱 Phone
              </button>
            </div>

            <div className="input-section">
              {state === 'input' ? (
                <>
                  {activeTab === 'email' ? (
                    <>
                      <label className="input-label">Email Address</label>
                      <input
                        type="email"
                        className="input-field"
                        placeholder="rahul@example.com"
                        value={emailValue}
                        onChange={(e) => setEmailValue(e.target.value)}
                      />
                    </>
                  ) : (
                    <>
                      <label className="input-label">Phone Number</label>
                      <div className="phone-wrapper">
                        <div className="phone-prefix">+91 🇮🇳</div>
                        <input
                          type="tel"
                          className="phone-input"
                          placeholder=""
                          maxLength="10"
                          value={phoneValue}
                          onChange={(e) => setPhoneValue(e.target.value.replace(/\D/g, ''))}
                        />
                      </div>
                    </>
                  )}
                  <button className="send-otp-btn" onClick={handleSendOTP}>
                    Send OTP →
                  </button>
                </>
              ) : (
                <>
                  <div className="success-banner">
                    ✅ OTP sent to {activeTab === 'email' ? emailValue || 'rahul@example.com' : `+91 ${phoneValue || ''}`}
                  </div>

                  <label className="input-label">Enter 6-digit OTP</label>
                  <div className="otp-boxes">
                    {otp.map((digit, index) => (
                      <input
                        key={index}
                        ref={(el) => (otpRefs.current[index] = el)}
                        type="text"
                        className="otp-box"
                        maxLength="1"
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(index, e)}
                      />
                    ))}
                  </div>

                  <div className="otp-footer">
                    <div>
                      {timer > 0 ? (
                        <span className="timer-text">Resend in 0:{timer.toString().padStart(2, '0')}</span>
                      ) : (
                        <button className="resend-btn" onClick={handleResendOTP}>Resend OTP</button>
                      )}
                    </div>
                    <button className="change-btn" onClick={handleChangeNumber}>
                      Wrong number? Change
                    </button>
                  </div>

                  <button
                    className="verify-btn"
                    onClick={handleVerifyOTP}
                    disabled={isVerifying || otp.some(d => !d)}
                  >
                    {isVerifying ? (
                      <>
                        <span className="spinner"></span>
                        Verifying...
                      </>
                    ) : (
                      'Verify & Continue ✓'
                    )}
                  </button>
                </>
              )}
            </div>

            <div className="divider-container">
              <div className="divider-line"></div>
              <span className="divider-text">or</span>
              <div className="divider-line"></div>
            </div>

            <p className="footer-text">
              New user? We'll create your account automatically.
            </p>

            <p className="terms-text">
              By continuing, you agree to MarketMitra's{' '}
              <a href="#" className="terms-link">Terms of Service</a>
              {' '}and{' '}
              <a href="#" className="terms-link">Privacy Policy</a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
