import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './GoogleAdsShowcase.css';

const tabsData = [
  {
    id: 'crm',
    label: 'Enterprise CRM',
    icon: 'fa-solid fa-chart-pie',
    title: 'Enterprise-Grade CRM Solutions.',
    subtext: 'Architecting scalable, intelligent customer relationship platforms. We deliver modular architectures with uncompromised security, seamless integration, and high-performance infrastructure.',
    links: [
      { text: 'Explore Architecture', to: '/project' },
      { text: 'Start Global Deployment', href: 'mailto:buildwithsanthosh.s.dev@gmail.com' }
    ],
    cards: [
      {
        id: 1,
        title: 'CRM Revenue Engine',
        img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=400&q=80',
        brand: 'CRM',
        brandColor: '#059669',
        badge: 'ACTIVE SLA'
      },
      {
        id: 2,
        title: 'Lead Pipeline v4',
        img: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=400&q=80',
        brand: 'SOC2',
        brandColor: '#2563eb',
        badge: 'SECURE'
      }
    ]
  },
  {
    id: 'webnovas',
    label: 'Webnovas Ecosystem',
    icon: 'fa-solid fa-layer-group',
    title: 'The Webnovas Architecture.',
    subtext: 'High-performance digital ecosystems. We engineer resilient multi-tenant applications and decoupled web infrastructures, guaranteeing ultra-low latency, seamless scalability, and enterprise reliability.',
    links: [
      { text: 'Explore Web Solutions', to: '/project' },
      { text: 'Architect Your Project', href: 'mailto:buildwithsanthosh.s.dev@gmail.com' }
    ],
    cards: [
      {
        id: 1,
        title: 'Decoupled Core',
        img: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=400&q=80',
        brand: 'WEB',
        brandColor: '#7c3aed',
        badge: '<10ms'
      },
      {
        id: 2,
        title: 'Multi-Tenant Scale',
        img: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=400&q=80',
        brand: 'API',
        brandColor: '#0284c7',
        badge: 'SCALED'
      }
    ]
  },
  {
    id: 'growth',
    label: 'Growth Engine',
    icon: 'fa-solid fa-bullhorn',
    title: 'Data-Driven Growth Engines.',
    subtext: 'Scaling digital customer acquisition with high-converting marketing tech stacks, automated funnel pipelines, and data-driven conversion rate optimization.',
    links: [
      { text: 'View Marketing Systems', to: '/marketing' },
      { text: 'Scale Your Business', href: 'mailto:buildwithsanthosh.s.dev@gmail.com' }
    ],
    cards: [
      {
        id: 1,
        title: 'ROI Velocity +34.8%',
        img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80',
        brand: 'MKT',
        brandColor: '#10b981',
        badge: 'ACTIVE'
      },
      {
        id: 2,
        title: 'Ultra-Fast Engine Attribution',
        img: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=400&q=80',
        brand: 'DATA',
        brandColor: '#ea580c',
        badge: 'TRACKED'
      }
    ]
  },
  {
    id: 'seo',
    label: 'SEO Core',
    icon: 'fa-solid fa-magnifying-glass-chart',
    title: 'Organic Search Dominance.',
    subtext: 'Deep technical SEO architectures, real-time analytics dashboards, and search engine authority engineering that drives high-intent organic traffic.',
    links: [
      { text: 'Explore SEO Framework', to: '/project' },
      { text: 'Audit Your Infrastructure', href: 'mailto:buildwithsanthosh.s.dev@gmail.com' }
    ],
    cards: [
      {
        id: 1,
        title: 'Organic Rank #1',
        img: 'https://images.unsplash.com/photo-1506665531195-3566af294817?auto=format&fit=crop&w=400&q=80',
        brand: 'SEO',
        brandColor: '#dc2626',
        badge: 'DA 92'
      },
      {
        id: 2,
        title: '98.4k Traffic',
        img: 'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=400&q=80',
        brand: 'SERP',
        brandColor: '#059669',
        badge: '+28.4%'
      }
    ]
  },
  {
    id: 'cloud',
    label: 'Cloud & Security',
    icon: 'fa-solid fa-shield-halved',
    title: 'Enterprise Cloud & Security.',
    subtext: 'Zero-downtime deployment pipelines, serverless microservices, AES-256 encrypted storage, and SOC-2 compliant security architectures built for scale.',
    links: [
      { text: 'Explore Cloud Stack', to: '/project' },
      { text: 'Deploy Cloud Infrastructure', href: 'mailto:buildwithsanthosh.s.dev@gmail.com' }
    ],
    cards: [
      {
        id: 1,
        title: 'Zero-Trust Auth',
        img: 'https://images.unsplash.com/photo-1518173946687-a4c8a383392e?auto=format&fit=crop&w=400&q=80',
        brand: 'AES',
        brandColor: '#2563eb',
        badge: '256-BIT'
      },
      {
        id: 2,
        title: 'Cloud Cluster',
        img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=400&q=80',
        brand: 'AWS',
        brandColor: '#d97706',
        badge: '99.99%'
      }
    ]
  }
];

