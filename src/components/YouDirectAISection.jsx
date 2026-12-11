import React, { useState, useEffect, useRef } from 'react';
import './YouDirectAISection.css';
import gumsFlavorImg from '../assets/gums-flavor-showcase.jpg';
import radiateModelImg from '../assets/hostinger-radiate-hero.jpg';
import atelierImg from '../assets/atelier-luxury-hero.jpg';

const SHOWCASE_CARDS = [
  {
    id: 'gums',
    brand: 'gums',
    prompt: 'Handcrafting a modern e-commerce storefront with custom product showcases.',
    taglineTitle: 'new',
    taglineSubtitle: 'flavor',
    spec1: 'Blueberry • cream',
    spec2: '25g of protein per pack',
    btnText: 'Buy now',
    image: gumsFlavorImg,
    theme: 'light-gums',
    topNav: {
      left: 'gums',
      links: ['Products'],
      cart: '🛒 Cart'
    }
  },
  {
    id: 'ln',
    brand: 'L&N',
    prompt: 'Building an architecture studio portfolio with sleek dark mode and custom typography.',
    taglineTitle: 'L&N',
    taglineSubtitle: 'STUDIO',
    spec1: 'Architecture & Spatial Design',
    spec2: 'Selected Works 2024–2026',
    btnText: 'View project',
    image: radiateModelImg,
    theme: 'dark-ln',
    topNav: {
      left: 'L&N',
      links: ['Architecture', 'Works'],
      cart: 'Contact'
    }
  },
  {
    id: 'atelier',
    brand: 'ÉTOILE',
    prompt: 'Designing a bespoke luxury boutique website with fluid animations and responsive layouts.',
    taglineTitle: 'haute',
    taglineSubtitle: 'couture',
    spec1: 'Paris • Milan • Tokyo',
    spec2: 'Autumn / Winter Capsule',
    btnText: 'Explore',
    image: atelierImg,
    theme: 'warm-atelier',
    topNav: {
      left: 'ÉTOILE',
      links: ['Lookbook', 'Stories'],
      cart: 'Bag (0)'
    }
  }
];

