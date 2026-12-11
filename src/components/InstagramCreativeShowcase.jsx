import React, { useState } from 'react';
import './InstagramCreativeShowcase.css';

const creativeTabs = [
  {
    id: 'feed',
    icon: 'fa-solid fa-table-cells',
    tag: 'FEED',
    title: 'Instagram Feed Ultra-Fast Engine',
    desc: 'Engage your audience visually with high-impact feed posts that integrate seamlessly into customer feeds.',
    img: '/i am3.png',
    handle: 'cheer_ful_guy',
    caption: 'Scaling digital customer acquisition with high-converting marketing tech stacks and data-driven PPC funnels.'
  },
  {
    id: 'reels',
    icon: 'fa-solid fa-film',
    tag: 'REELS',
    title: 'Instagram Reels Video Ultra-Fast Engine',
    desc: 'Captivate high-intent mobile audiences with full-screen 9:16 vertical video reels engineered for maximum engagement and viral reach.',
    img: '/marketting1.png',
    handle: 'cheer_ful_guy',
    caption: 'Full-screen 9:16 vertical video reels engineered for maximum customer engagement and conversion velocity.'
  },
  {
    id: 'stories',
    icon: 'fa-regular fa-square-plus',
    tag: 'STORIES',
    title: 'Instagram Story Ultra-Fast Engine',
    desc: 'Share authentic, fast-paced 15-second vertical content that encourages direct customer interaction and instant swipe-up conversions.',
    img: '/marketting2.png',
    handle: 'cheer_ful_guy',
    caption: 'Authentic story engine placements driving high-intent mobile traffic to custom conversion landing pages.'
  },
  {
    id: 'messaging',
    icon: 'fa-regular fa-comment-dots',
    tag: 'DIRECT MESSAGING',
    title: 'Instagram Automated DM Funnels',
    desc: 'Start automated one-on-one sales conversations with high-intent prospects directly in Instagram Direct Messages.',
    img: '/marketting4.png',
    handle: 'cheer_ful_guy',
    caption: 'Automated 1-on-1 direct messaging pipelines connecting interested prospects with your sales team.'
  }
];

