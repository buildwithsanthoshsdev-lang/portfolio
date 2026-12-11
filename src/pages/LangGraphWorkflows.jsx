import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaChevronRight,
  FaProjectDiagram,
  FaBrain,
  FaRobot,
  FaDatabase,
  FaServer,
  FaShieldAlt,
  FaCheckCircle,
  FaCogs
} from 'react-icons/fa';
import {
  SiPython,
  SiLangchain,
  SiAnthropic,
  SiPostgresql,
  SiRedis,
  SiFastapi
} from 'react-icons/si';
import '../styles/LangGraphWorkflows.css';

export default function LangGraphWorkflows() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'LangGraph Agent Workflows | Santhosh S Portfolio';
  }, []);

  return (
    <div className="lg-page-wrapper">
      {/* ── 1. HERO SECTION (Meta Agency Success Centre Style) ── */}
      <section className="lg-hero-section">
        <div className="lg-container">
          <div className="lg-hero-grid">
            <div className="lg-hero-content">
              <span className="lg-eyebrow">LangGraph Agent Workflows</span>
              <h1 className="lg-hero-title">
                Bring autonomous vision to life with LangGraph
              </h1>
              <p className="lg-hero-description">
                Architect cyclic multi-agent graphs, stateful persistence, and self-correcting agent teams engineered for enterprise execution.
              </p>
              <div className="lg-hero-cta-group">
                <Link to="/offer" className="lg-btn-primary">
                  <span>Start with LangGraph</span>
                  <FaArrowRight size={13} />
                </Link>
                <button
                  type="button"
                  className="lg-btn-outline"
                  onClick={() => {
                    const el = document.getElementById('lg-stategraph');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>Explore Architecture</span>
                  <FaChevronRight size={12} />
                </button>
              </div>
            </div>

            {/* Right: Pure Animated Professional White-Box Logo Showcase (NO WORDS, ONLY LOGOS) */}
            <div className="lg-white-logo-box" aria-label="LangGraph Architecture Ecosystem">
              <div className="lg-visual-glow"></div>
              <div className="lg-visual-grid-bg"></div>

              {/* Core Trio Logos */}
              <div className="lg-center-trio">
                <div className="lg-core-logo langchain" title="LangGraph & LangChain">
                  <SiLangchain />
                </div>
                <div className="lg-core-logo claude" title="Anthropic Claude 3.7 Sonnet">
                  <SiAnthropic />
                </div>
                <div className="lg-core-logo openai" title="OpenAI GPT-4o">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.259 23.364a6.051 6.051 0 0 0 5.7618-3.9888 5.9847 5.9847 0 0 0 3.9977-2.9 6.051 6.051 0 0 0-.7366-7.0966zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.5045 4.5045 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.47 4.47 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615l-4.8351 2.7912a4.4944 4.4944 0 0 1-6.1455-1.6463zm-1.0458-10.4573a4.474 4.474 0 0 1 2.3456-1.9723v5.6867a.7854.7854 0 0 0 .3927.6813l5.8333 3.3686-2.0152 1.1638a.0804.0804 0 0 1-.071 0l-4.8351-2.7912a4.4944 4.4944 0 0 1-1.6503-6.1369zm16.4807 4.8872l-5.8333-3.3686 2.0152-1.1638a.0804.0804 0 0 1 .071 0l4.8351 2.7912a4.4944 4.4944 0 0 1 1.6456 6.1369 4.474 4.474 0 0 1-2.3456 1.9723v-5.6867a.7854.7854 0 0 0-.388-.6813zm1.5976-3.8643l-.142-.0852-4.783-2.7582a.7712.7712 0 0 0-.7806 0l-5.8428 3.3685V8.0416a.0804.0804 0 0 1 .0332-.0615l4.8351-2.7912a4.4944 4.4944 0 0 1 6.6802 4.6606zm-12.8741-5.025a4.4755 4.4755 0 0 1 2.8764 1.0408l-.1419.0804-4.7783 2.7582a.7948.7948 0 0 0-.3927.6813v6.7369l-2.02-1.1686a.071.071 0 0 1-.038-.052V8.7188a4.5045 4.5045 0 0 1 4.4945-4.4944z" />
                  </svg>
                </div>
              </div>

              {/* Orbiting Satellite Pure Logos */}
              <div className="lg-satellite-logo python" title="Python 3.12">
                <SiPython />
              </div>
              <div className="lg-satellite-logo postgres" title="PostgreSQL Checkpointer">
                <SiPostgresql />
              </div>
              <div className="lg-satellite-logo redis" title="Redis Short-Term Memory">
                <SiRedis />
              </div>
              <div className="lg-satellite-logo fastapi" title="FastAPI Endpoints">
                <SiFastapi />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. ALTERNATING SPLIT 1 (Image on Left, Text on Right) ── */}
      <section className="lg-split-section" id="lg-stategraph">
        <div className="lg-container">
          <div className="lg-split-grid reverse">
            <div className="lg-split-content">
              <h2 className="lg-split-title">
                Multi-Agent StateGraph Architecture
              </h2>
              <p className="lg-split-desc">
                Replace brittle sequential chains with deterministic state machines. LangGraph enables cyclic execution loops,
                allowing agents to reflect, refine, self-correct errors, and coordinate dynamically across specialized sub-agents.
              </p>
              <Link to="/offer" className="lg-btn-primary">
                <span>Explore StateGraphs</span>
                <FaArrowRight size={13} />
              </Link>
            </div>

            {/* Left: Pure White Box Logo Display */}
            <div className="lg-feature-box">
              <div className="lg-visual-glow"></div>
              <div className="lg-center-trio">
                <div className="lg-core-logo python" title="Python">
                  <SiPython />
                </div>
                <div className="lg-core-logo langchain" title="LangGraph">
                  <SiLangchain />
                </div>
                <div className="lg-core-logo claude" title="Claude 3.7">
                  <SiAnthropic />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. ALTERNATING SPLIT 2 (Text on Left, Image on Right) ── */}
      <section className="lg-split-section">
        <div className="lg-container">
          <div className="lg-split-grid">
            <div className="lg-split-content">
              <h2 className="lg-split-title">
                Conditional Branching &amp; Human-in-the-Loop
              </h2>
              <p className="lg-split-desc">
                Safeguard critical business operations with built-in interrupt mechanisms. Pause execution before high-stakes database updates,
                financial transactions, or automated communications to require explicit human review or approval.
              </p>
              <Link to="/offer" className="lg-btn-primary">
                <span>Explore Approvals</span>
                <FaArrowRight size={13} />
              </Link>
            </div>

            {/* Right: Pure White Box Logo Display */}
            <div className="lg-feature-box">
              <div className="lg-visual-glow"></div>
              <div className="lg-center-trio">
                <div className="lg-core-logo openai" title="OpenAI">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.259 23.364a6.051 6.051 0 0 0 5.7618-3.9888 5.9847 5.9847 0 0 0 3.9977-2.9 6.051 6.051 0 0 0-.7366-7.0966zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.5045 4.5045 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.47 4.47 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615l-4.8351 2.7912a4.4944 4.4944 0 0 1-6.1455-1.6463zm-1.0458-10.4573a4.474 4.474 0 0 1 2.3456-1.9723v5.6867a.7854.7854 0 0 0 .3927.6813l5.8333 3.3686-2.0152 1.1638a.0804.0804 0 0 1-.071 0l-4.8351-2.7912a4.4944 4.4944 0 0 1-1.6503-6.1369zm16.4807 4.8872l-5.8333-3.3686 2.0152-1.1638a.0804.0804 0 0 1 .071 0l4.8351 2.7912a4.4944 4.4944 0 0 1 1.6456 6.1369 4.474 4.474 0 0 1-2.3456 1.9723v-5.6867a.7854.7854 0 0 0-.388-.6813zm1.5976-3.8643l-.142-.0852-4.783-2.7582a.7712.7712 0 0 0-.7806 0l-5.8428 3.3685V8.0416a.0804.0804 0 0 1 .0332-.0615l4.8351-2.7912a4.4944 4.4944 0 0 1 6.6802 4.6606zm-12.8741-5.025a4.4755 4.4755 0 0 1 2.8764 1.0408l-.1419.0804-4.7783 2.7582a.7948.7948 0 0 0-.3927.6813v6.7369l-2.02-1.1686a.071.071 0 0 1-.038-.052V8.7188a4.5045 4.5045 0 0 1 4.4945-4.4944z" />
                  </svg>
                </div>
                <div className="lg-core-logo postgres" title="Postgres Checkpoint">
                  <SiPostgresql />
                </div>
                <div className="lg-core-logo fastapi" title="FastAPI">
                  <SiFastapi />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. INNOVATIONS SECTION (2 Preview Cards) ── */}
      <section className="lg-innovations-section">
        <div className="lg-container">
          <h2 className="lg-section-heading">
            Discover new innovations and offerings across LangGraph technologies.
          </h2>

          <div className="lg-innovations-grid">
            {/* Card 1 */}
            <div className="lg-innovation-card">
              <div className="lg-innovation-preview">
                <div className="lg-preview-logos">
                  <div className="lg-preview-logo-item" style={{ color: '#336791' }}>
                    <SiPostgresql />
                  </div>
                  <div className="lg-preview-logo-item" style={{ color: '#dc382d' }}>
                    <SiRedis />
                  </div>
                </div>
              </div>
              <p className="lg-innovation-caption">
                Deterministic cyclic checkpointing for fault-tolerant state recovery and time-travel replay.
              </p>
            </div>

            {/* Card 2 */}
            <div className="lg-innovation-card">
              <div className="lg-innovation-preview">
                <div className="lg-preview-logos">
                  <div className="lg-preview-logo-item" style={{ color: '#2b7a78' }}>
                    <SiLangchain />
                  </div>
                  <div className="lg-preview-logo-item" style={{ color: '#cc785c' }}>
                    <SiAnthropic />
                  </div>
                </div>
              </div>
              <p className="lg-innovation-caption">
                Dynamic tool routing and structured output validation with zero schema drift.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. STATEMENT BANNER ("View top opportunities") ── */}
      <section className="lg-banner-strip-section">
        <div className="lg-banner-strip-inner">
          <h2 className="lg-strip-title">
            Scale autonomous agent execution with enterprise governance
          </h2>
          <p className="lg-strip-desc">
            Deploy self-healing multi-agent workflows with strict token budgets, latency SLAs, and auditable execution traces.
          </p>
          <Link to="/offer" className="lg-btn-primary">
            <span>Start Building with LangGraph</span>
            <FaArrowRight size={13} />
          </Link>
        </div>
      </section>

      {/* ── 6. 2x2 RESOURCE MATRIX ("Here's everything...") ── */}
      <section className="lg-matrix-section">
        <div className="lg-container">
          <h2 className="lg-section-heading">
            Here's everything the LangGraph Agent Workflows Centre has to offer.
          </h2>

          <div className="lg-matrix-grid-2x2">
            {/* Box 1 */}
            <div className="lg-matrix-card">
              <div>
                <div className="lg-matrix-icon-circle">
                  <FaDatabase />
                </div>
                <h3 className="lg-matrix-card-title">State Persistence</h3>
                <p className="lg-matrix-card-desc">
                  Persist agent state across user sessions with PostgreSQL and Redis checkpointers. Support seamless time-travel debugging and replayability.
                </p>
              </div>
              <div className="lg-matrix-card-link">
                <span>Explore checkpointers</span>
                <FaArrowRight size={12} />
              </div>
            </div>

            {/* Box 2 */}
            <div className="lg-matrix-card">
              <div>
                <div className="lg-matrix-icon-circle">
                  <FaShieldAlt />
                </div>
                <h3 className="lg-matrix-card-title">Fault-Tolerant Retries</h3>
                <p className="lg-matrix-card-desc">
                  Enforce exponential backoff retries, fallback LLM routing, and structured JSON parsing error catchers to eliminate agent failure cascades.
                </p>
              </div>
              <div className="lg-matrix-card-link">
                <span>Explore resilience</span>
                <FaArrowRight size={12} />
              </div>
            </div>

            {/* Box 3 */}
            <div className="lg-matrix-card">
              <div>
                <div className="lg-matrix-icon-circle">
                  <FaProjectDiagram />
                </div>
                <h3 className="lg-matrix-card-title">Supervisor &amp; Worker Teams</h3>
                <p className="lg-matrix-card-desc">
                  Coordinate hierarchical multi-agent teams where a central supervisor agent delegates subtasks to specialized research, coding, or analytics agents.
                </p>
              </div>
              <div className="lg-matrix-card-link">
                <span>Explore topologies</span>
                <FaArrowRight size={12} />
              </div>
            </div>

            {/* Box 4 */}
            <div className="lg-matrix-card">
              <div>
                <div className="lg-matrix-icon-circle">
                  <FaBrain />
                </div>
                <h3 className="lg-matrix-card-title">Dynamic Long-Term Memory</h3>
                <p className="lg-matrix-card-desc">
                  Integrate episodic and semantic vector memory stores into conversational agents, enabling personalized context retention across multi-week threads.
                </p>
              </div>
              <div className="lg-matrix-card-link">
                <span>Explore memory</span>
                <FaArrowRight size={12} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. 3 NEWS/ECOSYSTEM CARDS ("Stay updated on the latest news...") ── */}
      <section className="lg-news-section">
        <div className="lg-container">
          <h2 className="lg-section-heading">
            Stay updated on the latest innovations in agentic AI.
          </h2>

          <div className="lg-news-grid-3">
            {/* News 1 */}
            <div className="lg-news-card">
              <h4 className="lg-news-title">LangGraph Studio</h4>
              <p className="lg-news-desc">
                Visualize agent decision graphs, inspect state steps in real time, and debug execution branches with graphical time-travel interfaces.
              </p>
              <div className="lg-news-link">
                <span>Learn more</span>
                <FaArrowRight size={11} />
              </div>
            </div>

            {/* News 2 */}
            <div className="lg-news-card">
              <h4 className="lg-news-title">LangSmith Tracing</h4>
              <p className="lg-news-desc">
                Log token spend, latency bottlenecks, and tool call accuracy across millions of production agent runs with automated evaluation benchmarks.
              </p>
              <div className="lg-news-link">
                <span>Learn more</span>
                <FaArrowRight size={11} />
              </div>
            </div>

            {/* News 3 */}
            <div className="lg-news-card">
              <h4 className="lg-news-title">Production ASGI Hosting</h4>
              <p className="lg-news-desc">
                Deploy containerized LangGraph endpoints with FastAPI, streaming Server-Sent Events (SSE), and WebSockets for sub-100ms response streaming.
              </p>
              <div className="lg-news-link">
                <span>Learn more</span>
                <FaArrowRight size={11} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
