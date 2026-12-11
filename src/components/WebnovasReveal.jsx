import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './WebnovasReveal.css';

const tabData = [
  {
    id: 'clients',
    label: 'Live Client Work',
    query: 'my holiday tours • electraafix.in',
    videoTitle: 'Production Systems & Live Client Apps',
    sponsorTag: 'Production Build • Santhosh S.',
    videoSrc: '/vedio.mopile.mp4',
    leftBgImage: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1000&q=80',
    results: [
      {
        id: 'lc1',
        siteName: 'My Holiday Tours',
        url: 'myholidaytours.in',
        title: 'My Holiday Tours: Bespoke Global Travel Platform',
        desc: 'Engineered high-performance booking engine, interactive itineraries, and global payment integrations.',
        img: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=400&q=80',
        faviconImg: 'https://www.google.com/s2/favicons?domain=myholidaytours.in&sz=64',
        favicon: 'fa-solid fa-plane-departure',
        faviconColor: '#0284c7',
        link: 'https://www.myholidaytours.in/'
      },
      {
        id: 'lc2',
        siteName: 'Electraafix',
        url: 'electraafix.in',
        title: 'Electraafix: Full-Stack Service & Engineering Platform',
        desc: 'Architected real-time service booking system with dynamic dispatching and customer CRM analytics.',
        img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=400&q=80',
        faviconImg: 'https://www.google.com/s2/favicons?domain=electraafix.in&sz=64',
        favicon: 'fa-solid fa-bolt',
        faviconColor: '#eab308',
        link: 'https://electraafix.in/'
      }
    ]
  },
  {
    id: 'ecommerce',
    label: 'E-Commerce',
    query: 'luxury storefront • growth funnel v4',
    videoTitle: 'High-Scale E-Commerce Systems',
    sponsorTag: 'Production Build • Santhosh S.',
    videoSrc: '/vedio.mopile.mp4',
    leftBgImage: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1000&q=80',
    results: [
      {
        id: 'e1',
        siteName: 'Luxury Storefront',
        url: 'webnovas.com/ecommerce',
        title: 'Luxury Storefront: 50+ Global Brands E-Commerce',
        desc: 'Constructed ultra-responsive storefront with WebGL asset previews and conversion checkout acceleration.',
        img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=400&q=80',
        faviconImg: 'https://www.google.com/s2/favicons?domain=webnovas.com&sz=64',
        favicon: 'fa-solid fa-bag-shopping',
        faviconColor: '#ec4899',
        link: '/project'
      },
      {
        id: 'e2',
        siteName: 'Growth Funnel v4',
        url: 'webnovas.com/growth',
        title: 'Growth Funnel v4: +148% ROI Acceleration Engine',
        desc: 'Optimized conversion funnel engineering driving scalable revenue, dynamic routing, and analytics.',
        img: 'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=400&q=80',
        faviconImg: 'https://www.google.com/s2/favicons?domain=webnovas.com&sz=64',
        favicon: 'fa-solid fa-chart-line',
        faviconColor: '#10b981',
        link: '/project'
      }
    ]
  },
  {
    id: 'crm',
    label: 'Enterprise CRM',
    query: 'website crm ai build • CRM Engine',
    videoTitle: 'Enterprise CRM Engine & Scale',
    sponsorTag: 'Production Build • Santhosh S.',
    videoSrc: '/crm vedio .mp4',
    leftBgImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
    results: [
      {
        id: 'c1',
        siteName: 'CRM Revenue Engine',
        url: 'webnovas.com/crm',
        title: 'CRM Revenue Engine: $10M+ Revenue Scaled Platform',
        desc: 'Architected high-availability multi-tenant CRM engine with automated pipeline analytics and client tracking.',
        img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=400&q=80',
        faviconImg: 'https://www.google.com/s2/favicons?domain=webnovas.com&sz=64',
        favicon: 'fa-solid fa-database',
        faviconColor: '#2563eb',
        link: '/project'
      },
      {
        id: 'c2',
        siteName: 'Executive Analytics',
        url: 'webnovas.com/analytics',
        title: 'Executive Analytics: SOC2 Compliant • SLA 99.9%',
        desc: 'Real-time executive dashboard infrastructure featuring encrypted data pipelines and zero-downtime SLA.',
        img: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=400&q=80',
        faviconImg: 'https://www.google.com/s2/favicons?domain=webnovas.com&sz=64',
        favicon: 'fa-solid fa-shield-halved',
        faviconColor: '#8b5cf6',
        link: '/project'
      }
    ]
  },
  {
    id: 'ai',
    label: 'AI & Systems',
    query: 'website crm ai build • AI Systems',
    videoTitle: 'Autonomous AI Neural Systems',
    sponsorTag: 'Production Build • Santhosh S.',
    videoSrc: '/ai.mp4',
    leftBgImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80',
    results: [
      {
        id: 'a1',
        siteName: 'AI Neural Core',
        url: 'webnovas.com/ai-core',
        title: 'AI Neural Core: 99.9% Autonomous Intelligence System',
        desc: 'Integrated LLM agent pipelines, intelligent contextual awareness, and automated decision-making engines.',
        img: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=400&q=80',
        faviconImg: 'https://www.google.com/s2/favicons?domain=webnovas.com&sz=64',
        favicon: 'fa-solid fa-brain',
        faviconColor: '#10b981',
        link: '/project'
      },
      {
        id: 'a2',
        siteName: 'Smart Automation',
        url: 'webnovas.com/automation',
        title: 'Smart Automation: 10x Speed & Architectural Scale',
        desc: 'Enterprise workflow automation engine optimizing cloud infrastructure performance and processing throughput.',
        img: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=400&q=80',
        faviconImg: 'https://www.google.com/s2/favicons?domain=webnovas.com&sz=64',
        favicon: 'fa-solid fa-bolt',
        faviconColor: '#f59e0b',
        link: '/project'
      }
    ]
  }
];

