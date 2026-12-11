import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaChevronDown,
  FaChevronUp
} from 'react-icons/fa';
import '../styles/WhatsAppEmailAutomation.css';

// Authentic Official WhatsApp Vector
function WhatsAppLogo({ size = 66 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        fill="#25D366"
        d="M17.472 14.382c-.301-.15-1.78-.879-2.056-.98-.276-.1-.477-.15-.678.15-.201.301-.778.98-.954 1.18-.176.2-.352.226-.653.075-.301-.15-1.272-.469-2.423-1.496-.895-.799-1.5-1.786-1.676-2.088-.176-.301-.019-.464.132-.614.136-.135.301-.352.452-.527.15-.176.201-.301.301-.502.101-.2.05-.377-.025-.527-.075-.15-.678-1.632-.93-2.235-.244-.588-.493-.508-.678-.518-.176-.008-.377-.01-.578-.01-.201 0-.527.075-.803.377-.276.301-1.054 1.03-1.054 2.512 0 1.482 1.08 2.912 1.23 3.113.151.201 2.124 3.243 5.145 4.549.719.31 1.28.497 1.718.636.722.23 1.378.197 1.9.12.582-.088 1.78-.728 2.03-1.431.251-.703.251-1.306.176-1.431-.075-.126-.276-.201-.577-.352z"
      />
      <path
        fill="#25D366"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.176L2 22l4.966-1.405A9.957 9.957 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.2a8.163 8.163 0 0 1-4.227-1.173l-.303-.18-2.952.836.852-2.87-.197-.315A8.165 8.165 0 1 1 12 20.2z"
      />
    </svg>
  );
}

// Authentic Official Google Gmail Vector
function GmailLogo({ size = 66 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path fill="#4285F4" d="M22 6.92v10.58a2.5 2.5 0 0 1-2.5 2.5H18V11.23L22 6.92z" />
      <path fill="#34A853" d="M2 6.92l4 4.31V20H4.5A2.5 2.5 0 0 1 2 17.5V6.92z" />
      <path fill="#EA4335" d="M18 4H6a2 2 0 0 0-1.6.8L12 10.4l7.6-5.6A2 2 0 0 0 18 4z" />
      <path fill="#FBBC05" d="M22 4.5c0-.98-.8-1.78-1.78-1.78-.47 0-.91.19-1.22.51L18 4v7.23l4-4.31V4.5z" />
      <path fill="#C5221F" d="M2 4.5v2.42l4 4.31V4l-1-.77a1.76 1.76 0 0 0-1.22-.51C2.8 2.72 2 3.52 2 4.5z" />
    </svg>
  );
}

