import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaChevronRight,
  FaNetworkWired,
  FaShieldAlt,
  FaChartLine,
  FaServer,
  FaBolt,
  FaSyncAlt,
  FaLayerGroup,
  FaCode
} from 'react-icons/fa';
import {
  SiGraphql,
  SiPostman,
  SiOpenapiinitiative,
  SiApollographql,
  SiTypescript
} from 'react-icons/si';
import '../styles/RestGraphQLArchitectures.css';

export default function RestGraphQLArchitectures() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'REST & GraphQL Architectures | Santhosh S Portfolio';
  }, []);

  // 6 Cards for Section 3 (3x2 Grid matching Image 2)
  const apiCards = [
    {
      icon: <FaNetworkWired />,
      title: 'Strict HTTP Verbs & Idempotent REST',
      description:
        'Architect stateless endpoints with standard HTTP status codes (200, 201, 204, 400, 404), ETag cache headers, and idempotent PUT/DELETE operations for predictable integrations.',
      route: '/offer'
    },
    {
      icon: <SiGraphql />,
      title: 'Schema Definitions & Modular Resolvers',
      description:
        'Enforce compile-time type safety with GraphQL Schema Definition Language (SDL), custom scalars, field-level authorization, and modular query and mutation resolvers.',
      route: '/offer'
    },
    {
      icon: <FaBolt />,
      title: 'N+1 Prevention with DataLoader Batching',
      description:
        'Eliminate database query storms and request round-trips using per-request DataLoader batching and memoization caching across complex relational and document resolvers.',
      route: '/offer'
    },
    {
      icon: <SiOpenapiinitiative />,
      title: 'OpenAPI 3.1 & Interactive Swagger Specs',
      description:
        'Generate automated Swagger/OpenAPI 3.1 documentation, automated mock servers, contract validation tests, and type-safe client SDKs directly from backend route definitions.',
      route: '/offer'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Query Complexity Budgets & Rate Limiting',
      description:
        'Prevent Denial of Service attacks by enforcing GraphQL query depth limiting, cost calculation budgets, and distributed Redis token-bucket rate-limiting guards at the API gateway.',
      route: '/offer'
    },
    {
      icon: <SiApollographql />,
      title: 'Apollo Federation & Subgraph Gateways',
      description:
        'Compose autonomous domain microservices into a unified federated supergraph gateway, enabling independent team deployments with zero client-side coordination.',
      route: '/offer'
    }
  ];

  return (
    <div className="api-page-wrapper">
      {/* ── 1. HERO SECTION (Pure Floating Logo Constellation - NO BOXES) ── */}
      <section className="api-hero-section">
        <div className="api-container api-hero-grid">
          <div className="api-hero-content">
            <span className="api-eyebrow">REST &amp; GraphQL Architectures</span>
            <h1 className="api-hero-title">
              Connect every client.<br />Scale with REST &amp; GraphQL.
            </h1>
            <p className="api-hero-description">
              Design high-throughput, enterprise-ready API gateways with Santhosh S. From declarative
              RESTful microservices and OpenAPI 3.1 contracts to federated GraphQL schemas, real-time
              subscriptions, and DataLoader batching—engineered for zero latency.
            </p>
            <div className="api-hero-actions">
              <Link to="/offer" className="api-btn-primary">
                Get started
              </Link>
              <button
                type="button"
                className="api-btn-link"
                onClick={() => {
                  const el = document.getElementById('api-grid');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>Learn more</span>
                <FaChevronRight size={12} />
              </button>
            </div>
          </div>

          {/* Right: PURE FLOATING LOGO CONSTELLATION (NO BOXES) */}
          <div className="api-hero-logo-constellation">
            {/* Center Duo */}
            <div className="api-hero-center-duo">
              <div className="api-hero-pure-logo graphql">
                <SiGraphql />
              </div>
              <div className="api-hero-pure-logo rest">
                <SiPostman />
              </div>
            </div>

            {/* Orbiting Pure Satellites */}
            <div className="api-hero-satellite apollo">
              <SiApollographql />
            </div>
            <div className="api-hero-satellite openapi">
              <SiOpenapiinitiative />
            </div>
            <div className="api-hero-satellite ts">
              <SiTypescript />
            </div>
            <div className="api-hero-satellite network">
              <FaNetworkWired />
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. SECTION 2: SPLIT FEATURE (Synergy Showcase) ── */}
      <section className="api-split-section">
        <div className="api-container api-split-grid">
          {/* Left: Pure Logo Canvas */}
          <div className="api-pure-logo-canvas">
            <div className="api-canvas-aura"></div>
            
            {/* Center Dual Logos - NO BOXES */}
            <div className="api-canvas-center-logos">
              <div className="api-canvas-logo graphql">
                <SiGraphql />
              </div>
              <div className="api-canvas-logo rest">
                <SiPostman />
              </div>
            </div>

            {/* Satellites Row - NO CIRCLE BOXES */}
            <div className="api-canvas-satellite-row">
              <div className="api-pure-chip" style={{ color: '#3f20ba' }}>
                <SiApollographql />
              </div>
              <div className="api-pure-chip" style={{ color: '#6ba539' }}>
                <SiOpenapiinitiative />
              </div>
              <div className="api-pure-chip" style={{ color: '#3178c6' }}>
                <SiTypescript />
              </div>
              <div className="api-pure-chip" style={{ color: '#0064e0' }}>
                <FaNetworkWired />
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="api-split-content">
            <span className="api-eyebrow">Dual API Strategy</span>
            <h2 className="api-split-title">
              Choose the ideal interface for every client and microservice
            </h2>
            <p className="api-split-desc">
              Learn how modern platforms combine the best of both paradigms: robust, cache-friendly REST
              endpoints for high-throughput public integrations and third-party webhooks, paired with flexible,
              strongly-typed GraphQL schemas that eliminate over-fetching for dynamic mobile and web frontends.
            </p>
            <div>
              <Link to="/offer" className="api-btn-primary">
                Explore solutions
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. SECTION 3: 6-CARD GRID (3x2 Grid matching Image 2) ── */}
      <section className="api-grid-section" id="api-grid">
        <div className="api-container">
          <div className="api-section-header">
            <span className="api-eyebrow">Capabilities</span>
            <h2 className="api-section-title">
              Deliver results with modern API capabilities.
            </h2>
            <p className="api-section-subtitle">
              Harness the full power of structured REST endpoints and graph query execution.
            </p>
          </div>

          <div className="api-cards-grid-6">
            {apiCards.map((card, idx) => (
              <div key={idx} className="api-card-item">
                <div className="api-card-icon-circle">{card.icon}</div>
                <h3 className="api-card-title">{card.title}</h3>
                <p className="api-card-desc">{card.description}</p>
                <Link to={card.route} className="api-btn-link">
                  <span>Learn more</span>
                  <FaArrowRight size={12} />
                </Link>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center' }}>
            <Link to="/offer" className="api-btn-primary">
              Get started with APIs
            </Link>
          </div>
        </div>
      </section>

      {/* ── 4. ALTERNATING FEATURE 1: RESTful Endpoints & Idempotency ── */}
      <section style={{ backgroundColor: '#ffffff', borderTop: '1px solid #f1f5f9' }}>
        <div className="api-container">
          <div className="api-feature-row">
            {/* Visual Left */}
            <div className="api-feature-visual-wrapper">
              <div className="api-feature-canvas">
                <div className="api-feature-duo-logos">
                  <div className="api-feature-main-logo" style={{ color: '#ff6c37' }}>
                    <SiPostman />
                  </div>
                  <div className="api-feature-main-logo" style={{ color: '#6ba539' }}>
                    <SiOpenapiinitiative />
                  </div>
                </div>
              </div>
            </div>

            {/* Content Right */}
            <div className="api-split-content">
              <span className="api-eyebrow">Resource Architecture</span>
              <h2 className="api-split-title">
                Build predictable RESTful contracts for enterprise scale
              </h2>
              <p className="api-split-desc">
                Design intuitive resource hierarchies, versioning strategies (/api/v1), and standardized
                error schemas that external developers and enterprise partners love to integrate with.
              </p>
              <div>
                <Link to="/offer" className="api-btn-primary">
                  View REST patterns
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. ALTERNATING FEATURE 2: GraphQL Subscriptions & Streaming (Reversed) ── */}
      <section style={{ backgroundColor: '#ffffff', borderTop: '1px solid #f1f5f9' }}>
        <div className="api-container">
          <div className="api-feature-row reverse">
            {/* Visual Left in DOM (Right visually due to reverse) */}
            <div className="api-feature-visual-wrapper">
              <div className="api-feature-canvas">
                <div className="api-feature-duo-logos">
                  <div className="api-feature-main-logo" style={{ color: '#e535ab' }}>
                    <SiGraphql />
                  </div>
                  <div className="api-feature-main-logo" style={{ color: '#3f20ba' }}>
                    <SiApollographql />
                  </div>
                </div>
              </div>
            </div>

            {/* Content Right in DOM (Left visually due to reverse) */}
            <div className="api-split-content">
              <span className="api-eyebrow">Real-Time Data</span>
              <h2 className="api-split-title">
                Stream real-time updates with GraphQL subscriptions
              </h2>
              <p className="api-split-desc">
                Push live notifications, financial tickers, and multi-user collaborative changes directly
                to client viewports with WebSocket-powered GraphQL subscriptions and Redis pub/sub backends.
              </p>
              <div>
                <Link to="/offer" className="api-btn-primary">
                  Learn more
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. ALTERNATING FEATURE 3: Type-Safe Schema Contracts ── */}
      <section style={{ backgroundColor: '#ffffff', borderTop: '1px solid #f1f5f9' }}>
        <div className="api-container">
          <div className="api-feature-row">
            {/* Visual Left */}
            <div className="api-feature-visual-wrapper">
              <div className="api-feature-canvas">
                <div className="api-feature-duo-logos">
                  <div className="api-feature-main-logo" style={{ color: '#3178c6' }}>
                    <SiTypescript />
                  </div>
                  <div className="api-feature-main-logo" style={{ color: '#e535ab' }}>
                    <SiGraphql />
                  </div>
                </div>
              </div>
            </div>

            {/* Content Right */}
            <div className="api-split-content">
              <span className="api-eyebrow">Type-Safe Pipelines</span>
              <h2 className="api-split-title">
                Eliminate serialization drift with automated codegen
              </h2>
              <p className="api-split-desc">
                Automatically generate TypeScript types and React Query hooks directly from your GraphQL
                schema or OpenAPI definitions, guaranteeing compile-time safety across frontend and backend teams.
              </p>
              <div>
                <Link to="/offer" className="api-btn-primary">
                  Explore architecture
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. ALTERNATING FEATURE 4: Gateway Security & Governance (Reversed) ── */}
      <section style={{ backgroundColor: '#ffffff', borderTop: '1px solid #f1f5f9' }}>
        <div className="api-container">
          <div className="api-feature-row reverse">
            {/* Visual Left in DOM */}
            <div className="api-feature-visual-wrapper">
              <div className="api-feature-canvas">
                <div className="api-feature-duo-logos">
                  <div className="api-feature-main-logo" style={{ color: '#3b82f6' }}>
                    <FaShieldAlt />
                  </div>
                  <div className="api-feature-main-logo" style={{ color: '#ff6c37' }}>
                    <SiPostman />
                  </div>
                </div>
              </div>
            </div>

            {/* Content Right in DOM */}
            <div className="api-split-content">
              <span className="api-eyebrow">Gateway Governance</span>
              <h2 className="api-split-title">
                Protect your infrastructure with gateway guardrails
              </h2>
              <p className="api-split-desc">
                Enforce distributed token-bucket rate limiting, query complexity limits, and cryptographic
                JWT verification at the edge before incoming traffic ever touches your core microservices.
              </p>
              <div>
                <Link to="/offer" className="api-btn-primary">
                  Explore security
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. BOTTOM SUMMARY BANNER (Image 2 Bottom Layout) ── */}
      <section className="api-bottom-banner-section">
        <div className="api-container api-bottom-grid">
          {/* Content Left */}
          <div className="api-split-content">
            <span className="api-eyebrow">API Excellence</span>
            <h2 className="api-split-title">
              Get the most out of your API architecture
            </h2>
            <p className="api-split-desc">
              Schedule a comprehensive REST &amp; GraphQL architecture review with Santhosh S to audit
              payload serialization, schema complexity, N+1 resolvers, and gateway latency.
            </p>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
              <Link to="/offer" className="api-btn-primary">
                Request architecture review
              </Link>
              <Link to="/certificate" className="api-btn-link">
                <span>View certifications</span>
                <FaChevronRight size={12} />
              </Link>
            </div>
          </div>

          {/* Right: Pure Logo Canvas */}
          <div className="api-pure-logo-canvas">
            <div className="api-canvas-aura"></div>
            <div className="api-canvas-center-logos">
              <div className="api-canvas-logo graphql">
                <SiGraphql />
              </div>
              <div className="api-canvas-logo rest">
                <SiPostman />
              </div>
            </div>
            <div className="api-canvas-satellite-row">
              <div className="api-pure-chip" style={{ color: '#3f20ba' }}>
                <SiApollographql />
              </div>
              <div className="api-pure-chip" style={{ color: '#6ba539' }}>
                <SiOpenapiinitiative />
              </div>
              <div className="api-pure-chip" style={{ color: '#3178c6' }}>
                <SiTypescript />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
