import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import '../styles/Certificate.css';
import '../styles/Home.css';

const certData = {
  'cloud': {
    title: 'Cloud Architecture',
    tag: 'Cloud Engineering',
    tagColor: '#0A66C2',
    iconClass: 'fa-solid fa-cloud',
    image: '/cloud certificate.png',
    desc: [
      'Engineered resilient multi-region cloud infrastructures.',
      'Integrated IaaS, PaaS, and SaaS in hybrid environments.',
      'Enforced strict IAM governance and zero-trust security.',
      'Optimized cloud costs and maximized compute efficiency.'
    ]
  },
  'marketing': {
    title: 'Digital Marketing',
    tag: 'Digital Strategy',
    tagColor: '#ff3b30',
    iconClass: 'fa-solid fa-bullseye',
    image: '/marketing certificate.png',
    desc: [
      'Spearheaded omnichannel digital acquisition campaigns.',
      'Executed high-impact A/B testing & conversion optimization.',
      'Architected high-ROI inbound content strategies.',
      'Evaluated KPIs to continuously scale marketing initiatives.'
    ]
  },
  'python': {
    title: 'Python Programming',
    tag: 'Software Dev',
    tagColor: '#FFD43B',
    iconClass: 'fa-brands fa-python',
    image: '/python certificate .jpeg',
    desc: [
      'Architected highly scalable RESTful API backends.',
      'Automated operational workflows with advanced scripting.',
      'Implemented complex data structures for logic resolution.',
      'Harnessed Python ecosystems for deep data analytics.'
    ]
  },
  'seo': {
    title: 'Search Engine Optimization',
    tag: 'Search Opt.',
    tagColor: '#34A853',
    iconClass: 'fa-solid fa-magnifying-glass-chart',
    image: '/seo certificaate .jpeg',
    desc: [
      'Executed technical and on-page SEO for organic visibility.',
      'Conducted granular keyword analysis for high-intent capture.',
      'Remediated site architecture for optimal crawlability.',
      'Pioneered authoritative data-driven link-building strategies.'
    ]
  },
  'web': {
    title: 'Advanced Web Design',
    tag: 'Frontend Arch.',
    tagColor: '#E34F26',
    iconClass: 'fa-solid fa-code',
    image: '/web design certificaate .png',
    desc: [
      'Engineered pixel-perfect, hyper-responsive front-ends.',
      'Leveraged CSS Grid and Flexbox for sophisticated layouts.',
      'Ensured strict cross-browser uniformity & WCAG compliance.',
      'Optimized rendering for lightning-fast web performance.'
    ]
  },
  'data': {
    title: 'Data Science & Analytics',
    tag: 'Data Analytics',
    tagColor: '#20B2AA',
    iconClass: 'fa-solid fa-database',
    image: '/data certificate.png',
    desc: [
      'Built predictive models and machine learning pipelines.',
      'Performed complex data mining and exploratory data analysis.',
      'Developed interactive dashboards for business intelligence.',
      'Translated massive datasets into actionable strategic insights.'
    ]
  },
  'security': {
    title: 'Cybersecurity Professional',
    tag: 'InfoSec',
    tagColor: '#8E44AD',
    iconClass: 'fa-solid fa-shield-halved',
    image: '/security certificate.png',
    desc: [
      'Conducted vulnerability assessments and penetration testing.',
      'Implemented robust encryption and secure access controls.',
      'Monitored networks for intrusion detection and response.',
      'Ensured compliance with industry data protection standards.'
    ]
  }
};

const tabKeys = Object.keys(certData);