export default function YouDirectAISection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [displayedPrompt, setDisplayedPrompt] = useState(SHOWCASE_CARDS[0].prompt);
  const [isTyping, setIsTyping] = useState(false);
  const timerRef = useRef(null);

  // Cycle cards automatically if playing
  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SHOWCASE_CARDS.length);
    }, 4800);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying]);

  // Smooth prompt typing transition when card changes
  useEffect(() => {
    const targetPrompt = SHOWCASE_CARDS[activeIndex].prompt;
    setIsTyping(true);
    let i = 0;
    setDisplayedPrompt('');

    const typingInterval = setInterval(() => {
      if (i < targetPrompt.length) {
        setDisplayedPrompt(targetPrompt.slice(0, i + 1));
        i++;
      } else {
        clearInterval(typingInterval);
        setIsTyping(false);
      }
    }, 22);

    return () => clearInterval(typingInterval);
  }, [activeIndex]);

  const handleCardClick = (index) => {
    setActiveIndex(index);
  };

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  return (
    <section className="yd-section-wrapper" aria-label="You direct AI builds your website and chatbot live">
      <div className="yd-container">
        <div className="yd-layout-grid">

          {/* ── LEFT COLUMN: STACKED INTERACTIVE PREVIEW CARDS ── */}
          <div className="yd-left-col">
            <div className="yd-stage-area">

              {/* Card Stack */}
              <div className="yd-cards-stack">
                {SHOWCASE_CARDS.map((card, idx) => {
                  // Calculate position relative to active index
                  const relativePos = (idx - activeIndex + SHOWCASE_CARDS.length) % SHOWCASE_CARDS.length;

                  let cardClass = 'yd-card';
                  if (relativePos === 0) cardClass += ' yd-card-active';
                  else if (relativePos === 1) cardClass += ' yd-card-second';
                  else cardClass += ' yd-card-third';

                  return (
                    <div
                      key={card.id}
                      className={`${cardClass} yd-card-theme-${card.theme}`}
                      onClick={() => handleCardClick(idx)}
                      role="button"
                      tabIndex={0}
                      aria-label={`Preview ${card.brand} website with AI chatbot`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          handleCardClick(idx);
                        }
                      }}
                    >
                      {/* Top Nav Bar inside card */}
                      <div className="yd-card-navbar">
                        <div className="yd-card-nav-brand">
                          {card.topNav.left}
                        </div>
                        <div className="yd-card-nav-right">
                          {card.topNav.links.map((link, lIdx) => (
                            <span key={lIdx} className="yd-nav-link-item">{link}</span>
                          ))}
                          <span className="yd-nav-cart-badge">
                            {card.topNav.cart}
                          </span>
                        </div>
                      </div>

                      {/* Card Visual Hero Area */}
                      <div className="yd-card-hero">
                        <img
                          src={card.image}
                          alt={`${card.brand} showcase visual`}
                          className="yd-card-bg-img"
                        />
                        <div className="yd-card-gradient-overlay" />

                        {/* Bold Headline Overlay */}
                        <div className="yd-card-content-overlay">
                          <div className="yd-card-title-split">
                            <span className="yd-title-main">{card.taglineTitle}</span>
                            <span className="yd-title-accent">{card.taglineSubtitle}</span>
                          </div>

                          <div className="yd-card-footer-row">
                            <div className="yd-card-specs">
                              <span className="yd-spec-title">{card.spec1}</span>
                              <span className="yd-spec-subtitle">{card.spec2}</span>
                            </div>
                            <button
                              type="button"
                              className="yd-card-action-btn"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {card.btnText}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Floating AI Prompt Bar overlapping the bottom of active card */}
              <div className="yd-floating-prompt-bar">
                <div className="yd-prompt-text-container">
                  <p className="yd-prompt-text">
                    {displayedPrompt}
                    {isTyping && <span className="yd-prompt-cursor">|</span>}
                  </p>
                </div>
                <button
                  type="button"
                  className="yd-prompt-submit-btn"
                  title="Cycle to next website & chatbot prototype"
                  onClick={() => {
                    setActiveIndex((prev) => (prev + 1) % SHOWCASE_CARDS.length);
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </button>
              </div>

              {/* Bottom Pause / Play Indicator Button */}
              <div className="yd-controls-row">
                <button
                  type="button"
                  className={`yd-pause-toggle-btn ${isPlaying ? 'playing' : 'paused'}`}
                  onClick={togglePlay}
                  title={isPlaying ? 'Pause showcase autoplay' : 'Play showcase autoplay'}
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                >
                  {isPlaying ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <rect x="6" y="4" width="4" height="16" rx="1.5"></rect>
                      <rect x="14" y="4" width="4" height="16" rx="1.5"></rect>
                    </svg>
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="6 4 20 12 6 20 6 4"></polygon>
                    </svg>
                  )}
                </button>
              </div>

            </div>
          </div>

          {/* ── RIGHT COLUMN: TYPOGRAPHY, CTA & CREATORS SOCIAL PROOF ── */}
          <div className="yd-right-col">

            {/* Webnovas AI Studio Brand Symbol */}
            <div className="yd-brand-symbol" aria-hidden="true">
              <svg width="36" height="36" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="3" width="11" height="11" rx="3" fill="#0f172a" />
                <rect x="18" y="3" width="11" height="11" rx="3" fill="#673de6" />
                <rect x="3" y="18" width="11" height="11" rx="3" fill="#673de6" />
                <rect x="18" y="18" width="11" height="11" rx="3" fill="#0f172a" />
              </svg>
            </div>

            {/* Main Section Headline (Decreased size & 2-phrase distinct HD format) */}
            <h2 className="yd-headline">
              <span className="yd-headline-p1">You share your vision.</span>
              <span className="yd-headline-p2">I build it custom.</span>
            </h2>

            {/* Subtext Description (Custom Web Development) */}
            <p className="yd-description">
              Share your business requirements and brand goals. I manually engineer your bespoke, high-performance website with clean React code, pixel-perfect design, and sub-second page speeds.
            </p>

            {/* Action CTA Link */}
            <div className="yd-cta-container">
              <a
                href="mailto:buildwithsanthosh.s.dev@gmail.com?subject=Project%20Inquiry:%20Custom%20Website%20Development"
                className="yd-create-link"
              >
                <span className="yd-create-text">Start Your Custom Website</span>
                <span className="yd-create-arrow">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </span>
              </a>
              <div className="yd-link-divider" />
            </div>

            {/* Social Proof Creators Stack - Content Relative Tech & AI Logos */}
            <div className="yd-creators-bar">
              <div className="yd-avatar-stack">
                <span className="yd-tech-logo-badge yd-logo-react" title="React.js Architecture">
                  <svg width="16" height="16" viewBox="0 0 115.3 100" fill="none">
                    <ellipse cx="57.65" cy="50" rx="13" ry="13" fill="#00d8ff" />
                    <g stroke="#00d8ff" strokeWidth="6.5" fill="none">
                      <ellipse cx="57.65" cy="50" rx="55" ry="21" />
                      <ellipse cx="57.65" cy="50" rx="55" ry="21" transform="rotate(60 57.65 50)" />
                      <ellipse cx="57.65" cy="50" rx="55" ry="21" transform="rotate(120 57.65 50)" />
                    </g>
                  </svg>
                </span>

                <span className="yd-tech-logo-badge yd-logo-next" title="Next.js Full-Stack">
                  <svg width="15" height="15" viewBox="0 0 180 180" fill="none">
                    <circle cx="90" cy="90" r="90" fill="black" />
                    <path d="M149.5 157.5L69.1 54H54V126H66.1V69.4L140 164.8C143.3 162.6 146.5 160.2 149.5 157.5Z" fill="white" />
                    <rect x="115" y="54" width="12" height="72" fill="white" />
                  </svg>
                </span>

                <span className="yd-tech-logo-badge yd-logo-openai" title="OpenAI & LLMs">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
                  </svg>
                </span>

                <span className="yd-tech-logo-badge yd-logo-cloud" title="Cloud Scalability">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path>
                  </svg>
                </span>

                <div className="yd-avatar-badge">
                  50k+
                </div>
              </div>

              <div className="yd-creators-text">
                <span className="yd-creators-line1">innovators build with</span>
                <span className="yd-creators-line2">Webnovas AI Studio</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
