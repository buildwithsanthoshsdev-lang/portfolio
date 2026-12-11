import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaChevronRight,
  FaChevronLeft,
  FaServer,
  FaShieldAlt,
  FaDatabase,
  FaBolt,
  FaAward,
  FaBook,
  FaHeadset,
  FaCompass,
  FaCalendarAlt
} from 'react-icons/fa';
import {
  SiNodedotjs,
  SiExpress,
  SiRedis,
  SiPostgresql,
  SiDocker,
  SiGraphql,
  SiTypescript,
  SiMongodb
} from 'react-icons/si';
import '../styles/NodeExpressAPIs.css';

export default function NodeExpressAPIs() {
  const [webinarPage, setWebinarPage] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Node.js & Express APIs Architecture | Santhosh S Portfolio';
  }, []);

  // 4 Cards for "New online trainings" (2x2 Grid matching Image 2)
  const trainings = [
    {
      icon: <FaServer />,
      title: 'Increase your API throughput with non-blocking event-loop I/O',
      description:
        'Master Node.js libuv thread pool tuning, asynchronous streams, backpressure handling, and native cluster workers to process tens of thousands of concurrent requests with sub-millisecond overhead.',
      route: '/offer'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Enterprise API security, OAuth2 & JWT rate-limiting',
      description:
        'Implement OWASP-compliant Express middleware, helmet security headers, cryptographic token rotation, and distributed Redis token-bucket rate-limiting guards for mission-critical endpoints.',
      route: '/offer'
    },
    {
      icon: <FaDatabase />,
      title: 'Database connection pooling with PostgreSQL & MongoDB',
      description:
        'Architect resilient connection pools, eliminate thread starvation, design high-efficiency Mongoose/Prisma schemas, and tune indexing strategies for zero-latency queries.',
      route: '/offer'
    },
    {
      icon: <FaBolt />,
      title: 'Microservices orchestration & Dockerized Express',
      description:
        'Build lightweight containerized Express microservices with gRPC communication, service discovery, automated health check probes, and Kubernetes zero-downtime rolling deployments.',
      route: '/offer'
    }
  ];

  // Topics for "Sign up for an upcoming webinar"
  const allWebinars = [
    [
      {
        title: 'Express 5.0 Router',
        description:
          'Deep dive into the newly stabilized Express 5 router, native Promise rejection handlers, and upgraded path-to-regexp route resolution.',
        route: '/offer'
      },
      {
        title: 'Real-time WebSockets',
        description:
          'Scaling bi-directional event streaming with Socket.io, Redis pub/sub adapter clusters, and sub-10ms broadcast latency.',
        route: '/offer'
      },
      {
        title: 'Microservices Auth',
        description:
          'Decentralized JWT verification, token revocation lists, and zero-trust service-to-service mTLS communication in Node.js.',
        route: '/offer'
      },
      {
        title: 'GraphQL & REST Hybrids',
        description:
          'Unifying REST endpoints and Apollo GraphQL schemas over an Express gateway for streamlined frontend data fetching.',
        route: '/offer'
      }
    ],
    [
      {
        title: 'Event-Driven Message Queues',
        description:
          'Integrating RabbitMQ and Apache Kafka with Express consumer workers for decoupled, resilient asynchronous jobs.',
        route: '/offer'
      },
      {
        title: 'Distributed Redis Caching',
        description:
          'Designing multi-tier cache invalidation, write-through caching layers, and cache stampede protection in Node.js.',
        route: '/offer'
      },
      {
        title: 'Observability & OpenTelemetry',
        description:
          'Implementing distributed request tracing, Prometheus metrics exporters, and structured JSON Pino logging.',
        route: '/offer'
      },
      {
        title: 'Serverless Node.js on AWS Lambda',
        description:
          'Optimizing cold start latencies, minimizing bundle size with esbuild, and deploying Express apps on serverless runtimes.',
        route: '/offer'
      }
    ]
  ];

  const currentWebinars = allWebinars[webinarPage];

  return (
    <div className="node-page-wrapper">
      {/* ── 1. HERO SECTION (Pure Floating Logo Constellation - NO BOXES) ── */}
      <section className="node-hero-section">
        <div className="node-container node-hero-grid">
          <div className="node-hero-content">
            <span className="node-eyebrow">Node.js &amp; Express APIs</span>
            <h1 className="node-hero-title">
              Learn with Node.js &amp; Express: enterprise API sessions and architecture webinars
            </h1>
            <p className="node-hero-description">
              Discover walk-throughs, on-demand recordings and architectural events that will help you
              improve your backend engineering expertise and stay up to date on Node.js &amp; Express best practices.
            </p>
            <div className="node-hero-actions">
              <a
                href="#node-trainings"
                className="node-btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById('node-trainings');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                View on-demand training sessions
              </a>
            </div>
          </div>

          {/* Right: Pure Borderless Logo Constellation (NO BOXES, NO PHONES) */}
          <div className="node-hero-logo-constellation">
            {/* Center Duo */}
            <div className="node-hero-center-duo">
              <div className="node-hero-pure-logo primary-node">
                <SiNodedotjs />
              </div>
              <div className="node-hero-pure-logo primary-express">
                <SiExpress />
              </div>
            </div>

            {/* Orbiting Pure Satellite Logos */}
            <div className="node-hero-satellite-logo ts">
              <SiTypescript />
            </div>
            <div className="node-hero-satellite-logo redis">
              <SiRedis />
            </div>
            <div className="node-hero-satellite-logo postgres">
              <SiPostgresql />
            </div>
            <div className="node-hero-satellite-logo docker">
              <SiDocker />
            </div>
            <div className="node-hero-satellite-logo graphql">
              <SiGraphql />
            </div>
            <div className="node-hero-satellite-logo mongo">
              <SiMongodb />
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. SPOTLIGHT / LIVE WEBINAR SECTION (Pure Logos Only - NO BOXES) ── */}
      <section className="node-spotlight-section">
        <div className="node-container node-spotlight-grid">
          {/* Left: Pure Logo Canvas (NO SQUIRCLE OR CIRCLE BOXES) */}
          <div className="node-spotlight-logo-canvas">
            <div className="node-canvas-glow-aura"></div>
            
            {/* Center Dual Logos - NO BOXES */}
            <div className="node-spotlight-pure-center">
              <div className="node-pure-main-logo node">
                <SiNodedotjs />
              </div>
              <div className="node-pure-main-logo express">
                <SiExpress />
              </div>
            </div>

            {/* Satellites Row - NO CIRCLE BOXES */}
            <div className="node-spotlight-pure-satellites">
              <div className="node-pure-icon-item" style={{ color: '#38bdf8' }}>
                <SiDocker />
              </div>
              <div className="node-pure-icon-item" style={{ color: '#60a5fa' }}>
                <SiPostgresql />
              </div>
              <div className="node-pure-icon-item" style={{ color: '#f87171' }}>
                <SiRedis />
              </div>
              <div className="node-pure-icon-item" style={{ color: '#38bdf8' }}>
                <SiTypescript />
              </div>
              <div className="node-pure-icon-item" style={{ color: '#f472b6' }}>
                <SiGraphql />
              </div>
              <div className="node-pure-icon-item" style={{ color: '#4ade80' }}>
                <SiMongodb />
              </div>
            </div>
          </div>

          {/* Right: Content matching Image 2 */}
          <div className="node-spotlight-content">
            <span className="node-spotlight-eyebrow">Live session</span>
            <h2 className="node-spotlight-title">
              Elevating backend performance with Express middleware, streaming APIs and cluster workers
            </h2>
            <p className="node-spotlight-desc">
              Learn about recent updates to Node.js 22 LTS and Express 5, including native fetch, asynchronous
              middleware error handling, Redis pub/sub caching, and high-concurrency event pipelines. Discover
              how to build resilient APIs that scale seamlessly across cloud microservices.
            </p>
            <div className="node-spotlight-action-box">
              <span className="node-spotlight-sublabel">Register for the webinar</span>
              <Link to="/offer" className="node-spotlight-datetime-link">
                <FaCalendarAlt size={13} />
                <span>28 MAY 11:00 AM, SGT AT English</span>
                <FaChevronRight size={11} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. "NEW ONLINE TRAININGS" (2x2 Grid with Blue Start Course Button) ── */}
      <section className="node-trainings-section" id="node-trainings">
        <div className="node-container">
          <div className="node-section-header">
            <span className="node-eyebrow">On-demand</span>
            <h2 className="node-section-title">New online trainings</h2>
            <p className="node-section-subtitle">
              Stay ahead of the curve with our latest backend engineering trainings, designed to help you
              master new strategies and technologies to create success for your client systems.
            </p>
          </div>

          <div className="node-trainings-grid">
            {trainings.map((item, idx) => (
              <div key={idx} className="node-training-card">
                <div className="node-training-icon-circle">{item.icon}</div>
                <h3 className="node-training-card-title">{item.title}</h3>
                <p className="node-training-card-desc">{item.description}</p>
                <Link to={item.route} className="node-btn-card-action">
                  Start course
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. WEBINAR CAROUSEL / HORIZONTAL TRACK SECTION ── */}
      <section className="node-webinar-section">
        <div className="node-container">
          <div className="node-webinar-header-row">
            <div>
              <h2 className="node-section-title" style={{ marginBottom: '6px' }}>
                Sign up for an upcoming webinar
              </h2>
              <p className="node-section-subtitle">
                Browse by topic to find a webinar most relevant to your business and learn more today
              </p>
            </div>
            <div className="node-carousel-arrows">
              <button
                type="button"
                className="node-arrow-btn"
                onClick={() => setWebinarPage((prev) => (prev === 0 ? allWebinars.length - 1 : prev - 1))}
                aria-label="Previous topics"
              >
                <FaChevronLeft />
              </button>
              <button
                type="button"
                className="node-arrow-btn"
                onClick={() => setWebinarPage((prev) => (prev + 1) % allWebinars.length)}
                aria-label="Next topics"
              >
                <FaChevronRight />
              </button>
            </div>
          </div>

          <div className="node-webinar-track">
            {currentWebinars.map((item, idx) => (
              <div key={idx} className="node-webinar-card">
                <div>
                  <h3 className="node-webinar-card-title">{item.title}</h3>
                  <p className="node-webinar-card-desc">{item.description}</p>
                </div>
                <Link to={item.route} className="node-webinar-link">
                  <span>Get started</span>
                  <FaChevronRight size={11} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. "BECOME A CERTIFIED EXPERT" BANNER (Gray Centered Container) ── */}
      <section className="node-expert-banner-section">
        <div className="node-expert-banner-inner">
          <h2 className="node-expert-title">Become a Node.js &amp; Express certified expert.</h2>
          <p className="node-expert-subtitle">
            Have confidence and demonstrate your expertise and take the first step towards your agency
            or team becoming certified. Explore backend certifications to find the one that's right for you.
          </p>
          <div className="node-expert-cta-row">
            <Link to="/certificate" className="node-btn-primary">
              Become a certified expert
            </Link>
            <Link to="/certificate" className="node-expert-link-secondary">
              <FaCompass size={14} />
              <span>Find the right certification for you</span>
              <FaChevronRight size={11} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 6. SUMMIT HUB SECTION (Pure Holographic Logos - NO SQUIRCLES OR CIRCLE BOXES) ── */}
      <section className="node-summit-section">
        <div className="node-container node-summit-grid">
          {/* Left: Text & CTA Content */}
          <div className="node-summit-content">
            <h2 className="node-summit-title">Node.js &amp; Express API Summit Hub 2025</h2>
            <p className="node-summit-desc">
              Take a look at all of the keynote briefings and architecture blueprints recorded during this year's event.
              Session recordings and additional resources from API Summit Hub are now available!
            </p>
            <p className="node-summit-desc">
              And congrats to our backend engineering award recipients! You can watch all keynote sessions,
              and register to be the first to know details on our 2026 programs on our Agency Awards site.
            </p>
            <div className="node-summit-cta-row">
              <Link to="/offer" className="node-btn-primary">
                Visit the hub
              </Link>
              <Link to="/project" className="node-btn-link">
                <span>View summit agenda &amp; keynotes</span>
                <FaChevronRight size={12} />
              </Link>
            </div>
          </div>

          {/* Right: Pure Logo Canvas (Matching user's screenshot with all boxes removed) */}
          <div className="node-summit-logo-canvas">
            <div className="node-summit-aura"></div>
            
            {/* Dual Main Logos - NO SQUIRCLE BOXES */}
            <div className="node-summit-pure-duo">
              <div className="node-summit-pure-main node">
                <SiNodedotjs />
              </div>
              <div className="node-summit-pure-main express">
                <SiExpress />
              </div>
            </div>

            {/* Orbiting Pure Logo Icons - NO CIRCULAR BOXES */}
            <div className="node-summit-pure-satellites">
              <div className="node-summit-pure-chip" style={{ color: '#38bdf8' }}>
                <SiDocker />
              </div>
              <div className="node-summit-pure-chip" style={{ color: '#60a5fa' }}>
                <SiPostgresql />
              </div>
              <div className="node-summit-pure-chip" style={{ color: '#f87171' }}>
                <SiRedis />
              </div>
              <div className="node-summit-pure-chip" style={{ color: '#38bdf8' }}>
                <SiTypescript />
              </div>
              <div className="node-summit-pure-chip" style={{ color: '#f472b6' }}>
                <SiGraphql />
              </div>
              <div className="node-summit-pure-chip" style={{ color: '#4ade80' }}>
                <SiMongodb />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. "MORE DEVELOPER RESOURCES" (3-Column Card Grid) ── */}
      <section className="node-resources-section">
        <div className="node-container">
          <h2 className="node-section-title" style={{ marginBottom: '36px' }}>
            More agency resources
          </h2>

          <div className="node-resources-grid">
            {/* Card 1 */}
            <div className="node-resource-card">
              <div className="node-resource-icon-circle">
                <FaBook />
              </div>
              <h3 className="node-resource-title">Resources</h3>
              <p className="node-resource-desc">
                Access technical documentation, API design guidelines, Postman collections, and boilerplate
                repositories engineered for production scale.
              </p>
              <Link to="/solutions" className="node-btn-link">
                <span>Explore now</span>
                <FaChevronRight size={12} />
              </Link>
            </div>

            {/* Card 2 */}
            <div className="node-resource-card">
              <div className="node-resource-icon-circle">
                <FaHeadset />
              </div>
              <h3 className="node-resource-title">Support</h3>
              <p className="node-resource-desc">
                Schedule 1-on-1 backend architecture reviews, performance profiling audits, and production
                incident post-mortems with Santhosh S.
              </p>
              <Link to="/offer" className="node-btn-link">
                <span>Explore now</span>
                <FaChevronRight size={12} />
              </Link>
            </div>

            {/* Card 3 */}
            <div className="node-resource-card">
              <div className="node-resource-icon-circle">
                <FaAward />
              </div>
              <h3 className="node-resource-title">Agency benefits</h3>
              <p className="node-resource-desc">
                Accelerate system throughput, reduce cloud compute costs by up to 45%, and maintain 99.99%
                uptime with enterprise-grade Node.js patterns.
              </p>
              <Link to="/certificate" className="node-btn-link">
                <span>Explore now</span>
                <FaChevronRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
