import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaChevronDown,
  FaShoppingBag,
  FaCreditCard,
  FaBolt,
  FaSyncAlt,
  FaShieldAlt,
  FaCheckCircle
} from 'react-icons/fa';
import {
  SiShopify,
  SiStripe,
  SiNextdotjs,
  SiReact,
  SiPostgresql,
  SiRedis,
  SiTailwindcss
} from 'react-icons/si';
import '../styles/HighConvertingECommerce.css';

export default function HighConvertingECommerce() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'High-Converting E-Commerce | Santhosh S Portfolio';
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="hce-page-wrapper">
      {/* ── 1. HERO SECTION (Meta for Business Clean White Header) ── */}
      <section className="hce-hero-section">
        <div className="hce-container">
          <div className="hce-hero-grid">
            <div className="hce-hero-content">
              <span className="hce-eyebrow">Enterprise Commerce</span>
              <h1 className="hce-hero-title">
                High-converting e-commerce platforms engineered to scale.
              </h1>
              <p className="hce-hero-description">
                Deliver sub-second page loads, frictionless 1-click checkout, and resilient multi-channel inventory pipelines built for modern online retail.
              </p>
              <div className="hce-hero-cta-group">
                <Link to="/offer" className="hce-btn-primary">
                  <span>Launch Your Store</span>
                  <FaArrowRight size={13} />
                </Link>
                <button
                  type="button"
                  className="hce-btn-outline"
                  onClick={() => scrollToSection('storefront')}
                >
                  <span>Explore Capabilities</span>
                  <FaChevronDown size={12} />
                </button>
              </div>
            </div>

            {/* Right: Pure Animated Professional White-Box Logo Showcase (NO WORDS, ONLY LOGOS) */}
            <div className="hce-white-logo-box" aria-label="E-Commerce Architecture Ecosystem">
              <div className="hce-visual-glow"></div>
              <div className="hce-visual-grid-bg"></div>

              {/* Connecting Bridge Line */}
              <div className="hce-center-connector"></div>

              {/* Core Duo: Stripe & Shopify */}
              <div className="hce-center-duo">
                <div className="hce-core-logo stripe" title="Stripe Payments">
                  <SiStripe size={66} />
                </div>
                <div className="hce-core-logo shopify" title="Shopify & Headless Commerce">
                  <SiShopify size={64} />
                </div>
              </div>

              {/* Orbiting Satellite Pure Logos */}
              <div className="hce-satellite-logo next" title="Next.js Storefront">
                <SiNextdotjs />
              </div>
              <div className="hce-satellite-logo react" title="React UI">
                <SiReact />
              </div>
              <div className="hce-satellite-logo redis" title="Redis Edge Cart">
                <SiRedis />
              </div>
              <div className="hce-satellite-logo postgres" title="PostgreSQL Orders">
                <SiPostgresql />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. SUBNAV ANCHOR BAR (Meta Style 3 Subnav Options) ── */}
      <nav className="hce-subnav-section" aria-label="E-Commerce Feature Navigation">
        <div className="hce-container">
          <div className="hce-subnav-track">
            <button
              type="button"
              className="hce-subnav-link"
              onClick={() => scrollToSection('storefront')}
            >
              1. Storefront &amp; Catalog Architecture
            </button>
            <button
              type="button"
              className="hce-subnav-link"
              onClick={() => scrollToSection('checkout')}
            >
              2. Checkout &amp; Conversion Optimization
            </button>
            <button
              type="button"
              className="hce-subnav-link"
              onClick={() => scrollToSection('inventory')}
            >
              3. Inventory &amp; Order Fulfillment
            </button>
          </div>
        </div>
      </nav>

      {/* ── 3. GROUP 1: STOREFRONT & CATALOG ARCHITECTURE ── */}
      <section className="hce-group-section" id="storefront">
        <div className="hce-container">
          <div className="hce-group-header">
            <span className="hce-eyebrow">Discovery &amp; Speed</span>
            <h2 className="hce-group-heading">
              Deliver blazing-fast catalog browsing that keeps shoppers engaged.
            </h2>
          </div>

          {/* Split 1 */}
          <div className="hce-split-item">
            <div>
              <h3 className="hce-split-title">Instant headless search &amp; multi-attribute faceted filters</h3>
              <p className="hce-split-desc">
                Enable customers to discover products in under 50ms with Algolia/Meilisearch indexes, dynamic price range sliders, category drill-downs, and real-time stock availability badges.
              </p>
              <Link to="/offer" className="hce-action-link">
                <span>Explore Catalog Architecture</span>
                <FaArrowRight size={13} />
              </Link>
            </div>

            {/* Pure White Box Logo Display */}
            <div className="hce-white-logo-box" aria-label="Storefront Core">
              <div className="hce-visual-glow"></div>
              <div className="hce-visual-grid-bg"></div>

              <div className="hce-center-connector"></div>

              <div className="hce-center-duo">
                <div className="hce-core-logo next" title="Next.js">
                  <SiNextdotjs size={64} color="#000000" />
                </div>
                <div className="hce-core-logo react" title="React">
                  <SiReact size={66} color="#61dafb" />
                </div>
              </div>

              <div className="hce-satellite-logo redis" title="Redis Caching">
                <SiRedis color="#dc382d" />
              </div>
              <div className="hce-satellite-logo postgres" title="PostgreSQL">
                <SiPostgresql color="#336791" />
              </div>
            </div>
          </div>

          {/* Split 2 (Reversed) */}
          <div className="hce-split-item reverse">
            <div>
              <h3 className="hce-split-title">Sub-1s Core Web Vitals &amp; mobile-first product detail pages</h3>
              <p className="hce-split-desc">
                Maximize mobile purchase velocity with next-gen image compression, responsive media carousels, customer review schema markup, and zero layout shift (CLS &lt; 0.05).
              </p>
              <Link to="/offer" className="hce-action-link">
                <span>Request Speed Audit</span>
                <FaArrowRight size={13} />
              </Link>
            </div>

            {/* Pure White Box Logo Display */}
            <div className="hce-white-logo-box" aria-label="Mobile Commerce">
              <div className="hce-visual-glow"></div>
              <div className="hce-visual-grid-bg"></div>

              <div className="hce-center-duo">
                <div className="hce-core-logo shopify" title="Shopify">
                  <SiShopify size={64} color="#95bf47" />
                </div>
                <div className="hce-core-logo stripe" title="Stripe">
                  <SiStripe size={66} color="#635bff" />
                </div>
              </div>

              <div className="hce-satellite-logo next" title="Next.js">
                <SiNextdotjs color="#000000" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. GROUP 2: CHECKOUT & CONVERSION OPTIMIZATION ── */}
      <section className="hce-group-section" id="checkout">
        <div className="hce-container">
          <div className="hce-group-header">
            <span className="hce-eyebrow">Revenue Optimization</span>
            <h2 className="hce-group-heading">
              Frictionless checkout that turns visitors into recurring buyers.
            </h2>
          </div>

          {/* Split 1 */}
          <div className="hce-split-item">
            <div>
              <h3 className="hce-split-title">1-Click Express checkout &amp; global payment methods</h3>
              <p className="hce-split-desc">
                Support Apple Pay, Google Pay, Klarna, PayPal, and credit card tokenization with Stripe Elements, cutting abandoned checkout drop-offs by up to 34%.
              </p>
              <Link to="/offer" className="hce-action-link">
                <span>View Payment Integrations</span>
                <FaArrowRight size={13} />
              </Link>
            </div>

            {/* Pure White Box Logo Display */}
            <div className="hce-white-logo-box" aria-label="Payment Infrastructure">
              <div className="hce-visual-glow"></div>
              <div className="hce-visual-grid-bg"></div>

              <div className="hce-center-duo">
                <div className="hce-core-logo stripe" title="Stripe">
                  <SiStripe size={66} color="#635bff" />
                </div>
                <div className="hce-core-logo shopify" title="Shopify">
                  <SiShopify size={64} color="#95bf47" />
                </div>
              </div>

              <div className="hce-satellite-logo redis" title="Redis Session">
                <SiRedis color="#dc382d" />
              </div>
            </div>
          </div>

          {/* Split 2 (Reversed) */}
          <div className="hce-split-item reverse">
            <div>
              <h3 className="hce-split-title">Automated abandoned cart recovery &amp; WhatsApp notifications</h3>
              <p className="hce-split-desc">
                Re-engage high-intent shoppers with event-driven email and WhatsApp alerts triggered within 30 minutes, featuring personalized cart links and dynamic discount coupons.
              </p>
              <Link to="/offer" className="hce-action-link">
                <span>Explore Abandoned Cart Automation</span>
                <FaArrowRight size={13} />
              </Link>
            </div>

            {/* Pure White Box Logo Display */}
            <div className="hce-white-logo-box" aria-label="Automation Core">
              <div className="hce-visual-glow"></div>
              <div className="hce-visual-grid-bg"></div>

              <div className="hce-center-connector"></div>

              <div className="hce-center-duo">
                <div className="hce-core-logo stripe" title="Stripe">
                  <SiStripe size={66} color="#635bff" />
                </div>
                <div className="hce-core-logo next" title="Next.js">
                  <SiNextdotjs size={64} color="#000000" />
                </div>
              </div>

              <div className="hce-satellite-logo postgres" title="PostgreSQL">
                <SiPostgresql color="#336791" />
              </div>
              <div className="hce-satellite-logo shopify" title="Shopify">
                <SiShopify color="#95bf47" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. GROUP 3: INVENTORY & ORDER FULFILLMENT ── */}
      <section className="hce-group-section" id="inventory">
        <div className="hce-container">
          <div className="hce-group-header">
            <span className="hce-eyebrow">Fulfillment &amp; Scale</span>
            <h2 className="hce-group-heading">
              Real-time multi-warehouse synchronization and order management.
            </h2>
          </div>

          {/* Split 1 */}
          <div className="hce-split-item">
            <div>
              <h3 className="hce-split-title">Distributed stock locking &amp; automated warehouse dispatch</h3>
              <p className="hce-split-desc">
                Eliminate overselling with Redis distributed lock transactions (Redlock), automatic webhook routing to fulfillment 3PL centers, and live parcel tracking links.
              </p>
              <Link to="/offer" className="hce-action-link">
                <span>Explore Inventory Architecture</span>
                <FaArrowRight size={13} />
              </Link>
            </div>

            {/* Pure White Box Logo Display */}
            <div className="hce-white-logo-box" aria-label="Inventory Engine">
              <div className="hce-visual-glow"></div>
              <div className="hce-visual-grid-bg"></div>

              <div className="hce-center-duo">
                <div className="hce-core-logo redis" title="Redis">
                  <SiRedis size={64} color="#dc382d" />
                </div>
                <div className="hce-core-logo postgres" title="PostgreSQL">
                  <SiPostgresql size={66} color="#336791" />
                </div>
              </div>

              <div className="hce-satellite-logo stripe" title="Stripe">
                <SiStripe color="#635bff" />
              </div>
              <div className="hce-satellite-logo shopify" title="Shopify">
                <SiShopify color="#95bf47" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. SECTION 6: RELATED CONTENT (3x2 Grid) ── */}
      <section className="hce-related-section">
        <div className="hce-container">
          <h2 className="hce-group-heading" style={{ textAlign: 'left', marginBottom: '24px' }}>
            Related solutions &amp; enterprise platforms
          </h2>

          <div className="hce-related-grid-3x2">
            <Link to="/custom-web-development" className="hce-related-item">
              <span className="hce-related-item-text">Custom Web Development</span>
              <FaArrowRight className="hce-related-item-arrow" />
            </Link>
            <Link to="/full-stack-web-apps" className="hce-related-item">
              <span className="hce-related-item-text">Full-Stack Web Apps</span>
              <FaArrowRight className="hce-related-item-arrow" />
            </Link>
            <Link to="/react-nextjs-ui" className="hce-related-item">
              <span className="hce-related-item-text">React 19 &amp; Next.js 15 UI</span>
              <FaArrowRight className="hce-related-item-arrow" />
            </Link>
            <Link to="/whatsapp-email-automation" className="hce-related-item">
              <span className="hce-related-item-text">WhatsApp &amp; Email Automation</span>
              <FaArrowRight className="hce-related-item-arrow" />
            </Link>
            <Link to="/microservices-auth" className="hce-related-item">
              <span className="hce-related-item-text">Microservices &amp; Auth</span>
              <FaArrowRight className="hce-related-item-arrow" />
            </Link>
            <Link to="/offer" className="hce-related-item">
              <span className="hce-related-item-text">Request Architecture Review</span>
              <FaArrowRight className="hce-related-item-arrow" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
