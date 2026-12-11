import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './CustomerShowcaseMasonry.css';

const MOBILE_VIDEO_PAIRS = [
  {
    id: 'beauty',
    badge: 'Beauty brand',
    titleLine1: 'Beauty',
    titleLine2: 'brand',
    modalTitle: 'Beauty Brand DTC & Mobile Experience',
    category: 'eCommerce & Mobile',
    videoSrc: '/beaudy.mp4',
    quote: "“Santhosh's full-stack systems take out a lot of manual work. The bespoke website & CRM platform he built was spot on – our operations scaled effortlessly.”",
    authorName: 'Athikesavan S',
    authorRole: 'Founder of How Form',
    authorPic: '/athikesavan.jpeg',
  },
  {
    id: 'bakery',
    badge: 'Bakery business',
    titleLine1: 'Bakery',
    titleLine2: 'business',
    modalTitle: 'Artisan Bakery Mobile App & Automated Ordering',
    category: 'App & eCommerce',
    videoSrc: '/bakery.mp4',
    quote: "“His full-stack engineering engine with AI makes development incredibly fast. I can quickly design, prototype, and launch complex systems without wasting time.”",
    authorName: 'Nallamuthu',
    authorRole: 'Managing Director',
    authorPic: '/nallamuthu.jpeg',
  },
  {
    id: 'restaurant',
    badge: 'Restaurant',
    titleLine1: 'Restaurant &',
    titleLine2: 'Dining',
    modalTitle: 'Fine Dining Restaurant & Hospitality Platform',
    category: 'Hospitality & Web',
    videoSrc: '/restarund.mp4',
    quote: "“With Santhosh's Full-Stack Engineering, it was another world – I explained what our SaaS required, and he delivered flawlessly. We had our entire system running in record time.”",
    authorName: 'Mano',
    authorRole: 'CEO • Tech Services',
    authorPic: '/mano.jpeg',
  }
];