export default function WhatsAppEmailAutomation() {
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'WhatsApp & Email Automation | Santhosh S Portfolio';
  }, []);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      q: 'How does the official WhatsApp Cloud API pricing work?',
      a: 'Meta charges based on 24-hour conversation sessions categorized into Marketing, Utility, Authentication, and Service. Inbound user-initiated service conversations receive 1,000 free sessions every month, while transactional notifications use cost-effective Utility rates.'
    },
    {
      q: 'How do you guarantee high deliverability on transactional email flows?',
      a: 'We configure strict SPF, DKIM, and DMARC DNS authentication records, dedicated IP warm-up routines, automated bounce/complaint webhook suppression, and deliverability monitoring via Resend, SendGrid, and AWS SES.'
    },
    {
      q: 'Can the WhatsApp automation connect directly to our CRM and database?',
      a: 'Yes. With asynchronous Node.js webhook listeners, Redis job queues (BullMQ), and REST/GraphQL connectors, we synchronize all incoming interactions in real-time with PostgreSQL, MongoDB, HubSpot, Salesforce, or Stripe.'
    },
    {
      q: 'How does human-agent handoff work when complex queries arise?',
      a: 'Every message is evaluated for semantic confidence and sentiment. If confidence falls below 0.85 or the user requests human assistance, the bot automatically pauses, tags the contact, and dispatches an alert to Slack, Discord, or your internal dashboard for seamless agent takeover.'
    }
  ];

  return (
    <div className="wa-page-wrapper">
      {/* ── 1. HERO SECTION (Messenger for Business Style Header) ── */}
      <section className="wa-hero-section">
        <div className="wa-container">
          <div className="wa-hero-grid">
            <div className="wa-hero-content">
              <span className="wa-eyebrow">Conversational Automation</span>
              <h1 className="wa-hero-title">
                Grow your business with conversations on WhatsApp &amp; Email.
              </h1>
              <p className="wa-hero-description">
                Connect with customers, capture high-intent leads, and automate end-to-end transactional workflows with intelligent messaging infrastructure.
              </p>
              <div className="wa-hero-cta-group">
                <Link to="/offer" className="wa-btn-primary">
                  <span>Start Automation</span>
                  <FaArrowRight size={13} />
                </Link>
                <button
                  type="button"
                  className="wa-btn-outline"
                  onClick={() => {
                    const el = document.getElementById('wa-capabilities');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>Explore Features</span>
                  <FaChevronDown size={12} />
                </button>
              </div>
            </div>

            {/* Right: Pure Animated Professional White-Box Logo Showcase (ONLY 2 LOGOS: WhatsApp & Gmail, NO WORDS) */}
            <div className="wa-white-logo-box" aria-label="WhatsApp and Gmail Automation Ecosystem">
              <div className="wa-visual-glow"></div>
              <div className="wa-visual-grid-bg"></div>

              {/* Connecting Bridge Line */}
              <div className="wa-center-connector"></div>

              {/* 2 Core Logos Only: WhatsApp and Gmail */}
              <div className="wa-center-duo">
                <div className="wa-core-logo whatsapp" title="WhatsApp Business API">
                  <WhatsAppLogo size={68} />
                </div>
                <div className="wa-core-logo gmail" title="Google Gmail Automation">
                  <GmailLogo size={68} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. SECTION 2: STATEMENT + VERTICAL CAPABILITIES LIST ── */}
      <section className="wa-statement-section" id="wa-capabilities">
        <div className="wa-container">
          <div className="wa-statement-grid">
            <div>
              <span className="wa-eyebrow">Enterprise Omnichannel</span>
              <h2 className="wa-statement-title">
                Turn every inbound customer interaction into revenue opportunity.
              </h2>
              <p className="wa-statement-desc">
                From organic inquiries to automated post-purchase updates, deliver instant personalized answers that build customer trust and drive conversions round the clock.
              </p>
            </div>

            <div className="wa-capabilities-list">
              <div className="wa-cap-item">
                <h3 className="wa-cap-title">Drive conversion with conversational checkout</h3>
                <p className="wa-cap-desc">
                  Guide leads seamlessly from initial discovery to instant in-chat payment links with Stripe and WhatsApp Cloud API.
                </p>
              </div>
              <div className="wa-cap-item">
                <h3 className="wa-cap-title">Deliver 24/7 autonomous support</h3>
                <p className="wa-cap-desc">
                  Automate order tracking, appointment scheduling, and FAQ queries with natural language understanding and zero queue wait times.
                </p>
              </div>
              <div className="wa-cap-item">
                <h3 className="wa-cap-title">Acquire qualified leads automatically</h3>
                <p className="wa-cap-desc">
                  Engage website and social visitors through automated WhatsApp click-to-chat funnels and dynamic questionnaire qualification.
                </p>
              </div>
              <div className="wa-cap-item">
                <h3 className="wa-cap-title">Retain customers through transactional email triggers</h3>
                <p className="wa-cap-desc">
                  Dispatch event-driven re-engagement sequences, abandoned cart notices, and onboarding journeys via high-deliverability email engines.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. SECTION 3: DARK STAT CALLOUT BANNER (Matching Image 2) ── */}
      <section className="wa-stat-banner-section">
        <div className="wa-container">
          <div className="wa-stat-banner-box">
            <h3 className="wa-stat-banner-label">
              Globally, businesses report dramatic gains in retention and conversion with automated messaging.
            </h3>
            <div className="wa-stat-grid-4">
              <div>
                <div className="wa-stat-item-number">98%</div>
                <p className="wa-stat-item-desc">Open rate achieved on transactional WhatsApp notifications within 3 minutes</p>
              </div>
              <div>
                <div className="wa-stat-item-number">4.8x</div>
                <p className="wa-stat-item-desc">Higher response rate compared to legacy outbound cold emails and SMS</p>
              </div>
              <div>
                <div className="wa-stat-item-number">85%</div>
                <p className="wa-stat-item-desc">First-touch customer inquiries autonomously resolved without agent handoff</p>
              </div>
              <div>
                <div className="wa-stat-item-number">&lt; 1.2s</div>
                <p className="wa-stat-item-desc">End-to-end webhook dispatch and LLM response latency across global regions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. SECTION 4: SPLIT FEATURE WITH WHITE-BOX LOGO GRAPHIC (ONLY 2 LOGOS: WhatsApp & Gmail) ── */}
      <section className="wa-split-section">
        <div className="wa-container">
          <div className="wa-split-grid">
            <div>
              <span className="wa-eyebrow">Fast Implementation</span>
              <h2 className="wa-split-title">
                Get your business started with unified omnichannel messaging.
              </h2>

              <div className="wa-split-subpoint">
                <h3 className="wa-split-subtitle">Run ultra-fast engines that connect to WhatsApp</h3>
                <p className="wa-split-subdesc">
                  Direct Meta and Google Ultra-Fast Engine traffic into interactive WhatsApp bot flows that qualify intent and capture customer info on the fly.
                </p>
              </div>

              <div className="wa-split-subpoint">
                <h3 className="wa-split-subtitle">Omnichannel CRM synchronization</h3>
                <p className="wa-split-subdesc">
                  Instantly sync conversation histories, contact tags, and deal stages directly into HubSpot, Salesforce, and PostgreSQL databases.
                </p>
              </div>

              <div className="wa-split-subpoint">
                <h3 className="wa-split-subtitle">Smart human-agent handoff</h3>
                <p className="wa-split-subdesc">
                  Seamlessly route VIP tickets and sensitive negotiations to human team members on Slack or web consoles when sentiment thresholds trigger.
                </p>
              </div>
            </div>

            {/* Pure White Box Logo Display (ONLY 2 LOGOS: WhatsApp & Gmail) */}
            <div className="wa-split-logo-box" aria-label="WhatsApp and Gmail Integration Core">
              <div className="wa-visual-glow"></div>
              <div className="wa-visual-grid-bg"></div>

              {/* Connecting Bridge Line */}
              <div className="wa-center-connector"></div>

              {/* 2 Core Logos Only: WhatsApp and Gmail */}
              <div className="wa-center-duo">
                <div className="wa-core-logo whatsapp" title="WhatsApp Business API">
                  <WhatsAppLogo size={68} />
                </div>
                <div className="wa-core-logo gmail" title="Google Gmail Automation">
                  <GmailLogo size={68} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. SECTION 5: FAQ ACCORDION LIST ── */}
      <section className="wa-faq-section">
        <div className="wa-container">
          <div className="wa-faq-header">
            <span className="wa-eyebrow">FAQ</span>
            <h2 className="wa-section-heading">Get answers to the most commonly asked questions.</h2>
          </div>

          <div className="wa-faq-list">
            {faqs.map((faq, index) => (
              <div key={index} className="wa-faq-item">
                <button
                  type="button"
                  className="wa-faq-btn"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={openFaq === index}
                >
                  <span className="wa-faq-question">{faq.q}</span>
                  <span className="wa-faq-arrow">
                    {openFaq === index ? <FaChevronUp /> : <FaChevronDown />}
                  </span>
                </button>
                {openFaq === index && (
                  <div className="wa-faq-drawer">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. SECTION 6: USE CASE CARDS (3 Columns) ── */}
      <section className="wa-usecases-section">
        <div className="wa-container">
          <span className="wa-eyebrow">Use Cases</span>
          <h2 className="wa-section-heading" style={{ marginBottom: '32px' }}>
            Scale your business through conversational workflows.
          </h2>

          <div className="wa-usecases-grid-3">
            <div className="wa-usecase-card">
              <div>
                <h3 className="wa-usecase-title">E-Commerce Cart Recovery</h3>
                <p className="wa-usecase-desc">
                  Trigger gentle WhatsApp alerts 30 minutes after cart abandonment with 1-click checkout links and dynamic discount codes.
                </p>
              </div>
              <Link to="/offer" className="wa-usecase-link">
                <span>Explore Workflow</span>
                <FaArrowRight size={12} />
              </Link>
            </div>

            <div className="wa-usecase-card">
              <div>
                <h3 className="wa-usecase-title">Automated Booking &amp; Reminders</h3>
                <p className="wa-usecase-desc">
                  Synchronize Google Calendar and Cal.com to let prospects book, reschedule, and receive reminder notifications via WhatsApp and email.
                </p>
              </div>
              <Link to="/offer" className="wa-usecase-link">
                <span>Explore Workflow</span>
                <FaArrowRight size={12} />
              </Link>
            </div>

            <div className="wa-usecase-card">
              <div>
                <h3 className="wa-usecase-title">B2B Lead Qualification &amp; Routing</h3>
                <p className="wa-usecase-desc">
                  Collect budget, timeline, and company size via WhatsApp conversational forms before syncing to CRM and sending introductory decks via email.
                </p>
              </div>
              <Link to="/offer" className="wa-usecase-link">
                <span>Explore Workflow</span>
                <FaArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. SECTION 7: RELATED CONTENT (3x2 Grid) ── */}
      <section className="wa-related-section">
        <div className="wa-container">
          <h2 className="wa-section-heading" style={{ marginBottom: '24px' }}>
            Related content &amp; integrations
          </h2>

          <div className="wa-related-grid-3x2">
            <Link to="/microservices-auth" className="wa-related-item">
              <span className="wa-related-item-text">Microservices &amp; Auth</span>
              <FaArrowRight className="wa-related-item-arrow" />
            </Link>
            <Link to="/autonomous-ai-assistant" className="wa-related-item">
              <span className="wa-related-item-text">Autonomous AI Assistant</span>
              <FaArrowRight className="wa-related-item-arrow" />
            </Link>
            <Link to="/langgraph-agent-workflows" className="wa-related-item">
              <span className="wa-related-item-text">LangGraph Agent Workflows</span>
              <FaArrowRight className="wa-related-item-arrow" />
            </Link>
            <Link to="/enterprise-rag-retrieval" className="wa-related-item">
              <span className="wa-related-item-text">Enterprise RAG Retrieval</span>
              <FaArrowRight className="wa-related-item-arrow" />
            </Link>
            <Link to="/openai-anthropic-claude" className="wa-related-item">
              <span className="wa-related-item-text">OpenAI &amp; Anthropic Claude</span>
              <FaArrowRight className="wa-related-item-arrow" />
            </Link>
            <Link to="/offer" className="wa-related-item">
              <span className="wa-related-item-text">Request Architecture Review</span>
              <FaArrowRight className="wa-related-item-arrow" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
