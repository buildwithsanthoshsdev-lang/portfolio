import React from 'react';
import './GoogleOneTapPopover.css';

export default function GoogleOneTapPopover({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handleContinue = () => {
    window.open('https://build-1-9khr.onrender.com/signin', '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div
      className="google-onetap-popover"
      role="dialog"
      aria-label="Build Apps, n8n, Deploy & More"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="onetap-header-row">
        <div className="onetap-header-left">
          <div className="onetap-g-wrap">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" shapeRendering="geometricPrecision" aria-hidden="true">
              <path d="M2 4.5H5.6L9.3 19.5H5.7L2 4.5Z" fill="#4285F4" />
              <path d="M5.7 19.5L10.2 6.5H13.8L9.3 19.5H5.7Z" fill="#EA4335" />
              <path d="M10.2 6.5H13.8L18.3 19.5H14.7L10.2 6.5Z" fill="#FBBC05" />
              <path d="M14.7 19.5L18.4 4.5H22L18.3 19.5H14.7Z" fill="#34A853" />
              <path d="M5.7 19.5L7.5 14.3L9.3 19.5H5.7Z" fill="#1967D2" fillOpacity="0.32" />
              <path d="M10.2 6.5L12 11.7L13.8 6.5H10.2Z" fill="#C5221F" fillOpacity="0.28" />
              <path d="M14.7 19.5L16.5 14.3L18.3 19.5H14.7Z" fill="#E37400" fillOpacity="0.28" />
            </svg>
          </div>
          <div>
            <h4 className="onetap-title">Build</h4>
            <p className="onetap-subtitle">Build Apps, n8n Automation, Deploy &amp; More</p>
          </div>
        </div>
        <button type="button" className="onetap-close-btn" onClick={onClose} aria-label="Close">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      <div className="onetap-build-tags">
        <span className="onetap-build-tag">Build Apps</span>
        <span className="onetap-build-tag">n8n Workflows</span>
        <span className="onetap-build-tag">Deploy &amp; More</span>
      </div>

      <button
        type="button"
        className="onetap-blue-pill-btn"
        onClick={handleContinue}
      >
        <span>Continue</span>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      </button>
    </div>
  );
}
