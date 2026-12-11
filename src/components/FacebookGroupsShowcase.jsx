import React from 'react';
import './FacebookGroupsShowcase.css';

export default function FacebookGroupsShowcase() {
  return (
    <section className="fb-groups-section">
      <div className="fb-groups-container">
        
        {/* Left Text & CTA Column */}
        <div className="fb-groups-left">
          <span className="fb-groups-tag">Facebook Marketing &amp; Community Growth</span>
          <h2 className="fb-groups-title">
            Scale <span className="fb-brand-color">Facebook</span> Marketing Engines<span className="hm-dot">.</span>
          </h2>
          <p className="fb-groups-desc">
            Leverage Meta Groups &amp; Facebook Page marketing to foster customer trust, drive organic brand authority, and accelerate paid ad conversion velocity.
          </p>
          
          <a href="mailto:buildwithsanthosh.s.dev@gmail.com" className="fb-groups-cta-card">
            <div className="fb-logo-icon">
              <i className="fa-brands fa-facebook-f"></i>
            </div>
            <span className="fb-cta-text">Learn more about Facebook Marketing</span>
            <i className="fa-solid fa-arrow-right fb-arrow-icon"></i>
          </a>
        </div>

        {/* Right Visual Overlapping Cards Column */}
        <div className="fb-groups-right">
          <div className="fb-groups-stage">
            
            {/* 1. Bottom Left Group Card */}
            <div className="fb-card-group-profile">
              <div className="fb-group-img-wrapper">
                <img src="/markettinghome1.jpg" alt="Enterprise Growth Community" className="fb-group-img" />
              </div>
              <div className="fb-group-info">
                <h3 className="fb-group-name">Meta Ad Performance Engine</h3>
                <span className="fb-group-meta">Verified Community · 108,000 members</span>
                <button className="fb-join-btn">
                  Join Community
                </button>
              </div>
            </div>

            {/* 2. Top Right Overlapping Discussion Card */}
            <div className="fb-card-discussion">
              
              {/* Comment 1 */}
              <div className="fb-comment-item">
                <img src="/i am3.png" alt="Rob Greer" className="fb-comment-avatar" />
                <div className="fb-comment-content">
                  <span className="fb-comment-author">Rob Greer</span>
                  <p className="fb-comment-text">How are top agencies achieving 4.8x ROAS on Meta custom lookalikes?</p>
                  <div className="fb-comment-footer">
                    <span className="fb-action">Like</span>
                    <span className="fb-action">Reply</span>
                    <div className="fb-reaction-count">
                      <span>18</span>
                      <i className="fa-solid fa-thumbs-up fb-react-like"></i>
                    </div>
                  </div>
                </div>
              </div>

              {/* Comment 2 */}
              <div className="fb-comment-item">
                <img src="/i am2.png" alt="Jill Darcy" className="fb-comment-avatar" />
                <div className="fb-comment-content">
                  <span className="fb-comment-author">Jill Darcy</span>
                  <p className="fb-comment-text">Combine high-converting video creatives with automated lead telemetry funnels!</p>
                  <div className="fb-comment-footer">
                    <span className="fb-action">Like</span>
                    <span className="fb-action">Reply</span>
                    <div className="fb-reaction-count">
                      <span>14</span>
                      <i className="fa-solid fa-heart fb-react-heart"></i>
                      <i className="fa-solid fa-thumbs-up fb-react-like"></i>
                    </div>
                  </div>
                </div>
              </div>

              {/* Comment 3 */}
              <div className="fb-comment-item">
                <img src="/i am4.png" alt="Webnovas Performance Studio" className="fb-comment-avatar" />
                <div className="fb-comment-content">
                  <span className="fb-comment-author">Webnovas Performance Studio</span>
                  <p className="fb-comment-text">
                    Hey Rob! We engineer precision Meta ad campaigns with dynamic funnel retargeting. Check out our Page for client case studies &amp; verified proof!
                  </p>
                  <div className="fb-comment-footer">
                    <span className="fb-action">Like</span>
                    <span className="fb-action">Reply</span>
                    <div className="fb-reaction-count">
                      <span>29</span>
                      <i className="fa-solid fa-heart fb-react-heart"></i>
                      <i className="fa-solid fa-thumbs-up fb-react-like"></i>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
