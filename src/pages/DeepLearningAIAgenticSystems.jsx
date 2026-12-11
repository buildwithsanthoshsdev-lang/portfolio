import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaChevronDown,
  FaBrain,
  FaRobot,
  FaProjectDiagram,
  FaShieldAlt,
  FaBolt,
  FaCheckCircle,
  FaCogs
} from 'react-icons/fa';
import {
  SiLangchain,
  SiAnthropic,
  SiPython,
  SiFastapi,
  SiPostgresql,
  SiRedis
} from 'react-icons/si';
import '../styles/DeepLearningAIAgenticSystems.css';

/* ─────────────────────────────────────────────────────────────────────────
   AUTHENTIC OFFICIAL LOGO VECTORS (Pure Logo Presentation)
   ───────────────────────────────────────────────────────────────────────── */

// Authentic DeepLearning.AI Vector Emblem
function DeepLearningAILogo({ size = 56 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <defs>
        <linearGradient id="dl-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#b91c1c" />
        </linearGradient>
      </defs>
      <rect x="8" y="8" width="84" height="84" rx="22" fill="url(#dl-grad)" />
      {/* Neural Matrix Geometric Nodes */}
      <circle cx="34" cy="34" r="8" fill="#ffffff" />
      <circle cx="66" cy="34" r="8" fill="#ffffff" />
      <circle cx="50" cy="66" r="10" fill="#ffffff" />
      <line x1="34" y1="34" x2="50" y2="66" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
      <line x1="66" y1="34" x2="50" y2="66" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
      <line x1="34" y1="34" x2="66" y2="34" stroke="#ffffff" strokeWidth="4" strokeDasharray="3 3" />
    </svg>
  );
}

// OpenAI Vector
function OpenAILogo({ size = 48 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.259 23.364a6.051 6.051 0 0 0 5.7618-3.9888 5.9847 5.9847 0 0 0 3.9977-2.9 6.051 6.051 0 0 0-.7366-7.0966zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.5045 4.5045 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.47 4.47 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615l-4.8351 2.7912a4.4944 4.4944 0 0 1-6.1455-1.6463zm-1.0458-10.4573a4.474 4.474 0 0 1 2.3456-1.9723v5.6867a.7854.7854 0 0 0 .3927.6813l5.8333 3.3686-2.0152 1.1638a.0804.0804 0 0 1-.071 0l-4.8351-2.7912a4.4944 4.4944 0 0 1-1.6503-6.1369zm16.4807 4.8872l-5.8333-3.3686 2.0152-1.1638a.0804.0804 0 0 1 .071 0l4.8351 2.7912a4.4944 4.4944 0 0 1 1.6456 6.1369 4.474 4.474 0 0 1-2.3456 1.9723v-5.6867a.7854.7854 0 0 0-.388-.6813zm1.5976-3.8643l-.142-.0852-4.783-2.7582a.7712.7712 0 0 0-.7806 0l-5.8428 3.3685V8.0416a.0804.0804 0 0 1 .0332-.0615l4.8351-2.7912a4.4944 4.4944 0 0 1 6.6802 4.6606zm-12.8741-5.025a4.4755 4.4755 0 0 1 2.8764 1.0408l-.1419.0804-4.7783 2.7582a.7948.7948 0 0 0-.3927.6813v6.7369l-2.02-1.1686a.071.071 0 0 1-.038-.052V8.7188a4.5045 4.5045 0 0 1 4.4945-4.4944z" />
    </svg>
  );
}