export default function Certificate() {
  const [activeTabId, setActiveTabId] = useState('cloud');
  const [displayedTabId, setDisplayedTabId] = useState('cloud');
  const [isFading, setIsFading] = useState(false);
  const [currentTabIndex, setCurrentTabIndex] = useState(0);

  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [isContactDropdownOpen, setIsContactDropdownOpen] = useState(false);

  const navContainerRef = useRef(null);
  const tabRefs = useRef([]);
  const rotationIntervalRef = useRef(null);

  const startRotation = () => {
    rotationIntervalRef.current = setInterval(() => {
      setCurrentTabIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % tabKeys.length;
        const nextTabId = tabKeys[nextIndex];

        setActiveTabId(nextTabId);
        setIsFading(true);

        const tabEl = tabRefs.current[nextIndex];
        const containerEl = navContainerRef.current;
        if (tabEl && containerEl) {
          const scrollPos = tabEl.offsetLeft - (containerEl.clientWidth / 2) + (tabEl.clientWidth / 2);
          containerEl.scrollTo({
            left: scrollPos,
            behavior: 'smooth'
          });
        }

        setTimeout(() => {
          setDisplayedTabId(nextTabId);
          setIsFading(false);
        }, 300);

        return nextIndex;
      });
    }, 5000);
  };

  const handleTabClick = (id, index) => {
    if (rotationIntervalRef.current) {
      clearInterval(rotationIntervalRef.current);
    }

    setActiveTabId(id);
    setCurrentTabIndex(index);
    setIsFading(true);

    const tabEl = tabRefs.current[index];
    const containerEl = navContainerRef.current;
    if (tabEl && containerEl) {
      const scrollPos = tabEl.offsetLeft - (containerEl.clientWidth / 2) + (tabEl.clientWidth / 2);
      containerEl.scrollTo({
        left: scrollPos,
        behavior: 'smooth'
      });
    }

    setTimeout(() => {
      setDisplayedTabId(id);
      setIsFading(false);
    }, 300);

    startRotation();
  };

  useEffect(() => {
    startRotation();

    const handleWindowClick = () => {
      setIsContactDropdownOpen(false);
    };

    window.addEventListener('click', handleWindowClick);
    return () => {
      if (rotationIntervalRef.current) {
        clearInterval(rotationIntervalRef.current);
      }
      window.removeEventListener('click', handleWindowClick);
    };
  }, []);

  const activeData = certData[displayedTabId];

  return (
    <main className="projects-list">
      <header className="cp-banner-container">
        {/* Desktop View */}
        <div className="cp-main-content cp-desktop-hero">
          <div className="cp-title-section">
            <div className="cp-title-line">
              Professional
              <div className="cp-inline-avatars-pill">
                <div
                  style={{ width: '50px', height: '50px', borderRadius: '50%', border: '2.5px solid #1e293b', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2, position: 'relative' }}>
                  <i className="fa-solid fa-medal" style={{ color: '#FFD700', fontSize: '20px' }}></i>
                </div>
                <div
                  style={{ width: '50px', height: '50px', borderRadius: '50%', border: '2.5px solid #1e293b', background: '#2ed573', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1, marginLeft: '-16px', position: 'relative' }}>
                  <i className="fa-solid fa-certificate" style={{ color: '#fff', fontSize: '20px' }}></i>
                </div>
              </div>
              Credentials
            </div>
            <div className="cp-title-line cp-title-line-bottom">
              <div className="cp-inline-card">
                <div className="cp-inline-card-header">
                  <span className="cp-card-dot"></span> Master Level
                </div>
                <div className="cp-inline-card-body">
                  <span>Verified</span>
                  <span className="cp-card-today">Excellence</span>
                  <div className="cp-card-small-avatars">
                    <i className="fa-solid fa-check-double" style={{ fontSize: '11px' }}></i>
                  </div>
                </div>
              </div>
              <div className="cp-highlight-text">Premium Showcase</div>
            </div>
          </div>

          <div className="cp-bottom-logos">
            <i className="fa-solid fa-medal" style={{ color: '#FFD700' }}></i>
            <i className="fa-solid fa-certificate" style={{ color: '#4CAF50' }}></i>
            <i className="fa-solid fa-award" style={{ color: '#2196F3' }}></i>
            <i className="fa-solid fa-trophy" style={{ color: '#FF9800' }}></i>
          </div>
        </div>

        {/* Mobile View (Image 2 Showcase Format) */}
        <div className="cp-mobile-hero-card">
          <div className="cp-mobile-banner-header">
            <div className="cp-mobile-banner-text-wrap">
              <h1 className="cp-mobile-banner-main-title">A certified and verified profile</h1>
              <p className="cp-mobile-banner-sub-title">Essentials to showcase mastery and verified skills</p>
            </div>
            <div className="cp-mobile-header-illustration">
              <div className="cp-illus-glow"></div>
              <i className="fa-solid fa-award cp-illus-icon-main"></i>
              <i className="fa-solid fa-sparkles cp-illus-sparkle"></i>
            </div>
          </div>

          <div className="cp-mobile-cards-row">
            <div className="cp-mobile-squircle-item">
              <div className="cp-mobile-squircle-box box-gold">
                <i className="fa-solid fa-medal"></i>
              </div>
              <span className="cp-mobile-squircle-label">Mastery<br />Badges</span>
            </div>

            <div className="cp-mobile-squircle-item">
              <div className="cp-mobile-squircle-box box-green">
                <i className="fa-solid fa-certificate"></i>
              </div>
              <span className="cp-mobile-squircle-label">Verified<br />Skills</span>
            </div>

            <div className="cp-mobile-squircle-item">
              <div className="cp-mobile-squircle-box box-blue">
                <i className="fa-solid fa-award"></i>
              </div>
              <span className="cp-mobile-squircle-label">Industry<br />Awards</span>
            </div>

            <div className="cp-mobile-squircle-item">
              <div className="cp-mobile-squircle-box box-orange">
                <i className="fa-solid fa-trophy"></i>
              </div>
              <span className="cp-mobile-squircle-label">Top<br />Honors</span>
            </div>
          </div>
        </div>
      </header>

      {/* Interactive Certificate Showcase */}
      <section className="interactive-cert-section reveal active">
        {/* Left Column: Navigation */}
        <div className="cert-nav" id="certNav" ref={navContainerRef}>
          {tabKeys.map((key, index) => {
            const item = certData[key];
            const isActive = activeTabId === key;

            // Map keys to icons
            let iconClass = "fa-solid fa-certificate";
            let color = "#1a73e8";
            if (key === 'cloud') { iconClass = "fa-brands fa-aws"; color = "#FF9900"; }
            else if (key === 'marketing') { iconClass = "fa-brands fa-google"; color = "#4285F4"; }
            else if (key === 'python') { iconClass = "fa-brands fa-python"; color = "#3776AB"; }
            else if (key === 'seo') { iconClass = "fa-solid fa-chart-line"; color = "#34A853"; }
            else if (key === 'web') { iconClass = "fa-brands fa-html5"; color = "#E34F26"; }
            else if (key === 'data') { iconClass = "fa-solid fa-database"; color = "#20B2AA"; }
            else if (key === 'security') { iconClass = "fa-solid fa-shield-halved"; color = "#8E44AD"; }

            return (
              <button
                key={key}
                ref={el => tabRefs.current[index] = el}
                className={`cert-tab ${isActive ? 'active' : ''}`}
                onClick={() => handleTabClick(key, index)}
              >
                <i className={iconClass} style={{ color: color }}></i> {item.title.split(' ')[0]}
              </button>
            );
          })}
        </div>

        {/* Center Column: Image Mockup */}
        <div className="cert-mockup">
          <div className="phone-bg-prop" style={{ justifyContent: 'flex-start', paddingTop: '60px' }}>
            <div className="phone-logo certs-logo"
              style={{ fontSize: '22px', fontFamily: "'Outfit', sans-serif", fontWeight: 800, marginBottom: '24px', letterSpacing: '-0.5px', color: '#111' }}>
              <span style={{ color: '#0B5D50' }}>Cert</span>s.
            </div>
            <div className="phone-search-bar"
              style={{ marginBottom: '80px', boxShadow: '0 1px 6px rgba(32,33,36,.28)', border: 'none' }}>
              <span className="search-text" style={{ fontSize: '13px' }}>Portfolio</span>
              <i className="fa-solid fa-microphone" style={{ color: '#4285F4' }}></i>
            </div>
            <div className="phone-lines" style={{ opacity: 0.5, marginTop: '40px' }}>
              <div className="pline"></div>
              <div className="pline"></div>
              <div className="pline"></div>
              <div className="pline"></div>
            </div>
          </div>

          <div className={`floating-cert-card ${isFading ? '' : 'show'}`} id="mockupLabel"
            style={{ width: '320px', maxWidth: '360px', padding: '16px', borderRadius: '12px', left: '-10px', gap: '8px' }}>
            <div className="ad-header"
              style={{ fontSize: '11.5px', color: '#202124', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
              Ad <span style={{ fontWeight: 400, color: '#3c4043' }}>&bull; myportfolio.com</span>
            </div>
            <div className="cert-card-logo" style={{ gap: '12px', marginTop: '4px', width: '100%' }}>
              <div className="icon-box" id="mockupIconBox"
                style={{ width: '26px', height: '26px', fontSize: '11px', backgroundColor: activeData.tagColor }}>
                <i className={activeData.iconClass} id="mockupIcon"></i>
              </div>
              <span id="mockupText" className="mockup-text-bold"
                style={{ fontSize: '14.5px', fontWeight: 600, color: '#1a0dab' }}>{activeData.tag}</span>
              <i className="fa-solid fa-phone" style={{ color: '#1a0dab', marginLeft: 'auto', fontSize: '13px' }}></i>
            </div>
            <div className="cert-desc-preview"
              style={{ fontSize: '12px', color: '#4d5156', lineHeight: 1.45, marginTop: '4px' }}>
              {activeData.desc[0]}
            </div>
          </div>
        </div>

        {/* Right Column: Content */}
        <div className={`cert-details ${isFading ? 'fade' : ''}`} id="certDetails">
          <h2 className="cert-title-large" id="certTitle">{activeData.title}</h2>
          <div className="cert-desc-paragraph" id="certDesc">
            <ul className="cert-desc-list">
              {activeData.desc.map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>
          </div>
          <div className="cert-cta">
            <div className="contact-dropdown-wrapper" style={{ position: 'relative' }}>
              <button
                className="cert-phone btn-contact-toggle"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsContactDropdownOpen(!isContactDropdownOpen);
                }}
                style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '13.5px', color: '#1a73e8', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <i className="fa-solid fa-phone"></i> Contact Me
              </button>
              <div className={`contact-dropdown-menu ${isContactDropdownOpen ? 'show' : ''}`} id="contactDropdownMenu">
                <a href="https://wa.me/919751809288" target="_blank" rel="noopener noreferrer" className="contact-menu-item">
                  <i className="fa-brands fa-whatsapp" style={{ color: '#25D366' }}></i>
                  <div className="contact-menu-text">
                    <strong>Direct WhatsApp Call &amp; Chat</strong>
                    <span>Connect 24/7 Fast Response</span>
                  </div>
                </a>
                <a href="https://instagram.com/cheer_ful_guy" target="_blank" rel="noopener noreferrer" className="contact-menu-item">
                  <i className="fa-brands fa-instagram" style={{ color: '#E1306C' }}></i>
                  <div className="contact-menu-text">
                    <strong>Instagram</strong>
                    <span>@cheer_ful_guy</span>
                  </div>
                </a>
                <a href="https://www.youtube.com/@BuiltBywebnovas" target="_blank" rel="noopener noreferrer" className="contact-menu-item">
                  <i className="fa-brands fa-youtube" style={{ color: '#FF0000' }}></i>
                  <div className="contact-menu-text">
                    <strong>YouTube</strong>
                    <span>@BuiltBywebnovas</span>
                  </div>
                </a>
              </div>
            </div>
            <button className="btn-cert-secondary" onClick={() => setIsVerifyModalOpen(true)} style={{ cursor: 'pointer' }}>Verify</button>
            <button className="btn-cert-primary" onClick={() => setIsImageModalOpen(true)} style={{ cursor: 'pointer', border: 'none' }}>View Credential</button>
          </div>
        </div>
      </section>

      {/* Verification Modal */}
      {isVerifyModalOpen && typeof document !== 'undefined' && createPortal(
        <div className="cert-modal-overlay show" id="verifyModal" onClick={() => setIsVerifyModalOpen(false)}>
          <div className="cert-verify-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setIsVerifyModalOpen(false)}>&times;</button>
            <i className="fa-solid fa-shield-check" style={{ fontSize: '36.1px', color: '#34A853', marginBottom: '20px' }}></i>
            <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: '18px', color: '#202124', marginBottom: '10px' }}>Verified Credential</h3>
            <p style={{ color: '#5f6368', fontSize: '13px' }}>This certificate has been officially verified and authenticated by the issuer.</p>
          </div>
        </div>,
        document.body
      )}

      {/* Image Modal */}
      {isImageModalOpen && typeof document !== 'undefined' && createPortal(
        <div className="cert-modal-overlay show" id="imageModal" onClick={() => setIsImageModalOpen(false)}>
          <div className="cert-image-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setIsImageModalOpen(false)}>&times;</button>
            <img id="fullCertImage" src={activeData.image} alt="Certificate Full View" loading="lazy" decoding="async" onError={(e) => { e.target.src = '/logo.jpg'; }} />
          </div>
        </div>,
        document.body
      )}
    </main>
  );
}
