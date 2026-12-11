import React, { useRef, useState, useEffect } from 'react';
import './MorePowerSection.css';

const POWER_CARDS = [
  {
    id: 'vps',
    title: 'AI-managed VPS',
    description: 'Run your projects on an AI-managed VPS with full root access.',
    iconType: 'database',
    iconColor: '#7c3aed',
    accentBg: '#f3e8ff',
    borderLight: '#e9d8fd',
    cardBg: 'linear-gradient(175deg, #ffffff 0%, #f7f1ff 55%, #f2e7fe 100%)',
    hoverGlow: 'rgba(124, 58, 237, 0.16)',
    link: 'mailto:buildwithsanthosh.s.dev@gmail.com?subject=Inquiry:%20AI-managed%20VPS'
  },
  {
    id: 'webapp',
    title: 'Web app deployment',
    description: 'Deploy AI-built or custom Node.js apps from GitHub or your code editor.',
    iconType: 'nodejs',
    iconColor: '#16a34a',
    accentBg: '#dcfce7',
    borderLight: '#bbf7d0',
    cardBg: 'linear-gradient(175deg, #ffffff 0%, #f0fdf4 55%, #dcfce7 100%)',
    hoverGlow: 'rgba(22, 163, 74, 0.16)',
    link: 'mailto:buildwithsanthosh.s.dev@gmail.com?subject=Inquiry:%20Web%20app%20deployment'
  },
  {
    id: 'cloud',
    title: 'Cloud hosting',
    description: 'Scale with more power and resources.',
    iconType: 'cloud',
    iconColor: '#4f46e5',
    accentBg: '#e0e7ff',
    borderLight: '#c7d2fe',
    cardBg: 'linear-gradient(175deg, #ffffff 0%, #eef2ff 55%, #e0e7ff 100%)',
    hoverGlow: 'rgba(79, 70, 229, 0.16)',
    link: 'mailto:buildwithsanthosh.s.dev@gmail.com?subject=Inquiry:%20Cloud%20hosting'
  },
  {
    id: 'app-catalog',
    title: 'App catalog',
    description: 'Launch AI tools, dev stacks, and popular apps in a few clicks.',
    iconType: 'docker',
    iconColor: '#0284c7',
    accentBg: '#e0f2fe',
    borderLight: '#bae6fd',
    cardBg: 'linear-gradient(175deg, #ffffff 0%, #f0f9ff 55%, #e0f2fe 100%)',
    hoverGlow: 'rgba(2, 132, 199, 0.16)',
    link: 'mailto:buildwithsanthosh.s.dev@gmail.com?subject=Inquiry:%20App%20catalog'
  },
  {
    id: 'agency',
    title: 'Agency hosting',
    description: 'One safe place to share access, manage your sites, and work with clients.',
    iconType: 'servers',
    iconColor: '#9333ea',
    accentBg: '#f3e8ff',
    borderLight: '#e9d5ff',
    cardBg: 'linear-gradient(175deg, #ffffff 0%, #faf5ff 55%, #f3e8ff 100%)',
    hoverGlow: 'rgba(147, 51, 234, 0.16)',
    link: 'mailto:buildwithsanthosh.s.dev@gmail.com?subject=Inquiry:%20Agency%20hosting'
  },
  {
    id: 'ai-agents',
    title: 'Autonomous AI agents',
    description: 'Deploy 24/7 intelligent customer service and lead capture bots.',
    iconType: 'ai-agent',
    iconColor: '#db2777',
    accentBg: '#fce7f3',
    borderLight: '#fbcfe8',
    cardBg: 'linear-gradient(175deg, #ffffff 0%, #fdf2f8 55%, #fce7f3 100%)',
    hoverGlow: 'rgba(219, 39, 119, 0.16)',
    link: 'mailto:buildwithsanthosh.s.dev@gmail.com?subject=Inquiry:%20Autonomous%20AI%20agents'
  }
];

