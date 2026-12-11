import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaDatabase,
  FaServer,
  FaBolt,
  FaShieldAlt,
  FaNetworkWired,
  FaChartLine,
  FaArrowRight,
  FaCheckCircle,
  FaCloud,
  FaStream,
  FaLayerGroup,
  FaBrain,
  FaCompass,
  FaExternalLinkAlt
} from 'react-icons/fa';
import '../styles/GoogleCloudDataEngineer.css';

// Official Authentic Google Cloud Platform 4-Color Vector
function GoogleCloudLogo({ size = 70 }) {
  return (
    <svg width={size} height={size * 0.82} viewBox="0 0 24 20" fill="none">
      <path
        fill="#EA4335"
        d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z"
      />
      <path
        fill="#4285F4"
        d="M19.35 10.04C18.67 6.59 15.64 4 12 4c-1.34 0-2.6.35-3.69.96L11 8.5c1.47-.94 3.23-1.5 5.12-1.5 4.69 0 8.5 3.81 8.5 8.5 0 .17-.01.34-.02.5h-5.25c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z"
      />
      <path
        fill="#FBBC05"
        d="M12 4c-1.34 0-2.6.35-3.69.96L5.35 8.04C2.34 8.36 0 10.91 0 14c0 1.25.38 2.41 1.04 3.38L4.5 14.5c-.32-.69-.5-1.46-.5-2.27 0-2.88 2.21-5.24 5.04-5.46L12 4z"
      />
      <path
        fill="#34A853"
        d="M6 20h13c2.76 0 5-2.24 5-5 0-.17-.01-.34-.02-.5L19 11.5c.62.91 1 2.01 1 3.2 0 3.09-2.51 5.6-5.6 5.6H6c-.57 0-1.12-.09-1.63-.26L2 20h4z"
      />
    </svg>
  );
}

// Google 4-Color G Mark Vector
function GoogleGMark({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      />
    </svg>
  );
}

// Service Vector Logos for Pure Icon-Only Display
function BigQueryVector({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        fill="#4285F4"
        d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"
      />
      <path fill="#669DF6" d="M12 10h-2v2h2v-2zm-3 0H7v2h2v-2zm3-3h-2v2h2V7zm-3 0H7v2h2V7z" />
    </svg>
  );
}

function DataflowVector({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path fill="#34A853" d="M3 13h4v-2H3v2zm0 4h4v-2H3v2zm0-8h4V7H3v2zm6 8h12v-2H9v2zm0-4h12v-2H9v2zm0-6v2h12V7H9z" />
      <circle cx="5" cy="8" r="1.5" fill="#34A853" />
      <circle cx="5" cy="12" r="1.5" fill="#34A853" />
      <circle cx="5" cy="16" r="1.5" fill="#34A853" />
    </svg>
  );
}

function PubSubVector({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path fill="#FBBC05" d="M7 2v11h3v9l7-12h-4l3-8z" />
    </svg>
  );
}

function VertexAIVector({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path fill="#EA4335" d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.5l6.5 3.6L12 11.7 5.5 8.1 12 4.5zM4.8 9.8l6.2 3.5v7l-6.2-3.4V9.8zm8.4 10.5v-7l6.2-3.5v7.1l-6.2 3.4z" />
    </svg>
  );
}