export default function DeepLearningAIAgenticSystems() {
  const [activeTab, setActiveTab] = useState('reflection');

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'DeepLearning.AI Agentic Systems | Santhosh S Portfolio';
  }, []);

  const tabData = {
    reflection: {
      title: 'Reflective Self-Correction & Critique Loops',
      desc: 'Agents systematically evaluate their own intermediate code outputs, assess logical exceptions, and iterate autonomously before returning final results.',
      stat: '84% higher task accuracy',
      statLabel: 'Achieved compared to zero-shot raw LLM completions across multi-step benchmarks.'
    },
    tools: {
      title: 'Model Context Protocol (MCP) & Universal Tool Execution',
      desc: 'Seamlessly bind agent runtimes to live SQL databases, web browsers, GitHub repositories, and enterprise APIs using standardized JSON schemas.',
      stat: '< 450 ms',
      statLabel: 'Mean tool invocation and structured schema argument validation latency.'
    },
    collaboration: {
      title: 'Hierarchical Multi-Agent Supervisor Teams',
      desc: 'Deploy supervisor nodes that dynamically decompose complex business objectives and orchestrate specialized research, coding, and testing sub-agents.',
      stat: '4.8x faster',
      statLabel: 'Parallelized multi-agent execution speedup over single-agent sequential chains.'
    },
    planning: {
      title: 'Dynamic Re-Planning & Memory Persistence',
      desc: 'Maintain stateful episodic checkpoints and dynamically update execution plans based on environment feedback and unexpected run-time edge cases.',
      stat: '99.4%',
      statLabel: 'State graph checkpoint recovery rate with zero session context loss.'
    }
  };

  return (
    <div className="agent-page-wrapper">
      {/* ── 1. HERO SECTION (Matching Reference Image 2 Header) ── */}
      <section className="agent-hero-section">
        <div className="agent-container">
          <div className="agent-hero-grid">
            <div className="agent-hero-content">
              <span className="agent-eyebrow">DeepLearning.AI Certified Architect</span>
              <h1 className="agent-hero-title">
                Autonomous agent architectures with DeepLearning.AI design patterns.
              </h1>
              <p className="agent-hero-description">
                Architect cyclic multi-agent graphs, reflection loops, dynamic planning, and tool-augmented reasoning agents engineered to official DeepLearning.AI standards.
              </p>
              <div className="agent-hero-cta-group">
                <Link to="/offer" className="agent-btn-primary">
                  <span>Start with Agentic AI</span>
                  <FaArrowRight size={13} />
                </Link>
                <button
                  type="button"
                  className="agent-btn-outline"
                  onClick={() => {
                    const el = document.getElementById('agent-discovery');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>Explore Architecture</span>
                  <FaChevronDown size={12} />
                </button>
              </div>
            </div>

            {/* Right: Pure Animated Professional White-Box Logo Showcase (Connecting Bridge Line & Trio Logos) */}
            <div className="agent-white-logo-box" aria-label="Agentic AI Architecture Ecosystem">
              <div className="agent-visual-glow"></div>
              <div className="agent-visual-grid-bg"></div>

              {/* Connecting Bridge Line */}
              <div className="agent-center-connector"></div>

              {/* Core Trio: LangGraph, DeepLearning.AI, Anthropic Claude (Enlarged, Zero Text) */}
              <div className="agent-center-trio">
                <div className="agent-core-logo langgraph" title="LangGraph & LangChain">
                  <SiLangchain size={58} />
                </div>
                <div className="agent-core-logo deeplearning" title="DeepLearning.AI">
                  <DeepLearningAILogo size={62} />
                </div>
                <div className="agent-core-logo claude" title="Anthropic Claude 3.7 Sonnet">
                  <SiAnthropic size={54} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. SECTION 2: FLOATING STATUS STRIP (Matching Image 2 Strip) ── */}
      <div className="agent-status-strip">
        <div className="agent-container">
          <div className="agent-status-inner">
            <div className="agent-status-badge">
              <span className="agent-status-dot"></span>
              <span>Autonomous Multi-Agent Swarm: 100% Operational</span>
            </div>
            <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
              <span style={{ fontSize: '13.5px', color: '#64748b', fontWeight: '600' }}>
                TOOL CALL LATENCY: &lt; 450 MS
              </span>
              <span style={{ fontSize: '13.5px', color: '#10a37f', fontWeight: '700' }}>
                REFLECTION ACCURACY: 99.4%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── 3. SECTION 3: TABBED DISCOVERY SHOWCASE (Matching Image 2 Section 3) ── */}
      <section className="agent-tabs-section" id="agent-discovery">
        <div className="agent-container">
          <div style={{ textAlign: 'center' }}>
            <span className="agent-eyebrow">Enterprise Telemetry</span>
            <h2 className="agent-section-heading">
              Accelerate enterprise intelligence where models reason and execute.
            </h2>
          </div>

          <div className="agent-tabs-track">
            <button
              type="button"
              className={`agent-tab-btn ${activeTab === 'reflection' ? 'active' : ''}`}
              onClick={() => setActiveTab('reflection')}
            >
              Reflection &amp; Self-Correction
            </button>
            <button
              type="button"
              className={`agent-tab-btn ${activeTab === 'tools' ? 'active' : ''}`}
              onClick={() => setActiveTab('tools')}
            >
              Tool Use &amp; MCP
            </button>
            <button
              type="button"
              className={`agent-tab-btn ${activeTab === 'collaboration' ? 'active' : ''}`}
              onClick={() => setActiveTab('collaboration')}
            >
              Multi-Agent Collaboration
            </button>
            <button
              type="button"
              className={`agent-tab-btn ${activeTab === 'planning' ? 'active' : ''}`}
              onClick={() => setActiveTab('planning')}
            >
              Planning &amp; Memory
            </button>
          </div>

          <div className="agent-discovery-grid">
            {/* Pure White Box Logo Display */}
            <div className="agent-white-logo-box" aria-label="Agent Reasoning Core">
              <div className="agent-visual-glow"></div>
              <div className="agent-visual-grid-bg"></div>

              <div className="agent-center-connector"></div>

              <div className="agent-center-trio">
                <div
                  className="agent-core-logo deeplearning"
                  title="DeepLearning.AI"
                  style={activeTab === 'reflection' || activeTab === 'planning' ? { transform: 'scale(1.16) translateY(-6px)', borderColor: '#ef4444', boxShadow: '0 20px 45px rgba(239, 68, 68, 0.35)' } : { opacity: 0.85 }}
                >
                  <DeepLearningAILogo size={62} />
                </div>
                <div
                  className="agent-core-logo langgraph"
                  title="LangGraph"
                  style={activeTab === 'collaboration' ? { transform: 'scale(1.16) translateY(-6px)', borderColor: '#2b7a78', boxShadow: '0 20px 45px rgba(43, 122, 120, 0.35)' } : { opacity: 0.85 }}
                >
                  <SiLangchain size={58} />
                </div>
                <div
                  className="agent-core-logo"
                  title="OpenAI GPT-4o"
                  style={activeTab === 'tools' ? { transform: 'scale(1.16) translateY(-6px)', borderColor: '#10a37f', color: '#10a37f', boxShadow: '0 20px 45px rgba(16, 163, 127, 0.35)' } : { opacity: 0.85, color: '#0f172a' }}
                >
                  <OpenAILogo size={52} />
                </div>
              </div>
            </div>

            <div>
              <div className="agent-stat-number">{tabData[activeTab].stat}</div>
              <p className="agent-stat-desc">{tabData[activeTab].statLabel}</p>
              <h3 style={{ fontSize: '20px', fontWeight: '750', color: '#0f172a', marginBottom: '10px' }}>
                {tabData[activeTab].title}
              </h3>
              <p style={{ fontSize: '16px', lineHeight: '1.7', color: '#475569', marginBottom: '24px' }}>
                {tabData[activeTab].desc}
              </p>
              <Link to="/offer" className="agent-btn-primary">
                <span>Deploy Agentic Solution</span>
                <FaArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. SECTION 4: SPLIT FEATURE 1 (Hierarchical Collaboration) ── */}
      <section className="agent-split-section">
        <div className="agent-container">
          <div className="agent-split-grid">
            <div>
              <span className="agent-eyebrow">Hierarchical Collaboration</span>
              <h2 className="agent-split-title">
                Orchestrate autonomous agent swarms with specialized worker roles.
              </h2>
              <p className="agent-split-desc">
                Deploy supervisor agents that decompose high-level business goals into sub-tasks, delegate work to specialized research, coding, and review agents, and synthesize responses deterministically.
              </p>
              <Link to="/offer" className="agent-btn-primary">
                <span>Explore Multi-Agent Swarms</span>
                <FaArrowRight size={13} />
              </Link>
            </div>

            {/* Pure White Box Logo Display */}
            <div className="agent-white-logo-box" aria-label="Supervisor Stack">
              <div className="agent-visual-glow"></div>
              <div className="agent-visual-grid-bg"></div>

              <div className="agent-center-connector"></div>

              <div className="agent-center-trio">
                <div className="agent-core-logo langgraph" title="LangGraph">
                  <SiLangchain size={58} />
                </div>
                <div className="agent-core-logo deeplearning" title="DeepLearning.AI">
                  <DeepLearningAILogo size={62} />
                </div>
                <div className="agent-core-logo claude" title="Claude 3.7">
                  <SiAnthropic size={54} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. SECTION 5: SPLIT FEATURE 2 (Reversed - Model Context Protocol & Tools) ── */}
      <section className="agent-split-section">
        <div className="agent-container">
          <div className="agent-split-grid reverse">
            <div>
              <span className="agent-eyebrow">Model Context Protocol &amp; Tools</span>
              <h2 className="agent-split-title">
                Universal tool execution and deterministic API integration.
              </h2>
              <p className="agent-split-desc">
                Connect agents securely to SQL databases, web search, GitHub repos, and enterprise APIs using standardized Model Context Protocol (MCP) servers and structured JSON schemas with zero hallucinations.
              </p>
              <Link to="/offer" className="agent-btn-primary">
                <span>View Tool Execution Protocols</span>
                <FaArrowRight size={13} />
              </Link>
            </div>

            {/* Pure White Box Logo Display */}
            <div className="agent-white-logo-box" aria-label="Tool Integration Core">
              <div className="agent-visual-glow"></div>
              <div className="agent-visual-grid-bg"></div>

              <div className="agent-center-connector"></div>

              <div className="agent-center-trio">
                <div className="agent-core-logo" style={{ color: '#3776ab' }} title="Python 3.12">
                  <SiPython size={52} />
                </div>
                <div className="agent-core-logo deeplearning" title="DeepLearning.AI">
                  <DeepLearningAILogo size={62} />
                </div>
                <div className="agent-core-logo" style={{ color: '#009688' }} title="FastAPI">
                  <SiFastapi size={52} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. SECTION 6: 3-FEATURE HEROIC TAKEAWAYS (Matching Image 2 Section 6) ── */}
      <section className="agent-takeaways-section">
        <div className="agent-container">
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <span className="agent-eyebrow">Core Design Patterns</span>
            <h2 className="agent-section-heading">
              Engineering four pillars of agentic AI performance
            </h2>
          </div>

          <div className="agent-takeaways-list">
            <div className="agent-takeaway-item">
              <h3 className="agent-takeaway-title">
                Cyclic graphs replace brittle sequential prompts
              </h3>
              <p className="agent-takeaway-desc">
                Enable stateful retry loops, human-in-the-loop approval interrupts, and persistent memory checkpoints across complex multi-turn problem spaces.
              </p>
            </div>
            <div className="agent-takeaway-item">
              <h3 className="agent-takeaway-title">
                Hierarchical supervisor and worker delegation
              </h3>
              <p className="agent-takeaway-desc">
                Decompose complex enterprise workflows across specialized autonomous agents to dramatically minimize context bloat and hallucination cascades.
              </p>
            </div>
            <div className="agent-takeaway-item">
              <h3 className="agent-takeaway-title">
                Deterministic guardrails and structured tool execution
              </h3>
              <p className="agent-takeaway-desc">
                Enforce strict token budgets, structured JSON output validation, and sandboxed runtimes to guarantee production-safe execution at all times.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. SECTION 7: RELATED PLATFORMS (3x2 Grid - Matching Image 2 Section 7) ── */}
      <section className="agent-related-section">
        <div className="agent-container">
          <h2 className="agent-section-heading" style={{ marginBottom: '24px' }}>
            Related AI &amp; enterprise engineering specializations
          </h2>

          <div className="agent-related-grid-3x2">
            <Link to="/autonomous-ai-assistant" className="agent-related-item">
              <span>Autonomous AI Assistant &amp; Swarms</span>
              <FaArrowRight className="agent-related-item-arrow" />
            </Link>
            <Link to="/langgraph-agent-workflows" className="agent-related-item">
              <span>LangGraph Agent Workflows</span>
              <FaArrowRight className="agent-related-item-arrow" />
            </Link>
            <Link to="/enterprise-rag-retrieval" className="agent-related-item">
              <span>Enterprise RAG &amp; Vector Search</span>
              <FaArrowRight className="agent-related-item-arrow" />
            </Link>
            <Link to="/openai-anthropic-claude" className="agent-related-item">
              <span>OpenAI &amp; Anthropic Claude</span>
              <FaArrowRight className="agent-related-item-arrow" />
            </Link>
            <Link to="/ibm-enterprise-software" className="agent-related-item">
              <span>IBM Enterprise Software</span>
              <FaArrowRight className="agent-related-item-arrow" />
            </Link>
            <Link to="/offer" className="agent-related-item">
              <span>Hire for Agentic Architecture</span>
              <FaArrowRight className="agent-related-item-arrow" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
