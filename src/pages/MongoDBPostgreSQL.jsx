import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaChevronRight,
  FaDatabase,
  FaShieldAlt,
  FaChartLine,
  FaServer,
  FaBolt,
  FaSyncAlt,
  FaLayerGroup
} from 'react-icons/fa';
import {
  SiMongodb,
  SiPostgresql,
  SiRedis,
  SiPrisma,
  SiDocker,
  SiSupabase
} from 'react-icons/si';
import '../styles/MongoDBPostgreSQL.css';

export default function MongoDBPostgreSQL() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'MongoDB & PostgreSQL Enterprise Architecture | Santhosh S Portfolio';
  }, []);

  // 6 Cards for Section 3 (3x2 Grid matching Image 2)
  const databaseCards = [
    {
      icon: <FaShieldAlt />,
      title: 'ACID Transactions & Data Integrity',
      description:
        'Enforce strict multi-version concurrency control (MVCC), write-ahead logging (WAL), and atomic multi-table rollbacks in PostgreSQL for zero financial or inventory data corruption.',
      route: '/offer'
    },
    {
      icon: <FaLayerGroup />,
      title: 'Flexible Document Schemas & Aggregation',
      description:
        'Model polymorphic nested data structures with MongoDB BSON documents, multi-stage aggregation pipelines, and high-performance array filters for real-time applications.',
      route: '/offer'
    },
    {
      icon: <FaChartLine />,
      title: 'Indexing, Query Tuning & EXPLAIN ANALYZE',
      description:
        'Design optimized B-tree, GIN, and compound index strategies. Eliminate sequential table scans, index bloat, and slow query bottlenecks using deep telemetry profiling.',
      route: '/offer'
    },
    {
      icon: <FaSyncAlt />,
      title: 'High-Availability Clustering & Replication',
      description:
        'Deploy resilient multi-region replica sets with automated primary election, zero-downtime failover, and dedicated read-replicas for sub-second global data distribution.',
      route: '/offer'
    },
    {
      icon: <FaServer />,
      title: 'Connection Pooling & Memory Management',
      description:
        'Architect PgBouncer and Prisma connection pools to prevent thread exhaustion, tune shared buffers and work_mem, and maintain thousands of concurrent client connections.',
      route: '/offer'
    },
    {
      icon: <FaBolt />,
      title: 'Vector Search & AI RAG Pipelines',
      description:
        'Store and query dense high-dimensional vector embeddings natively using pgvector and MongoDB Atlas Vector Search for sub-millisecond semantic search and LLM context retrieval.',
      route: '/offer'
    }
  ];

  return (
    <div className="db-page-wrapper">
      {/* ── 1. HERO SECTION (Pure Floating Logo Constellation - NO BOXES) ── */}
      <section className="db-hero-section">
        <div className="db-container db-hero-grid">
          <div className="db-hero-content">
            <span className="db-eyebrow">MongoDB &amp; PostgreSQL Engineering</span>
            <h1 className="db-hero-title">
              Your data is here.<br />Scale it with MongoDB &amp; PostgreSQL.
            </h1>
            <p className="db-hero-description">
              Build high-throughput document stores and rock-solid ACID relational systems with Santhosh S.
              From flexible NoSQL aggregation pipelines to complex relational joins, indexing, and replication—engineered
              for mission-critical cloud scale.
            </p>
            <div className="db-hero-actions">
              <Link to="/offer" className="db-btn-primary">
                Get started
              </Link>
              <button
                type="button"
                className="db-btn-link"
                onClick={() => {
                  const el = document.getElementById('db-grid');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>Learn more</span>
                <FaChevronRight size={12} />
              </button>
            </div>
          </div>

          {/* Right: PURE FLOATING LOGO CONSTELLATION (NO BOXES) */}
          <div className="db-hero-logo-constellation">
            {/* Center Duo */}
            <div className="db-hero-center-duo">
              <div className="db-hero-pure-logo mongo">
                <SiMongodb />
              </div>
              <div className="db-hero-pure-logo postgres">
                <SiPostgresql />
              </div>
            </div>

            {/* Orbiting Pure Satellites */}
            <div className="db-hero-satellite redis">
              <SiRedis />
            </div>
            <div className="db-hero-satellite prisma">
              <SiPrisma />
            </div>
            <div className="db-hero-satellite docker">
              <SiDocker />
            </div>
            <div className="db-hero-satellite sql">
              <FaDatabase />
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. SECTION 2: SPLIT FEATURE (Synergy Showcase) ── */}
      <section className="db-split-section">
        <div className="db-container db-split-grid">
          {/* Left: Pure Logo Canvas */}
          <div className="db-pure-logo-canvas">
            <div className="db-canvas-aura"></div>
            
            {/* Center Dual Logos - NO BOXES */}
            <div className="db-canvas-center-logos">
              <div className="db-canvas-logo mongo">
                <SiMongodb />
              </div>
              <div className="db-canvas-logo postgres">
                <SiPostgresql />
              </div>
            </div>

            {/* Satellites Row - NO CIRCLE BOXES */}
            <div className="db-canvas-satellite-row">
              <div className="db-pure-chip" style={{ color: '#2d3748' }}>
                <SiPrisma />
              </div>
              <div className="db-pure-chip" style={{ color: '#ef4444' }}>
                <SiRedis />
              </div>
              <div className="db-pure-chip" style={{ color: '#3ecf8e' }}>
                <SiSupabase />
              </div>
              <div className="db-pure-chip" style={{ color: '#2496ed' }}>
                <SiDocker />
              </div>
              <div className="db-pure-chip" style={{ color: '#0064e0' }}>
                <FaDatabase />
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="db-split-content">
            <span className="db-eyebrow">Polyglot Persistence</span>
            <h2 className="db-split-title">
              Find the right database architecture for your business
            </h2>
            <p className="db-split-desc">
              Learn how modern systems leverage hybrid polyglot persistence: MongoDB for flexible dynamic
              schemas, real-time analytics, and nested documents, paired with PostgreSQL for mission-critical
              transactional consistency, foreign keys, and complex analytical queries.
            </p>
            <div>
              <Link to="/offer" className="db-btn-primary">
                Explore solutions
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. SECTION 3: 6-CARD GRID (3x2 Grid matching Image 2) ── */}
      <section className="db-grid-section" id="db-grid">
        <div className="db-container">
          <div className="db-section-header">
            <span className="db-eyebrow">Capabilities</span>
            <h2 className="db-section-title">
              Deliver results with modern database capabilities.
            </h2>
            <p className="db-section-subtitle">
              Harness the full power of transactional relational schemas and flexible document models.
            </p>
          </div>

          <div className="db-cards-grid-6">
            {databaseCards.map((card, idx) => (
              <div key={idx} className="db-card-item">
                <div className="db-card-icon-circle">{card.icon}</div>
                <h3 className="db-card-title">{card.title}</h3>
                <p className="db-card-desc">{card.description}</p>
                <Link to={card.route} className="db-btn-link">
                  <span>Learn more</span>
                  <FaArrowRight size={12} />
                </Link>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center' }}>
            <Link to="/offer" className="db-btn-primary">
              Get started with databases
            </Link>
          </div>
        </div>
      </section>

      {/* ── 4. ALTERNATING FEATURE 1: PostgreSQL Relational Integrity (Yellow Backdrop) ── */}
      <section style={{ backgroundColor: '#ffffff', borderTop: '1px solid #f1f5f9' }}>
        <div className="db-container">
          <div className="db-feature-row">
            {/* Visual Left */}
            <div className="db-feature-visual-wrapper">
              <div className="db-pastel-backdrop yellow"></div>
              <div className="db-feature-canvas">
                <div className="db-feature-duo-logos">
                  <div className="db-feature-main-logo" style={{ color: '#336791' }}>
                    <SiPostgresql />
                  </div>
                  <div className="db-feature-main-logo" style={{ color: '#2d3748' }}>
                    <SiPrisma />
                  </div>
                </div>
              </div>
            </div>

            {/* Content Right */}
            <div className="db-split-content">
              <span className="db-eyebrow">Relational Integrity</span>
              <h2 className="db-split-title">
                Find a schema that works for your enterprise
              </h2>
              <p className="db-split-desc">
                Design strict relational schemas with automated migrations, custom types, and foreign key
                constraints to guarantee your business entities are 100% consistent across every microservice.
              </p>
              <div>
                <Link to="/offer" className="db-btn-primary">
                  View relational patterns
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. ALTERNATING FEATURE 2: MongoDB Document Speed (Pink Backdrop, Reversed) ── */}
      <section style={{ backgroundColor: '#ffffff', borderTop: '1px solid #f1f5f9' }}>
        <div className="db-container">
          <div className="db-feature-row reverse">
            {/* Visual Left in DOM (Right visually due to reverse) */}
            <div className="db-feature-visual-wrapper">
              <div className="db-pastel-backdrop pink"></div>
              <div className="db-feature-canvas">
                <div className="db-feature-duo-logos">
                  <div className="db-feature-main-logo" style={{ color: '#47a248' }}>
                    <SiMongodb />
                  </div>
                  <div className="db-feature-main-logo" style={{ color: '#ef4444' }}>
                    <SiRedis />
                  </div>
                </div>
              </div>
            </div>

            {/* Content Right in DOM (Left visually due to reverse) */}
            <div className="db-split-content">
              <span className="db-eyebrow">Document Performance</span>
              <h2 className="db-split-title">
                Reach the speed your customers expect
              </h2>
              <p className="db-split-desc">
                Accelerate sub-millisecond lookups with tuned composite indexes, in-memory caching tiers,
                and optimized MongoDB aggregation pipelines that handle millions of document queries without breaking a sweat.
              </p>
              <div>
                <Link to="/offer" className="db-btn-primary">
                  Learn more
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. ALTERNATING FEATURE 3: Data Cohesion & Hybrid Pipelines (Blue Backdrop) ── */}
      <section style={{ backgroundColor: '#ffffff', borderTop: '1px solid #f1f5f9' }}>
        <div className="db-container">
          <div className="db-feature-row">
            {/* Visual Left */}
            <div className="db-feature-visual-wrapper">
              <div className="db-pastel-backdrop blue"></div>
              <div className="db-feature-canvas">
                <div className="db-feature-duo-logos">
                  <div className="db-feature-main-logo" style={{ color: '#47a248' }}>
                    <SiMongodb />
                  </div>
                  <div className="db-feature-main-logo" style={{ color: '#336791' }}>
                    <SiPostgresql />
                  </div>
                </div>
              </div>
            </div>

            {/* Content Right */}
            <div className="db-split-content">
              <span className="db-eyebrow">Data Cohesion</span>
              <h2 className="db-split-title">
                Connect with data that drives conversions
              </h2>
              <p className="db-split-desc">
                Integrate transactional order processing with real-time customer event streaming. Ensure financial
                records stay immutable in PostgreSQL while user preferences and logs scale horizontally in MongoDB.
              </p>
              <div>
                <Link to="/offer" className="db-btn-primary">
                  Explore architecture
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. ALTERNATING FEATURE 4: Telemetry & Monitoring (Emerald Backdrop, Reversed) ── */}
      <section style={{ backgroundColor: '#ffffff', borderTop: '1px solid #f1f5f9' }}>
        <div className="db-container">
          <div className="db-feature-row reverse">
            {/* Visual Left in DOM */}
            <div className="db-feature-visual-wrapper">
              <div className="db-pastel-backdrop emerald"></div>
              <div className="db-feature-canvas">
                <div className="db-feature-duo-logos">
                  <div className="db-feature-main-logo" style={{ color: '#336791' }}>
                    <SiPostgresql />
                  </div>
                  <div className="db-feature-main-logo" style={{ color: '#38bdf8' }}>
                    <FaChartLine />
                  </div>
                </div>
              </div>
            </div>

            {/* Content Right in DOM */}
            <div className="db-split-content">
              <span className="db-eyebrow">Telemetry &amp; Auditing</span>
              <h2 className="db-split-title">
                Track your database performance with metrics
              </h2>
              <p className="db-split-desc">
                Gain deep visibility into query latencies, cache hit ratios, lock contention, and disk I/O metrics
                to proactively eliminate bottlenecks before they impact production.
              </p>
              <div>
                <Link to="/offer" className="db-btn-primary">
                  Explore monitoring
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. BOTTOM SUMMARY BANNER (Image 2 Bottom Layout) ── */}
      <section className="db-bottom-banner-section">
        <div className="db-container db-bottom-grid">
          {/* Content Left */}
          <div className="db-split-content">
            <span className="db-eyebrow">Database Excellence</span>
            <h2 className="db-split-title">
              Get the most out of your database architecture
            </h2>
            <p className="db-split-desc">
              Schedule a comprehensive database architecture review with Santhosh S to audit query performance,
              indexes, and connection pooling strategies.
            </p>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
              <Link to="/offer" className="db-btn-primary">
                Request architecture review
              </Link>
              <Link to="/certificate" className="db-btn-link">
                <span>View certifications</span>
                <FaChevronRight size={12} />
              </Link>
            </div>
          </div>

          {/* Right: Pure Logo Canvas */}
          <div className="db-pure-logo-canvas">
            <div className="db-canvas-aura"></div>
            <div className="db-canvas-center-logos">
              <div className="db-canvas-logo mongo">
                <SiMongodb />
              </div>
              <div className="db-canvas-logo postgres">
                <SiPostgresql />
              </div>
            </div>
            <div className="db-canvas-satellite-row">
              <div className="db-pure-chip" style={{ color: '#ef4444' }}>
                <SiRedis />
              </div>
              <div className="db-pure-chip" style={{ color: '#2d3748' }}>
                <SiPrisma />
              </div>
              <div className="db-pure-chip" style={{ color: '#2496ed' }}>
                <SiDocker />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
