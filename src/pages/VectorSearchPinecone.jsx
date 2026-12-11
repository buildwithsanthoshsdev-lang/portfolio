import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaChevronDown,
  FaChevronUp
} from 'react-icons/fa';
import {
  SiPython,
  SiLangchain,
  SiPostgresql,
  SiRedis
} from 'react-icons/si';
import '../styles/VectorSearchPinecone.css';

// Authentic Official Pinecone Vector Logo
function PineconeLogo({ size = 68, color = "#000000" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <path d="M50 8L74 24L50 40L26 24L50 8Z" fill={color} />
      <path d="M78 28L94 40L72 56L56 44L78 28Z" fill={color} />
      <path d="M22 28L44 44L28 56L6 40L22 28Z" fill={color} />
      <path d="M50 46L70 60L50 74L30 60L50 46Z" fill={color} />
      <path d="M70 64L84 74L68 86L54 76L70 64Z" fill={color} />
      <path d="M30 64L46 76L32 86L16 74L30 64Z" fill={color} />
      <path d="M50 78L62 87L50 96L38 87L50 78Z" fill={color} />
    </svg>
  );
}

// Authentic Official OpenAI Vector
function OpenAILogo({ size = 30 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.259 23.364a6.051 6.051 0 0 0 5.7618-3.9888 5.9847 5.9847 0 0 0 3.9977-2.9 6.051 6.051 0 0 0-.7366-7.0966zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.5045 4.5045 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.47 4.47 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615l-4.8351 2.7912a4.4944 4.4944 0 0 1-6.1455-1.6463zm-1.0458-10.4573a4.474 4.474 0 0 1 2.3456-1.9723v5.6867a.7854.7854 0 0 0 .3927.6813l5.8333 3.3686-2.0152 1.1638a.0804.0804 0 0 1-.071 0l-4.8351-2.7912a4.4944 4.4944 0 0 1-1.6503-6.1369zm16.4807 4.8872l-5.8333-3.3686 2.0152-1.1638a.0804.0804 0 0 1 .071 0l4.8351 2.7912a4.4944 4.4944 0 0 1 1.6456 6.1369 4.474 4.474 0 0 1-2.3456 1.9723v-5.6867a.7854.7854 0 0 0-.388-.6813zm1.5976-3.8643l-.142-.0852-4.783-2.7582a.7712.7712 0 0 0-.7806 0l-5.8428 3.3685V8.0416a.0804.0804 0 0 1 .0332-.0615l4.8351-2.7912a4.4944 4.4944 0 0 1 6.6802 4.6606zm-12.8741-5.025a4.4755 4.4755 0 0 1 2.8764 1.0408l-.1419.0804-4.7783 2.7582a.7948.7948 0 0 0-.3927.6813v6.7369l-2.02-1.1686a.071.071 0 0 1-.038-.052V8.7188a4.5045 4.5045 0 0 1 4.4945-4.4944z" />
    </svg>
  );
}

