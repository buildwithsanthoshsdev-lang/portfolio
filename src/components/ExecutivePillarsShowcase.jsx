import React, { useState } from 'react';
import { FaArrowRight, FaStar, FaCheckCircle, FaCode } from 'react-icons/fa';
import './ExecutivePillarsShowcase.css';

const categories = [
  'Get Started',
  'Full-Stack',
  'Autonomous AI',
  'Cloud Systems',
  'Performance',
  'Client Impact'
];

const pillarsData = [
  {
    id: 'fullstack-card',
    category: 'Full-Stack',
    badgeRibbon: 'FULL-STACK CORE',
    badgeLogo: 'react',
    cardType: 'react-canvas',
    orgName: 'React 19 & Next.js 15',
    title: 'Full-Stack Web Architecture',
    rating: '4.9',
    reviews: '48+ Projects',
    certType: 'Specialization',
    description: 'Engineering end-to-end web applications with component-driven React.js frontends, modular Node.js/Express REST APIs, and optimized MongoDB/PostgreSQL schemas.',
    highlights: [
      'Component-driven React 19 & Next.js 15 SSR architectures',
      'Modular RESTful & GraphQL microservice endpoints',
      'Optimized NoSQL & relational database query indexing'
    ],
    tags: ['React 19', 'Next.js 15', 'Node.js', 'Express.js', 'MongoDB', 'AWS']
  },
  {
    id: 'ai-card',
    category: 'Autonomous AI',
    badgeRibbon: 'AGENTIC AI',
    cardType: 'openai-swirl',
    orgName: 'LangGraph & OpenAI',
    title: 'Autonomous AI & Enterprise RAG',
    rating: '5.0',
    reviews: 'AI Workflows',
    certType: 'Specialization',
    description: 'Architecting multi-agent reasoning graphs, vector embeddings, and retrieval-augmented generation pipelines for enterprise automation and client workflows.',
    highlights: [
      'Multi-agent graph orchestration with LangGraph & Python',
      'Zero-hallucination Enterprise RAG retrieval pipelines',
      'Autonomous GPT-4o customer interaction & reasoning bots'
    ],
    tags: ['LangGraph', 'OpenAI API', 'RAG', 'Vector DB', 'Python', 'FastAPI']
  },
  {
    id: 'cloud-card',
    category: 'Cloud Systems',
    badgeRibbon: 'CLOUD INFRA',
    cardType: 'geometric-ibm-box',
    centerTitle: 'Cloud Systems &\nSub-100ms Latency',
    orgName: 'Redis & Cloud Infra',
    title: 'High-Performance Scalable Cloud',
    rating: '4.9',
    reviews: '< 80ms SLA',
    certType: 'Specialization',
    description: 'Targeting sub-100ms API response pipelines, query indexing, Redis memory caching layers, and asset bundle minimization for 100/100 Core Web Vitals.',
    highlights: [
      'Sub-100ms endpoint response SLA & Redis memory caching',
      '100/100 Google Core Web Vitals & sub-second FCP',
      'Asynchronous non-blocking Node.js request orchestration'
    ],
    tags: ['Redis', 'Docker', 'Kubernetes', 'TypeScript', 'PostgreSQL']
  },
  {
    id: 'impact-card',
    category: 'Client Impact',
    badgeRibbon: 'GROWTH ROI',
    cardType: 'growth-canvas',
    orgName: 'Stripe & Growth Analytics',
    title: 'Data-Driven CRM & High-Converting UX',
    rating: '5.0',
    reviews: '+350% ROI',
    certType: 'Specialization',
    description: 'Translating strategic client business objectives into intuitive, high-converting digital products, automated invoicing pipelines, and operational CRM dashboards.',
    highlights: [
      '3.5x lead conversion boost via optimized checkout UX',
      'Automated invoicing & Stripe payment webhooks',
      'Real-time analytics telemetry & operational dashboards'
    ],
    tags: ['Business ROI', 'Stripe API', 'Conversion UX', 'GA4', 'CRM']
  }
];

