import React from 'react';
import './MessengerShowcase.css';

export default function MessengerShowcase() {
  return (
    <section className="msg-showcase-section" id="messenger-showcase">
      <div className="msg-showcase-container">
        
        {/* Left Text Content & Action */}
        <div className="msg-showcase-left">
          <div className="msg-brand-badge">
            <div className="msg-icon-circle">
              <svg 
                viewBox="0 0 24 24" 
                fill="none" 
                className="msg-svg-icon"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path 
                  d="M12 2C6.477 2 2 6.145 2 11.258c0 2.91 1.452 5.514 3.731 7.215V22l3.376-1.854c.91.252 1.88.389 2.893.389 5.523 0 10-4.145 10-9.258C22 6.145 17.523 2 12 2zm1.096 12.443l-2.584-2.763-5.04 2.763 5.544-5.887 2.648 2.763 4.976-2.763-5.544 5.887z" 
                  fill="#ffffff"
                />
              </svg>
            </div>
            <span className="msg-brand-name">Messenger</span>
          </div>

          <h2 className="msg-showcase-title">
            Grow your business with conversations on Messenger.
          </h2>

          <p className="msg-showcase-desc">
            Use Messenger to broaden your reach, connect with customers and deliver standout customer service.
          </p>

          <div className="msg-cta-wrapper">
            <a 
              href="mailto:buildwithsanthosh.s.dev@gmail.com" 
              className="msg-boost-btn"
            >
              <span>Boost post now</span>
            </a>
          </div>
        </div>

        {/* Right Visual Image & Floating Interactive UI Cards */}
        <div className="msg-showcase-right">
          <div className="msg-hero-frame">
            {/* Background Main Hero Portrait */}
            <img 
              src="/messenger_hero_model.png" 
              alt="Grow your business with conversations on Messenger" 
              className="msg-hero-img" 
            />

            {/* Overlay Product / Offer Card (Left Center) */}
            <div className="msg-product-card-overlay">
              {/* Circular Brand Avatar Badge */}
              <div className="msg-brand-avatar-badge">
                <span>M.G.</span>
              </div>

              {/* Product Grid Image */}
              <div className="msg-product-img-wrapper">
                <img 
                  src="/messenger_product_card.png" 
                  alt="Product grid offer" 
                  className="msg-product-img" 
                />
              </div>

              {/* Card Body & CTA */}
              <div className="msg-product-card-body">
                <p className="msg-product-offer-title">
                  Get 15% when you sign up for our newsletter
                </p>
                <a href="mailto:buildwithsanthosh.s.dev@gmail.com" className="msg-shop-btn">
                  Shop now
                </a>
              </div>
            </div>

            {/* Overlay Chat Bubble (Bottom Right) */}
            <div className="msg-chat-bubble-overlay">
              <span>Yes, please!</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}


