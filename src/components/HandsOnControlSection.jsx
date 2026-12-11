import React from 'react';
import { Link } from 'react-router-dom';
import './HandsOnControlSection.css';

export default function HandsOnControlSection() {
  const cards = [
    {
      id: 'website-development',
      theme: 'website',
      title: 'Custom Website Development',
      description: 'AI-assisted, ultra-responsive, fully managed.',
      videoSrc: '/homehero2.mp4',
      videoAlt: 'Custom Website Development Video Showcase',
      icon: (
        <svg
          className="hoc-icon-main"
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="3" width="20" height="18" rx="3" />
          <line x1="2" y1="9" x2="22" y2="9" />
          <circle cx="6" cy="6" r="1" fill="currentColor" />
          <circle cx="9.5" cy="6" r="1" fill="currentColor" />
          <circle cx="13" cy="6" r="1" fill="currentColor" />
        </svg>
      ),
      link: '/custom-website-development',
      ariaLabel: 'Explore Custom Website Development'
    },
    {
      id: 'ecommerce-stores',
      theme: 'ecommerce',
      title: 'E-Commerce Online Stores',
      description: 'High-converting storefronts, secure payments, smart checkout.',
      videoSrc: '/homeher3.mp4',
      videoAlt: 'E-Commerce Store & Checkout Video Showcase',
      icon: (
        <svg
          className="hoc-icon-main"
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      ),
      link: '/ecommerce-stores',
      ariaLabel: 'Explore E-Commerce Online Stores'
    }
  ];

  return (
    <section className="hoc-section-wrapper" aria-label="Want more hands-on control section">
      <div className="hoc-container">
        {/* Section Header */}
        <h2 className="hoc-section-title">Want more hands-on control?</h2>

        {/* 2-Card Grid */}
        <div className="hoc-cards-grid">
          {cards.map((card) => (
            <Link
              key={card.id}
              to={card.link}
              className={`hoc-card hoc-card-${card.theme}`}
              aria-label={card.ariaLabel}
            >
              {/* Top Row: Icon on left, Arrow on right */}
              <div className="hoc-card-top-row">
                <div className="hoc-card-icon-wrap">{card.icon}</div>
                <div className="hoc-card-arrow-wrap">
                  <svg
                    className="hoc-arrow-svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </div>
              </div>

              {/* 3D Angled HD Video Mockup Window in Top-Right Position */}
              <div className="hoc-card-mockup-wrapper">
                <div className="hoc-mockup-window">
                  <video
                    src={card.videoSrc}
                    className="hoc-mockup-screen-video"
                    autoPlay
                    loop
                    muted
                    playsInline
                    title={card.videoAlt}
                  />
                </div>
              </div>

              {/* Bottom Row: Text content (Title & Description) */}
              <div className="hoc-card-bottom-content">
                <h3 className="hoc-card-title">{card.title}</h3>
                <p className="hoc-card-desc">{card.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
