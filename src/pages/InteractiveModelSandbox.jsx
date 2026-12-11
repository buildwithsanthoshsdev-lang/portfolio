import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaChevronDown,
  FaPlay,
  FaBolt,
  FaCheckCircle
} from 'react-icons/fa';
import {
  SiPython,
  SiGoogle,
  SiMeta
} from 'react-icons/si';
import '../styles/InteractiveModelSandbox.css';

// Authentic Official OpenAI Vector
function OpenAILogo({ size = 64 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.259 23.364a6.051 6.051 0 0 0 5.7618-3.9888 5.9847 5.9847 0 0 0 3.9977-2.9 6.051 6.051 0 0 0-.7366-7.0966zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.5045 4.5045 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.47 4.47 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615l-4.8351 2.7912a4.4944 4.4944 0 0 1-6.1455-1.6463zm-1.0458-10.4573a4.474 4.474 0 0 1 2.3456-1.9723v5.6867a.7854.7854 0 0 0 .3927.6813l5.8333 3.3686-2.0152 1.1638a.0804.0804 0 0 1-.071 0l-4.8351-2.7912a4.4944 4.4944 0 0 1-1.6503-6.1369zm16.4807 4.8872l-5.8333-3.3686 2.0152-1.1638a.0804.0804 0 0 1 .071 0l4.8351 2.7912a4.4944 4.4944 0 0 1 1.6456 6.1369 4.474 4.474 0 0 1-2.3456 1.9723v-5.6867a.7854.7854 0 0 0-.388-.6813zm1.5976-3.8643l-.142-.0852-4.783-2.7582a.7712.7712 0 0 0-.7806 0l-5.8428 3.3685V8.0416a.0804.0804 0 0 1 .0332-.0615l4.8351-2.7912a4.4944 4.4944 0 0 1 6.6802 4.6606zm-12.8741-5.025a4.4755 4.4755 0 0 1 2.8764 1.0408l-.1419.0804-4.7783 2.7582a.7948.7948 0 0 0-.3927.6813v6.7369l-2.02-1.1686a.071.071 0 0 1-.038-.052V8.7188a4.5045 4.5045 0 0 1 4.4945-4.4944z" />
    </svg>
  );
}

// Authentic Official Anthropic Claude Vector
function ClaudeLogo({ size = 64 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2L1 21h22L12 2zm0 4.2L18.8 19H5.2L12 6.2z" />
    </svg>
  );
}

