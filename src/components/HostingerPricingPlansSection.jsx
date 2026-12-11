import React from 'react';
import './HostingerPricingPlansSection.css';

export default function HostingerPricingPlansSection() {
  return (
    <section className="hpp-section-wrapper" aria-label="Web Development Plans & Architecture">
      <div className="hpp-container">

        {/* ── HEADER ── */}
        <div className="hpp-header-center">
          <h2 className="hpp-title">
            Choose the plan that matches what you need
          </h2>
          <p className="hpp-subtitle">
            Get the essentials for building, launching, selling, and managing online.
          </p>

          {/* Trust Guarantees */}
          <div className="hpp-trust-row">
            <div className="hpp-trust-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <span>30-day money-back guarantee</span>
            </div>

            <div className="hpp-trust-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 4 23 10 17 10" />
                <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
              </svg>
              <span>Cancel anytime</span>
            </div>

            <div className="hpp-trust-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
              </svg>
              <span>24/7 support</span>
            </div>
          </div>
        </div>

        {/* ── 3-CARD PRICING GRID ── */}
        <div className="hpp-cards-grid">

          {/* ──── CARD 1: STATIC WEBSITE (HTML, CSS, JS) ──── */}
          <div className="hpp-card hpp-card-white">
            <div className="hpp-card-top">
              <div className="hpp-card-header-row">
                <h3 className="hpp-plan-name">Static website</h3>
                <span className="hpp-discount-badge">75% off</span>
              </div>
              <p className="hpp-plan-desc">
                <strong>HTML, CSS, JS</strong> — Fast, modern static websites. Great for creators, portfolios, and small brands.
              </p>

              <div className="hpp-price-box">
                <span className="hpp-old-price">₹599</span>
                <div className="hpp-main-price-row">
                  <span className="hpp-price-val">₹149</span>
                  <span className="hpp-price-period">/mo</span>
                </div>
              </div>

              <a
                href="mailto:buildwithsanthosh.s.dev@gmail.com?subject=Inquiry:%20Static%20Website%20Plan%20(₹149/mo)"
                className="hpp-plan-btn hpp-btn-outline"
              >
                <span>Choose plan</span>
                <svg className="hpp-btn-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>

              <p className="hpp-renewal-note">
                Get 48 months for <strong>₹7,152</strong> (regular price ₹28,752).<br />Renews at ₹349/mo.
              </p>
            </div>

            <div className="hpp-divider" />

            <div className="hpp-features-body">
              <ul className="hpp-features-list">
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon">✓</span>
                  <span><strong>HTML5, CSS3 &amp; JavaScript</strong></span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon">✓</span>
                  <span className="hpp-dashed-term">Domain – free for 1 year</span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon">✓</span>
                  <span>20 GB SSD storage</span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon">✓</span>
                  <span>Free weekly backups</span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon">✓</span>
                  <span className="hpp-dashed-term">100% Mobile &amp; tablet responsive</span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon">✓</span>
                  <span className="hpp-dashed-term">Sub-second page speed &amp; SEO</span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon">✓</span>
                  <span>Free SSL security certificate</span>
                </li>
              </ul>

              <h4 className="hpp-group-title">Build with:</h4>
              <ul className="hpp-features-list">
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-feature-svg-icon">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
                    </svg>
                  </span>
                  <span className="hpp-dashed-term">AI Chatbot Integration</span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-feature-svg-icon">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                    </svg>
                  </span>
                  <span>Semantic HTML5 Layout</span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-feature-svg-icon">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                  </span>
                  <span className="hpp-dashed-term">Modern CSS3 &amp; JS animations</span>
                </li>
              </ul>

              <h4 className="hpp-group-title">Communicate &amp; grow:</h4>
              <ul className="hpp-features-list">
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon">✓</span>
                  <span className="hpp-dashed-term">2 mailboxes per website – free for 1 year</span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon">✓</span>
                  <span>Contact form &amp; lead capture API</span>
                </li>
              </ul>
            </div>
          </div>

          {/* ──── CARD 2: DYNAMIC WEBSITE (FRONTEND + BACKEND + DATABASE) ──── */}
          <div className="hpp-card hpp-card-featured">
            <div className="hpp-card-top">
              <div className="hpp-card-header-row">
                <h3 className="hpp-plan-name">Dynamic website</h3>
                <span className="hpp-discount-badge hpp-badge-featured">Special offer • 79% off</span>
              </div>
              <p className="hpp-plan-desc">
                <span className="hpp-dashed-term">Frontend + backend + database</span>, plus autonomous AI tools, cloud hosting &amp; priority support.
              </p>

              <div className="hpp-price-box">
                <span className="hpp-old-price">₹999</span>
                <div className="hpp-main-price-row">
                  <span className="hpp-price-val">₹249</span>
                  <span className="hpp-price-period">/mo</span>
                </div>
              </div>

              <a
                href="mailto:buildwithsanthosh.s.dev@gmail.com?subject=Inquiry:%20Dynamic%20Website%20Plan%20(₹249/mo)"
                className="hpp-plan-btn hpp-btn-solid"
              >
                <span>Choose plan</span>
                <svg className="hpp-btn-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>

              <p className="hpp-renewal-note">
                Get 48 months for <strong>₹11,952</strong> (regular price ₹47,952).<br />Renews at ₹549/mo.
              </p>
            </div>

            <div className="hpp-divider hpp-divider-dark" />

            <div className="hpp-features-body">
              <ul className="hpp-features-list">
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon hpp-check-blue">✓</span>
                  <span><strong className="hpp-dashed-term">Frontend + backend + database</strong></span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon hpp-check-blue">✓</span>
                  <span className="hpp-dashed-term">React 19 &amp; Next.js frontend</span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon hpp-check-blue">✓</span>
                  <span>PostgreSQL / Cloud database</span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon hpp-check-blue">✓</span>
                  <span className="hpp-dashed-term">Daily backups + easy data restore</span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon hpp-check-blue">✓</span>
                  <span>High-speed Cloud CDN included</span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon hpp-check-blue">✓</span>
                  <span className="hpp-dashed-term">Autonomous AI agent &amp; chatbot</span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon hpp-check-blue">✓</span>
                  <span className="hpp-dashed-term">Full technical SEO &amp; speed setup</span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon hpp-check-blue">✓</span>
                  <span>Priority 24/7 expert support</span>
                </li>
              </ul>

              <h4 className="hpp-group-title hpp-title-dark">Build with:</h4>
              <ul className="hpp-features-list">
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-feature-svg-icon hpp-icon-white">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="2" />
                      <path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14" />
                    </svg>
                  </span>
                  <span className="hpp-dashed-term">React 19 &amp; Next.js</span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-feature-svg-icon hpp-icon-white">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="16 18 22 12 16 6" />
                      <polyline points="8 6 2 12 8 18" />
                    </svg>
                  </span>
                  <span>Node.js &amp; Express backend API</span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-feature-svg-icon hpp-icon-white">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <ellipse cx="12" cy="5" rx="9" ry="3" />
                      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
                      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                    </svg>
                  </span>
                  <span className="hpp-dashed-term">PostgreSQL, Supabase or MongoDB</span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-feature-svg-icon hpp-icon-white">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                  </span>
                  <span>Autonomous AI Agent studio</span>
                </li>
              </ul>

              <h4 className="hpp-group-title hpp-title-dark">Communicate &amp; grow:</h4>
              <ul className="hpp-features-list">
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon hpp-check-blue">✓</span>
                  <span><strong className="hpp-dashed-term">Unlimited</strong> mailboxes per website – free for 1 year</span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon hpp-check-blue">✓</span>
                  <span>AI email marketing &amp; WhatsApp alerts</span>
                </li>
              </ul>

              {/* Callout Box at bottom */}
              <div className="hpp-why-box">
                <span className="hpp-why-title">Why this plan?</span>
                <p className="hpp-why-text">
                  A complete solution for dynamic projects. Everything included: React frontend, database backend, and autonomous AI.
                </p>
              </div>
            </div>
          </div>

          {/* ──── CARD 3: E-COMMERCE (PRODUCTS, CART, PAYMENT, ORDERS) ──── */}
          <div className="hpp-card hpp-card-white">
            <div className="hpp-card-top">
              <div className="hpp-card-header-row">
                <h3 className="hpp-plan-name">E-commerce</h3>
                <span className="hpp-discount-badge">71% off</span>
              </div>
              <p className="hpp-plan-desc">
                <strong>Products, cart, payment, orders</strong> — Dedicated online storefront with full automated commerce &amp; tracking.
              </p>

              <div className="hpp-price-box">
                <span className="hpp-old-price">₹1,999</span>
                <div className="hpp-main-price-row">
                  <span className="hpp-price-val">₹599</span>
                  <span className="hpp-price-period">/mo</span>
                </div>
              </div>

              <a
                href="mailto:buildwithsanthosh.s.dev@gmail.com?subject=Inquiry:%20E-Commerce%20(Products,%20Cart,%20Payment,%20Orders)%20Plan"
                className="hpp-plan-btn hpp-btn-outline"
              >
                <span>Choose plan</span>
                <svg className="hpp-btn-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>

              <p className="hpp-renewal-note">
                Get 48 months for <strong>₹28,752</strong> (regular price ₹95,952).<br />Renews at ₹1,199/mo.
              </p>
            </div>

            <div className="hpp-divider" />

            <div className="hpp-features-body">
              <ul className="hpp-features-list">
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon">✓</span>
                  <span><strong>Products &amp; inventory management</strong></span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon">✓</span>
                  <span className="hpp-dashed-term">Smart cart &amp; fast checkout</span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon">✓</span>
                  <span>Stripe, PayPal &amp; card payments</span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon">✓</span>
                  <span className="hpp-dashed-term">Automated orders &amp; tracking</span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon">✓</span>
                  <span>High-speed global CDN included</span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon">✓</span>
                  <span className="hpp-dashed-term">Discount coupons &amp; tax calculation</span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon">✓</span>
                  <span className="hpp-dashed-term">AI sales &amp; cart recovery bot</span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon">✓</span>
                  <span>Priority 24/7 expert support</span>
                </li>
              </ul>

              <h4 className="hpp-group-title">Build with:</h4>
              <ul className="hpp-features-list">
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-feature-svg-icon">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="9" cy="21" r="1" />
                      <circle cx="20" cy="21" r="1" />
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                    </svg>
                  </span>
                  <span className="hpp-dashed-term">Headless Next.js Commerce</span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-feature-svg-icon">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                      <line x1="1" y1="10" x2="23" y2="10" />
                    </svg>
                  </span>
                  <span>Secure Payment Gateways</span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-feature-svg-icon">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                    </svg>
                  </span>
                  <span className="hpp-dashed-term">Automated Order Database</span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-feature-svg-icon">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                  </span>
                  <span>Node.js</span>
                </li>
              </ul>

              <h4 className="hpp-group-title">Communicate &amp; grow:</h4>
              <ul className="hpp-features-list">
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon">✓</span>
                  <span className="hpp-dashed-term">Unlimited mailboxes per website – free for 1 year</span>
                </li>
                <li className="hpp-feature-item hpp-feat-enabled">
                  <span className="hpp-check-icon">✓</span>
                  <span>AI email marketing &amp; automated invoices</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
