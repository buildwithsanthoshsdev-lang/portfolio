import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaChevronRight,
  FaShieldAlt,
  FaServer,
  FaBolt,
  FaLock,
  FaKey,
  FaNetworkWired,
  FaCubes,
  FaCheckCircle
} from 'react-icons/fa';
import {
  SiDocker,
  SiKubernetes,
  SiJsonwebtokens,
  SiRedis,
  SiApachekafka,
  SiAuth0,
  SiVault,
  SiNginx,
  SiRabbitmq
} from 'react-icons/si';
import '../styles/MicroservicesAuth.css';

export default function MicroservicesAuth() {
  const [expandedIndex, setExpandedIndex] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Microservices & Auth Architecture | Santhosh S Portfolio';
  }, []);

  const toggleResource = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  // 6 Resources matching Image 2 "Explore more resources" Divider Rows
  const resources = [
    {
      title: 'Zero-Trust Authentication & Distributed JWT Verification',
      category: 'Security & Auth',
      summary:
        'Implement stateless authentication using asymmetric RS256-signed JWTs, HttpOnly secure cookies, and automated refresh token rotation. High-speed distributed validation occurs at the edge gateway without overloading authentication databases.',
      benefits:
        'Eliminates single points of auth failure, reduces token validation latency to < 1ms, and guarantees zero database lookups for verified claims.',
      tags: ['JWT (RS256)', 'OAuth 2.0 / OIDC', 'HttpOnly Cookies', 'Token Rotation', 'Auth0']
    },
    {
      title: 'Event-Driven Data Pipelines with Apache Kafka & RabbitMQ',
      category: 'Messaging & Queues',
      summary:
        'Decouple inter-service communication through asynchronous pub/sub messaging patterns. Ensure transactional outbox reliability, event sourcing, idempotent consumers, and backpressure buffering under sudden high traffic spikes.',
      benefits:
        'Decouples producer and consumer lifecycles, guarantees at-least-once message delivery, and supports horizontal scaling up to millions of events per second.',
      tags: ['Apache Kafka', 'RabbitMQ', 'Event-Driven CQRS', 'Outbox Pattern', 'Dead-Letter Queues']
    },
    {
      title: 'Cloud-Native API Gateway, Rate Limiting & Circuit Breakers',
      category: 'Gateway & Routing',
      summary:
        'Route, aggregate, and rate-limit client traffic through high-performance reverse proxies like Kong, NGINX, and Envoy. Protect backend services with distributed sliding-window token bucket throttles and automated circuit breaking.',
      benefits:
        'Prevents cascading microservice downtime during third-party API outages and shields internal services against Denial-of-Service attacks.',
      tags: ['API Gateway', 'Envoy Proxy', 'Kong', 'Circuit Breaker', 'Redis Rate Limiter']
    },
    {
      title: 'Service Discovery, Docker Orchestration & Kubernetes Pod Mesh',
      category: 'Containers & Mesh',
      summary:
        'Package autonomous microservice applications into minimal, multi-stage Docker containers. Automate rolling zero-downtime updates, service discovery DNS, health check probes, and horizontal pod autoscaling (HPA) on Kubernetes clusters.',
      benefits:
        'Ensures 99.999% high availability, isolates blast radiuses of failing nodes, and reduces infrastructure costs with dynamic autoscaling.',
      tags: ['Docker Containers', 'Kubernetes (K8s)', 'Service Discovery', 'mTLS Istio', 'Canary Rollouts']
    },
    {
      title: 'Enterprise Secrets Management & HashiCorp Vault Integration',
      category: 'Secrets & Keys',
      summary:
        'Eliminate hardcoded environment variables by centralizing secret lifecycle management with HashiCorp Vault and AWS KMS. Enforce dynamic short-lived database credentials, automatic TLS certificate renewals, and cryptographically auditable access logs.',
      benefits:
        'Complies with strict SOC-2, HIPAA, and ISO/IEC 27001 data governance while shielding database credentials from unauthorized extraction.',
      tags: ['HashiCorp Vault', 'Dynamic Credentials', 'AWS KMS', 'AES-256-GCM', 'Audit Trails']
    },
    {
      title: 'Distributed Tracing & Observability with OpenTelemetry & Jaeger',
      category: 'Observability & APM',
      summary:
        'Propagate standard W3C Trace Context across multi-hop microservice calls. Visualize end-to-end distributed latency waterfalls in Jaeger, identify slow database bottlenecks, and monitor service health with Prometheus and Grafana dashboards.',
      benefits:
        'Cuts Mean Time to Resolution (MTTR) by 75% and provides granular per-span latency profiling across all microservice boundaries.',
      tags: ['OpenTelemetry', 'Jaeger Tracing', 'W3C TraceContext', 'Prometheus', 'Grafana APM']
    }
  ];

  return (
    <div className="ms-page-wrapper">
      {/* ── 1. HERO SECTION (Matching Image 2 Top Section) ── */}
      <section className="ms-hero-section">
        <div className="ms-container">
          <div className="ms-hero-grid">
            <div className="ms-hero-content">
              <span className="ms-eyebrow">Microservices &amp; Distributed Auth</span>
              <h1 className="ms-hero-title">
                Do more with decoupled architectures
              </h1>
              <p className="ms-hero-description">
                Connect autonomous distributed services, enforce zero-trust token identity verification,
                and scale independently with Docker, Kubernetes, OAuth 2.0, and Apache Kafka.
              </p>
              <div className="ms-hero-cta-group">
                <Link to="/offer" className="ms-btn-primary">
                  <span>Start a Project / Hire Me</span>
                  <FaArrowRight size={13} />
                </Link>
                <button
                  type="button"
                  className="ms-btn-outline"
                  onClick={() => {
                    const el = document.getElementById('ms-resources');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>Explore Blueprints</span>
                  <FaChevronRight size={12} />
                </button>
              </div>
            </div>

            {/* Right: Pure Animated Professional Logo Showcase (White Box Format, ONLY Logos, No Text) */}
            <div className="ms-hero-visual-frame white-mode" aria-label="Microservices and Auth Architecture Topology">
              <div className="ms-visual-glow"></div>
              <div className="ms-visual-grid-bg"></div>

              {/* Core Center Nodes (Docker, JWT, Kubernetes) - ONLY LOGOS */}
              <div className="ms-visual-center-cluster">
                <div className="ms-core-logo docker" title="Docker Containerization">
                  <SiDocker />
                </div>
                <div className="ms-core-logo jwt" title="JSON Web Tokens (RS256 Asymmetric Auth)">
                  <SiJsonwebtokens />
                </div>
                <div className="ms-core-logo k8s" title="Kubernetes Service Orchestration">
                  <SiKubernetes />
                </div>
              </div>

              {/* Orbiting Satellite Logos - ONLY LOGOS */}
              <div className="ms-satellite-logo kafka" title="Apache Kafka Event Stream">
                <SiApachekafka />
              </div>

              <div className="ms-satellite-logo redis" title="Redis Distributed Session Cache">
                <SiRedis />
              </div>

              <div className="ms-satellite-logo auth0" title="Auth0 & OAuth 2.0 Provider">
                <SiAuth0 />
              </div>

              <div className="ms-satellite-logo vault" title="HashiCorp Vault Secrets Management">
                <SiVault />
              </div>

              <div className="ms-satellite-logo rabbitmq" title="RabbitMQ Message Broker">
                <SiRabbitmq />
              </div>

              <div className="ms-satellite-logo nginx" title="NGINX API Gateway & Reverse Proxy">
                <SiNginx />
              </div>
            </div>
          </div>

          {/* 3 Pill Cards Under Hero (Matching Image 2) */}
          <div className="ms-hero-pill-cards">
            <a
              href="#ms-resources"
              className="ms-pill-card"
              onClick={(e) => {
                e.preventDefault();
                setExpandedIndex(3);
                const el = document.getElementById('ms-resources');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <div className="ms-pill-card-left">
                <div className="ms-pill-card-icon docker">
                  <SiDocker />
                </div>
                <span className="ms-pill-card-title">Explore Microservices Architecture</span>
              </div>
              <FaArrowRight className="ms-pill-card-arrow" />
            </a>

            <a
              href="#ms-resources"
              className="ms-pill-card"
              onClick={(e) => {
                e.preventDefault();
                setExpandedIndex(0);
                const el = document.getElementById('ms-resources');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <div className="ms-pill-card-left">
                <div className="ms-pill-card-icon auth">
                  <SiJsonwebtokens />
                </div>
                <span className="ms-pill-card-title">Explore OAuth 2.0 &amp; Token Auth</span>
              </div>
              <FaArrowRight className="ms-pill-card-arrow" />
            </a>

            <a
              href="#ms-resources"
              className="ms-pill-card"
              onClick={(e) => {
                e.preventDefault();
                setExpandedIndex(1);
                const el = document.getElementById('ms-resources');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <div className="ms-pill-card-left">
                <div className="ms-pill-card-icon kafka">
                  <SiApachekafka />
                </div>
                <span className="ms-pill-card-title">Explore Event-Driven &amp; Gateway Mesh</span>
              </div>
              <FaArrowRight className="ms-pill-card-arrow" />
            </a>
          </div>
        </div>
      </section>

      {/* ── 2. STATEMENT SECTION (Matching Image 2 Middle Headline + Subtitle) ── */}
      <section className="ms-statement-section">
        <div className="ms-container">
          <div className="ms-statement-inner">
            <h2 className="ms-statement-title">
              Grow your systems by meeting high concurrency where it happens
            </h2>
            <p className="ms-statement-desc">
              With solutions from Santhosh S in distributed systems, asynchronous event brokers,
              and zero-trust authentication, you can decouple business domains, eliminate single points of failure,
              and manage transactions securely and reliably at global scale.
            </p>
          </div>
        </div>
      </section>

      {/* ── 3. RESOURCES LIST SECTION (Matching Image 2 Divider Rows) ── */}
      <section className="ms-resources-section" id="ms-resources">
        <div className="ms-container">
          <div className="ms-resources-header">
            <span className="ms-eyebrow">Resources</span>
            <h3 className="ms-resources-title">Explore more resources</h3>
          </div>

          <div className="ms-resources-list">
            {resources.map((item, idx) => (
              <React.Fragment key={idx}>
                <button
                  type="button"
                  className="ms-resource-item"
                  onClick={() => toggleResource(idx)}
                  aria-expanded={expandedIndex === idx}
                >
                  <div className="ms-resource-item-left">
                    <span className="ms-resource-item-title">{item.title}</span>
                  </div>
                  <FaArrowRight
                    className="ms-resource-item-arrow"
                    style={{
                      transform: expandedIndex === idx ? 'rotate(90deg)' : 'none',
                      transition: 'transform 0.2s ease'
                    }}
                  />
                </button>

                {expandedIndex === idx && (
                  <div className="ms-resource-drawer">
                    <div className="ms-drawer-grid">
                      <div className="ms-drawer-col">
                        <h4>Architectural Overview</h4>
                        <p>{item.summary}</p>
                      </div>
                      <div className="ms-drawer-col">
                        <h4>Core Production Benefits</h4>
                        <p>{item.benefits}</p>
                        <div className="ms-drawer-tags">
                          {item.tags.map((tag, tagIdx) => (
                            <span key={tagIdx} className="ms-drawer-tag">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. PASTEL GRADIENT BANNER SECTION (Matching Image 2 Gradient Strip) ── */}
      <section className="ms-gradient-banner-section">
        <div className="ms-gradient-banner-inner">
          <span className="ms-banner-eyebrow">Do more with decoupled architectures</span>
          <h2 className="ms-banner-heading">
            Make connections, build resilient services, and grow with Microservices &amp; Auth
          </h2>

          <div className="ms-banner-pills-row">
            <a
              href="#ms-resources"
              className="ms-banner-pill-btn"
              onClick={(e) => {
                e.preventDefault();
                setExpandedIndex(0);
                const el = document.getElementById('ms-resources');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span className="ms-banner-pill-icon messenger">
                <FaShieldAlt />
              </span>
              <span>Explore Zero-Trust Auth</span>
            </a>

            <a
              href="#ms-resources"
              className="ms-banner-pill-btn"
              onClick={(e) => {
                e.preventDefault();
                setExpandedIndex(3);
                const el = document.getElementById('ms-resources');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span className="ms-banner-pill-icon instagram">
                <SiKubernetes />
              </span>
              <span>Explore Container Mesh</span>
            </a>

            <a
              href="#ms-resources"
              className="ms-banner-pill-btn"
              onClick={(e) => {
                e.preventDefault();
                setExpandedIndex(1);
                const el = document.getElementById('ms-resources');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span className="ms-banner-pill-icon whatsapp">
                <SiApachekafka />
              </span>
              <span>Explore Event Pipelines</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── 5. RELATED CONTENT SECTION (Matching Image 2 3x2 Grid) ── */}
      <section className="ms-related-section">
        <div className="ms-container">
          <h3 className="ms-related-title">Related content</h3>

          <div className="ms-related-grid-3x2">
            {/* Row 1 */}
            <Link to="/rest-graphql-architectures" className="ms-related-item">
              <span className="ms-related-item-text">REST &amp; GraphQL Architectures</span>
              <FaArrowRight className="ms-related-item-arrow" />
            </Link>

            <Link to="/nodejs-express-apis" className="ms-related-item">
              <span className="ms-related-item-text">Node.js &amp; Express APIs</span>
              <FaArrowRight className="ms-related-item-arrow" />
            </Link>

            <Link to="/mongodb-postgresql" className="ms-related-item">
              <span className="ms-related-item-text">MongoDB &amp; PostgreSQL</span>
              <FaArrowRight className="ms-related-item-arrow" />
            </Link>

            {/* Row 2 */}
            <Link to="/full-stack-web-apps" className="ms-related-item">
              <span className="ms-related-item-text">Full-Stack Web Apps</span>
              <FaArrowRight className="ms-related-item-arrow" />
            </Link>

            <Link to="/solutions" className="ms-related-item">
              <span className="ms-related-item-text">Cloud Solutions &amp; DevOps</span>
              <FaArrowRight className="ms-related-item-arrow" />
            </Link>

            <Link to="/offer" className="ms-related-item">
              <span className="ms-related-item-text">Hire Santhosh / Start a Project</span>
              <FaArrowRight className="ms-related-item-arrow" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
