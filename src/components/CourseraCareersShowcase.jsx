import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import './CourseraCareersShowcase.css';

export default function CourseraCareersShowcase() {
  return (
    <section className="coursera-exact-2box-section reveal" aria-label="Executive Solutions & Specializations">
      <div className="coursera-exact-2box-container">
        <div className="coursera-exact-2box-grid">

          {/* ═════════════════════════════════════════════════════════════════
              BOX 1 (LEFT): Engineering & Cloud Systems (Soft Blue Wavy Style)
              ═════════════════════════════════════════════════════════════════ */}
          <div className="coursera-exact-card card-teams-blue">
            {/* Decorative Blue Curves / Waves in Background */}
            <div className="bg-wavy-shape shape-blue-1"></div>
            <div className="bg-wavy-shape shape-blue-2"></div>

            {/* Left Content Column */}
            <div className="exact-card-content">
              <div className="exact-card-brand">
                <span className="brand-coursera-text">engineering</span>
                <span className="brand-sub-text">for enterprise</span>
              </div>

              <h3 className="exact-card-title">
                Scale high-throughput web systems &amp; cloud apps
              </h3>

              <p className="exact-card-desc">
                Architecting modern React 19 frontends, Node.js microservices, and sub-100ms API pipelines engineered for enterprise velocity.
              </p>

              <Link to="/project" className="exact-btn-outline-blue">
                <span>Explore Architecture</span>
                <FaArrowRight className="exact-arrow-icon" />
              </Link>
            </div>

            {/* Right Visual Art Mockup */}
            <div className="exact-card-visual-teams">
              {/* Back Browser Window with Architecture Tech Stack */}
              <div className="teams-browser-window">
                <div className="teams-window-header">
                  <span className="tw-dot tw-red"></span>
                  <span className="tw-dot tw-yellow"></span>
                  <span className="tw-dot tw-green"></span>
                  <span className="teams-window-title">stack.config.ts</span>
                </div>
                <div className="teams-tech-frame">
                  <div className="teams-tech-logo-row">
                    <span className="t-logo-chip" title="React 19">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00D8FF" strokeWidth="1.8">
                        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" />
                        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(90 12 12)" />
                        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(150 12 12)" />
                        <circle cx="12" cy="12" r="2" fill="#00D8FF" />
                      </svg>
                    </span>
                    <span className="t-logo-chip" title="Next.js 15">
                      <svg width="18" height="18" viewBox="0 0 180 180" fill="none">
                        <circle cx="90" cy="90" r="90" fill="#000000" />
                        <path d="M149.5 157.4L69.1 54H54v72h12.6V69.9l70.8 90.9c4.2-1 8.3-2.3 12.1-3.4z" fill="#ffffff" />
                        <path d="M115.6 54h12.6v46.3l-12.6-16.2V54z" fill="#ffffff" />
                      </svg>
                    </span>
                    <span className="t-logo-chip" title="Node.js">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="#339933">
                        <path d="M12 2l9 5.2v10.4L12 23l-9-5.4V7.2L12 2z" />
                      </svg>
                    </span>
                  </div>
                  <div className="teams-tech-code-line">
                    <span className="c-blue">const</span> <span className="c-green">sla</span> = <span className="c-cyan">&quot;99.99%&quot;</span>;
                  </div>
                </div>
              </div>

              {/* Front Tilted Magenta Card */}
              <div className="teams-tilted-magenta-card">
                <div className="magenta-card-topbar">
                  <span className="m-square"></span>
                </div>
                <div className="magenta-card-body">
                  <span className="magenta-number">99.9%</span>
                  <span className="magenta-word">uptime</span>
                </div>
                <div className="magenta-cursor-pointer">▲</div>
              </div>

              {/* License Pill */}
              <div className="teams-license-pill">
                <span>*Enterprise Grade SLA</span>
              </div>
            </div>
          </div>

          {/* ═════════════════════════════════════════════════════════════════
              BOX 2 (RIGHT): AI & Growth Consulting (Warm Cream & Geometric Blue Arc)
              ═════════════════════════════════════════════════════════════════ */}
          <div className="coursera-exact-card card-career-cream">
            {/* Background Pink/Magenta Geometric Arcs */}
            <div className="bg-career-arc arc-pink-top"></div>
            <div className="bg-career-arc arc-pink-right"></div>

            {/* Left Content Column */}
            <div className="exact-card-content">
              <div className="exact-card-brand">
                <span className="brand-coursera-text" style={{ color: '#0f172a' }}>consulting</span>
                <span className="brand-sub-text">for growth</span>
              </div>

              <h3 className="exact-card-title">
                Deploy intelligent AI agents &amp; scalable CRM systems
              </h3>

              <p className="exact-card-desc">
                Empowering teams with autonomous LangGraph workflows, enterprise RAG knowledge pipelines, and high-converting customer platforms.
              </p>

              <a
                href="mailto:buildwithsanthosh.s.dev@gmail.com?subject=Enterprise%20System%20Consultation"
                className="exact-btn-solid-blue"
              >
                <span>Schedule Consultation</span>
                <FaArrowRight className="exact-arrow-icon" />
              </a>
            </div>

            {/* Right Visual Art Mockup */}
            <div className="exact-card-visual-career">
              {/* Big Solid Blue Circular Graphic / C Shape */}
              <div className="career-blue-circle-backdrop">
                <div className="career-c-notch"></div>
              </div>

              {/* Floating AI & CRM Architecture Diagram Card */}
              <div className="career-ai-showcase-box">
                <div className="ai-agent-pill-top">
                  <span className="ai-pulse-dot"></span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="#10A37F">
                    <path d="M22.28 9.82a5.98 5.98 0 0 0-.51-4.91 6.05 6.05 0 0 0-6.51-2.9 6.07 6.07 0 0 0-5.28 2.17 5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9 5.98 5.98 0 0 0 4.6 2.4 6.05 6.05 0 0 0 5.76-3.99 5.98 5.98 0 0 0 4-2.9 6.05 6.05 0 0 0-.74-7.1z" />
                  </svg>
                  <span>LangGraph Agent</span>
                </div>

                <div className="ai-workflow-node">
                  <div className="node-item node-rag">
                    <span className="node-icon">🧠</span>
                    <span className="node-text">Vector RAG</span>
                  </div>
                  <div className="node-arrow">&rarr;</div>
                  <div className="node-item node-crm">
                    <span className="node-icon">⚡</span>
                    <span className="node-text">Auto CRM</span>
                  </div>
                </div>

                <div className="ai-metric-pill">
                  <span>★ 10x ROI Velocity</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
