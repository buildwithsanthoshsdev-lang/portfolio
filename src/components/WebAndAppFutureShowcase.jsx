import React from 'react';
import './WebAndAppFutureShowcase.css';

export default function WebAndAppFutureShowcase() {
  return (
    <section className="cs-feature-showcase-section reveal" aria-label="Web & App Engineering Capabilities Showcase">
      <div className="cs-feature-container">

        {/* ════ ROW 1: TURN YOUR VISION INTO PROOF (Text Left, Certificates Right) ════ */}
        <div className="cs-zigzag-row cs-row-normal">
          <div className="cs-text-col">
            <h2 className="cs-feature-title">
              Turn Vision into Production Proof
            </h2>
            <p className="cs-feature-desc">
              Launch enterprise-grade web platforms and native mobile apps with verified performance audits, certified clean codebases, and guaranteed zero-downtime scalability that impress clients and investors.
            </p>
          </div>

          <div className="cs-visual-col cs-certificates-visual">
            <div className="cs-cert-stack">
              {/* Certificate 1: Google & Next.js Core Web Vitals */}
              <div className="cs-cert-card cs-cert-top">
                <div className="cs-cert-body">
                  <div className="cs-cert-org">
                    <span className="cs-google-badge">
                      <span style={{ color: '#4285F4' }}>G</span>
                      <span style={{ color: '#EA4335' }}>o</span>
                      <span style={{ color: '#FBBC05' }}>o</span>
                      <span style={{ color: '#4285F4' }}>g</span>
                      <span style={{ color: '#34A853' }}>l</span>
                      <span style={{ color: '#EA4335' }}>e</span>
                    </span>
                    <span className="cs-org-sub">Lighthouse Certified</span>
                  </div>
                  <h4 className="cs-cert-name">Core Web Vitals &amp; Next.js 15</h4>
                  <div className="cs-cert-signature-line">
                    <span>Performance 100/100</span>
                  </div>
                </div>
                <div className="cs-cert-ribbon blue-ribbon">
                  <div className="cs-cert-seal">
                    <span>W</span>
                  </div>
                </div>
              </div>

              {/* Certificate 2: IBM & Full-Stack Cloud Architecture */}
              <div className="cs-cert-card cs-cert-middle">
                <div className="cs-cert-body">
                  <div className="cs-cert-org">
                    <span className="cs-tech-brand-name">IBM</span>
                    <span className="cs-org-sub">Cloud Architecture</span>
                  </div>
                  <h4 className="cs-cert-name">Back-End Microservices &amp; API</h4>
                  <div className="cs-cert-signature-line">
                    <span>Enterprise Tier SLA</span>
                  </div>
                </div>
                <div className="cs-cert-ribbon blue-ribbon">
                  <div className="cs-cert-seal">
                    <span>W</span>
                  </div>
                </div>
              </div>

              {/* Certificate 3: Native Mobile Apps / Flutter & React Native */}
              <div className="cs-cert-card cs-cert-bottom">
                <div className="cs-cert-body">
                  <div className="cs-cert-org">
                    <span className="cs-michigan-brand">
                      <span className="michigan-m">M</span>
                      <span className="michigan-text">MOBILE LABS</span>
                    </span>
                  </div>
                  <h4 className="cs-cert-name">Native 60fps Mobile Apps</h4>
                  <div className="cs-cert-signature-line">
                    <span>iOS &amp; Android Certified</span>
                  </div>
                </div>
                <div className="cs-cert-ribbon blue-ribbon">
                  <div className="cs-cert-seal">
                    <span>W</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ════ ROW 2: GO FROM CONCEPT TO PORTFOLIO-READY (Visual Left, Text Right — Zig-Zag Format) ════ */}
        <div className="cs-zigzag-row cs-row-reversed">
          <div className="cs-visual-col cs-cluster-visual">
            <div className="cs-honeycomb-cluster">
              {/* React Native / React Circle */}
              <div className="cs-honeycomb-node node-top-left" title="React 19 & Next.js">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#00D8FF" strokeWidth="1.8">
                  <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" />
                  <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(90 12 12)" />
                  <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(150 12 12)" />
                  <circle cx="12" cy="12" r="2.2" fill="#00D8FF" />
                </svg>
              </div>

              {/* Next.js Black Disc */}
              <div className="cs-honeycomb-node node-top-right" title="Next.js SSR & Edge">
                <svg width="32" height="32" viewBox="0 0 180 180" fill="none">
                  <circle cx="90" cy="90" r="90" fill="#000000" />
                  <path d="M149.5 157.4L69.1 54H54v72h12.6V69.9l70.8 90.9c4.2-1 8.3-2.3 12.1-3.4z" fill="#ffffff" />
                  <path d="M115.6 54h12.6v46.3l-12.6-16.2V54z" fill="#ffffff" />
                </svg>
              </div>

              {/* OpenAI ChatGPT Logo */}
              <div className="cs-honeycomb-node node-mid-left" title="OpenAI & LLM Integration">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="#ffffff">
                  <path d="M22.3 9.8a6 6 0 00-.5-4.9 6 6 0 00-6.5-2.9 6.1 6.1 0 00-10.3 2.2 6 6 0 00-4 2.9 6 6 0 00.7 7.1 6 6 0 00.5 4.9 6 6 0 006.5 2.9 6 6 0 004.6 2.4 6 6 0 005.8-4 6 6 0 004-2.9 6 6 0 00-.8-7.7zm-9 12.6a4.5 4.5 0 01-2.9-1l4.8-2.8.4-.7V11l2 1.2v5.6a4.5 4.5 0 01-4.3 4.6zm-9.7-4.1a4.5 4.5 0 01-.5-3l4.8 2.7.8 0 5.8-3.3v2.3l-4.8 2.8a4.5 4.5 0 01-6.1-1.5zm-1-10.5a4.5 4.5 0 012.3-2v5.7l.4.7 5.8 3.4-2 1.1-4.8-2.8a4.5 4.5 0 01-1.7-6.1zm16.5 4.9l-5.8-3.4 2-1.1 4.8 2.8a4.5 4.5 0 011.7 6.1 4.5 4.5 0 01-2.3 2v-5.7l-.4-.7zm1.6-3.9l-4.8-2.7-.8 0-5.8 3.4V7.9l4.8-2.8a4.5 4.5 0 016.6 4.7z" />
                </svg>
              </div>

              {/* Flutter / iOS Swift Blue Disc */}
              <div className="cs-honeycomb-node node-mid-right" title="Flutter Native Mobile">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path fill="#ffffff" d="M14.314 0L2.3 12l3.69 3.69L21.694 0h-7.38z" />
                  <path fill="#ffffff" opacity="0.85" d="M14.314 11.077L7.846 17.545l3.69 3.69 2.778-2.778 7.38-7.38h-7.38z" />
                  <path fill="#ffffff" opacity="0.95" d="M11.536 21.235l2.778 2.765h7.38l-6.468-6.455-3.69 3.69z" />
                </svg>
              </div>

              {/* Python / Node.js Blue Disc */}
              <div className="cs-honeycomb-node node-bottom-center" title="Python & Cloud Back-End">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
                  <path fill="#ffffff" d="M11.927 0C6.07 0 6.44 2.535 6.44 2.535l.006 2.628h5.57v.79H4.184C1.986 5.953 0 7.318 0 11.895c0 4.606 1.83 5.986 4.184 5.986h2.463v-2.825c0-2.614 2.215-4.82 4.83-4.82h5.545v-.79h.005V2.535S17.433 0 11.927 0zm-2.88 1.82a.987.987 0 1 1 0 1.974.987.987 0 0 1 0-1.975z" />
                  <path fill="#ffffff" opacity="0.85" d="M12.073 24c5.856 0 5.486-2.535 5.486-2.535l-.006-2.628h-5.57v-.79h7.832c2.198 0 4.185-1.365 4.185-5.942 0-4.606-1.83-5.986-4.185-5.986h-2.463v2.825c0 2.614-2.215 4.82-4.83 4.82H6.977v.79h-.005v6.999S6.567 24 12.073 24zm2.88-1.82a.987.987 0 1 1 0-1.974.987.987 0 0 1 0 1.975z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="cs-text-col">
            <h2 className="cs-feature-title">
              From Concept to Live Platforms
            </h2>
            <p className="cs-feature-desc">
              Engineered with the same battle-tested frameworks and cloud infrastructure industry leaders use—guaranteeing your business optimal scalability, security, and developer velocity.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
