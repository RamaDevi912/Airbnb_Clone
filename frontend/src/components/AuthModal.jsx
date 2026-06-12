import React, { useState } from 'react';
import { X } from 'lucide-react';
import { loginUser } from '../services/api';
import './AuthModal.css';

const AuthModal = ({ onClose, onLoginSuccess }) => {
  const [step, setStep] = useState('input'); // 'input' or 'google-select'
  const [inputValue, setInputValue] = useState('');

  const mockGoogleAccounts = [
    {
      name: 'Rama Devi',
      email: 'ramadevi@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&h=80&q=80'
    },
    {
      name: 'John Doe',
      email: 'johndoe@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&h=80&q=80'
    },
    {
      name: 'Guest User',
      email: 'guest@airbnb-clone.com',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&h=80&q=80'
    }
  ];

  const handleContinue = async (e) => {
    e.preventDefault();
    if (!inputValue) {
      window.showToast('Please enter a valid phone number or email.');
      return;
    }
    try {
      const userPayload = {
        name: inputValue.split('@')[0] || 'User',
        email: inputValue.includes('@') ? inputValue : `${inputValue}@phone.com`,
        avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=80&h=80&q=80'
      };
      // Register or login in database
      const dbUser = await loginUser(userPayload);
      localStorage.setItem('airbnb_user', JSON.stringify(dbUser));
      onLoginSuccess(dbUser);
      onClose();
    } catch (err) {
      console.error('Login failed:', err);
      window.showToast('Login failed. Please check if your backend server is running.');
    }
  };

  const handleGoogleClick = () => {
    setStep('google-select');
  };

  const handleAccountSelect = async (account) => {
    try {
      const dbUser = await loginUser(account);
      localStorage.setItem('airbnb_user', JSON.stringify(dbUser));
      onLoginSuccess(dbUser);
      onClose();
    } catch (err) {
      console.error('Google login failed:', err);
      window.showToast('Google login failed. Please check if your backend server is running.');
    }
  };

  return (
    <div className="auth-modal-backdrop" onClick={onClose}>
      <div className="auth-modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Close button */}
        <button className="auth-modal-close-btn" onClick={onClose}>
          <X size={18} />
        </button>

        <div className="auth-modal-content">
          {/* Logo */}
          <div className="auth-logo-wrapper">
            <svg
              viewBox="0 0 32 32"
              xmlns="http://www.w3.org/2000/svg"
              className="auth-logo-svg"
            >
              <path d="M16 1c2.008 0 3.463.963 4.751 3.269l.533 1.025c1.954 3.83 6.114 12.54 7.1 14.836l.145.353c.667 1.591.91 2.472.91 3.397 0 4.347-3.264 7.72-7.716 7.72a7.655 7.655 0 0 1-5.328-2.217l-.396-.406-.396.406A7.655 7.655 0 0 1 10.304 31C5.852 31 2.588 27.627 2.588 23.28c0-.925.243-1.806.91-3.397l.145-.353c.987-2.297 5.147-11.006 7.1-14.836l.533-1.025C12.537 1.963 13.992 1 16 1zm0 2c-1.239 0-2.053.539-3.042 2.303l-.52 1.001C10.75 9.615 6.643 18.214 5.67 20.479l-.151.368c-.569 1.357-.731 2.02-.731 2.433 0 3.149 2.29 5.52 5.516 5.52a5.626 5.626 0 0 0 4.05-1.782l.374-.383.94-.962.94.962.374.383a5.626 5.626 0 0 0 4.05 1.782c3.226 0 5.516-2.371 5.516-5.52 0-.413-.162-1.076-.731-2.433l-.151-.368c-.973-2.265-5.08-10.864-6.769-14.175l-.52-1.001C18.053 3.539 17.24 3 16 3zm0 10a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
            </svg>
          </div>

          {step === 'input' ? (
            <>
              <h2 className="auth-modal-title">Log in or sign up</h2>
              
              <form onSubmit={handleContinue} className="auth-form">
                <div className="auth-input-wrapper">
                  <input
                    type="text"
                    className="auth-text-input"
                    placeholder="Phone number or email"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                  />
                </div>
                <button type="submit" className="auth-continue-btn">
                  Continue
                </button>
              </form>

              <div className="auth-divider-row">
                <div className="auth-divider-line"></div>
                <span className="auth-divider-text">or</span>
                <div className="auth-divider-line"></div>
              </div>

              {/* Social Buttons */}
              <div className="auth-social-buttons">
                {/* Google Button */}
                <button className="auth-social-btn" onClick={handleGoogleClick} title="Continue with Google">
                  <svg className="auth-social-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                  </svg>
                </button>

                {/* Apple Button */}
                <button className="auth-social-btn" onClick={() => window.showToast('Apple login option coming soon!')} title="Continue with Apple">
                  <svg className="auth-social-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.21.67-2.93 1.49-.62.69-1.16 1.84-1.01 2.96 1.1.09 2.23-.58 2.95-1.39" fill="#000000"/>
                  </svg>
                </button>
              </div>
            </>
          ) : (
            <>
              <h2 className="account-selector-title">Sign in with Google</h2>
              <p className="account-selector-subtitle">to continue to Airbnb</p>

              <div className="account-list">
                {mockGoogleAccounts.map((account, idx) => (
                  <button
                    key={idx}
                    className="account-item-btn"
                    onClick={() => handleAccountSelect(account)}
                  >
                    <div className="account-avatar">
                      <img src={account.avatar} alt={account.name} />
                    </div>
                    <div className="account-details">
                      <span className="account-name">{account.name}</span>
                      <span className="account-email">{account.email}</span>
                    </div>
                  </button>
                ))}
              </div>

              <span className="add-account-text" onClick={() => setStep('input')}>
                Use another email or phone
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
