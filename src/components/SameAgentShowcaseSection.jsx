import React, { useState } from 'react';
import './SameAgentShowcaseSection.css';

const TAB_DATA = {
  chat: {
    id: 'chat',
    label: 'Chat',
    cards: [
      { id: 1, text: 'Do a SEO audit for my website' },
      { id: 2, text: 'Design my modern brand logo' },
      { id: 3, text: 'Create a high-converting landing page', tag: 'Skills' }
    ]
  },
  jobs: {
    id: 'jobs',
    label: 'Jobs',
    cards: [
      { id: 1, text: 'Schedule automated site backup' },
      { id: 2, text: 'Test Core Web Vitals speed' },
      { id: 3, text: 'Deploy weekly product launch', tag: 'Automated' }
    ]
  },
  skills: {
    id: 'skills',
    label: 'Skills',
    cards: [
      { id: 1, text: 'Write high-converting sales copy' },
      { id: 2, text: 'Capture and qualify new leads' },
      { id: 3, text: 'Build full-stack React web app', tag: '150+ Skills' }
    ]
  },
  files: {
    id: 'files',
    label: 'Files',
    cards: [
      { id: 1, text: 'Review brand guidelines.pdf' },
      { id: 2, text: 'Export UI design tokens.json' },
      { id: 3, text: 'Analyze monthly traffic.csv', tag: 'Files' }
    ]
  },
  apps: {
    id: 'apps',
    label: 'Apps',
    cards: [
      { id: 1, text: 'Connect Stripe & PayPal checkout' },
      { id: 2, text: 'Sync WhatsApp & Mailchimp CRM' },
      { id: 3, text: 'Integrate Zapier & HubSpot', tag: '1,000+ Apps' }
    ]
  }
};

