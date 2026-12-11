import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaChevronRight,
  FaBrain,
  FaRobot,
  FaWhatsapp,
  FaDatabase,
  FaTerminal,
  FaCogs,
  FaProjectDiagram,
  FaSearch
} from 'react-icons/fa';
import {
  SiPython,
  SiPytorch,
  SiHuggingface,
  SiLangchain,
  SiAnthropic
} from 'react-icons/si';
import '../styles/AutonomousAIAssistant.css';

export default function AutonomousAIAssistant() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Autonomous AI & Agentic Systems | Santhosh S Portfolio';
  }, []);

  return (
    <div className="ai-page-wrapper">
      {/* ── 1. HERO SECTION (Meta Insights Centre Layout) ── */}
      <section className="ai-hero-section">
        <div className="ai-container">
          <div className="ai-hero-grid">
            <div className="ai-hero-content">
              <span className="ai-eyebrow">Autonomous AI &amp; Agentic Systems</span>
              <h1 className="ai-hero-title">
                Autonomous AI &amp; Agentic Systems Centre
              </h1>
              <p className="ai-hero-description">
                Ready for next-generation autonomous workflows? Architect multi-model LangGraph decision graphs,
                enterprise RAG pipelines, and intelligent WhatsApp automation engineered for enterprise scale.
              </p>
              <div className="ai-hero-cta-group">
                <Link to="/offer" className="ai-btn-primary">
                  <span>Start an AI Project</span>
                  <FaArrowRight size={13} />
                </Link>
                <button
                  type="button"
                  className="ai-btn-outline"
                  onClick={() => {
                    const el = document.getElementById('ai-blueprints');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>Explore Blueprints</span>
                  <FaChevronRight size={12} />
                </button>
              </div>
            </div>

            {/* Right: Pure Animated Professional White-Box Logo Constellation (NO WORDS, ONLY LOGOS) */}
            <div className="ai-hero-visual-frame" aria-label="AI and Agentic Systems Architecture Topology">
              <div className="ai-visual-glow"></div>
              <div className="ai-visual-grid-bg"></div>

              {/* Core Nodes Cluster (OpenAI, Claude, LangChain) */}
              <div className="ai-visual-center-cluster">
                {/* OpenAI Official SVG */}
                <div className="ai-core-logo openai" title="OpenAI GPT-4o & Reasoning Models">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.259 23.364a6.051 6.051 0 0 0 5.7618-3.9888 5.9847 5.9847 0 0 0 3.9977-2.9 6.051 6.051 0 0 0-.7366-7.0966zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.5045 4.5045 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.47 4.47 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615l-4.8351 2.7912a4.4944 4.4944 0 0 1-6.1455-1.6463zm-1.0458-10.4573a4.474 4.474 0 0 1 2.3456-1.9723v5.6867a.7854.7854 0 0 0 .3927.6813l5.8333 3.3686-2.0152 1.1638a.0804.0804 0 0 1-.071 0l-4.8351-2.7912a4.4944 4.4944 0 0 1-1.6503-6.1369zm16.4807 4.8872l-5.8333-3.3686 2.0152-1.1638a.0804.0804 0 0 1 .071 0l4.8351 2.7912a4.4944 4.4944 0 0 1 1.6456 6.1369 4.474 4.474 0 0 1-2.3456 1.9723v-5.6867a.7854.7854 0 0 0-.388-.6813zm1.5976-3.8643l-.142-.0852-4.783-2.7582a.7712.7712 0 0 0-.7806 0l-5.8428 3.3685V8.0416a.0804.0804 0 0 1 .0332-.0615l4.8351-2.7912a4.4944 4.4944 0 0 1 6.6802 4.6606zm-12.8741-5.025a4.4755 4.4755 0 0 1 2.8764 1.0408l-.1419.0804-4.7783 2.7582a.7948.7948 0 0 0-.3927.6813v6.7369l-2.02-1.1686a.071.071 0 0 1-.038-.052V8.7188a4.5045 4.5045 0 0 1 4.4945-4.4944z" />
                  </svg>
                </div>

                {/* Anthropic Claude */}
                <div className="ai-core-logo claude" title="Anthropic Claude 3.7 Sonnet">
                  <SiAnthropic />
                </div>

                {/* LangChain / LangGraph */}
                <div className="ai-core-logo langchain" title="LangGraph Multi-Agent Workflows">
                  <SiLangchain />
                </div>
              </div>

              {/* Orbiting Satellite Logos (NO WORDS, ONLY LOGOS) */}
              <div className="ai-satellite-logo python" title="Python 3.12 Core AI Runtime">
                <SiPython />
              </div>

              <div className="ai-satellite-logo pinecone" title="Pinecone Vector Database">
                <FaDatabase />
              </div>

              <div className="ai-satellite-logo whatsapp" title="WhatsApp Business Automation">
                <FaWhatsapp />
              </div>

              <div className="ai-satellite-logo huggingface" title="HuggingFace Open-Source LLMs">
                <SiHuggingface />
              </div>

              <div className="ai-satellite-logo pytorch" title="PyTorch Neural Network Engine">
                <SiPytorch />
              </div>

              <div className="ai-satellite-logo meta" title="Meta Llama 3.3 Foundation Models">
                <FaBrain />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. SECTION 2: 2 CARDS ("Discover the festive reports." -> Discover AI Blueprints) ── */}
      <section className="ai-two-cards-section" id="ai-blueprints">
        <div className="ai-container">
          <h2 className="ai-section-heading">Discover the AI architectural blueprints.</h2>

          <div className="ai-two-cards-grid">
            {/* Card 1: LangGraph Agent Workflows */}
            <div className="ai-two-card-item" id="agent-workflows">
              <div className="ai-card-top-icon langgraph">
                <FaProjectDiagram />
              </div>
              <h3 className="ai-card-title">
                Autonomous LangGraph Multi-Agent Workflows
              </h3>
              <p className="ai-card-desc">
                Architect deterministic stateful cyclic agent graphs with conditional branching, human-in-the-loop validation,
                and self-correcting error recovery. Each agent runs specialized tool executions with zero infinite loops.
              </p>
              <div className="ai-card-link-bottom">
                <span>Explore Agent Architecture</span>
                <FaArrowRight size={13} />
              </div>
            </div>

            {/* Card 2: Enterprise RAG Retrieval */}
            <div className="ai-two-card-item" id="rag-retrieval">
              <div className="ai-card-top-icon rag">
                <FaSearch />
              </div>
              <h3 className="ai-card-title">
                Enterprise RAG Pipelines &amp; Vector Embeddings
              </h3>
              <p className="ai-card-desc">
                Deploy hybrid search pipelines pairing dense vector embeddings (Pinecone, ChromaDB) with BM25 sparse keyword
                re-ranking, recursive chunking, and sub-50ms context retrieval over millions of enterprise documents.
              </p>
              <div className="ai-card-link-bottom">
                <span>Explore RAG Pipelines</span>
                <FaArrowRight size={13} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. SECTION 3: WORKFLOW CANVAS ("Plan for festive season now.") ── */}
      <section className="ai-workflow-section" id="sandbox">
        <div className="ai-container">
          <h2 className="ai-section-heading">Real-time Autonomous Agent Execution Flow.</h2>

          <div className="ai-workflow-canvas">
            <div className="ai-pipeline-track">
              {/* Step 1 */}
              <div className="ai-step-box">
                <span className="ai-step-number">Stage 01</span>
                <h4 className="ai-step-title">Intent &amp; Context Routing</h4>
                <p className="ai-step-desc">
                  Incoming user prompts undergo semantic classification, safety screening, and token budget allocation.
                </p>
              </div>

              {/* Step 2 */}
              <div className="ai-step-box">
                <span className="ai-step-number">Stage 02</span>
                <h4 className="ai-step-title">Vector Knowledge Retrieval</h4>
                <p className="ai-step-desc">
                  Pinecone vector stores retrieve high-similarity contextual chunks with cross-encoder re-ranking.
                </p>
              </div>

              {/* Step 3 */}
              <div className="ai-step-box">
                <span className="ai-step-number">Stage 03</span>
                <h4 className="ai-step-title">Reasoning &amp; Tool Calling</h4>
                <p className="ai-step-desc">
                  Claude 3.7 Sonnet or GPT-4o synthesizes context and invokes external enterprise REST APIs deterministically.
                </p>
              </div>

              {/* Step 4 */}
              <div className="ai-step-box">
                <span className="ai-step-number">Stage 04</span>
                <h4 className="ai-step-title">Output Verification &amp; Delivery</h4>
                <p className="ai-step-desc">
                  Response passes schema validation, hallucination checks, and streams to web, WhatsApp, or email clients.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. SECTION 4: 4 GUIDES CARDS ("Get the Festive Season Guides.") ── */}
      <section className="ai-guides-section">
        <div className="ai-container">
          <h2 className="ai-section-heading">Get the Enterprise AI Architecture Guides.</h2>

          <div className="ai-guides-grid-4">
            {/* Guide 1 */}
            <div className="ai-guide-card">
              <h4 className="ai-guide-title">The Agentic Workflow Edition</h4>
              <p className="ai-guide-desc">
                Architecting cyclic state machines, conditional routing, and autonomous task recovery with LangGraph.
              </p>
              <div className="ai-guide-link">
                <span>Read the guide</span>
                <FaArrowRight size={11} />
              </div>
            </div>

            {/* Guide 2 */}
            <div className="ai-guide-card" id="vector-search">
              <h4 className="ai-guide-title">The Enterprise RAG Edition</h4>
              <p className="ai-guide-desc">
                High-density vector embeddings, recursive chunking strategies, and hybrid semantic re-ranking.
              </p>
              <div className="ai-guide-link">
                <span>Read the guide</span>
                <FaArrowRight size={11} />
              </div>
            </div>

            {/* Guide 3 */}
            <div className="ai-guide-card" id="models">
              <h4 className="ai-guide-title">The Multi-Model Routing Edition</h4>
              <p className="ai-guide-desc">
                Dynamic cost-optimized routing across OpenAI GPT-4o, Anthropic Claude 3.7 Sonnet, and local models.
              </p>
              <div className="ai-guide-link">
                <span>Read the guide</span>
                <FaArrowRight size={11} />
              </div>
            </div>

            {/* Guide 4 */}
            <div className="ai-guide-card" id="automation">
              <h4 className="ai-guide-title">The WhatsApp &amp; Email Edition</h4>
              <p className="ai-guide-desc">
                Multi-channel conversational automation with webhook integration and CRM database synchronization.
              </p>
              <div className="ai-guide-link">
                <span>Read the guide</span>
                <FaArrowRight size={11} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. SECTION 5: SPLIT BANNER ("Read the report.") ── */}
      <section className="ai-split-section">
        <div className="ai-container">
          <div className="ai-split-grid">
            <div className="ai-split-content">
              <h2 className="ai-split-title">
                Deploy enterprise AI agents that deliver measurable ROI.
              </h2>
              <p className="ai-split-desc">
                From zero-latency customer support agents to automated code generation and enterprise document search,
                Santhosh S builds production-ready AI infrastructure with strict token cost limits and 99.9% uptime reliability.
              </p>
              <Link to="/offer" className="ai-btn-primary">
                <span>Start AI Consultation</span>
                <FaArrowRight size={13} />
              </Link>
            </div>

            {/* Right: Pure Animated Logo Canvas (NO TEXT, ONLY LOGOS) */}
            <div className="ai-split-logo-canvas" aria-label="Autonomous AI Architecture Showcase">
              <div className="ai-visual-glow"></div>
              <div className="ai-visual-center-cluster">
                <div className="ai-core-logo openai" title="OpenAI">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.259 23.364a6.051 6.051 0 0 0 5.7618-3.9888 5.9847 5.9847 0 0 0 3.9977-2.9 6.051 6.051 0 0 0-.7366-7.0966zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.5045 4.5045 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.47 4.47 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615l-4.8351 2.7912a4.4944 4.4944 0 0 1-6.1455-1.6463zm-1.0458-10.4573a4.474 4.474 0 0 1 2.3456-1.9723v5.6867a.7854.7854 0 0 0 .3927.6813l5.8333 3.3686-2.0152 1.1638a.0804.0804 0 0 1-.071 0l-4.8351-2.7912a4.4944 4.4944 0 0 1-1.6503-6.1369zm16.4807 4.8872l-5.8333-3.3686 2.0152-1.1638a.0804.0804 0 0 1 .071 0l4.8351 2.7912a4.4944 4.4944 0 0 1 1.6456 6.1369 4.474 4.474 0 0 1-2.3456 1.9723v-5.6867a.7854.7854 0 0 0-.388-.6813zm1.5976-3.8643l-.142-.0852-4.783-2.7582a.7712.7712 0 0 0-.7806 0l-5.8428 3.3685V8.0416a.0804.0804 0 0 1 .0332-.0615l4.8351-2.7912a4.4944 4.4944 0 0 1 6.6802 4.6606zm-12.8741-5.025a4.4755 4.4755 0 0 1 2.8764 1.0408l-.1419.0804-4.7783 2.7582a.7948.7948 0 0 0-.3927.6813v6.7369l-2.02-1.1686a.071.071 0 0 1-.038-.052V8.7188a4.5045 4.5045 0 0 1 4.4945-4.4944z" />
                  </svg>
                </div>
                <div className="ai-core-logo claude" title="Anthropic Claude">
                  <SiAnthropic />
                </div>
                <div className="ai-core-logo langchain" title="LangChain">
                  <SiLangchain />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. SECTION 6: RELATED CONTENT (3x2 Grid) ── */}
      <section className="ai-related-section">
        <div className="ai-container">
          <h3 className="ai-section-heading">Related content</h3>

          <div className="ai-related-grid-3x2">
            <Link to="/microservices-auth" className="ai-related-item">
              <span className="ai-related-item-text">Microservices &amp; Auth</span>
              <FaArrowRight className="ai-related-item-arrow" />
            </Link>

            <Link to="/rest-graphql-architectures" className="ai-related-item">
              <span className="ai-related-item-text">REST &amp; GraphQL Architectures</span>
              <FaArrowRight className="ai-related-item-arrow" />
            </Link>

            <Link to="/nodejs-express-apis" className="ai-related-item">
              <span className="ai-related-item-text">Node.js &amp; Express APIs</span>
              <FaArrowRight className="ai-related-item-arrow" />
            </Link>

            <Link to="/mongodb-postgresql" className="ai-related-item">
              <span className="ai-related-item-text">MongoDB &amp; PostgreSQL</span>
              <FaArrowRight className="ai-related-item-arrow" />
            </Link>

            <Link to="/full-stack-web-apps" className="ai-related-item">
              <span className="ai-related-item-text">Full-Stack Web Apps</span>
              <FaArrowRight className="ai-related-item-arrow" />
            </Link>

            <Link to="/offer" className="ai-related-item">
              <span className="ai-related-item-text">Hire Santhosh / Start a Project</span>
              <FaArrowRight className="ai-related-item-arrow" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
