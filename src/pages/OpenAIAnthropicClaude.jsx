import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaChevronRight,
  FaBrain,
  FaRobot,
  FaShieldAlt,
  FaBolt,
  FaSyncAlt,
  FaCode,
  FaLayerGroup
} from 'react-icons/fa';
import {
  SiPython,
  SiLangchain,
  SiAnthropic,
  SiFastapi,
  SiRedis
} from 'react-icons/si';
import '../styles/OpenAIAnthropicClaude.css';

export default function OpenAIAnthropicClaude() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'OpenAI & Anthropic Claude Dual-Orchestration | Santhosh S Portfolio';
  }, []);

  const features = [
    {
      title: 'Dynamic Cost & Latency Routing',
      desc: 'Route complex reasoning to Claude 3.7 Sonnet while routing high-frequency queries to GPT-4o-mini to reduce monthly token costs by up to 60% without quality degradation.'
    },
    {
      title: 'Structured Outputs & Pydantic Validation',
      desc: 'Enforce deterministic JSON schemas across both OpenAI and Anthropic tool calling APIs, guaranteeing zero serialization mismatch across backend microservices.'
    },
    {
      title: 'Context Window Optimization',
      desc: 'Harness Claude’s 200k token context window for full-repository code audits and document ingestion, while using GPT-4o for rapid multi-step reasoning.'
    },
    {
      title: 'Prompt Caching & KV Latency Reductions',
      desc: 'Implement Anthropic prompt caching and OpenAI semantic caching to cut repetitive prompt overhead to sub-50ms with up to 90% input token cost savings.'
    },
    {
      title: 'Automated Provider Failover & Mesh',
      desc: 'Eliminate upstream downtime with automated circuit breaker failover between OpenAI and Anthropic when HTTP 429 rate limits or cloud outages occur.'
    },
    {
      title: 'Enterprise Security & Zero Data Retention',
      desc: 'Configure zero data retention (ZDR) contracts, SOC-2 and HIPAA compliance standards, and end-to-end prompt encryption for sensitive enterprise workloads.'
    },
    {
      title: 'Real-time SSE Token Streaming',
      desc: 'Deliver instant time-to-first-token (TTFT) with asynchronous FastAPI streaming responses, WebSocket duplex channels, and optimistic frontend rendering.'
    }
  ];

  return (
    <div className="oac-page-wrapper">
      {/* ── 1. HERO SECTION (Meta Facebook Page Style Dark Banner) ── */}
      <section className="oac-hero-section">
        <div className="oac-container">
          <div className="oac-hero-grid">
            <div className="oac-hero-content">
              <span className="oac-eyebrow" style={{ color: '#94a3b8' }}>Dual-Model Architecture</span>
              <h1 className="oac-hero-title">
                OpenAI &amp; Anthropic Claude Integration
              </h1>
              <p className="oac-hero-description">
                Architect high-performance multi-model systems pairing OpenAI GPT-4o reasoning with Anthropic Claude 3.7 Sonnet execution.
              </p>
              <div className="oac-hero-cta-group">
                <Link to="/offer" className="oac-btn-primary">
                  <span>Deploy AI Models</span>
                  <FaArrowRight size={13} />
                </Link>
                <button
                  type="button"
                  className="oac-btn-outline"
                  onClick={() => {
                    const el = document.getElementById('oac-overview');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>Explore Capabilities</span>
                  <FaChevronRight size={12} />
                </button>
              </div>
            </div>

            {/* Right: Pure Animated Professional White-Box Logo Showcase (NO WORDS, ONLY LOGOS) */}
            <div className="oac-white-logo-box" aria-label="OpenAI and Claude Model Ecosystem">
              <div className="oac-visual-glow"></div>
              <div className="oac-visual-grid-bg"></div>

              {/* Core Duo Logos */}
              <div className="oac-center-duo">
                <div className="oac-core-logo openai" title="OpenAI GPT-4o">
                  <svg width="58" height="58" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.259 23.364a6.051 6.051 0 0 0 5.7618-3.9888 5.9847 5.9847 0 0 0 3.9977-2.9 6.051 6.051 0 0 0-.7366-7.0966zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.5045 4.5045 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.47 4.47 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615l-4.8351 2.7912a4.4944 4.4944 0 0 1-6.1455-1.6463zm-1.0458-10.4573a4.474 4.474 0 0 1 2.3456-1.9723v5.6867a.7854.7854 0 0 0 .3927.6813l5.8333 3.3686-2.0152 1.1638a.0804.0804 0 0 1-.071 0l-4.8351-2.7912a4.4944 4.4944 0 0 1-1.6503-6.1369zm16.4807 4.8872l-5.8333-3.3686 2.0152-1.1638a.0804.0804 0 0 1 .071 0l4.8351 2.7912a4.4944 4.4944 0 0 1 1.6456 6.1369 4.474 4.474 0 0 1-2.3456 1.9723v-5.6867a.7854.7854 0 0 0-.388-.6813zm1.5976-3.8643l-.142-.0852-4.783-2.7582a.7712.7712 0 0 0-.7806 0l-5.8428 3.3685V8.0416a.0804.0804 0 0 1 .0332-.0615l4.8351-2.7912a4.4944 4.4944 0 0 1 6.6802 4.6606zm-12.8741-5.025a4.4755 4.4755 0 0 1 2.8764 1.0408l-.1419.0804-4.7783 2.7582a.7948.7948 0 0 0-.3927.6813v6.7369l-2.02-1.1686a.071.071 0 0 1-.038-.052V8.7188a4.5045 4.5045 0 0 1 4.4945-4.4944z" />
                  </svg>
                </div>
                <div className="oac-core-logo claude" title="Anthropic Claude 3.7 Sonnet">
                  <SiAnthropic />
                </div>
              </div>

              {/* Orbiting Satellite Pure Logos */}
              <div className="oac-satellite-logo python" title="Python 3.12">
                <SiPython />
              </div>
              <div className="oac-satellite-logo langchain" title="LangChain">
                <SiLangchain />
              </div>
              <div className="oac-satellite-logo fastapi" title="FastAPI">
                <SiFastapi />
              </div>
              <div className="oac-satellite-logo redis" title="Redis Cache">
                <SiRedis />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. SECTION 2: SIDEBAR + OVERVIEW FEATURE CANVAS ── */}
      <section className="oac-main-layout-section" id="oac-overview">
        <div className="oac-container">
          <div className="oac-sidebar-layout-grid">
            {/* Left Sticky Sidebar Nav */}
            <aside className="oac-sidebar-nav">
              <a href="#oac-overview" className="oac-sidebar-link active">Overview</a>
              <a href="#oac-features" className="oac-sidebar-link">Key Capabilities</a>
              <Link to="/enterprise-rag-retrieval" className="oac-sidebar-link">RAG Pipelines</Link>
              <Link to="/langgraph-agent-workflows" className="oac-sidebar-link">LangGraph Agents</Link>
              <Link to="/offer" className="oac-sidebar-link">Hire / Consult</Link>
            </aside>

            {/* Right Main Content */}
            <div className="oac-main-content-col">
              {/* Overview Canvas */}
              <div className="oac-overview-canvas">
                <div className="oac-overview-text">
                  <span className="oac-eyebrow">Introduction</span>
                  <h2 className="oac-overview-title">
                    What is OpenAI &amp; Anthropic Claude Dual-Orchestration?
                  </h2>
                  <p className="oac-overview-desc">
                    Rather than relying on a single AI provider, dual-orchestration dynamically delegates queries
                    to the ideal model based on complexity, context length, latency budgets, and cost thresholds.
                  </p>
                  <Link to="/offer" className="oac-overview-btn">
                    <span>Explore Multi-Model Gateway</span>
                    <FaArrowRight size={13} />
                  </Link>
                </div>

                {/* Right Pure White Box Logo Display */}
                <div className="oac-overview-visual">
                  <div className="oac-visual-glow"></div>
                  <div className="oac-center-duo">
                    <div className="oac-core-logo openai" title="OpenAI">
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.259 23.364a6.051 6.051 0 0 0 5.7618-3.9888 5.9847 5.9847 0 0 0 3.9977-2.9 6.051 6.051 0 0 0-.7366-7.0966zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.5045 4.5045 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.47 4.47 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615l-4.8351 2.7912a4.4944 4.4944 0 0 1-6.1455-1.6463zm-1.0458-10.4573a4.474 4.474 0 0 1 2.3456-1.9723v5.6867a.7854.7854 0 0 0 .3927.6813l5.8333 3.3686-2.0152 1.1638a.0804.0804 0 0 1-.071 0l-4.8351-2.7912a4.4944 4.4944 0 0 1-1.6503-6.1369zm16.4807 4.8872l-5.8333-3.3686 2.0152-1.1638a.0804.0804 0 0 1 .071 0l4.8351 2.7912a4.4944 4.4944 0 0 1 1.6456 6.1369 4.474 4.474 0 0 1-2.3456 1.9723v-5.6867a.7854.7854 0 0 0-.388-.6813zm1.5976-3.8643l-.142-.0852-4.783-2.7582a.7712.7712 0 0 0-.7806 0l-5.8428 3.3685V8.0416a.0804.0804 0 0 1 .0332-.0615l4.8351-2.7912a4.4944 4.4944 0 0 1 6.6802 4.6606zm-12.8741-5.025a4.4755 4.4755 0 0 1 2.8764 1.0408l-.1419.0804-4.7783 2.7582a.7948.7948 0 0 0-.3927.6813v6.7369l-2.02-1.1686a.071.071 0 0 1-.038-.052V8.7188a4.5045 4.5045 0 0 1 4.4945-4.4944z" />
                      </svg>
                    </div>
                    <div className="oac-core-logo claude" title="Claude">
                      <SiAnthropic />
                    </div>
                  </div>
                </div>
              </div>

              {/* ── 3. KEY FEATURES (2 Columns) ── */}
              <div className="oac-features-wrapper" id="oac-features">
                <span className="oac-eyebrow">Key Features</span>
                <h2 className="oac-section-heading">
                  Engineered for enterprise reliability and peak performance
                </h2>

                <div className="oac-features-grid-2col">
                  {features.map((item, idx) => (
                    <div key={idx} className="oac-feature-card">
                      <div>
                        <h3 className="oac-card-title">{item.title}</h3>
                        <p className="oac-card-desc">{item.desc}</p>
                      </div>
                      <div className="oac-card-link">
                        <span>Learn more</span>
                        <FaArrowRight size={11} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. RELATED CONTENT (3x2 Grid) ── */}
      <section className="oac-related-section">
        <div className="oac-container">
          <h2 className="oac-section-heading">Related content</h2>

          <div className="oac-related-grid-3x2">
            <Link to="/enterprise-rag-retrieval" className="oac-related-item">
              <span className="oac-related-item-text">Enterprise RAG Retrieval</span>
              <FaArrowRight className="oac-related-item-arrow" />
            </Link>

            <Link to="/langgraph-agent-workflows" className="oac-related-item">
              <span className="oac-related-item-text">LangGraph Agent Workflows</span>
              <FaArrowRight className="oac-related-item-arrow" />
            </Link>

            <Link to="/autonomous-ai-assistant" className="oac-related-item">
              <span className="oac-related-item-text">Autonomous AI Assistant</span>
              <FaArrowRight className="oac-related-item-arrow" />
            </Link>

            <Link to="/microservices-auth" className="oac-related-item">
              <span className="oac-related-item-text">Microservices &amp; Auth</span>
              <FaArrowRight className="oac-related-item-arrow" />
            </Link>

            <Link to="/rest-graphql-architectures" className="oac-related-item">
              <span className="oac-related-item-text">REST &amp; GraphQL Architectures</span>
              <FaArrowRight className="oac-related-item-arrow" />
            </Link>

            <Link to="/offer" className="oac-related-item">
              <span className="oac-related-item-text">Hire Santhosh / Start a Project</span>
              <FaArrowRight className="oac-related-item-arrow" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
