import React from 'react';
import './ConversationsShowcase.css';

export default function ConversationsShowcase() {
  return (
    <section className="conversations-section">
      <div className="conversations-container">

        {/* Left Content Column */}
        <div className="conversations-left">
          <h2 className="conversations-title">
            Do More With Conversational AI
          </h2>
          <p className="conversations-desc">
            Deploy 24/7 AI-enabled customer acquisition &amp; automated messaging funnels across Meta, WhatsApp, and Web to capture and convert enterprise leads instantly.
          </p>
          <div className="conversations-ctas">
            <a href="mailto:buildwithsanthosh.s.dev@gmail.com" className="btn-green-pill">
              Book Growth Audit →
            </a>
            <a href="mailto:buildwithsanthosh.s.dev@gmail.com" className="btn-white-pill">
              Explore AI Solutions
            </a>
          </div>
        </div>

        {/* Right Visual AI Chat Column */}
        <div className="conversations-right">
          <div className="conversations-card-frame">

            {/* Background Image */}
            <img src="/i am4.png" alt="AI Conversation Customer" className="conversations-bg-img" loading="lazy" decoding="async" />
            <div className="conversations-overlay-dark"></div>

            {/* Glowing AI Sparkle Badge */}
            <div className="ai-sparkle-badge">
              <span className="sparkle-star">✦</span>
            </div>

            {/* Inner Phone Frame outline */}
            <div className="conversations-inner-outline"></div>

            {/* Chat Bubbles Stack */}
            <div className="conversations-chat-stack">

              {/* Message 1: User */}
              <div className="chat-row user-row">
                <img src="/i am4.png" alt="Client Avatar" className="chat-avatar" loading="lazy" decoding="async" />
                <div className="chat-bubble user-bubble">
                  Scale B2B &amp; leads!
                </div>
              </div>

              {/* Message 2: AI Assistant */}
              <div className="chat-row ai-row">
                <div className="chat-bubble ai-bubble">
                  <span>4.8x ROAS with instant CRM sync!</span>
                  <span className="ai-tag">AI ✦</span>
                </div>
                <div className="ai-leaf-badge">
                  🚀
                </div>
              </div>

              {/* Message 3: User */}
              <div className="chat-row user-row">
                <img src="/i am4.png" alt="Client Avatar" className="chat-avatar" loading="lazy" decoding="async" />
                <div className="chat-bubble user-bubble">
                  How fast can we launch?
                </div>
              </div>

              {/* Message 4: AI Assistant */}
              <div className="chat-row ai-row">
                <div className="chat-bubble ai-bubble">
                  <span>Ready for launch today!</span>
                  <span className="ai-tag">AI ✦</span>
                </div>
                <div className="ai-leaf-badge">
                  ⚡
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