export default function ExecutivePillarsShowcase() {
  const [activeCategory, setActiveCategory] = useState('Get Started');
  const [selectedPillar, setSelectedPillar] = useState(null);

  const filteredPillars = activeCategory === 'Get Started'
    ? pillarsData
    : pillarsData.filter(p => p.category === activeCategory);

  return (
    <div className="coursera-showcase-v2-container">
      
      {/* ── Main Gradient Showcase Container (Exact Match) ── */}
      <div className="coursera-showcase-v2-banner">
        
        {/* Top Right Pill Tabs Row */}
        <div className="coursera-v2-pills-bar">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`coursera-v2-pill-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Banner Content Grid */}
        <div className="coursera-v2-main-grid">
          
          {/* Left CTA Panel */}
          <div className="coursera-v2-cta-panel">
            <h2 className="coursera-v2-headline">
              Engineering solutions from verified standards
            </h2>
            <p className="coursera-v2-subheadline">
              Get deeper architectural insights with battle-tested standards and production-grade code.
            </p>
            <a
              href="mailto:buildwithsanthosh.s.dev@gmail.com?subject=Enterprise%20Software%20Consultation"
              className="coursera-v2-text-cta"
            >
              <span>Explore solutions</span>
              <FaArrowRight className="coursera-v2-arrow" />
            </a>
          </div>

          {/* Right Cards Track (4 Cards Side-by-Side) */}
          <div className="coursera-v2-cards-track">
            {filteredPillars.map((pillar) => (
              <div
                key={pillar.id}
                className="coursera-v2-card"
                onClick={() => setSelectedPillar(pillar)}
                role="button"
                tabIndex={0}
                title="Click to inspect architecture"
              >
                {/* ── Card Visual Banner Header ── */}
                <div className={`coursera-v2-art-header ${pillar.cardType}`}>
                  
                  {/* Card 1: Vector React 19 / Next.js Tech Canvas */}
                  {(pillar.cardType === 'photo-ribbon' || pillar.cardType === 'react-canvas') && (
                    <div className="react-tech-card-wrapper">
                      <div className="tech-grid-matrix-bg"></div>
                      
                      {/* Hanging White Badge on Top Left */}
                      <div className="hanging-tech-badge">
                        <i className="devicon-react-original colored" style={{ fontSize: '15px' }}></i>
                      </div>

                      <div className="code-brackets-tag">
                        <span>&lt;Next.js 15 /&gt;</span>
                      </div>

                      <div className="tech-center-react-logo">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#00D8FF" strokeWidth="1.8">
                          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" />
                          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(90 12 12)" />
                          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(150 12 12)" />
                          <circle cx="12" cy="12" r="2.2" fill="#00D8FF" />
                        </svg>
                      </div>

                      {/* Blue Bottom Ribbon */}
                      <div className="bottom-blue-ribbon">
                        <span>{pillar.badgeRibbon}</span>
                      </div>
                    </div>
                  )}

                  {/* Card 2: Vibrant Purple/Magenta with OpenAI Swirl & < > code */}
                  {pillar.cardType === 'openai-swirl' && (
                    <div className="openai-swirl-wrapper">
                      <div className="code-brackets-tag">
                        <span>&lt; &gt;</span>
                      </div>
                      <div className="ai-brain-node-icon">
                        <svg viewBox="0 0 24 24" width="38" height="38" fill="#ffffff">
                          <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1683a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4947z" />
                        </svg>
                      </div>
                      <div className="ai-spark-tag">
                        <i className="fa-solid fa-microchip"></i>
                      </div>
                    </div>
                  )}

                  {/* Card 3: Geometric Blue & Black Pattern with Center Box */}
                  {pillar.cardType === 'geometric-ibm-box' && (
                    <div className="geometric-pattern-wrapper">
                      <div className="geo-chevron-grid">
                        <span className="geo-tri t-1"></span>
                        <span className="geo-tri t-2"></span>
                        <span className="geo-tri t-3"></span>
                        <span className="geo-tri t-4"></span>
                        <span className="geo-tri t-5"></span>
                        <span className="geo-tri t-6"></span>
                      </div>
                      <div className="geo-white-center-card">
                        <div className="geo-card-text">
                          <h5>Cloud Systems<br />&amp; Low Latency</h5>
                        </div>
                        <div className="geo-card-logo">
                          <i className="devicon-redis-plain colored" style={{ fontSize: '13px' }}></i>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Card 4: Vector GA4 & Growth Analytics Canvas */}
                  {(pillar.cardType === 'photo-ribbon-right' || pillar.cardType === 'growth-canvas') && (
                    <div className="growth-tech-card-wrapper">
                      <div className="growth-grid-matrix-bg"></div>
                      
                      {/* Hanging White Badge on Top Left */}
                      <div className="hanging-tech-badge">
                        <i className="devicon-google-plain colored" style={{ fontSize: '13px' }}></i>
                      </div>

                      <div className="code-brackets-tag growth-tag">
                        <span>GA4 + Stripe</span>
                      </div>

                      <div className="tech-center-growth-logo">
                        <svg width="42" height="42" viewBox="0 0 24 24">
                          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                        </svg>
                      </div>

                      {/* Green Bottom Ribbon */}
                      <div className="bottom-green-ribbon">
                        <span>{pillar.badgeRibbon}</span>
                      </div>
                    </div>
                  )}

                </div>

                {/* ── Card Body Info ── */}
                <div className="coursera-v2-card-body">
                  
                  {/* Organization Line */}
                  <div className="coursera-v2-org-line">
                    <div className="v2-org-icon-badge">
                      {pillar.id === 'fullstack-card' && <i className="devicon-react-original colored"></i>}
                      {pillar.id === 'ai-card' && <i className="fa-solid fa-brain" style={{ color: '#9333ea' }}></i>}
                      {pillar.id === 'cloud-card' && <i className="devicon-redis-plain colored"></i>}
                      {pillar.id === 'impact-card' && <i className="devicon-google-plain colored"></i>}
                    </div>
                    <span className="v2-org-name">{pillar.orgName}</span>
                  </div>

                  {/* Main Title */}
                  <h4 className="coursera-v2-card-title">{pillar.title}</h4>

                  {/* Rating, Reviews & Specialization */}
                  <div className="coursera-v2-rating-line">
                    <span className="v2-star-group">
                      <FaStar className="v2-star-icon" />
                      <strong>{pillar.rating}</strong>
                    </span>
                    <span className="v2-reviews-text">({pillar.reviews})</span>
                    <span className="v2-dot">•</span>
                    <span className="v2-cert-text">{pillar.certType}</span>
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

      {/* ── Quick Detail Pop-Up ── */}
      {selectedPillar && (
        <div className="coursera-modal-backdrop" onClick={() => setSelectedPillar(null)}>
          <div className="coursera-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="coursera-modal-header">
              <div className="modal-title-wrap">
                <span className="modal-category-badge">{selectedPillar.category}</span>
                <h3>{selectedPillar.title}</h3>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedPillar(null)}
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="coursera-modal-body">
              <p className="modal-desc">{selectedPillar.description}</p>
              <h4 className="modal-section-title">Verified Engineering Highlights:</h4>
              <ul className="modal-highlights-list">
                {selectedPillar.highlights.map((h, i) => (
                  <li key={i}>
                    <FaCheckCircle style={{ color: '#10b981', fontSize: '13px', marginTop: '3px', flexShrink: 0 }} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <h4 className="modal-section-title">Production Tech Stack:</h4>
              <div className="modal-chips-row">
                {selectedPillar.tags.map((t, i) => (
                  <span key={i} className="modal-tech-chip">{t}</span>
                ))}
              </div>

              <div className="modal-footer-cta">
                <a
                  href="mailto:buildwithsanthosh.s.dev@gmail.com?subject=Inquiry%20About%20Architecture"
                  className="modal-action-btn"
                >
                  Consult on this Architecture →
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