export default function InteractiveModelSandbox() {
  const [selectedPrompt, setSelectedPrompt] = useState('reasoning');

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Interactive Model Sandbox | Santhosh S Portfolio';
  }, []);

  const benchmarkData = {
    reasoning: [
      { model: 'OpenAI GPT-4o', latency: '480 ms', ttft: '140 ms', cost: '$2.50 / 1M', score: '93.4%' },
      { model: 'Anthropic Claude 3.7 Sonnet', latency: '520 ms', ttft: '180 ms', cost: '$3.00 / 1M', score: '94.8%' },
      { model: 'Meta Llama 3.3 70B', latency: '310 ms', ttft: '95 ms', cost: '$0.55 / 1M', score: '88.6%' }
    ],
    structured: [
      { model: 'OpenAI GPT-4o (JSON Mode)', latency: '390 ms', ttft: '120 ms', cost: '$2.50 / 1M', score: '99.8%' },
      { model: 'Anthropic Claude 3.7 (Tool Calling)', latency: '410 ms', ttft: '150 ms', cost: '$3.00 / 1M', score: '99.5%' },
      { model: 'Meta Llama 3.3 (Pydantic Grammar)', latency: '280 ms', ttft: '90 ms', cost: '$0.55 / 1M', score: '96.2%' }
    ],
    speed: [
      { model: 'OpenAI GPT-4o-mini', latency: '190 ms', ttft: '65 ms', cost: '$0.15 / 1M', score: '84.2%' },
      { model: 'Anthropic Claude 3.5 Haiku', latency: '210 ms', ttft: '75 ms', cost: '$0.25 / 1M', score: '85.6%' },
      { model: 'Groq Llama 3.3 70B Fast', latency: '95 ms', ttft: '25 ms', cost: '$0.79 / 1M', score: '88.4%' }
    ]
  };

  return (
    <div className="ims-page-wrapper">
      {/* ── 1. HERO SECTION (Dark Hero Banner style matching Image 2 top) ── */}
      <section className="ims-hero-section">
        <div className="ims-container">
          <div className="ims-hero-grid">
            <div className="ims-hero-content">
              <span className="ims-eyebrow">Interactive Model Sandbox</span>
              <h1 className="ims-hero-title">
                Evaluate, benchmark &amp; stress-test AI models side-by-side.
              </h1>
              <p className="ims-hero-description">
                Compare latency, token costs, hallucination rates, and structured output adherence across GPT-4o, Claude 3.7 Sonnet, Gemini 1.5, and open-weights Llama 3.
              </p>
              <div className="ims-hero-cta-group">
                <Link to="/offer" className="ims-btn-primary">
                  <span>Launch Model Sandbox</span>
                  <FaArrowRight size={13} />
                </Link>
                <button
                  type="button"
                  className="ims-btn-outline"
                  onClick={() => {
                    const el = document.getElementById('ims-pillars');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>View Benchmark Suite</span>
                  <FaChevronDown size={12} />
                </button>
              </div>
            </div>

            {/* Right: Pure Animated Professional White-Box Logo Showcase (NO WORDS, ONLY LOGOS) */}
            <div className="ims-white-logo-box" aria-label="Model Evaluation Ecosystem">
              <div className="ims-visual-glow"></div>
              <div className="ims-visual-grid-bg"></div>

              {/* Connecting Bridge Line */}
              <div className="ims-center-connector"></div>

              {/* Core Duo: OpenAI and Claude */}
              <div className="ims-center-duo">
                <div className="ims-core-logo openai" title="OpenAI GPT-4o">
                  <OpenAILogo size={66} />
                </div>
                <div className="ims-core-logo claude" title="Anthropic Claude 3.7">
                  <ClaudeLogo size={66} />
                </div>
              </div>

              {/* Orbiting Satellite Pure Logos */}
              <div className="ims-satellite-logo meta" title="Meta Llama 3">
                <SiMeta />
              </div>
              <div className="ims-satellite-logo google" title="Google Gemini">
                <SiGoogle />
              </div>
              <div className="ims-satellite-logo python" title="Python Evaluation Framework">
                <SiPython />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. SECTION 2: STATEMENT & 3 PILLARS ("You build great apps...") ── */}
      <section className="ims-statement-section" id="ims-pillars">
        <div className="ims-container">
          <span className="ims-eyebrow">Production Readiness</span>
          <h2 className="ims-statement-title">
            Architect with empirical confidence. Optimize every inference dollar.
          </h2>
          <p className="ims-statement-desc">
            Standardized testing suites eliminate guesswork before deploying generative models into mission-critical production pipelines.
          </p>

          <div className="ims-pillars-grid-3">
            <div className="ims-pillar-card">
              <h3 className="ims-pillar-title">Latency &amp; TTFT Benchmarks</h3>
              <p className="ims-pillar-desc">
                Accurately measure time-to-first-token, streaming jitter, and p99 completion latency across major global inference regions.
              </p>
            </div>
            <div className="ims-pillar-card">
              <h3 className="ims-pillar-title">Deterministic Schema Testing</h3>
              <p className="ims-pillar-desc">
                Stress-test complex nested JSON payloads to guarantee 100% adherence to Pydantic schemas with zero tool-calling parsing errors.
              </p>
            </div>
            <div className="ims-pillar-card">
              <h3 className="ims-pillar-title">Cost-per-Token Optimization</h3>
              <p className="ims-pillar-desc">
                Identify where lightweight models like GPT-4o-mini and Claude Haiku match frontier intelligence to reduce monthly bills by 60%.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. SECTION 3: SUCCESS STORIES (2 Large Cards matching Image 2) ── */}
      <section className="ims-stories-section">
        <div className="ims-container">
          <div className="ims-section-header">
            <span className="ims-eyebrow">Case Studies</span>
            <h2 className="ims-section-heading">
              Enterprise benchmark breakthroughs
            </h2>
          </div>

          <div className="ims-stories-grid-2">
            <div className="ims-story-card">
              <div>
                <h3 className="ims-story-title">
                  FinTech platform cuts monthly token expenditure by 58% with dynamic model routing
                </h3>
                <p className="ims-story-desc">
                  By routing standard summarization to GPT-4o-mini and reserving Claude 3.7 Sonnet for multi-step regulatory compliance audits, the customer achieved sub-second latency while saving $18,400 monthly.
                </p>
              </div>
              <Link to="/offer" className="ims-story-link">
                <span>Read Architecture Study</span>
                <FaArrowRight size={12} />
              </Link>
            </div>

            <div className="ims-story-card">
              <div>
                <h3 className="ims-story-title">
                  Healthcare provider eliminates 429 downtime with multi-provider circuit breakers
                </h3>
                <p className="ims-story-desc">
                  An automated failover proxy dynamically switches patient triage agents between Azure OpenAI and Anthropic Claude endpoints with zero session loss during cloud provider rate limit spikes.
                </p>
              </div>
              <Link to="/offer" className="ims-story-link">
                <span>Read Architecture Study</span>
                <FaArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. SECTION 4: 5-CARD MODEL STRIP ("Monetise with ads that fit your app") ── */}
      <section className="ims-strip-section">
        <div className="ims-container">
          <div className="ims-section-header" style={{ textAlign: 'center', marginBottom: '36px' }}>
            <span className="ims-eyebrow">Model Taxonomy</span>
            <h2 className="ims-section-heading">
              Model tiers engineered for your specific application workload
            </h2>
          </div>

          <div className="ims-strip-grid-5">
            <div className="ims-strip-card">
              <h3 className="ims-strip-title">Frontier Reasoning</h3>
              <p className="ims-strip-desc">GPT-4o &amp; Claude 3.7 Sonnet for complex multi-step reasoning.</p>
            </div>
            <div className="ims-strip-card">
              <h3 className="ims-strip-title">High-Speed Mini</h3>
              <p className="ims-strip-desc">GPT-4o-mini &amp; Haiku for instant sub-200ms responsive chat.</p>
            </div>
            <div className="ims-strip-card">
              <h3 className="ims-strip-title">Long-Context</h3>
              <p className="ims-strip-desc">Gemini 1.5 Pro with 2M token context for whole-codebase audits.</p>
            </div>
            <div className="ims-strip-card">
              <h3 className="ims-strip-title">Self-Hosted Privacy</h3>
              <p className="ims-strip-desc">Meta Llama 3.3 70B deployed on air-gapped private VPCs.</p>
            </div>
            <div className="ims-strip-card">
              <h3 className="ims-strip-title">Structured Extractors</h3>
              <p className="ims-strip-desc">Deterministic JSON function calling for database write-backs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. SECTION 5: LIVE COMPARISON TESTBED ── */}
      <section className="ims-stories-section" style={{ background: '#ffffff' }}>
        <div className="ims-container">
          <div className="ims-section-header">
            <span className="ims-eyebrow">Live Benchmark Matrix</span>
            <h2 className="ims-section-heading">
              Compare empirical performance metrics
            </h2>
          </div>

          <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
            <button
              type="button"
              className={selectedPrompt === 'reasoning' ? 'ims-btn-primary' : 'ims-btn-outline-dark'}
              style={selectedPrompt !== 'reasoning' ? { color: '#0f172a', borderColor: '#cbd5e1' } : {}}
              onClick={() => setSelectedPrompt('reasoning')}
            >
              Complex Reasoning
            </button>
            <button
              type="button"
              className={selectedPrompt === 'structured' ? 'ims-btn-primary' : 'ims-btn-outline-dark'}
              style={selectedPrompt !== 'structured' ? { color: '#0f172a', borderColor: '#cbd5e1' } : {}}
              onClick={() => setSelectedPrompt('structured')}
            >
              Structured JSON Mode
            </button>
            <button
              type="button"
              className={selectedPrompt === 'speed' ? 'ims-btn-primary' : 'ims-btn-outline-dark'}
              style={selectedPrompt !== 'speed' ? { color: '#0f172a', borderColor: '#cbd5e1' } : {}}
              onClick={() => setSelectedPrompt('speed')}
            >
              High-Throughput Speed
            </button>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #e2e8f0', background: '#f8fafc' }}>
                  <th style={{ padding: '16px 20px', fontSize: '15px', color: '#0f172a' }}>Model Provider</th>
                  <th style={{ padding: '16px 20px', fontSize: '15px', color: '#0f172a' }}>P90 Latency</th>
                  <th style={{ padding: '16px 20px', fontSize: '15px', color: '#0f172a' }}>Time to First Token</th>
                  <th style={{ padding: '16px 20px', fontSize: '15px', color: '#0f172a' }}>Estimated Cost</th>
                  <th style={{ padding: '16px 20px', fontSize: '15px', color: '#0f172a' }}>Benchmark Score</th>
                </tr>
              </thead>
              <tbody>
                {benchmarkData[selectedPrompt].map((item, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid #e2e8f0' }}>
                    <td style={{ padding: '16px 20px', fontWeight: '700', color: '#0f172a', fontSize: '15px' }}>{item.model}</td>
                    <td style={{ padding: '16px 20px', color: '#334155', fontSize: '15px' }}>{item.latency}</td>
                    <td style={{ padding: '16px 20px', color: '#334155', fontSize: '15px' }}>{item.ttft}</td>
                    <td style={{ padding: '16px 20px', color: '#0064e0', fontWeight: '600', fontSize: '15px' }}>{item.cost}</td>
                    <td style={{ padding: '16px 20px', color: '#10a37f', fontWeight: '700', fontSize: '15px' }}>{item.score}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── 6. SECTION 6: SPLIT CALL TO ACTION (Bottom of Image 2) ── */}
      <section className="ims-split-cta-section">
        <div className="ims-container">
          <div className="ims-split-cta-grid">
            <div>
              <span className="ims-eyebrow">Enterprise Consulting</span>
              <h2 className="ims-split-cta-title">
                Deploy with confidence using custom empirical evaluations.
              </h2>
              <p className="ims-split-cta-desc">
                Schedule a dedicated architecture audit to stress-test prompts, determine your optimal provider mesh, and establish deterministic production guardrails.
              </p>
              <Link to="/offer" className="ims-btn-primary">
                <span>Schedule Evaluation Session</span>
                <FaArrowRight size={13} />
              </Link>
            </div>

            {/* Pure White Box Logo Display */}
            <div className="ims-white-logo-box" aria-label="Enterprise Model Proxy">
              <div className="ims-visual-glow"></div>
              <div className="ims-visual-grid-bg"></div>

              <div className="ims-center-connector"></div>

              <div className="ims-center-duo">
                <div className="ims-core-logo openai" title="OpenAI GPT-4o">
                  <OpenAILogo size={66} />
                </div>
                <div className="ims-core-logo claude" title="Anthropic Claude 3.7">
                  <ClaudeLogo size={66} />
                </div>
              </div>

              <div className="ims-satellite-logo meta" title="Meta Llama 3">
                <SiMeta />
              </div>
              <div className="ims-satellite-logo google" title="Google Gemini">
                <SiGoogle />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. SECTION 7: BOTTOM QUOTE BANNER ── */}
      <section className="ims-bottom-quote-section">
        <div className="ims-container">
          <div className="ims-bottom-quote-inner">
            <h3 className="ims-bottom-quote-text">
              Every model query is an opportunity to optimize performance.
            </h3>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
              <span style={{ fontSize: '14px', fontWeight: '700', color: '#64748b' }}>EVALUATION SUITE</span>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10a37f' }}></span>
              <span style={{ fontSize: '14px', fontWeight: '700', color: '#0064e0' }}>PRODUCTION READY</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. SECTION 8: RELATED CONTENT (3x2 Grid) ── */}
      <section className="ims-related-section">
        <div className="ims-container">
          <h2 className="ims-section-heading" style={{ marginBottom: '24px' }}>
            Related content &amp; integrations
          </h2>

          <div className="ims-related-grid-3x2">
            <Link to="/openai-anthropic-claude" className="ims-related-item">
              <span className="ims-related-item-text">OpenAI &amp; Anthropic Claude</span>
              <FaArrowRight className="ims-related-item-arrow" />
            </Link>
            <Link to="/autonomous-ai-assistant" className="ims-related-item">
              <span className="ims-related-item-text">Autonomous AI Assistant</span>
              <FaArrowRight className="ims-related-item-arrow" />
            </Link>
            <Link to="/langgraph-agent-workflows" className="ims-related-item">
              <span className="ims-related-item-text">LangGraph Agent Workflows</span>
              <FaArrowRight className="ims-related-item-arrow" />
            </Link>
            <Link to="/enterprise-rag-retrieval" className="ims-related-item">
              <span className="ims-related-item-text">Enterprise RAG Retrieval</span>
              <FaArrowRight className="ims-related-item-arrow" />
            </Link>
            <Link to="/vector-search-pinecone" className="ims-related-item">
              <span className="ims-related-item-text">Vector Search &amp; Pinecone</span>
              <FaArrowRight className="ims-related-item-arrow" />
            </Link>
            <Link to="/offer" className="ims-related-item">
              <span className="ims-related-item-text">Request Architecture Review</span>
              <FaArrowRight className="ims-related-item-arrow" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