export default function VectorSearchPinecone() {
  const [activeStep, setActiveStep] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Vector Search & Pinecone | Santhosh S Portfolio';
  }, []);

  const steps = [
    {
      title: 'Step 1: Ingest & chunk high-dimensional data',
      desc: 'Process unstructured documents, PDFs, code repositories, and relational records with semantic recursive splitters tailored to retain context boundaries.'
    },
    {
      title: 'Step 2: Generate sparse & dense embeddings',
      desc: 'Produce dense semantic vectors via OpenAI text-embedding-3-large alongside sparse BM25 token frequencies for hybrid search recall.'
    },
    {
      title: 'Step 3: Index in serverless Pinecone namespaces',
      desc: 'Upsert vectors with comprehensive JSON metadata tags, tenant isolation IDs, and role-based permissions into scalable serverless indexes.'
    },
    {
      title: 'Step 4: Execute sub-10ms ANN similarity queries',
      desc: 'Perform Approximate Nearest Neighbor (ANN) cosine and dot-product calculations across billions of vectors with single-digit millisecond latency.'
    },
    {
      title: 'Step 5: Hybrid re-ranking with Cohere & cross-encoders',
      desc: 'Re-rank top candidate chunks through cross-attention scoring to feed the most accurate context to LLM generative generation loops.'
    }
  ];

  const faqs = [
    {
      q: 'How does Pinecone Serverless differ from pod-based architecture?',
      a: 'Pinecone Serverless separates storage and compute, enabling zero idle compute charges, instant elasticity, and automatic scaling without provisioning or managing dedicated pod clusters.'
    },
    {
      q: 'What embedding dimension sizes does Pinecone support?',
      a: 'Pinecone supports up to 20,000 dimensions per vector, accommodating all modern models including OpenAI text-embedding-3-small (1536d), text-embedding-3-large (3072d), and open-source models.'
    },
    {
      q: 'How is tenant data isolated in multi-tenant SaaS environments?',
      a: 'Tenant data can be isolated via dedicated Namespaces within an index or through strict metadata filtering on tenant IDs, ensuring zero cross-tenant vector leakage with hardware-enforced boundaries.'
    },
    {
      q: 'What is the benefit of hybrid dense and sparse search?',
      a: 'Dense search captures semantic concepts, while sparse search guarantees exact keyword matching (SKUs, IDs, medical codes). Combining them with Reciprocal Rank Fusion (RRF) boosts recall accuracy to over 99%.'
    }
  ];

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="vsp-page-wrapper">
      {/* ── 1. HERO SECTION (Instagram Ads Style Header) ── */}
      <section className="vsp-hero-section">
        <div className="vsp-container">
          <div className="vsp-hero-grid">
            <div className="vsp-hero-content">
              <span className="vsp-eyebrow">High-Dimensional Vector Retrieval</span>
              <h1 className="vsp-hero-title">
                Supercharge intelligent retrieval with{' '}
                <span className="vsp-gradient-text">Pinecone vector search.</span>
              </h1>
              <p className="vsp-hero-description">
                Query billions of high-dimensional embeddings with single-digit millisecond latency, automated namespace isolation, and real-time hybrid re-ranking.
              </p>
              <div className="vsp-hero-cta-group">
                <Link to="/offer" className="vsp-btn-primary">
                  <span>Deploy Vector Index</span>
                  <FaArrowRight size={13} />
                </Link>
                <button
                  type="button"
                  className="vsp-btn-outline"
                  onClick={() => {
                    const el = document.getElementById('vsp-journey');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>Explore Benchmarks</span>
                  <FaChevronDown size={12} />
                </button>
              </div>
            </div>

            {/* Right: Pure Animated Professional White-Box Logo Showcase (NO WORDS, ONLY LOGOS) */}
            <div className="vsp-white-logo-box" aria-label="Pinecone and Vector Architecture Ecosystem">
              <div className="vsp-visual-glow"></div>
              <div className="vsp-visual-grid-bg"></div>

              {/* Core Center Pinecone Logo */}
              <div className="vsp-center-hero-logo" title="Pinecone Vector Database">
                <PineconeLogo size={68} color="#000000" />
              </div>

              {/* Orbiting Satellite Pure Logos */}
              <div className="vsp-satellite-logo python" title="Python 3.12">
                <SiPython />
              </div>
              <div className="vsp-satellite-logo openai" title="OpenAI Embeddings">
                <OpenAILogo size={30} />
              </div>
              <div className="vsp-satellite-logo langchain" title="LangChain Framework">
                <SiLangchain />
              </div>
              <div className="vsp-satellite-logo postgres" title="pgvector PostgreSQL">
                <SiPostgresql />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. SECTION 2: 3-PILLAR JOURNEY ("Get results that matter...") ── */}
      <section className="vsp-journey-section" id="vsp-journey">
        <div className="vsp-container">
          <div className="vsp-section-header">
            <span className="vsp-eyebrow">End-to-End Pipeline</span>
            <h2 className="vsp-section-heading">
              Scale retrieval accuracy across every stage of the query lifecycle.
            </h2>
          </div>

          <div className="vsp-journey-grid-3">
            <div className="vsp-journey-card">
              <h3 className="vsp-journey-title">Millisecond Indexing</h3>
              <p className="vsp-journey-desc">
                Stream high-throughput embeddings from OpenAI text-embedding-3-large directly into Pinecone serverless indexes with sub-5ms commit confirmation.
              </p>
            </div>

            <div className="vsp-journey-card">
              <h3 className="vsp-journey-title">Metadata-Filtered Search</h3>
              <p className="vsp-journey-desc">
                Apply strict tenant isolation, role-based security ACLs, and dynamic timestamp filters directly within the single-stage vector query.
              </p>
            </div>

            <div className="vsp-journey-card">
              <h3 className="vsp-journey-title">Hybrid Dense + Sparse</h3>
              <p className="vsp-journey-desc">
                Fuse semantic vector distance with BM25 sparse lexical tokens and reciprocal rank fusion (RRF) for 99.4% precision on technical enterprise documents.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. SECTION 3: SPLIT FEATURE 1 ("Experiment with tools...") ── */}
      <section className="vsp-split-section">
        <div className="vsp-container">
          <div className="vsp-split-grid reverse">
            <div>
              <span className="vsp-eyebrow">Dimension Reduction &amp; Accuracy</span>
              <h2 className="vsp-split-title">
                Sub-10ms similarity search at billion-scale vector volume.
              </h2>
              <p className="vsp-split-desc">
                Leverage hierarchical navigable small world (HNSW) graphs and product quantization to run lightning-fast k-NN queries without degrading recall fidelity.
              </p>
              <Link to="/offer" className="vsp-btn-primary">
                <span>Explore Index Architecture</span>
                <FaArrowRight size={13} />
              </Link>
            </div>

            {/* Left: Pure White Box Logo Display */}
            <div className="vsp-white-logo-box" aria-label="Pinecone Performance Core">
              <div className="vsp-visual-glow"></div>
              <div className="vsp-visual-grid-bg"></div>

              <div className="vsp-center-hero-logo" title="Pinecone Vector Database">
                <PineconeLogo size={68} color="#000000" />
              </div>

              <div className="vsp-satellite-logo python" title="Python 3.12">
                <SiPython />
              </div>
              <div className="vsp-satellite-logo openai" title="OpenAI Embeddings">
                <OpenAILogo size={30} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. SECTION 4: 5-STEP ACCORDION ("Start boosting in five steps...") ── */}
      <section className="vsp-steps-section">
        <div className="vsp-container">
          <div className="vsp-section-header">
            <span className="vsp-eyebrow">Integration Roadmap</span>
            <h2 className="vsp-section-heading">
              Production vector retrieval pipeline in five deterministic steps.
            </h2>
          </div>

          <div className="vsp-steps-grid">
            {/* Left: Pure White Box Logo Display */}
            <div className="vsp-white-logo-box" aria-label="Vector Pipeline Stack">
              <div className="vsp-visual-glow"></div>
              <div className="vsp-visual-grid-bg"></div>

              <div className="vsp-center-hero-logo" title="Pinecone Vector Database">
                <PineconeLogo size={68} color="#000000" />
              </div>

              <div className="vsp-satellite-logo langchain" title="LangChain Orchestration">
                <SiLangchain />
              </div>
              <div className="vsp-satellite-logo postgres" title="pgvector PostgreSQL">
                <SiPostgresql />
              </div>
            </div>

            {/* Right: 5 Sequential Steps */}
            <div className="vsp-steps-list">
              {steps.map((step, idx) => (
                <div
                  key={idx}
                  className={`vsp-step-item ${activeStep === idx ? 'active' : ''}`}
                  onClick={() => setActiveStep(idx)}
                >
                  <div className="vsp-step-header">
                    <h3 className="vsp-step-title">{step.title}</h3>
                    <span className="vsp-faq-arrow">
                      {activeStep === idx ? <FaChevronUp /> : <FaChevronDown />}
                    </span>
                  </div>
                  {activeStep === idx && (
                    <p className="vsp-step-desc">{step.desc}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. SECTION 5: 2-COLUMN FAQ GRID (Matching Image 2) ── */}
      <section className="vsp-faq-section">
        <div className="vsp-container">
          <div className="vsp-section-header">
            <span className="vsp-eyebrow">FAQ</span>
            <h2 className="vsp-section-heading">
              Frequently asked questions
            </h2>
          </div>

          <div className="vsp-faq-grid-2">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="vsp-faq-card"
                onClick={() => toggleFaq(index)}
              >
                <div className="vsp-faq-card-header">
                  <h3 className="vsp-faq-q">{faq.q}</h3>
                  <span className="vsp-faq-arrow">
                    {openFaq === index ? <FaChevronUp /> : <FaChevronDown />}
                  </span>
                </div>
                {openFaq === index && (
                  <p className="vsp-faq-a">{faq.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. SECTION 6: RELATED CONTENT (3x2 Grid) ── */}
      <section className="vsp-related-section">
        <div className="vsp-container">
          <h2 className="vsp-section-heading" style={{ marginBottom: '24px' }}>
            Related content &amp; integrations
          </h2>

          <div className="vsp-related-grid-3x2">
            <Link to="/enterprise-rag-retrieval" className="vsp-related-item">
              <span className="vsp-related-item-text">Enterprise RAG Retrieval</span>
              <FaArrowRight className="vsp-related-item-arrow" />
            </Link>
            <Link to="/langgraph-agent-workflows" className="vsp-related-item">
              <span className="vsp-related-item-text">LangGraph Agent Workflows</span>
              <FaArrowRight className="vsp-related-item-arrow" />
            </Link>
            <Link to="/openai-anthropic-claude" className="vsp-related-item">
              <span className="vsp-related-item-text">OpenAI &amp; Anthropic Claude</span>
              <FaArrowRight className="vsp-related-item-arrow" />
            </Link>
            <Link to="/whatsapp-email-automation" className="vsp-related-item">
              <span className="vsp-related-item-text">WhatsApp &amp; Email Automation</span>
              <FaArrowRight className="vsp-related-item-arrow" />
            </Link>
            <Link to="/microservices-auth" className="vsp-related-item">
              <span className="vsp-related-item-text">Microservices &amp; Auth</span>
              <FaArrowRight className="vsp-related-item-arrow" />
            </Link>
            <Link to="/offer" className="vsp-related-item">
              <span className="vsp-related-item-text">Request Architecture Review</span>
              <FaArrowRight className="vsp-related-item-arrow" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
