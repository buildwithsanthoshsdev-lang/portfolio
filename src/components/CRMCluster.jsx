import React, { useState, useEffect } from 'react';
import AIPetalsLogo from './AIPetalsLogo';
import './CRMCluster.css';

const promptMessages = {
  center: "Build custom CRM to scale operations",
  left: "Launch high-velocity campaigns",
  right: "Analyze rankings & authority"
};

const CRMCluster = () => {
  const [activePhone, setActivePhone] = useState('center'); // 'left' | 'center' | 'right'
  const [displayedText, setDisplayedText] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  const phoneOrder = ['left', 'center', 'right'];

  const handlePhoneClick = (phone) => {
    setActivePhone(phone);
  };

  const handleNextPhone = () => {
    setActivePhone((current) => {
      const idx = phoneOrder.indexOf(current);
      return phoneOrder[(idx + 1) % phoneOrder.length];
    });
  };

  // Typewriter effect triggered whenever activePhone changes
  useEffect(() => {
    const targetText = promptMessages[activePhone] || '';
    setDisplayedText('');
    setIsTypingComplete(false);

    let charIndex = 0;
    const typingSpeed = 30;

    const typingInterval = setInterval(() => {
      charIndex++;
      if (charIndex <= targetText.length) {
        setDisplayedText(targetText.slice(0, charIndex));
      } else {
        clearInterval(typingInterval);
        setIsTypingComplete(true);
      }
    }, typingSpeed);

    return () => clearInterval(typingInterval);
  }, [activePhone]);

  // Pause briefly after typing completes, then automatically cycle to the next screen
  useEffect(() => {
    if (!isTypingComplete) return;

    const advanceTimer = setTimeout(() => {
      handleNextPhone();
    }, 2800);

    return () => clearTimeout(advanceTimer);
  }, [isTypingComplete]);

  return (
    <div className="crm-cluster-wrapper" data-active={activePhone}>
      <div className="crm-cluster-container">

        {/* Left Phone: Marketing */}
        <div
          className={`crm-cluster-phone crm-phone-left ${activePhone === 'left' ? 'is-active' : ''}`}
          onClick={() => handlePhoneClick('left')}
          role="button"
          tabIndex={0}
          aria-label="View Marketing Screen"
        >
          <div className="crm-phone-screen bg-light-green">
            <div className="crm-phone-header">
              <span className="crm-phone-time">9:41</span>
              <div className="crm-phone-notch"></div>
              <div className="crm-phone-icons">
                <i className="fa-solid fa-signal"></i>
                <i className="fa-solid fa-wifi"></i>
                <i className="fa-solid fa-battery-full"></i>
              </div>
            </div>
            <div className="crm-phone-content side-content mkt-rich-content">
              <div className="mkt-badge-tag">
                <i className="fa-solid fa-bullhorn"></i> CAMPAIGNS
              </div>
              <h3>Marketing</h3>
              <p>Active Channels</p>

              <div className="mkt-metric-card">
                <div className="mkt-card-label">ROI Velocity</div>
                <div className="mkt-card-val">
                  +34.8% <span className="mkt-growth">ACTIVE</span>
                </div>
                <div className="mkt-bar-graph">
                  <div className="mkt-bar h-40"></div>
                  <div className="mkt-bar h-60"></div>
                  <div className="mkt-bar h-50"></div>
                  <div className="mkt-bar h-80"></div>
                  <div className="mkt-bar h-100 active-emerald"></div>
                </div>
              </div>

              <div className="mkt-mini-row">
                <span className="mini-lbl">Lead Pipeline</span>
                <span className="mini-val green-val">1,840 Leads</span>
              </div>
            </div>
          </div>
        </div>

        {/* Center Phone: CRM Core with crm.jpg preview */}
        <div
          className={`crm-cluster-phone crm-phone-center ${activePhone === 'center' ? 'is-active' : ''}`}
          onClick={() => handlePhoneClick('center')}
          role="button"
          tabIndex={0}
          aria-label="View CRM Screen"
        >
          <div className="crm-phone-screen bg-light-blue">
            <div className="crm-phone-header">
              <span className="crm-phone-time">9:41</span>
              <div className="crm-phone-notch"></div>
              <div className="crm-phone-icons">
                <i className="fa-solid fa-signal"></i>
                <i className="fa-solid fa-wifi"></i>
                <i className="fa-solid fa-battery-full"></i>
              </div>
            </div>
            <div className="crm-phone-content crm-center-minimal-content">
              <div className="crm-minimal-title">CRM</div>

              <div className="crm-img-wrapper">
                <img src="/crm.jpg" alt="CRM Solution" className="crm-phone-img" loading="lazy" decoding="async" />
              </div>

              <button className="crm-launch-btn exact-launch-btn">
                <span>LAUNCH CRM</span>
                <i className="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>

        {/* Right Phone: SEO */}
        <div
          className={`crm-cluster-phone crm-phone-right ${activePhone === 'right' ? 'is-active' : ''}`}
          onClick={() => handlePhoneClick('right')}
          role="button"
          tabIndex={0}
          aria-label="View SEO Screen"
        >
          <div className="crm-phone-screen bg-light-red">
            <div className="crm-phone-header">
              <span className="crm-phone-time">9:41</span>
              <div className="crm-phone-notch"></div>
              <div className="crm-phone-icons">
                <i className="fa-solid fa-signal"></i>
                <i className="fa-solid fa-wifi"></i>
                <i className="fa-solid fa-battery-full"></i>
              </div>
            </div>
            <div className="crm-phone-content side-content seo-rich-content">
              <div className="seo-badge-tag">
                <i className="fa-solid fa-chart-line"></i> RANK #1
              </div>
              <h3>SEO Core</h3>
              <p>Organic Performance</p>

              <div className="seo-metric-card">
                <div className="seo-card-label">Organic Traffic</div>
                <div className="seo-card-val">
                  98.4k <span className="seo-growth">+28.4%</span>
                </div>
                <div className="seo-bar-graph">
                  <div className="seo-bar h-35"></div>
                  <div className="seo-bar h-55"></div>
                  <div className="seo-bar h-45"></div>
                  <div className="seo-bar h-75"></div>
                  <div className="seo-bar h-95 active-red"></div>
                </div>
              </div>

              <div className="seo-mini-row">
                <span className="mini-lbl">Domain Score</span>
                <span className="mini-val red-val">DA 94/100</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Ultra-HD 3D Auto-typing Badge with AIPetalsLogo (Perfect Clean Alignment) */}
      <div className="crm-mobile-prompt-container">
        <div
          className="crm-prompt-pill"
          onClick={handleNextPhone}
          role="button"
          tabIndex={0}
          aria-label="Next preview screen"
        >
          <div className="crm-prompt-sparkle-badge" aria-hidden="true">
            <AIPetalsLogo size={22} />
          </div>
          <p className="crm-prompt-text">
            <span className="crm-prompt-letters">{displayedText}</span>
            <span className="crm-typing-cursor" aria-hidden="true"></span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default CRMCluster;