export default function SameAgentShowcaseSection() {
  const [activeTab, setActiveTab] = useState('chat');
  const currentTab = TAB_DATA[activeTab] || TAB_DATA.chat;

  return (
    <section className="sa-section-wrapper" aria-label="Same Agent. More ways to grow your business">
      <div className="sa-container">
        <div className="sa-banner-card">
          {/* Ambient Glows */}
          <div className="sa-ambient-glow sa-glow-right" aria-hidden="true" />
          <div className="sa-ambient-glow sa-glow-top" aria-hidden="true" />

          <div className="sa-content-grid">
            {/* ── LEFT COLUMN: Short, clean & punchy ── */}
            <div className="sa-left-col">
              <h2 className="sa-headline">
                Same Agent. More ways to grow your business.
              </h2>

              <p className="sa-description">
                Webnovas AI Agent is included with every website for 24/7 support and site management.
                To grow your business, upgrade for 1,000+ app connections and 150+ ready-to-use Skills:
                SEO, content, marketing, sales, and full-stack dev.
              </p>

              <div className="sa-cta-wrap">
                <a
                  href="mailto:buildwithsanthosh.s.dev@gmail.com?subject=Inquiry:%20AI%20Agent%20%26%20Growth%20Capabilities"
                  className="sa-learn-more-link"
                  aria-label="Learn more about AI Agent capabilities"
                >
                  <span>Learn more</span>
                  <svg
                    className="sa-arrow-icon"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </a>
              </div>
            </div>

            {/* ── RIGHT COLUMN: Clean Stacked Cards Matching Screenshot ── */}
            <div className="sa-right-col">
              {/* Floating Purple AI Logo Icon Badge */}
              <div className="sa-floating-app-icon" aria-hidden="true">
                <div className="sa-app-icon-inner">
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M16 3L18.5 12L27.5 14.5L18.5 17L16 26L13.5 17L4.5 14.5L13.5 12L16 3Z"
                      fill="white"
                    />
                    <path
                      d="M24 21L25.2 24.8L29 26L25.2 27.2L24 31L22.8 27.2L19 26L22.8 24.8L24 21Z"
                      fill="white"
                      fillOpacity="0.85"
                    />
                  </svg>
                </div>
              </div>

              {/* Stacked Cards Area */}
              <div className="sa-cards-stack-wrapper">
                {/* Back / Top Card 1 (Frosted Glass) */}
                <div className="sa-prompt-card sa-card-back" key={`back-${activeTab}`}>
                  <div className="sa-card-content">
                    <span className="sa-prompt-icon">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                      </svg>
                    </span>
                    <span className="sa-prompt-text">{currentTab.cards[0].text}</span>
                  </div>
                </div>

                {/* Middle Card 2 (Semi-Opaque Glass) */}
                <div className="sa-prompt-card sa-card-middle" key={`mid-${activeTab}`}>
                  <div className="sa-card-content">
                    <span className="sa-prompt-icon">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                      </svg>
                    </span>
                    <span className="sa-prompt-text">{currentTab.cards[1].text}</span>
                  </div>
                </div>

                {/* Front / Bottom Main Card 3 (Crisp Solid White) */}
                <div className="sa-prompt-card sa-card-front" key={`front-${activeTab}`}>
                  <div className="sa-card-top-line">
                    <div className="sa-card-content">
                      <span className="sa-prompt-icon sa-icon-primary">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                        </svg>
                      </span>
                      <span className="sa-prompt-text sa-prompt-text-bold">
                        {currentTab.cards[2].text}
                      </span>
                    </div>
                  </div>

                  {/* Dropdown Tag pill inside bottom card */}
                  <div className="sa-card-dropdown-pill">
                    <span className="sa-pill-icon">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                      </svg>
                    </span>
                    <span className="sa-pill-title">{currentTab.cards[2].tag || 'Skills'}</span>
                    <span className="sa-pill-chevron">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </span>
                  </div>
                </div>

                {/* Floating Bottom Navigation Pill / Dock */}
                <div className="sa-dock-bar-container">
                  <div className="sa-dock-bar" role="tablist" aria-label="Agent Modes">
                    {/* Jobs Tab */}
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === 'jobs'}
                      className={`sa-dock-item ${activeTab === 'jobs' ? 'sa-dock-item-active' : ''}`}
                      onClick={() => setActiveTab('jobs')}
                    >
                      <svg className="sa-dock-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                      </svg>
                      <span>Jobs</span>
                      {activeTab === 'jobs' && (
                        <div className="sa-dock-cursor-pointer" aria-hidden="true">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M3 3L10.07 20.97L13.58 13.58L20.97 10.07L3 3Z" fill="#111827" stroke="#ffffff" strokeWidth="1.7" strokeLinejoin="round" />
                          </svg>
                        </div>
                      )}
                    </button>

                    {/* Chat Tab */}
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === 'chat'}
                      className={`sa-dock-item ${activeTab === 'chat' ? 'sa-dock-item-active' : ''}`}
                      onClick={() => setActiveTab('chat')}
                    >
                      <svg className="sa-dock-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                      </svg>
                      <span>Chat</span>
                      {activeTab === 'chat' && (
                        <div className="sa-dock-cursor-pointer" aria-hidden="true">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M3 3L10.07 20.97L13.58 13.58L20.97 10.07L3 3Z" fill="#111827" stroke="#ffffff" strokeWidth="1.7" strokeLinejoin="round" />
                          </svg>
                        </div>
                      )}
                    </button>

                    {/* Skills Tab */}
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === 'skills'}
                      className={`sa-dock-item ${activeTab === 'skills' ? 'sa-dock-item-active' : ''}`}
                      onClick={() => setActiveTab('skills')}
                    >
                      <svg className="sa-dock-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                      </svg>
                      <span>Skills</span>
                      {activeTab === 'skills' && (
                        <div className="sa-dock-cursor-pointer" aria-hidden="true">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M3 3L10.07 20.97L13.58 13.58L20.97 10.07L3 3Z" fill="#111827" stroke="#ffffff" strokeWidth="1.7" strokeLinejoin="round" />
                          </svg>
                        </div>
                      )}
                    </button>

                    {/* Files Tab */}
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === 'files'}
                      className={`sa-dock-item ${activeTab === 'files' ? 'sa-dock-item-active' : ''}`}
                      onClick={() => setActiveTab('files')}
                    >
                      <svg className="sa-dock-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                      </svg>
                      <span>Files</span>
                      {activeTab === 'files' && (
                        <div className="sa-dock-cursor-pointer" aria-hidden="true">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M3 3L10.07 20.97L13.58 13.58L20.97 10.07L3 3Z" fill="#111827" stroke="#ffffff" strokeWidth="1.7" strokeLinejoin="round" />
                          </svg>
                        </div>
                      )}
                    </button>

                    {/* Apps Tab */}
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === 'apps'}
                      className={`sa-dock-item ${activeTab === 'apps' ? 'sa-dock-item-active' : ''}`}
                      onClick={() => setActiveTab('apps')}
                    >
                      <svg className="sa-dock-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                      </svg>
                      <span>Apps</span>
                      {activeTab === 'apps' && (
                        <div className="sa-dock-cursor-pointer" aria-hidden="true">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M3 3L10.07 20.97L13.58 13.58L20.97 10.07L3 3Z" fill="#111827" stroke="#ffffff" strokeWidth="1.7" strokeLinejoin="round" />
                          </svg>
                        </div>
                      )}
                    </button>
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