export default function InstagramCreativeShowcase() {
  const [activeTabId, setActiveTabId] = useState('feed');

  const activeTab = creativeTabs.find((t) => t.id === activeTabId) || creativeTabs[0];

  return (
    <section className="insta-creative-section">
      <div className="insta-creative-container">
        
        {/* Top Title */}
        <h2 className="insta-creative-main-title">
          Experiment with Instagram's creative tools to find what resonates with your community<span className="hm-dot">.</span>
        </h2>

        {/* 3-Column Showcase Layout */}
        <div className="insta-creative-body">
          
          {/* Column 1: Left Vertical Icon Tabs */}
          <div className="insta-icon-tabs-column">
            {creativeTabs.map((tab) => (
              <button
                key={tab.id}
                className={`insta-icon-tab-btn ${activeTabId === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTabId(tab.id)}
                aria-label={tab.tag}
                title={tab.title}
              >
                <i className={tab.icon}></i>
              </button>
            ))}
          </div>

          {/* Column 2: Center Dynamic Phone Frame Preview */}
          <div className="insta-preview-column">
            <div className="insta-ad-frame-wrapper">
              
              {/* FORMAT 1: FEED POST UI */}
              {activeTabId === 'feed' && (
                <div className="insta-post-card">
                  <div className="insta-post-header">
                    <div className="insta-avatar-ring">
                      <div className="insta-avatar-inner">
                        <img src="/i am3.png" alt="Avatar" className="insta-avatar-img" />
                      </div>
                    </div>
                    <div className="insta-post-user-meta">
                      <span className="insta-post-username">{activeTab.handle}</span>
                      <span className="insta-post-sponsored">Sponsored</span>
                    </div>
                    <div className="insta-post-more-btn">
                      <i className="fa-solid fa-ellipsis"></i>
                    </div>
                  </div>

                  <div className="insta-post-media">
                    <img src={activeTab.img} alt={activeTab.tag} className="insta-post-img" />
                    <div className="insta-tag-icon">
                      <i className="fa-solid fa-user"></i>
                    </div>
                  </div>

                  <div className="insta-post-footer">
                    <div className="insta-post-actions">
                      <div className="insta-left-actions">
                        <i className="fa-solid fa-heart liked-heart"></i>
                        <i className="fa-regular fa-comment"></i>
                        <i className="fa-regular fa-paper-plane"></i>
                      </div>
                      <div className="insta-right-action">
                        <i className="fa-regular fa-bookmark"></i>
                      </div>
                    </div>

                    <div className="insta-likes-count">14,280 likes</div>

                    <div className="insta-caption">
                      <strong>{activeTab.handle}</strong> {activeTab.caption}
                    </div>

                    <div className="insta-comments-link">View all 128 comments</div>
                  </div>
                </div>
              )}

              {/* FORMAT 2: REELS 9:16 VERTICAL UI */}
              {activeTabId === 'reels' && (
                <div className="insta-reels-card">
                  <div className="insta-reels-top-bar">
                    <span className="reels-title-text"><i className="fa-solid fa-film"></i> Reels</span>
                    <i className="fa-solid fa-camera reels-cam"></i>
                  </div>

                  <div className="insta-reels-bg">
                    <video
                      src="/insta.mp4"
                      className="reels-bg-img"
                      autoPlay
                      loop
                      muted
                      playsInline
                    />
                    
                    {/* Right Floating Actions */}
                    <div className="reels-right-actions">
                      <div className="reels-action-item">
                        <i className="fa-solid fa-heart reels-heart"></i>
                        <span>48.2k</span>
                      </div>
                      <div className="reels-action-item">
                        <i className="fa-solid fa-comment"></i>
                        <span>1.4k</span>
                      </div>
                      <div className="reels-action-item">
                        <i className="fa-solid fa-paper-plane"></i>
                        <span>892</span>
                      </div>
                      <div className="reels-action-item">
                        <i className="fa-solid fa-ellipsis"></i>
                      </div>
                      <div className="reels-disc-spinner">
                        <div className="disc-inner">
                          <img src="/i am3.png" alt="Avatar" className="insta-avatar-img" />
                        </div>
                      </div>
                    </div>

                    {/* Bottom User Metadata */}
                    <div className="reels-bottom-meta">
                      <div className="reels-user-row">
                        <div className="reels-avatar">
                          <img src="/i am3.png" alt="Avatar" className="insta-avatar-img" />
                        </div>
                        <span className="reels-username">{activeTab.handle}</span>
                        <span className="reels-follow-pill">Follow</span>
                      </div>
                      <p className="reels-caption-text">{activeTab.caption}</p>
                      <div className="reels-audio-row">
                        <i className="fa-solid fa-music"></i>
                        <span className="audio-marquee">Original Audio - Performance Studio</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* FORMAT 3: STORY 9:16 UI */}
              {activeTabId === 'stories' && (
                <div className="insta-story-card">
                  {/* Top Progress Bars */}
                  <div className="story-progress-bars">
                    <div className="progress-bar-fill done"></div>
                    <div className="progress-bar-fill active"></div>
                    <div className="progress-bar-fill"></div>
                  </div>

                  {/* Story Header */}
                  <div className="story-header">
                    <div className="story-avatar-ring">
                      <div className="story-avatar-inner">
                        <img src="/i am3.png" alt="Avatar" className="insta-avatar-img" />
                      </div>
                    </div>
                    <div className="story-meta">
                      <span className="story-username">{activeTab.handle}</span>
                      <span className="story-time">2h • Sponsored</span>
                    </div>
                    <i className="fa-solid fa-xmark story-close"></i>
                  </div>

                  {/* Story Image */}
                  <div className="story-bg">
                    <img src={activeTab.img} alt="Story Creative" className="story-bg-img" />
                  </div>

                  {/* Bottom Swipe Up CTA */}
                  <div className="story-bottom-cta">
                    <div className="swipe-up-arrow">
                      <i className="fa-solid fa-chevron-up"></i>
                    </div>
                    <a href="mailto:buildwithsanthosh.s.dev@gmail.com" className="story-cta-pill">
                      LEARN MORE
                    </a>
                  </div>
                </div>
              )}

              {/* FORMAT 4: DIRECT MESSAGING CHAT UI */}
              {activeTabId === 'messaging' && (
                <div className="insta-dm-card">
                  {/* Top DM Header */}
                  <div className="dm-header">
                    <i className="fa-solid fa-chevron-left dm-back"></i>
                    <div className="dm-user-info">
                      <div className="dm-avatar">
                        <img src="/i am3.png" alt="Avatar" className="insta-avatar-img" />
                        <span className="dm-online-dot"></span>
                      </div>
                      <div className="dm-text-meta">
                        <span className="dm-username">{activeTab.handle}</span>
                        <span className="dm-status">Active now</span>
                      </div>
                    </div>
                    <i className="fa-solid fa-circle-info dm-info"></i>
                  </div>

                  {/* Chat Bubbles */}
                  <div className="dm-chat-body">
                    <div className="dm-time-divider">Today 2:45 PM</div>

                    <div className="dm-bubble left-bubble">
                      Hey! We want to scale our ROI on Meta &amp; Google Ultra-Fast Engines.
                    </div>

                    <div className="dm-bubble right-bubble">
                      Hi there! We engineer high-converting PPC funnels &amp; automated audience telemetry. 🚀
                    </div>

                    <div className="dm-bubble right-bubble">
                      We deliver 4.8x ROAS with 100% SLA uptime. Click below to claim your growth audit!
                    </div>

                    <div className="dm-bubble left-bubble">
                      Sounds great! Let's get started.
                    </div>
                  </div>

                  {/* Bottom DM Input Bar */}
                  <div className="dm-input-bar">
                    <div className="dm-cam-circle"><i className="fa-solid fa-camera"></i></div>
                    <div className="dm-input-field">Message...</div>
                    <i className="fa-solid fa-microphone dm-icon"></i>
                    <i className="fa-regular fa-image dm-icon"></i>
                    <i className="fa-regular fa-heart dm-icon"></i>
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Column 3: Right Info & CTA */}
          <div className="insta-info-column">
            <span className="insta-pink-tag">{activeTab.tag}</span>
            <p className="insta-info-desc">{activeTab.desc}</p>
            <a href="mailto:buildwithsanthosh.s.dev@gmail.com" className="insta-learn-pill-btn">
              LEARN MORE
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