const WebnovasReveal = () => {
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  const activeTab = tabData[activeTabIndex];

  return (
    <div className="yt-showcase-wrapper">
      {/* Dual Card Layout Container */}
      <div className="yt-showcase-container">

        {/* Left Background Image / Frame */}
        <div className="yt-left-card">
          <img
            src={activeTab.leftBgImage}
            alt="Showcase Background"
            className="yt-left-img"
          />
          <div className="yt-left-overlay"></div>
        </div>

        {/* Right Ultra-Professional High-Trust Mobile Card Shell */}
        <div className="yt-right-card google-chrome-mobile-shell">

          {/* Top Mobile Status Bar */}
          <div className="mobile-phone-status-bar">
            <span className="mobile-time">9:41</span>
            <div className="mobile-notch"></div>
            <div className="mobile-status-icons">
              <i className="fa-solid fa-signal"></i>
              <i className="fa-solid fa-wifi"></i>
              <i className="fa-solid fa-battery-full"></i>
            </div>
          </div>

          {/* Top Bar: Google Chrome / Search Bar */}
          <div className="google-chrome-bar">
            {/* Google Multicolor Logo */}
            <div className="google-g-logo" title="Google Search">
              <svg width="16" height="16" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
            </div>

            {/* Input Search Display */}
            <div className="google-search-input-wrap">
              <span className="google-search-text">{activeTab.query}</span>
            </div>

            {/* Voice & Lens Icons */}
            <div className="google-tools-group">
              <i className="fa-solid fa-microphone google-mic-icon" title="Voice Search"></i>
              <i className="fa-solid fa-camera google-lens-icon" title="Google Lens"></i>
            </div>
          </div>

          {/* Santhosh Creator Channel Header Row */}
          <div className="yt-channel-header">
            <div className="yt-channel-avatar-wrap">
              <img
                src="./about.png"
                alt=""
                onError={(e) => { e.target.src = '/logo.png'; }}
                className="yt-channel-avatar-img"
              />
              <div className="yt-avatar-glow-ring"></div>
            </div>
            <div className="yt-channel-info">
              <div className="yt-name-row">
                <h3 className="yt-channel-name">Santhosh S.</h3>
                <i className="fa-solid fa-circle-check yt-verified-icon" title="Verified Senior Systems Architect"></i>
              </div>
              <p className="yt-channel-handle">@SanthoshWebnovas • Senior Systems Architect</p>
              <p className="yt-channel-tagline">
                Architecting Enterprise Web, CRM & AI • <span className="yt-more-link">Verified Proof</span>
              </p>
            </div>
          </div>

          {/* Interactive Category Pills */}
          <div className="yt-channel-pills-row">
            {tabData.map((tab, idx) => (
              <button
                key={tab.id}
                onMouseEnter={() => setActiveTabIndex(idx)}
                onClick={() => setActiveTabIndex(idx)}
                className={`yt-channel-btn ${activeTabIndex === idx ? 'active' : ''}`}
              >
                {tab.label}
              </button>
            ))}
            <a href="mailto:buildwithsanthosh.s.dev@gmail.com" className="yt-channel-btn highlight">
              Hire Architect
            </a>
          </div>

          {/* Ultra HD 4K Video Preview Frame */}
          <div className="yt-video-box ultra-hd-box">
            <video
              key={activeTab.id}
              autoPlay
              loop
              muted
              playsInline
              className="yt-video-player ultra-hd-player"
            >
              <source src={activeTab.videoSrc || '/vedio.mopile.mp4'} type="video/mp4" />
            </video>

            {/* Top Left: 4K Ultra HD Tag */}
            <div className="yt-4k-tag-badge">
              <span className="yt-4k-pill">4K</span>
              <span className="yt-uhd-label">ULTRA HD</span>
            </div>

            {/* Bottom Right: Verified Build Shield Badge */}
            <div className="yt-hd-badge">
              <i className="fa-solid fa-shield-halved" style={{ color: '#10b981', marginRight: '3px' }}></i>
              <span>Verified Build</span>
            </div>

            {/* HD Video Progress Line */}
            <div className="yt-video-progress-bar">
              <div className="yt-video-progress-fill"></div>
            </div>
          </div>

          {/* Video Info Row */}
          <div className="yt-info-row">
            <div className="yt-info-text">
              <h4 className="yt-video-title">{activeTab.videoTitle}</h4>
              <p className="yt-sponsor-tag">{activeTab.sponsorTag}</p>
            </div>
            <a href="mailto:buildwithsanthosh.s.dev@gmail.com" className="yt-subscribe-btn">
              Explore
            </a>
          </div>

          {/* Google Search Organic Results Header */}
          <div className="yt-sponsored-header">
            <span className="yt-sponsored-title">Google Search Production Results</span>
            <i className="fa-solid fa-ellipsis-vertical yt-dots-icon"></i>
          </div>

          {/* Google Search Organic Results List Layout */}
          <div className="google-results-list">
            {activeTab.results.map((res) => (
              <div key={res.id} className="google-result-item">
                <div className="google-result-content">
                  {/* Favicon + Site Name + URL Breadcrumb */}
                  <div className="google-result-header">
                    <div className="google-favicon">
                      {res.faviconImg ? (
                        <img
                          src={res.faviconImg}
                          alt=""
                          className="google-favicon-img"
                          onError={(e) => {
                            e.target.style.display = 'none';
                            if (e.target.nextSibling) e.target.nextSibling.style.display = 'inline-block';
                          }}
                        />
                      ) : null}
                      <i
                        className={res.favicon}
                        style={{ color: res.faviconColor, display: res.faviconImg ? 'none' : 'inline-block' }}
                      ></i>
                    </div>
                    <div className="google-site-info">
                      <span className="google-site-name">{res.siteName}</span>
                      <span className="google-site-sep">•</span>
                      <span className="google-site-url">{res.url}</span>
                    </div>
                  </div>

                  {/* Title Link */}
                  {res.link.startsWith('http') ? (
                    <a
                      href={res.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="google-result-title"
                    >
                      {res.title}
                    </a>
                  ) : (
                    <Link to={res.link} className="google-result-title">
                      {res.title}
                    </Link>
                  )}

                  {/* Description Snippet */}
                  <p className="google-result-snippet">{res.desc}</p>
                </div>

                {/* Right Side Image Thumbnail */}
                <div className="google-result-thumb-wrap">
                  <img src={res.img} alt="" className="google-result-thumb" />
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
};

export default WebnovasReveal;
