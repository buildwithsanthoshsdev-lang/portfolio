import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AdFormatsShowcase from '../components/AdFormatsShowcase';
import InstagramCreativeShowcase from '../components/InstagramCreativeShowcase';
import ConversationsShowcase from '../components/ConversationsShowcase';
import FacebookGroupsShowcase from '../components/FacebookGroupsShowcase';
import MessengerShowcase from '../components/MessengerShowcase';
import '../styles/Home.css';
import './Marketing.css';

export default function Marketing() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="marketing-page-wrapper">
      {/* Hero Section (Meta / Instagram Business Ads Exact Format Match) */}
      <section className="mkt-hero-section">
        <div className="mkt-hero-container">
          <div className="mkt-hero-left">
            <h1 className="mkt-hero-title">
              Data-Driven <span className="gradient-highlight-text">Marketing Engines</span><span className="hm-dot">.</span>
            </h1>
            <p className="mkt-hero-desc">
              We provide complete Digital Growth services—including High-Intent Google &amp; Meta Ultra-Fast Engines, Technical SEO, High-Converting Funnels, Social Media Growth, and Precision ROI Tracking to scale enterprise revenue.
            </p>
            <div className="mkt-hero-ctas">
              <a href="mailto:buildwithsanthosh.s.dev@gmail.com" className="mkt-btn-outline-pill">
                GET STARTED
              </a>
              <Link to="/project" className="mkt-learn-more-link">
                LEARN MORE &rarr;
              </Link>
            </div>
          </div>

          <div className="mkt-hero-right-cards">
            {/* Main Creative Card 1 (with Boost Post Pill) */}
            <div className="mkt-ad-card card-main">
              <img
                src="/markettinghome1.jpg"
                alt="Digital Marketing Campaign markettinghome1"
                className="ad-card-img"
                loading="eager"
                decoding="async"
                fetchpriority="high"
              />
              <div className="ad-boost-pill">Boost Post</div>
            </div>

            {/* Top Right Story Card 2 */}
            <div className="mkt-ad-card card-story">
              <img
                src="/markettinghome2.jpg"
                alt="Social Media Ultra-Fast Engine markettinghome2"
                className="ad-card-img"
                loading="eager"
                decoding="async"
              />
            </div>

            {/* Bottom Right Product Card 3 */}
            <div className="mkt-ad-card card-product">
              <img
                src="/markettinghome3.jpg"
                alt="ROI Engine markettinghome3"
                className="ad-card-img"
                loading="eager"
                decoding="async"
              />
              <div className="ad-learn-pill">Learn more</div>
            </div>
          </div>
        </div>
      </section>

      {/* YouTube Ads, Gmail Ads & Formats Showcase */}
      <AdFormatsShowcase />

      {/* Instagram Creative Tools Showcase (Exact Format Match) */}
      <InstagramCreativeShowcase />

      {/* Do More With Conversations AI Showcase */}
      <ConversationsShowcase />

      {/* Facebook Groups & Community Showcase (Exact Format Match) */}
      <FacebookGroupsShowcase />

      {/* Meta Messenger Business Showcase (Exact Format Match) */}
      <MessengerShowcase />
    </div>
  );
}