const GoogleAdsShowcase = () => {
  const [activeTabId, setActiveTabId] = useState('crm');

  const currentTab = tabsData.find((t) => t.id === activeTabId) || tabsData[0];

  return (
    <section className="gas-section">
      <div className="gas-container">

        {/* Left Column: Vertical Pill Tabs */}
        <div className="gas-pills-list">
          {tabsData.map((tab) => {
            const isActive = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                className={`gas-pill-btn ${isActive ? 'active' : ''}`}
                onClick={() => setActiveTabId(tab.id)}
              >
                <i className={`${tab.icon} gas-pill-icon`}></i>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Center Column: Phone Mockup & Floating Cards */}
        <div className="gas-mockup-wrapper">
          <div className="gas-phone-frame">
            <div className="gas-phone-notch"></div>
            <div className="gas-phone-screen-content">
              <div className="gas-skeleton-bar wide"></div>
              <div className="gas-skeleton-bar medium"></div>
              <div className="gas-skeleton-box"></div>
              <div className="gas-skeleton-bar short"></div>
              <div className="gas-skeleton-bar medium"></div>
            </div>
          </div>

          {/* Overlapping Floating Cards */}
          <div className="gas-floating-cards-container">
            {currentTab.cards.map((card) => (
              <div key={card.id} className="gas-card-item">
                <img src={card.img} alt={card.title} className="gas-card-img" loading="lazy" decoding="async" />
                <div className="gas-card-body">
                  <div className="gas-card-brand-row">
                    <span className="gas-brand-badge" style={{ background: card.brandColor }}>
                      {card.brand}
                    </span>
                    <span className="gas-card-title">{card.title}</span>
                  </div>
                  <div className="gas-card-footer">
                    <span className="gas-card-sub-tag">{card.badge}</span>
                    <div className="gas-card-arrow-circle">
                      <i className="fa-solid fa-chevron-right"></i>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Headline, Description & Links */}
        <div className="gas-info-column">
          <h2 className="gas-title">{currentTab.title}</h2>
          <p className="gas-subtext">{currentTab.subtext}</p>

          <div className="gas-links-list">
            {currentTab.links.map((link, idx) => (
              link.to ? (
                <Link key={idx} to={link.to} className="gas-link-item">
                  <span className="gas-link-text">{link.text}</span>
                  <i className="fa-solid fa-arrow-right gas-arrow"></i>
                </Link>
              ) : (
                <a key={idx} href={link.href} className="gas-link-item">
                  <span className="gas-link-text">{link.text}</span>
                  <i className="fa-solid fa-arrow-right gas-arrow"></i>
                </a>
              )
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default GoogleAdsShowcase;