export default function GoogleCloudDataEngineer() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Google Cloud & Data Engineer | Santhosh S Portfolio';
  }, []);

  return (
    <div className="gcp-page-wrapper">
      {/* ───────────────────────────────────────────────────────────────────
          1. HERO SECTION (High-Tech GCP Command Center)
          Matching Image 2 Top Banner Structure
          ─────────────────────────────────────────────────────────────────── */}
      <section className="gcp-hero-section">
        <div className="gcp-hero-card">
          <div className="gcp-hero-text-block">
            <div className="gcp-hero-badge">
              Google Cloud Certified
            </div>

            <h1 className="gcp-hero-title">
              Empower your enterprise to discover what data can achieve for your business.
            </h1>

            <p className="gcp-hero-desc">
              Architecting high-throughput ETL/ELT streaming pipelines, BigQuery petabyte-scale data warehouses, and Vertex AI feature stores engineered to official Google Cloud enterprise standards.
            </p>

            <div className="gcp-hero-actions">
              <Link to="/offer" className="gcp-btn-primary">
                Explore Architecture Blueprints
                <FaArrowRight size={13} />
              </Link>
              <Link to="/trust" className="gcp-btn-ghost">
                View Credentials &amp; SLA
              </Link>
            </div>
          </div>

          {/* Right: Animated Google Cloud Architecture Command Hub */}
          <div className="gcp-hero-visual-hub">
            <div className="gcp-orbit-stage">
              <div className="gcp-orbit-glow"></div>

              {/* Orbiting Google Cloud Service Nodes - LOGO ONLY FORMAT */}
              <div className="gcp-orbit-track">
                <div className="gcp-node-badge node-bigquery" title="BigQuery">
                  <BigQueryVector size={22} />
                </div>
                <div className="gcp-node-badge node-dataflow" title="Cloud Dataflow">
                  <DataflowVector size={20} />
                </div>
                <div className="gcp-node-badge node-pubsub" title="Cloud Pub/Sub">
                  <PubSubVector size={20} />
                </div>
                <div className="gcp-node-badge node-vertex" title="Vertex AI">
                  <VertexAIVector size={20} />
                </div>
              </div>

              {/* Core Google Cloud Platform Glyph - LOGO ONLY */}
              <div className="gcp-core-cloud-box" title="Google Cloud Platform">
                <GoogleCloudLogo size={114} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          2. HOW DOES GOOGLE CLOUD HELP SECTION (3 Clean Columns)
          Matching Image 2 Section 2
          ─────────────────────────────────────────────────────────────────── */}
      <section className="gcp-help-section">
        <span className="gcp-section-tag">BUSINESS VALUE</span>
        <h2 className="gcp-section-title">
          How does Google Cloud &amp; Data Engineering help your business?
        </h2>

        <div className="gcp-help-grid">
          {/* Col 1 */}
          <div className="gcp-help-card">
            <div className="gcp-help-card-icon">
              <FaDatabase />
            </div>
            <h3 className="gcp-help-card-title">Sub-Second Petabyte Queries</h3>
            <p className="gcp-help-card-desc">
              Leverage serverless BigQuery architecture to query billions of rows in milliseconds without operational overhead or costly cluster provisioning.
            </p>
          </div>

          {/* Col 2 */}
          <div className="gcp-help-card">
            <div className="gcp-help-card-icon">
              <FaStream />
            </div>
            <h3 className="gcp-help-card-title">Real-Time Streaming Pipelines</h3>
            <p className="gcp-help-card-desc">
              Ingest, enrich, and transform live telemetry, transaction logs, and customer event streams instantly using Cloud Pub/Sub and Apache Beam Dataflow.
            </p>
          </div>

          {/* Col 3 */}
          <div className="gcp-help-card">
            <div className="gcp-help-card-icon">
              <FaShieldAlt />
            </div>
            <h3 className="gcp-help-card-title">Enterprise Governance &amp; Security</h3>
            <p className="gcp-help-card-desc">
              Enforce automated column-level IAM encryption, Data Catalog lineage tracking, and HIPAA/SOC2 compliance across global multi-region datasets.
            </p>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          3. INGESTION & PIPELINES SECTION (Split Text & Animated Flow Visualizer)
          Matching Image 2 Section 3
          ─────────────────────────────────────────────────────────────────── */}
      <section className="gcp-pipeline-section">
        <div className="gcp-split-grid">
          {/* Left Text Column */}
          <div className="gcp-split-content">
            <span className="gcp-section-tag">INGESTION &amp; PIPELINES</span>
            <h2 className="gcp-split-title">
              Data engineering starts with unifying disparate data sources across your business.
            </h2>

            <div className="gcp-feature-item">
              <h3 className="gcp-feature-heading">
                Prepare batch ingestion pipelines for structured enterprise warehouses.
              </h3>
              <p className="gcp-feature-desc">
                If your business operates multi-region ERPs, Postgres databases, or customer CRMs, automated Cloud Storage staging and Cloud Composer DAGs orchestrate resilient hourly syncs.
              </p>
              <Link to="/solutions" className="gcp-feature-link">
                Learn more about Cloud Composer &amp; Airflow workflows →
              </Link>
            </div>

            <div className="gcp-feature-item">
              <h3 className="gcp-feature-heading">
                Stream live real-time event logs with zero data loss.
              </h3>
              <p className="gcp-feature-desc">
                Decouple microservices using Cloud Pub/Sub queues with exactly-once delivery guarantees and sliding-window event aggregation for fraud detection and live metrics.
              </p>
              <Link to="/solutions" className="gcp-feature-link">
                Learn more about real-time Pub/Sub streaming →
              </Link>
            </div>

            <div className="gcp-feature-item">
              <h3 className="gcp-feature-heading">
                Standardize schemas with automated metadata catalogs.
              </h3>
              <p className="gcp-feature-desc">
                Automated schema drift detection, Avro/Parquet serialization, and continuous data quality checks safeguard production warehouses from malformed payloads.
              </p>
              <Link to="/solutions" className="gcp-feature-link">
                Learn more about BigQuery Data Catalog governance →
              </Link>
            </div>
          </div>

          {/* Right: Animated Ingestion Visualizer (Replaces photo) */}
          <div className="gcp-pipeline-visual-card">
            <div className="pipeline-card-header">
              <div className="pipeline-card-title">
                <GoogleGMark size={20} />
                <span>GCP Real-Time Ingestion Pipeline</span>
              </div>
              <div className="pipeline-live-badge">
                <FaCheckCircle size={10} />
                <span>1.4M Events / Sec</span>
              </div>
            </div>

            <div className="pipeline-flow-diagram">
              <div className="flow-step-box">
                <div className="flow-step-left">
                  <div className="flow-step-icon icon-blue">
                    <FaCloud />
                  </div>
                  <div className="flow-step-info">
                    <strong>Cloud Storage Ingestion</strong>
                    <span>Raw JSON, Parquet, Avro</span>
                  </div>
                </div>
                <div className="flow-step-metric">0.8 ms</div>
              </div>

              <div className="flow-step-box">
                <div className="flow-step-left">
                  <div className="flow-step-icon icon-yellow">
                    <FaBolt />
                  </div>
                  <div className="flow-step-info">
                    <strong>Cloud Pub/Sub Queue</strong>
                    <span>At-least-once Decoupled Bus</span>
                  </div>
                </div>
                <div className="flow-step-metric">12 ms latency</div>
              </div>

              <div className="flow-step-box">
                <div className="flow-step-left">
                  <div className="flow-step-icon icon-green">
                    <FaStream />
                  </div>
                  <div className="flow-step-info">
                    <strong>Dataflow Apache Beam</strong>
                    <span>Streaming Deduplication &amp; Windowing</span>
                  </div>
                </div>
                <div className="flow-step-metric">Auto-scaling</div>
              </div>

              <div className="flow-step-box">
                <div className="flow-step-left">
                  <div className="flow-step-icon icon-red">
                    <FaDatabase />
                  </div>
                  <div className="flow-step-info">
                    <strong>BigQuery Partitioned Store</strong>
                    <span>Optimized Columnar Analytics</span>
                  </div>
                </div>
                <div className="flow-step-metric">PB Scale</div>
              </div>
            </div>

            <div className="pipeline-stats-row">
              <span>SLA: 99.999% Reliability</span>
              <span>Compute Optimization: -64% Cost</span>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          4. WIDE PANORAMIC STREAM STRIP (Replacing wide photo)
          Matching Image 2 Section 4 Panoramic Format
          ─────────────────────────────────────────────────────────────────── */}
      <section className="gcp-wide-banner-container">
        <div className="gcp-wide-banner">
          <div className="gcp-wide-banner-left">
            <h3 className="gcp-wide-banner-title">
              Distributed Cloud Data Pipelines &amp; Zero Downtime Synchronization
            </h3>
            <p className="gcp-wide-banner-desc">
              Continuous real-time replication across multi-region clusters ensuring failover resilience and instant data freshness.
            </p>
          </div>
          <div className="gcp-wide-banner-badges">
            <div className="gcp-stream-pill">
              <FaCheckCircle color="#34a853" size={13} />
              <span>us-central1 (Iowa)</span>
            </div>
            <div className="gcp-stream-pill">
              <FaCheckCircle color="#34a853" size={13} />
              <span>europe-west3 (Frankfurt)</span>
            </div>
            <div className="gcp-stream-pill">
              <FaCheckCircle color="#34a853" size={13} />
              <span>asia-south1 (Mumbai)</span>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          5. SPECIFY ARCHITECTURE & DATA MODELING SECTION
          Matching Image 2 Section 5
          ─────────────────────────────────────────────────────────────────── */}
      <section className="gcp-modeling-section">
        <span className="gcp-section-tag">DATA MODELING &amp; TRANSFORMATION</span>
        <h2 className="gcp-modeling-title">
          The next step is architecting high-efficiency schemas and transformation logic.
        </h2>
        <p className="gcp-modeling-desc">
          Using dbt (data build tool) and BigQuery procedural SQL, we construct multi-layered Medallion Data Architectures (Bronze Raw → Silver Cleaned → Gold Business Marts). Table clustering, date partitioning, and materialized views reduce query execution costs by up to 68% while delivering instantaneous dashboards for executive decision makers.
        </p>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          6. ANALYTICS & BI SECTION (Split Text & BigQuery/Vertex AI Visualizer)
          Matching Image 2 Section 6
          ─────────────────────────────────────────────────────────────────── */}
      <section className="gcp-analytics-section">
        <div className="gcp-split-grid">
          {/* Left Text Column */}
          <div className="gcp-split-content">
            <span className="gcp-section-tag">ANALYTICS &amp; MACHINE LEARNING</span>
            <h2 className="gcp-split-title">
              Deliver actionable intelligence with modern analytics or ML-ready feature stores.
            </h2>

            <div className="gcp-feature-item">
              <h3 className="gcp-feature-heading">
                Connect real-time executive dashboards with Looker &amp; BI Engine.
              </h3>
              <p className="gcp-feature-desc">
                BigQuery BI Engine in-memory caching serves sub-second interactive filters to thousands of concurrent business analysts without degrading warehouse performance.
              </p>
              <Link to="/solutions" className="gcp-feature-link">
                Learn more about Looker Enterprise Analytics →
              </Link>
            </div>

            <div className="gcp-feature-item">
              <h3 className="gcp-feature-heading">
                Feed clean feature stores directly into Vertex AI &amp; LLM agents.
              </h3>
              <p className="gcp-feature-desc">
                Streamline continuous training pipelines with Vertex AI Feature Store, automated vector embeddings, and BigQuery ML models trained directly on warehouse tables.
              </p>
              <Link to="/solutions" className="gcp-feature-link">
                Learn more about Vertex AI integration →
              </Link>
            </div>
          </div>

          {/* Right: BigQuery & Vertex AI Telemetry Visualizer (Replaces photo) */}
          <div className="gcp-bigquery-visual-card">
            <div className="bq-card-top">
              <div className="bq-card-title">
                <GoogleGMark size={20} />
                <span>BigQuery BI Engine Telemetry</span>
              </div>
              <span style={{ fontSize: '0.75rem', color: '#1a73e8', fontWeight: '700' }}>
                LIVE CLUSTER
              </span>
            </div>

            <div className="bq-metrics-cluster">
              <div className="bq-metric-tile">
                <strong>42ms</strong>
                <span>Average Query Duration</span>
              </div>
              <div className="bq-metric-tile">
                <strong>100%</strong>
                <span>In-Memory Cache Hit Rate</span>
              </div>
              <div className="bq-metric-tile">
                <strong>2.8 PB</strong>
                <span>Data Processed Monthly</span>
              </div>
              <div className="bq-metric-tile">
                <strong>Zero</strong>
                <span>Provisioning Overhead</span>
              </div>
            </div>

            <div className="pipeline-stats-row" style={{ background: '#f8fafc', color: '#475569' }}>
              <span>Auto-tuning: Active</span>
              <span style={{ color: '#059669', fontWeight: '700' }}>● Security: Customer-Managed Keys (CMEK)</span>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          7. OBSERVABILITY SECTION (Monitoring & Telemetry)
          Matching Image 2 Section 7
          ─────────────────────────────────────────────────────────────────── */}
      <section className="gcp-observability-section">
        <span className="gcp-section-tag">MONITORING &amp; RELIABILITY</span>
        <h2 className="gcp-modeling-title">
          Once your data pipelines are deployed, monitor performance with automated telemetry.
        </h2>
        <p className="gcp-modeling-desc">
          Cloud Monitoring and custom Cloud Logging dashboards track pipeline SLA budgets, streaming watermarks, and cost anomaly alerts. Automated incident response integrations notify on-call teams before data freshness is impacted.
        </p>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          8. SCOPING CALLOUT BOX (Matching Image 2 Section 8)
          ─────────────────────────────────────────────────────────────────── */}
      <section className="gcp-callout-section">
        <div className="gcp-callout-box">
          <h2 className="gcp-callout-title">Looking for enterprise data engineering expertise?</h2>
          <p className="gcp-callout-desc">
            Collaborate with a certified Google Cloud &amp; Data Engineer to architect, migrate, or optimize your data stack for speed, reliability, and cost-efficiency.
          </p>
          <Link to="/offer" className="gcp-btn-primary">
            Schedule Architecture Scoping Call
          </Link>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          9. CORE COMPETENCY COURSES / CARDS (Matching Image 2 Section 9)
          ─────────────────────────────────────────────────────────────────── */}
      <section className="gcp-competency-section">
        <span className="gcp-section-tag">STACK MASTERY</span>
        <h2 className="gcp-section-title">
          Explore core competencies across the Google Cloud data stack
        </h2>

        <div className="gcp-competency-grid">
          {/* Card 1 */}
          <div className="gcp-course-card">
            <div>
              <h3 className="gcp-course-title">BigQuery Enterprise Warehousing</h3>
              <p className="gcp-course-desc">
                Mastering serverless query optimization, column partitioning, clustering, federated queries, and zero-copy data sharing.
              </p>
            </div>
            <Link to="/solutions" className="gcp-course-link">
              Explore BigQuery Stack →
            </Link>
          </div>

          {/* Card 2 */}
          <div className="gcp-course-card">
            <div>
              <h3 className="gcp-course-title">Cloud Dataflow &amp; Streaming</h3>
              <p className="gcp-course-desc">
                Unified batch and stream processing with Apache Beam, windowing, triggers, exactly-once semantics, and late data handling.
              </p>
            </div>
            <Link to="/solutions" className="gcp-course-link">
              Explore Dataflow Stack →
            </Link>
          </div>

          {/* Card 3 */}
          <div className="gcp-course-card">
            <div>
              <h3 className="gcp-course-title">Vertex AI &amp; Predictive ML Ops</h3>
              <p className="gcp-course-desc">
                End-to-end ML model orchestration, BigQuery ML, AutoML, vector search embeddings, and feature store governance.
              </p>
            </div>
            <Link to="/solutions" className="gcp-course-link">
              Explore Vertex AI Stack →
            </Link>
          </div>
        </div>

        <div className="gcp-competency-footer-btn">
          <Link to="/solutions" className="gcp-btn-ghost" style={{ color: '#0f172a', borderColor: '#cbd5e1' }}>
            View All Engineering Capabilities
          </Link>
        </div>
      </section>
    </div>
  );
}