export default function MorePowerSection() {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    const current = scrollRef.current;
    if (current) {
      current.addEventListener('scroll', checkScroll, { passive: true });
    }
    return () => {
      if (current) current.removeEventListener('scroll', checkScroll);
    };
  }, []);

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const cardWidth = 380;
      const scrollAmount = direction === 'left' ? -cardWidth * 1.2 : cardWidth * 1.2;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const renderIcon = (type, color) => {
    switch (type) {
      case 'database':
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
            <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
            <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
            <path d="M21 12v7c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
          </svg>
        );
      case 'nodejs':
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
            <path d="M2 17l10 5 10-5"></path>
            <path d="M2 12l10 5 10-5"></path>
          </svg>
        );
      case 'cloud':
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
          </svg>
        );
      case 'docker':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="10" width="3" height="3" fill={color} stroke="none"></rect>
            <rect x="7" y="10" width="3" height="3" fill={color} stroke="none"></rect>
            <rect x="11" y="10" width="3" height="3" fill={color} stroke="none"></rect>
            <rect x="15" y="10" width="3" height="3" fill={color} stroke="none"></rect>
            <rect x="7" y="6" width="3" height="3" fill={color} stroke="none"></rect>
            <rect x="11" y="6" width="3" height="3" fill={color} stroke="none"></rect>
            <path d="M2 14c1.5 3.5 5 5.5 10 5.5s8.5-2 10-5.5c-2-.5-3.5 0-5 1-2 1.3-4 1.3-6 0-1.5-1-3-1.5-5-1-1.3.3-2.7 0-4 0z"></path>
          </svg>
        );
      case 'servers':
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="3" width="20" height="7" rx="2" ry="2"></rect>
            <rect x="2" y="14" width="20" height="7" rx="2" ry="2"></rect>
            <line x1="6" y1="6.5" x2="6.01" y2="6.5"></line>
            <line x1="6" y1="17.5" x2="6.01" y2="17.5"></line>
          </svg>
        );
      case 'ai-agent':
      default:
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
          </svg>
        );
    }
  };

  return (
    <section className="mp-section-wrapper" aria-label="More power when you need it">
      <div className="mp-container">

        {/* ── LIGHT HEADER ROW: CLEAN TITLE & CIRCULAR BUTTONS ── */}
        <div className="mp-header-row">
          <h2 className="mp-title">
            More power when you need it
          </h2>

          <div className="mp-nav-arrows">
            <button
              type="button"
              className={`mp-arrow-btn ${!canScrollLeft ? 'mp-arrow-disabled' : ''}`}
              onClick={() => handleScroll('left')}
              aria-label="Previous capabilities"
              disabled={!canScrollLeft}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>

            <button
              type="button"
              className={`mp-arrow-btn ${!canScrollRight ? 'mp-arrow-disabled' : ''}`}
              onClick={() => handleScroll('right')}
              aria-label="Next capabilities"
              disabled={!canScrollRight}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>
        </div>

        {/* ── HORIZONTAL SCROLL CARDS TRACK (THEMED LIGHT CARDS) ── */}
        <div className="mp-cards-track" ref={scrollRef}>
          {POWER_CARDS.map((card) => (
            <a
              key={card.id}
              href={card.link}
              className="mp-card"
              style={{
                '--card-bg': card.cardBg,
                '--card-border': card.borderLight,
                '--card-glow': card.hoverGlow,
                '--card-accent': card.iconColor,
                '--card-icon-bg': card.accentBg
              }}
              aria-label={`${card.title} - ${card.description}`}
            >
              {/* Card Top: Themed Icon Box & Top-Right Diagonal Arrow */}
              <div className="mp-card-top">
                <div className="mp-card-icon-wrap" style={{ backgroundColor: card.accentBg, borderColor: card.borderLight }}>
                  {renderIcon(card.iconType, card.iconColor)}
                </div>
                <div className="mp-card-arrow-wrap">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </div>
              </div>

              {/* Card Main: Original Title & Description */}
              <div className="mp-card-main">
                <h3 className="mp-card-title">{card.title}</h3>
                <p className="mp-card-desc">{card.description}</p>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
