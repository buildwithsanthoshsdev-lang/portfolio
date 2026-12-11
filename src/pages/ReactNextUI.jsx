import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaChevronRight,
  FaChevronLeft,
  FaHeart,
  FaPlay,
  FaChartLine,
  FaSlidersH,
  FaSyncAlt,
  FaBolt,
  FaCheckCircle,
  FaCode,
  FaLayerGroup,
  FaServer
} from 'react-icons/fa';
import '../styles/ReactNextUI.css';

export default function ReactNextUI() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeAccordion, setActiveAccordion] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'React 19 & Next.js 15 UI Architecture | Santhosh S Portfolio';
  }, []);

  // 3 Carousel slides matching reference format - 100% focused on React 19 & Next.js 15 UI
  const slides = [
    {
      title: 'Be discovered with sub-50ms edge delivery',
      image: '/react_be_discovered.jpg',
      statNumber: '59%',
      statLabel: 'faster First Input Delay (FID) & Core Web Vitals score with React 19 concurrent scheduling.*'
    },
    {
      title: 'Showcase dynamic video & streaming UI',
      image: '/react_streetwear.jpg',
      statNumber: '3.4x',
      statLabel: 'higher user session duration with React 19 Suspense streaming and instant skeleton states.*'
    },
    {
      title: 'Drive conversions with one-click Server Actions',
      image: '/react_hero_gardener.jpg',
      statNumber: '42%',
      statLabel: 'reduction in checkout drop-off using zero-latency optimistic server action updates.*'
    }
  ];

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // 4 Accordion Items matching reference layout - React 19 & Next.js 15 Architecture
  const accordionItems = [
    {
      title: 'Automate edge routing & middleware.',
      content:
        'Execute authentication verification, geo-distributed edge caching, and automated dynamic route resolution with sub-10ms latency overhead before requests ever reach origin servers.',
      linkText: 'Learn more',
      route: '/solutions'
    },
    {
      title: 'Streaming server-side rendering (SSR).',
      content:
        'Stream high-priority UI shells and hero content immediately while heavy database queries resolve asynchronously in parallel using React 19 Suspense boundaries.',
      linkText: 'Learn more',
      route: '/full-stack-web-apps'
    },
    {
      title: 'Type-safe data contracts with end-to-end schemas.',
      content:
        'Enforce strict schema validation and autocompletion from database models directly into React 19 server and client components with zero runtime drift or serialization bugs.',
      linkText: 'Learn more',
      route: '/full-stack-web-apps'
    },
    {
      title: 'Zero-hydration server primitives & compiler speed.',
      content:
        'Leverage the new React 19 Compiler to eliminate unnecessary component re-renders automatically without manual useMemo or useCallback wrappers, keeping client bundles featherlight.',
      linkText: 'Learn more',
      route: '/certificate'
    }
  ];

  return (
    <div className="rn-page-container">
      {/* ── 1. HERO SECTION ── */}
      <section className="rn-hero-section">
        <div className="rn-section-inner rn-hero-grid">
          <div className="rn-hero-content">
            <span className="rn-eyebrow">React &amp; Next.js</span>
            <h1 className="rn-hero-title">
              Turn performance<br />into online sales
            </h1>
            <p className="rn-hero-subtitle">
              Connect shoppers to your products with high-speed engineering from Santhosh—helping
              to turn awareness into buying actions along the customer journey with React Server Components,
              Turbopack, and partial pre-rendering.
            </p>
            <div className="rn-hero-cta-group">
              <Link to="/offer" className="rn-btn-primary">
                Start now
              </Link>
              <button
                type="button"
                className="rn-btn-link"
                onClick={() => {
                  const el = document.getElementById('rn-benefits');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>Learn more</span>
                <FaChevronRight size={12} />
              </button>
            </div>
          </div>

          <div className="rn-hero-media-wrapper">
            <div className="rn-hero-image-frame">
              <video
                src="/Web Development.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="rn-hero-video"
              />
            </div>


            {/* Overlaid "Shop now" Action & Reactions */}
            <div className="rn-hero-action-overlay">
              <div className="rn-hero-reactions-pill">
                <FaHeart style={{ color: '#ef4444' }} />
                <span>99+ Score</span>
              </div>
              <Link to="/offer" className="rn-hero-shop-pill">
                Shop now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. 4-GRID BENEFITS SECTION ── */}
      <section className="rn-benefits-section" id="rn-benefits">
        <div className="rn-section-inner">
          <div className="rn-section-heading-wrapper">
            <span className="rn-eyebrow">Benefits</span>
            <h2 className="rn-section-title">
              Drive more sales with tools built for your business.
            </h2>
          </div>

          <div className="rn-benefits-grid">
            {/* Card 1 */}
            <div className="rn-benefit-card">
              <div className="rn-benefit-icon-box">
                <FaSyncAlt />
              </div>
              <h3 className="rn-benefit-title">Choose how to manage your product data.</h3>
              <p className="rn-benefit-desc">
                Sync your existing product catalogue or create a new one to unlock dynamic formats across React 19 Server Components and Next.js 15 App Router.
              </p>
              <Link to="/full-stack-web-apps" className="rn-card-link">
                <span>Learn more</span>
                <FaArrowRight size={12} />
              </Link>
            </div>

            {/* Card 2 */}
            <div className="rn-benefit-card">
              <div className="rn-benefit-icon-box">
                <FaBolt />
              </div>
              <h3 className="rn-benefit-title">Create and meet demand.</h3>
              <p className="rn-benefit-desc">
                Find new customers and re-engage interested shoppers with personalized UI feeds powered by Next.js 15 edge streaming and partial pre-rendering.
              </p>
              <Link to="/ecommerce-stores" className="rn-card-link">
                <span>Learn more</span>
                <FaArrowRight size={12} />
              </Link>
            </div>

            {/* Card 3 */}
            <div className="rn-benefit-card">
              <div className="rn-benefit-icon-box">
                <FaSlidersH />
              </div>
              <h3 className="rn-benefit-title">Optimise what matters most.</h3>
              <p className="rn-benefit-desc">
                Deliver responsive interfaces to people most likely to take action, whether that's browsing, adding to cart, or purchasing with instant Server Actions.
              </p>
              <Link to="/marketing" className="rn-card-link">
                <span>Learn more</span>
                <FaArrowRight size={12} />
              </Link>
            </div>

            {/* Card 4 */}
            <div className="rn-benefit-card">
              <div className="rn-benefit-icon-box">
                <FaChartLine />
              </div>
              <h3 className="rn-benefit-title">Measure your full campaign impact.</h3>
              <p className="rn-benefit-desc">
                Gain deep insights into how your web application drives online conversions with Core Web Vitals telemetry, sub-second LCP, and zero CLS layout metrics.
              </p>
              <Link to="/certificate" className="rn-card-link">
                <span>Learn more</span>
                <FaArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. MID QUESTION BANNER SECTION ── */}
      <section className="rn-mid-banner-section">
        <div className="rn-section-inner rn-mid-banner-grid">
          <h2 className="rn-mid-banner-title">
            How do React 19 &amp; Next.js 15 UI solutions help you reach your online sales goals?
          </h2>
          <div className="rn-mid-banner-content">
            <p>
              Learn how modern businesses use React 19 and Next.js 15 architectures to find new customers,
              boost checkout speed, and grow their online sales with zero-latency streaming interfaces.
            </p>
            <Link to="/project" className="rn-btn-link">
              <span>Read our case studies</span>
              <FaArrowRight size={12} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 4. CAROUSEL SHOWCASE SECTION ("Meet customers at every buying moment") ── */}
      <section className="rn-carousel-section">
        <div className="rn-section-inner">
          <div className="rn-carousel-header">
            <div className="rn-section-heading-wrapper" style={{ marginBottom: 0 }}>
              <h2 className="rn-section-title">
                Meet customers at every buying moment with the right e-commerce tools.
              </h2>
            </div>
            <div className="rn-carousel-controls">
              <button
                type="button"
                className="rn-carousel-nav-btn"
                onClick={handlePrevSlide}
                aria-label="Previous slide"
              >
                <FaChevronLeft />
              </button>
              <button
                type="button"
                className="rn-carousel-nav-btn"
                onClick={handleNextSlide}
                aria-label="Next slide"
              >
                <FaChevronRight />
              </button>
            </div>
          </div>

          <div className="rn-carousel-slider-track">
            <div className="rn-carousel-card">
              <h3 className="rn-carousel-card-title">{slides[currentSlide].title}</h3>
              <div className="rn-carousel-image-box">
                <img
                  src={slides[currentSlide].image}
                  alt={slides[currentSlide].title}
                />
                <div className="rn-carousel-stat-pill">
                  <strong>{slides[currentSlide].statNumber}</strong>
                  <span>{slides[currentSlide].statLabel}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="rn-carousel-dots">
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`rn-carousel-dot ${idx === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. SPLIT FEATURE SECTION (Yoga Mountain Story Mockup) ── */}
      <section className="rn-split-feature-section">
        <div className="rn-section-inner rn-split-feature-grid">
          <div className="rn-hero-content">
            <span className="rn-eyebrow">Get started</span>
            <h2 className="rn-section-title" style={{ marginBottom: '18px' }}>
              Discover how to uplevel your online sales strategy with tools from React 19.
            </h2>
            <p className="rn-hero-subtitle">
              Tap into innovative formats like React 19 concurrent transitions, useActionState,
              and dynamic product experiences that adapt to every shopper in real time.
            </p>
            <Link to="/offer" className="rn-btn-link">
              <span>Get started with React 19 &amp; Next.js 15</span>
              <FaChevronRight size={12} />
            </Link>
          </div>

          <div className="rn-split-media-card">
            <img
              src="/react_yoga_pose.jpg"
              alt="Discover how to uplevel your online sales strategy with React 19 UI"
            />
            <div className="rn-story-overlay-tag">
              <span className="rn-story-tag-dot"></span>
              <span>React 19 &amp; Next.js 15</span>
            </div>
            <div className="rn-story-frame-overlay">
              <div className="rn-story-bottom-action">Shop now</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. INTERACTIVE ACCORDION FEATURE SECTION (Shopping Journey) ── */}
      <section className="rn-accordion-section">
        <div className="rn-section-inner">
          <div className="rn-accordion-header">
            <span className="rn-eyebrow">Explore</span>
            <h2 className="rn-section-title">
              Explore solutions for every stage of the shopping journey.
            </h2>
            <p className="rn-accordion-subtitle">Discover e-commerce from various angles</p>
          </div>

          <div className="rn-accordion-grid">
            {/* Left Image Card with React 19 badge */}
            <div className="rn-accordion-visual-wrapper">
              <img
                src="/react_streetwear.jpg"
                alt="Explore solutions for every stage of the shopping journey"
              />
              <div className="rn-visual-pill-overlay">
                <div className="rn-pill-meta-brand">
                  <FaBolt style={{ color: '#0064e0' }} />
                  <span>React 19 &amp; Next.js 15 UI</span>
                </div>
                <div className="rn-pill-meta-reactions">
                  <FaHeart />
                  <span style={{ color: '#475569', fontWeight: 600 }}>100% Core Vitals</span>
                </div>
              </div>
            </div>

            {/* Right Accordion List */}
            <div className="rn-accordion-list">
              {accordionItems.map((item, idx) => {
                const isOpen = activeAccordion === idx;
                return (
                  <div
                    key={idx}
                    className={`rn-accordion-item ${isOpen ? 'open' : ''}`}
                    onClick={() => setActiveAccordion(isOpen ? -1 : idx)}
                  >
                    <button
                      type="button"
                      className="rn-accordion-trigger"
                      aria-expanded={isOpen}
                    >
                      <h3 className="rn-accordion-item-title">{item.title}</h3>
                      <FaChevronRight
                        style={{
                          transform: isOpen ? 'rotate(90deg)' : 'none',
                          transition: 'transform 0.25s ease',
                          color: isOpen ? '#0064e0' : '#94a3b8'
                        }}
                      />
                    </button>
                    <div className="rn-accordion-body">
                      <p className="rn-accordion-text">{item.content}</p>
                      <Link
                        to={item.route}
                        className="rn-card-link"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span>{item.linkText}</span>
                        <FaArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. RESOURCES SPLIT (Gradient Card UI Mockup) ── */}
      <section className="rn-resources-hero-section">
        <div className="rn-section-inner rn-resources-grid">
          <div className="rn-resources-content">
            <span className="rn-eyebrow">Resources</span>
            <h2 className="rn-section-title" style={{ marginBottom: '18px' }}>
              Learn more about e-commerce tools from React 19 &amp; Next.js 15.
            </h2>
            <p className="rn-hero-subtitle">
              Explore free courses, code guides, and technical implementation blueprints to help you
              set up catalogues, launch high-performing storefronts, and scale your brand.
            </p>
            <Link to="/certificate" className="rn-btn-link">
              <span>Explore developer blueprints &amp; certifications</span>
              <FaChevronRight size={12} />
            </Link>
          </div>

          <div className="rn-resources-gradient-box">
            <div className="rn-ui-mockup-wrapper">
              {/* React 19 & Next.js 15 Badge */}
              <div className="rn-ui-badge-overlay">
                <FaCode style={{ fontSize: '14px' }} />
                <span>React 19 &amp; Next.js 15</span>
              </div>
              <div className="rn-ui-main-card">
                <div className="rn-ui-card-video-header">
                  <FaPlay style={{ fontSize: '22px', color: '#0064e0' }} />
                </div>
                <div className="rn-ui-grid-skeletons">
                  <div className="rn-ui-skeleton-item"></div>
                  <div className="rn-ui-skeleton-item"></div>
                  <div className="rn-ui-skeleton-item"></div>
                  <div className="rn-ui-skeleton-item"></div>
                  <div className="rn-ui-skeleton-item"></div>
                  <div className="rn-ui-skeleton-item"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