export default function CustomerShowcaseMasonry() {
  const [activeModal, setActiveModal] = useState(null);
  const [activeMobileIndex, setActiveMobileIndex] = useState(0);
  const mobileTrackRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveModal(null);
      }
    };
    if (activeModal) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeModal]);

  const handleMobileScroll = () => {
    if (!mobileTrackRef.current) return;
    const { scrollLeft, offsetWidth } = mobileTrackRef.current;
    if (offsetWidth > 0) {
      const slide = mobileTrackRef.current.querySelector('.csm-mobile-pair-slide');
      const slideWidth = slide ? slide.offsetWidth + 14 : offsetWidth * 0.9;
      const index = Math.round(scrollLeft / slideWidth);
      setActiveMobileIndex(Math.min(Math.max(index, 0), 2));
    }
  };

  const scrollToMobileIndex = (index) => {
    if (!mobileTrackRef.current) return;
    const slide = mobileTrackRef.current.querySelector('.csm-mobile-pair-slide');
    const slideWidth = slide ? slide.offsetWidth + 14 : mobileTrackRef.current.offsetWidth * 0.9;
    mobileTrackRef.current.scrollTo({
      left: index * slideWidth,
      behavior: 'smooth'
    });
    setActiveMobileIndex(index);
  };

  const handleOpenVideo = (title, category, videoSrc) => {
    setActiveModal({
      type: 'video',
      title,
      category,
      src: videoSrc || '/Web%20Development.mp4'
    });
  };

  const handleOpenImage = (title, category, imgSrc, subtitle = '') => {
    setActiveModal({
      type: 'image',
      title,
      category,
      src: imgSrc,
      subtitle
    });
  };

  const handleCloseModal = () => {
    setActiveModal(null);
  };

  return (
    <section className="csm-fullpage-section reveal">
      {/* ── MOBILE ONLY (≤ 768px): 3 VIDEOS + RELATIVE SIDE MESSAGE CARDS (EXACT SAME STYLE AS DESKTOP) ── */}
      <div className="csm-mobile-showcase csm-mobile-only">
        {/* 3 Videos Left-Side Scrolling Track */}
        <div
          className="csm-mobile-scroll-track"
          ref={mobileTrackRef}
          onScroll={handleMobileScroll}
        >
          {MOBILE_VIDEO_PAIRS.map((item) => (
            <div key={item.id} className="csm-mobile-pair-slide">
              {/* Left: Video Card (Clean Ultra HD format without colliding top pill badge) */}
              <div
                className="csm-card-item csm-portrait-video-card csm-mobile-vcard"
                onClick={() => handleOpenVideo(item.modalTitle, item.category, item.videoSrc)}
                title="Tap to watch video"
              >
                <span className="csm-play-trigger" title="Play Video">
                  <svg viewBox="0 0 24 24">
                    <polygon points="6 3 20 12 6 21 6 3" />
                  </svg>
                </span>
                <video
                  src={item.videoSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="csm-portrait-video"
                />
                <div className="csm-portrait-gradient" />
                <div className="csm-portrait-label-box">
                  <p className="csm-portrait-title">
                    {item.titleLine1}<br />{item.titleLine2}
                  </p>
                </div>
              </div>

              {/* Right: Testimonial Message Card (Exact style look format from screenshot) */}
              <div className="csm-card-item csm-testimonial-card csm-mobile-tcard">
                <p className="csm-quote-body">{item.quote}</p>
                <div
                  className="csm-author-row"
                  onClick={() => handleOpenImage(item.authorName, 'Client Testimonial', item.authorPic, `${item.authorRole} • Verified Client Profile`)}
                  title={`Tap to view photo of ${item.authorName}`}
                >
                  <div className="csm-author-pic-wrap">
                    <img
                      src={item.authorPic}
                      alt={item.authorName}
                      className="csm-author-pic csm-author-pic-hd"
                      loading="lazy"
                      onError={(e) => {
                        if (item.id === 'beauty') e.currentTarget.src = '/athikeshvan.jpeg';
                      }}
                    />
                  </div>
                  <div className="csm-author-meta-col">
                    <h5 className="csm-author-meta-name">{item.authorName}</h5>
                    <p className="csm-author-meta-role">{item.authorRole}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Swipe Pagination Indicator Dots */}
        <div className="csm-mobile-dots-indicator">
          {MOBILE_VIDEO_PAIRS.map((_, dotIdx) => (
            <button
              key={dotIdx}
              type="button"
              className={`csm-mobile-dot ${activeMobileIndex === dotIdx ? 'active' : ''}`}
              onClick={() => scrollToMobileIndex(dotIdx)}
              aria-label={`Go to slide ${dotIdx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* ── DESKTOP ONLY: 4-COLUMN MASONRY GRID ── */}
      <div className="csm-grid-wrapper csm-desktop-only">

        {/* ────── COLUMN 1 ────── */}
        <div className="csm-col">
          {/* Card 1: Real estate */}
          <div
            className="csm-card-item csm-re-mockup-card csm-clickable-card"
            onClick={() => handleOpenImage('Quality Investments, Secured by Hausmark®', 'Real Estate & Architecture', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=90', 'Condorwood House • Bespoke Luxury Architectural Platform')}
            title="Click to view full image"
          >
            <span className="csm-pill-badge">Real estate</span>
            <img
              src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80"
              alt="Architecture texture"
              className="csm-re-bg-cover"
              loading="lazy"
            />
            <div className="csm-re-inner-window">
              <div className="csm-re-inner-text">
                <span className="csm-re-logo">HAUSMARK</span>
                <h4 className="csm-re-headline">
                  Quality Investments,<br />Secured by Hausmark®
                </h4>
              </div>
              <div className="csm-re-preview-box">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80"
                  alt="Condorwood House"
                  loading="lazy"
                />
                <span className="csm-re-house-tag">Condorwood House</span>
              </div>
            </div>
          </div>

          {/* Card 2: Beauty brand Video */}
          <div
            className="csm-card-item csm-portrait-video-card"
            onClick={() => handleOpenVideo('Beauty Brand DTC & Mobile Experience', 'eCommerce & Mobile', '/beaudy.mp4')}
            title="Click to watch video"
          >
            <span className="csm-play-trigger" title="Play Video">
              <svg viewBox="0 0 24 24">
                <polygon points="6 3 20 12 6 21 6 3" />
              </svg>
            </span>
            <video
              src="/beaudy.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="csm-portrait-video"
            />
            <div className="csm-portrait-gradient" />
            <div className="csm-portrait-label-box">
              <p className="csm-portrait-title">Beauty<br />brand</p>
            </div>
          </div>

          {/* Card 3: Portfolio */}
          <div
            className="csm-card-item csm-portfolio-mockup-card csm-clickable-card"
            onClick={() => handleOpenImage('STUDIO — RETRO FUTURISM', 'High-Fashion Editorial Portfolio', 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=1400&q=90', 'Editorial Web Design Concept & Modern High-Fashion Showcase')}
            title="Click to view full image"
          >
            <div className="csm-portfolio-top-bar">
              <span className="csm-pill-badge csm-pill-badge-inline">Portfolio</span>
              <div className="csm-window-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
            <div className="csm-portfolio-frame">
              <div className="csm-portfolio-navbar">
                <span className="csm-portfolio-logo-text">STUDIO</span>
                <div className="csm-portfolio-nav-links">
                  <span>HOME</span>
                  <span>PORTFOLIO</span>
                  <span>ABOUT</span>
                </div>
              </div>
              <div className="csm-portfolio-header-block">
                <h4 className="csm-portfolio-title-text">RETRO FUTURISM</h4>
              </div>
              <div className="csm-portfolio-img-container">
                <img
                  src="https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=800&q=80"
                  alt="Editorial model"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>

        {/* ────── COLUMN 2 ────── */}
        <div className="csm-col">
          {/* Card 1: Testimonial Card 1 (Athikesavan S) */}
          <div className="csm-card-item csm-testimonial-card">
            <p className="csm-quote-body">
              “Santhosh's full-stack systems take out a lot of manual work. The bespoke website &amp; CRM platform he built was spot on – our operations scaled effortlessly.”
            </p>
            <div
              className="csm-author-row"
              onClick={() => handleOpenImage('Athikesavan S', 'Founder Profile', '/athikesavan.jpeg', 'Founder of How Form • Verified Client Testimonial')}
              title="Click to view photo of Athikesavan S"
            >
              <div className="csm-author-pic-wrap">
                <img
                  src="/athikesavan.jpeg"
                  alt="Athikesavan S"
                  className="csm-author-pic csm-author-pic-hd"
                  loading="lazy"
                  onError={(e) => { e.currentTarget.src = '/athikeshvan.jpeg'; }}
                />
              </div>
              <div className="csm-author-meta-col">
                <h5 className="csm-author-meta-name">Athikesavan S</h5>
                <p className="csm-author-meta-role">Founder of How Form</p>
              </div>
            </div>
          </div>

          {/* Card 2: Veterinary Mobile App (POPVET) */}
          <div
            className="csm-card-item csm-vet-mobile-card csm-clickable-card"
            onClick={() => handleOpenImage('POPVET — Holistic Veterinary Care', 'Veterinary Healthcare App', 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=1400&q=90', 'Consultations spécialisées sur Amiens & Téléconseils • Mobile Platform')}
            title="Click to view full image"
          >
            <span className="csm-pill-badge">Veterinary</span>
            <img
              src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80"
              alt="Hound dog"
              className="csm-vet-photo-bg"
              loading="lazy"
            />
            <div className="csm-vet-top-bar">
              <span className="csm-vet-logo-text">POPVET</span>
              <div className="csm-vet-burger-icon">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
            <div className="csm-vet-bottom-overlay">
              <h4 className="csm-vet-heading-big">POPVET</h4>
              <p className="csm-vet-desc-paragraph">
                Soigner avec bienveillance, protéger avec la nature : mon expertise vétérinaire holistique et personnalisée pour le bien-être de vos compagnons.
              </p>
              <div className="csm-vet-action-pill">
                Consultations spécialisées sur Amiens &amp; Téléconseils
              </div>
            </div>
          </div>

          {/* Card 3: Testimonial Card 2 (Mano) */}
          <div className="csm-card-item csm-testimonial-card">
            <p className="csm-quote-body">
              “With Santhosh's Full-Stack Engineering, it was another world – I explained what our SaaS required, and he delivered flawlessly. We had our entire system running in record time.”
            </p>
            <div
              className="csm-author-row"
              onClick={() => handleOpenImage('Mano', 'Client Testimonial', '/mano.jpeg', 'CEO • Tech Services • Verified Client Testimonial')}
              title="Click to view photo of Mano"
            >
              <div className="csm-author-pic-wrap">
                <img
                  src="/mano.jpeg"
                  alt="Mano"
                  className="csm-author-pic csm-author-pic-hd"
                  loading="lazy"
                />
              </div>
              <div className="csm-author-meta-col">
                <h5 className="csm-author-meta-name">Mano</h5>
                <p className="csm-author-meta-role">CEO • Tech Services</p>
              </div>
            </div>
          </div>
        </div>

        {/* ────── COLUMN 3 ────── */}
        <div className="csm-col">
          {/* Card 1: Booking Mockup */}
          <div
            className="csm-card-item csm-booking-mockup-card csm-clickable-card"
            onClick={() => handleOpenImage('JOSH & CO. — CLARITY LEVEL ACTIVATED', 'Live Experience & Booking App', 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1400&q=90', 'High-Converting Reservation & User Authentication Experience')}
            title="Click to view full image"
          >
            <span className="csm-pill-badge">Booking</span>
            <img
              src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80"
              alt="Forest backdrop"
              className="csm-booking-forest-bg"
              loading="lazy"
            />
            <div className="csm-booking-white-box">
              <div className="csm-booking-mini-nav">
                <span>JOSH &amp; CO.</span>
                <span>LIVE EXPERIENCE</span>
              </div>
              <div className="csm-booking-main-flex">
                <div>
                  <h4 className="csm-booking-title-bold">
                    CLARITY<br />LEVEL<br />ACTIVATED.
                  </h4>
                  <span className="csm-booking-green-btn">Sign In</span>
                </div>
                <div className="csm-booking-user-img">
                  <img
                    src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=200&q=80"
                    alt="Booking avatar"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Bakery Business Video */}
          <div
            className="csm-card-item csm-portrait-video-card"
            onClick={() => handleOpenVideo('Artisan Bakery Mobile App & Automated Ordering', 'App & eCommerce', '/bakery.mp4')}
            title="Click to watch video"
          >
            <span className="csm-play-trigger" title="Play Video">
              <svg viewBox="0 0 24 24">
                <polygon points="6 3 20 12 6 21 6 3" />
              </svg>
            </span>
            <video
              src="/bakery.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="csm-portrait-video"
            />
            <div className="csm-portrait-gradient" />
            <div className="csm-portrait-label-box">
              <p className="csm-portrait-title">Bakery<br />business</p>
            </div>
          </div>

          {/* Card 3: eCommerce Card */}
          <div
            className="csm-card-item csm-luxury-ecom-card csm-clickable-card"
            onClick={() => handleOpenImage('UBELLE — Six collections. One quiet hand.', 'eCommerce & Luxury Jewelry', 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1400&q=90', 'Rings, Necklaces & Earrings • Bespoke Fine Jewelry Storefront')}
            title="Click to view full showcase"
          >
            <span className="csm-pill-badge">eCommerce</span>
            <div>
              <p className="csm-ecom-brand-tag">UBELLE</p>
              <h4 className="csm-ecom-main-title">
                Six collections.<br />
                <span className="csm-ecom-italic-red">One quiet hand.</span>
              </h4>
            </div>
            <div className="csm-ecom-divider-list">
              <div className="csm-ecom-list-line">Rings</div>
              <div className="csm-ecom-list-line">Necklaces</div>
              <div className="csm-ecom-list-line">Earrings</div>
            </div>
          </div>
        </div>

        {/* ────── COLUMN 4 ────── */}
        <div className="csm-col">
          {/* Card 1: Digital Design Agency Video / Image */}
          <div
            className="csm-card-item csm-portrait-video-card"
            onClick={() => handleOpenVideo('Digital Design Agency Cloud Platform', 'Web & SaaS', '/about1.mp4')}
            title="Click to watch video"
          >
            <span className="csm-play-trigger" title="Play Video">
              <svg viewBox="0 0 24 24">
                <polygon points="6 3 20 12 6 21 6 3" />
              </svg>
            </span>
            <img
              src="/markettinghome2.jpg"
              alt="Digital design agency showcase"
              className="csm-portrait-img"
              loading="lazy"
            />
            <div className="csm-portrait-gradient" />
            <div className="csm-portrait-label-box">
              <p className="csm-portrait-title">Digital design<br />agency</p>
            </div>
          </div>

          {/* Card 2: Testimonial Card 3 (Nallamuthu) */}
          <div className="csm-card-item csm-testimonial-card">
            <p className="csm-quote-body">
              “His full-stack engineering engine with AI makes development incredibly fast. I can quickly design, prototype, and launch complex systems without wasting time.”
            </p>
            <div
              className="csm-author-row"
              onClick={() => handleOpenImage('Nallamuthu', 'Client Testimonial', '/nallamuthu.jpeg', 'Managing Director • Verified Client Testimonial')}
              title="Click to view photo of Nallamuthu"
            >
              <div className="csm-author-pic-wrap">
                <img
                  src="/nallamuthu.jpeg"
                  alt="Nallamuthu"
                  className="csm-author-pic csm-author-pic-hd"
                  loading="lazy"
                />
              </div>
              <div className="csm-author-meta-col">
                <h5 className="csm-author-meta-name">Nallamuthu</h5>
                <p className="csm-author-meta-role">Managing Director</p>
              </div>
            </div>
          </div>

          {/* Card 3: Restaurant Video Card */}
          <div
            className="csm-card-item csm-portrait-video-card"
            onClick={() => handleOpenVideo('Fine Dining Restaurant & Hospitality Platform', 'Hospitality & Web', '/restarund.mp4')}
            title="Click to watch video"
          >
            <span className="csm-pill-badge">Restaurant</span>
            <span className="csm-play-trigger" title="Play Video">
              <svg viewBox="0 0 24 24">
                <polygon points="6 3 20 12 6 21 6 3" />
              </svg>
            </span>
            <video
              src="/restarund.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="csm-portrait-video"
            />
            <div className="csm-portrait-gradient" />
            <div className="csm-portrait-label-box">
              <p className="csm-portrait-title">Restaurant &amp;<br />Dining</p>
            </div>
          </div>
        </div>

      </div>

      {/* ── UNIFIED MEDIA MODAL POPUP (BIG IMAGE & VIDEO ACROSS ALL MEDIA SCREENS) ── */}
      {activeModal && (
        <div className="csm-modal-backdrop" onClick={handleCloseModal} role="dialog" aria-modal="true">
          <div className="csm-modal-content" onClick={(e) => e.stopPropagation()}>
            {/* Top Bar with Category & Prominent Close Button */}
            <div className="csm-modal-header-bar">
              <div className="csm-modal-badge">
                <span className="csm-modal-live-pulse" />
                <span>{activeModal.category || (activeModal.type === 'image' ? 'Image Preview' : 'Client Case Study')}</span>
              </div>
              <button
                type="button"
                className="csm-modal-close"
                onClick={handleCloseModal}
                aria-label="Close modal"
              >
                <span className="csm-close-text">Close</span>
                <span className="csm-close-icon">&times;</span>
              </button>
            </div>

            {/* Content Box: Video or Big Image */}
            {activeModal.type === 'video' ? (
              <div className="csm-modal-video-box">
                <video
                  className="csm-modal-video"
                  src={activeModal.src}
                  autoPlay
                  controls
                  playsInline
                />
              </div>
            ) : (
              <div className="csm-modal-image-box">
                <img
                  className="csm-modal-image"
                  src={activeModal.src}
                  alt={activeModal.title || 'Preview'}
                />
              </div>
            )}

            {/* Bottom Caption & Action Buttons */}
            <div className="csm-modal-caption">
              <div className="csm-modal-caption-text">
                <h4>{activeModal.title}</h4>
                <p>{activeModal.subtitle || `${activeModal.category || 'Client Project'} • Full-Stack Case Study`}</p>
              </div>
              <div className="csm-modal-actions-group">
                {activeModal.type === 'image' && (
                  <a
                    href={activeModal.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="csm-modal-hd-btn"
                    title="Open full resolution original image"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M15 3h6v6"></path>
                      <path d="M10 14L21 3"></path>
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    </svg>
                    <span>Full Size</span>
                  </a>
                )}
                <Link
                  to="/project"
                  className="csm-modal-action-btn"
                  onClick={handleCloseModal}
                >
                  <span>View Project Specs</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
