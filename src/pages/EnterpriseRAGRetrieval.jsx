import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaChevronRight,
  FaDatabase,
  FaSearch,
  FaFilter,
  FaLayerGroup,
  FaServer,
  FaBrain,
  FaCodeBranch
} from 'react-icons/fa';
import {
  SiPython,
  SiLangchain,
  SiAnthropic,
  SiPostgresql,
  SiRedis,
  SiFastapi,
  SiDocker
} from 'react-icons/si';
import '../styles/EnterpriseRAGRetrieval.css';

export default function EnterpriseRAGRetrieval() {
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Enterprise RAG Retrieval & Vector Search | Santhosh S Portfolio';
  }, []);

  const blueprints = [
    {
      id: 1,
      category: 'Pinecone Vector DB',
      title: 'Multi-Tenant RAG with Pinecone Namespaces & Metadata Guards',
      tag: 'Vector DB',
      logos: (
        <>
          <div className="rag-preview-logo-item" style={{ color: '#0064e0' }}>
            <FaDatabase />
          </div>
          <div className="rag-preview-logo-item" style={{ color: '#3776ab' }}>
            <SiPython />
          </div>
        </>
      )
    },
    {
      id: 2,
      category: 'PostgreSQL pgvector',
      title: 'ACID-Compliant Vector Search with HNSW Indexing on pgvector',
      tag: 'PostgreSQL',
      logos: (
        <>
          <div className="rag-preview-logo-item" style={{ color: '#336791' }}>
            <SiPostgresql />
          </div>
          <div className="rag-preview-logo-item" style={{ color: '#059669' }}>
            <SiFastapi />
          </div>
        </>
      )
    },
    {
      id: 3,
      category: 'Hybrid Search & RRF',
      title: 'Reciprocal Rank Fusion Combining BM25 Lexical with Dense Embeddings',
      tag: 'Hybrid Search',
      logos: (
        <>
          <div className="rag-preview-logo-item" style={{ color: '#2b7a78' }}>
            <SiLangchain />
          </div>
          <div className="rag-preview-logo-item" style={{ color: '#cc785c' }}>
            <SiAnthropic />
          </div>
        </>
      )
    },
    {
      id: 4,
      category: 'Cohere & Cross-Encoders',
      title: 'Two-Stage Re-Ranking Pipelines for Zero Hallucination Precision',
      tag: 'Re-Ranking',
      logos: (
        <>
          <div className="rag-preview-logo-item" style={{ color: '#10a37f' }}>
            <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.259 23.364a6.051 6.051 0 0 0 5.7618-3.9888 5.9847 5.9847 0 0 0 3.9977-2.9 6.051 6.051 0 0 0-.7366-7.0966zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.5045 4.5045 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.47 4.47 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615l-4.8351 2.7912a4.4944 4.4944 0 0 1-6.1455-1.6463zm-1.0458-10.4573a4.474 4.474 0 0 1 2.3456-1.9723v5.6867a.7854.7854 0 0 0 .3927.6813l5.8333 3.3686-2.0152 1.1638a.0804.0804 0 0 1-.071 0l-4.8351-2.7912a4.4944 4.4944 0 0 1-1.6503-6.1369zm16.4807 4.8872l-5.8333-3.3686 2.0152-1.1638a.0804.0804 0 0 1 .071 0l4.8351 2.7912a4.4944 4.4944 0 0 1 1.6456 6.1369 4.474 4.474 0 0 1-2.3456 1.9723v-5.6867a.7854.7854 0 0 0-.388-.6813zm1.5976-3.8643l-.142-.0852-4.783-2.7582a.7712.7712 0 0 0-.7806 0l-5.8428 3.3685V8.0416a.0804.0804 0 0 1 .0332-.0615l4.8351-2.7912a4.4944 4.4944 0 0 1 6.6802 4.6606zm-12.8741-5.025a4.4755 4.4755 0 0 1 2.8764 1.0408l-.1419.0804-4.7783 2.7582a.7948.7948 0 0 0-.3927.6813v6.7369l-2.02-1.1686a.071.071 0 0 1-.038-.052V8.7188a4.5045 4.5045 0 0 1 4.4945-4.4944z" />
            </svg>
          </div>
          <div className="rag-preview-logo-item" style={{ color: '#0064e0' }}>
            <FaBrain />
          </div>
        </>
      )
    },
    {
      id: 5,
      category: 'In-Memory Cache',
      title: 'Redis Semantic Cache Eliminating Repeated LLM Embedding Invocations',
      tag: 'Redis Cache',
      logos: (
        <>
          <div className="rag-preview-logo-item" style={{ color: '#dc382d' }}>
            <SiRedis />
          </div>
          <div className="rag-preview-logo-item" style={{ color: '#3776ab' }}>
            <SiPython />
          </div>
        </>
      )
    },
    {
      id: 6,
      category: 'Production Infra',
      title: 'Containerized RAG Services with Zero-Downtime Hot Index Swapping',
      tag: 'Docker Infra',
      logos: (
        <>
          <div className="rag-preview-logo-item" style={{ color: '#2496ed' }}>
            <SiDocker />
          </div>
          <div className="rag-preview-logo-item" style={{ color: '#336791' }}>
            <SiPostgresql />
          </div>
        </>
      )
    }
  ];

  const filteredBlueprints =
    activeFilter === 'All'
      ? blueprints
      : blueprints.filter((b) => b.tag.toLowerCase().includes(activeFilter.toLowerCase()));

  return (
    <div className="rag-page-wrapper">
      {/* ── 1. HERO SECTION (Soft Pastel Ambient Gradient Header) ── */}
      <section className="rag-hero-section">
        <div className="rag-container">
          <div className="rag-hero-grid">
            <div className="rag-hero-content">
              <span className="rag-eyebrow">Enterprise RAG &amp; Vector Search</span>
              <h1 className="rag-hero-title">
                Enterprise RAG retrieval and neural semantic search architectures
              </h1>
              <p className="rag-hero-description">
                Design low-latency enterprise knowledge retrieval pipelines with hybrid dense vector search,
                cross-encoder re-ranking, and sub-50ms context delivery over millions of unstructured documents.
              </p>
              <div className="rag-hero-cta-group">
                <Link to="/offer" className="rag-btn-primary">
                  <span>Start RAG Project</span>
                  <FaArrowRight size={13} />
                </Link>
                <button
                  type="button"
                  className="rag-btn-outline"
                  onClick={() => {
                    const el = document.getElementById('rag-stages');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>Explore Pipelines</span>
                  <FaChevronRight size={12} />
                </button>
              </div>
            </div>

            {/* Right: Pure Animated Professional White-Box Logo Showcase (NO WORDS, ONLY LOGOS) */}
            <div className="rag-white-logo-box" aria-label="RAG Vector Architecture Ecosystem">
              <div className="rag-visual-glow"></div>
              <div className="rag-visual-grid-bg"></div>

              {/* Core Trio Logos */}
              <div className="rag-center-trio">
                <div className="rag-core-logo vector" title="Pinecone Vector Database">
                  <FaDatabase />
                </div>
                <div className="rag-core-logo claude" title="Anthropic Claude 3.7 Sonnet">
                  <SiAnthropic />
                </div>
                <div className="rag-core-logo openai" title="OpenAI Embeddings">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.259 23.364a6.051 6.051 0 0 0 5.7618-3.9888 5.9847 5.9847 0 0 0 3.9977-2.9 6.051 6.051 0 0 0-.7366-7.0966zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.5045 4.5045 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.47 4.47 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615l-4.8351 2.7912a4.4944 4.4944 0 0 1-6.1455-1.6463zm-1.0458-10.4573a4.474 4.474 0 0 1 2.3456-1.9723v5.6867a.7854.7854 0 0 0 .3927.6813l5.8333 3.3686-2.0152 1.1638a.0804.0804 0 0 1-.071 0l-4.8351-2.7912a4.4944 4.4944 0 0 1-1.6503-6.1369zm16.4807 4.8872l-5.8333-3.3686 2.0152-1.1638a.0804.0804 0 0 1 .071 0l4.8351 2.7912a4.4944 4.4944 0 0 1 1.6456 6.1369 4.474 4.474 0 0 1-2.3456 1.9723v-5.6867a.7854.7854 0 0 0-.388-.6813zm1.5976-3.8643l-.142-.0852-4.783-2.7582a.7712.7712 0 0 0-.7806 0l-5.8428 3.3685V8.0416a.0804.0804 0 0 1 .0332-.0615l4.8351-2.7912a4.4944 4.4944 0 0 1 6.6802 4.6606zm-12.8741-5.025a4.4755 4.4755 0 0 1 2.8764 1.0408l-.1419.0804-4.7783 2.7582a.7948.7948 0 0 0-.3927.6813v6.7369l-2.02-1.1686a.071.071 0 0 1-.038-.052V8.7188a4.5045 4.5045 0 0 1 4.4945-4.4944z" />
                  </svg>
                </div>
              </div>

              {/* Orbiting Satellite Pure Logos */}
              <div className="rag-satellite-logo python" title="Python 3.12">
                <SiPython />
              </div>
              <div className="rag-satellite-logo postgres" title="pgvector">
                <SiPostgresql />
              </div>
              <div className="rag-satellite-logo langchain" title="LangChain">
                <SiLangchain />
              </div>
              <div className="rag-satellite-logo redis" title="Redis Cache">
                <SiRedis />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. SECTION 2: 4 CARDS ("Sign up for an upcoming live webinar") ── */}
      <section className="rag-stages-section" id="rag-stages">
        <div className="rag-container">
          <span className="rag-eyebrow">RAG Pipelines</span>
          <h2 className="rag-section-heading">
            Architectural stages for enterprise RAG retrieval
          </h2>
          <p className="rag-section-sub">
            Explore core phases engineered to transform complex corporate knowledge bases into high-precision LLM context.
          </p>

          <div className="rag-stages-grid-4">
            {/* Card 1 */}
            <div className="rag-stage-card">
              <h3 className="rag-stage-title">Dense Vector Embeddings</h3>
              <p className="rag-stage-desc">
                High-dimensional vector representations using text-embedding-3-large and Cohere embed v3 with sub-50ms execution.
              </p>
              <div className="rag-stage-link">
                <span>Explore pipeline</span>
                <FaArrowRight size={11} />
              </div>
            </div>

            {/* Card 2 */}
            <div className="rag-stage-card">
              <h3 className="rag-stage-title">Hybrid Sparse &amp; Dense Search</h3>
              <p className="rag-stage-desc">
                BM25 lexical keyword matching fused with dense cosine similarity via Reciprocal Rank Fusion (RRF).
              </p>
              <div className="rag-stage-link">
                <span>Explore pipeline</span>
                <FaArrowRight size={11} />
              </div>
            </div>

            {/* Card 3 */}
            <div className="rag-stage-card">
              <h3 className="rag-stage-title">Contextual Chunking</h3>
              <p className="rag-stage-desc">
                Document hierarchy parsing, parent-child chunk linking, and strict metadata filtering across tenant boundaries.
              </p>
              <div className="rag-stage-link">
                <span>Explore pipeline</span>
                <FaArrowRight size={11} />
              </div>
            </div>

            {/* Card 4 */}
            <div className="rag-stage-card">
              <h3 className="rag-stage-title">Cross-Encoder Re-Ranking</h3>
              <p className="rag-stage-desc">
                Two-stage Cohere Rerank models to eliminate hallucinations and prioritize authoritative enterprise sources.
              </p>
              <div className="rag-stage-link">
                <span>Explore pipeline</span>
                <FaArrowRight size={11} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. SECTION 3: 6 BLUEPRINT CARDS WITH FILTER PILLS ("Watch recorded webinars") ── */}
      <section className="rag-blueprints-section">
        <div className="rag-container">
          <span className="rag-eyebrow">Production Blueprints</span>
          <h2 className="rag-section-heading">
            Explore production RAG blueprints and vector architectures
          </h2>
          <p className="rag-section-sub">
            Filter through enterprise architectural reference implementations engineered for real-world reliability.
          </p>

          {/* Filter Pills */}
          <div className="rag-filter-bar">
            {['All', 'Vector DB', 'PostgreSQL', 'Hybrid Search', 'Re-Ranking', 'Redis Cache'].map((filter) => (
              <button
                key={filter}
                type="button"
                className={`rag-filter-pill ${activeFilter === filter ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                <span>{filter}</span>
              </button>
            ))}
          </div>

          {/* 6 Blueprint Cards (3x2 Grid) */}
          <div className="rag-blueprints-grid-6">
            {filteredBlueprints.map((item) => (
              <div key={item.id} className="rag-blueprint-card">
                <div className="rag-blueprint-preview">
                  <div className="rag-preview-logos">{item.logos}</div>
                </div>
                <span className="rag-blueprint-tag">{item.category}</span>
                <h3 className="rag-blueprint-title">{item.title}</h3>
              </div>
            ))}
          </div>

          <div className="rag-load-more-wrap">
            <Link to="/offer" className="rag-btn-load-more">
              <span>Start an Enterprise RAG Project</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── 4. SECTION 4: RELATED CONTENT (3x2 Grid) ── */}
      <section className="rag-related-section">
        <div className="rag-container">
          <h2 className="rag-section-heading">Related content</h2>

          <div className="rag-related-grid-3x2">
            <Link to="/langgraph-agent-workflows" className="rag-related-item">
              <span className="rag-related-item-text">LangGraph Agent Workflows</span>
              <FaArrowRight className="rag-related-item-arrow" />
            </Link>

            <Link to="/autonomous-ai-assistant" className="rag-related-item">
              <span className="rag-related-item-text">Autonomous AI Assistant</span>
              <FaArrowRight className="rag-related-item-arrow" />
            </Link>

            <Link to="/microservices-auth" className="rag-related-item">
              <span className="rag-related-item-text">Microservices &amp; Auth</span>
              <FaArrowRight className="rag-related-item-arrow" />
            </Link>

            <Link to="/rest-graphql-architectures" className="rag-related-item">
              <span className="rag-related-item-text">REST &amp; GraphQL Architectures</span>
              <FaArrowRight className="rag-related-item-arrow" />
            </Link>

            <Link to="/mongodb-postgresql" className="rag-related-item">
              <span className="rag-related-item-text">MongoDB &amp; PostgreSQL</span>
              <FaArrowRight className="rag-related-item-arrow" />
            </Link>

            <Link to="/offer" className="rag-related-item">
              <span className="rag-related-item-text">Hire Santhosh / Start a Project</span>
              <FaArrowRight className="rag-related-item-arrow" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
