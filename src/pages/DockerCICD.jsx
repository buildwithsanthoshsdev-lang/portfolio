import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaChevronDown,
  FaCheckCircle,
  FaGithub
} from 'react-icons/fa';
import {
  SiDocker,
  SiKubernetes
} from 'react-icons/si';
import '../styles/DockerCICD.css';

// Authentic Official GitHub Actions Vector
function GitHubActionsLogo({ size = 56 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

export default function DockerCICD() {
  const [activeTab, setActiveTab] = useState('docker');

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Docker & CI/CD Pipelines | Santhosh S Portfolio';
  }, []);

  const tabData = {
    docker: {
      title: 'Multi-Stage Docker Image Optimization',
      desc: 'Build minimal, ultra-secure production container images with Alpine and distroless base layers, layer caching optimization, non-root user execution, and sub-100MB footprint.',
      points: [
        'Multi-stage build pipelines stripping development tools & compilers',
        'BuildKit remote caching for 5x faster CI image rebuilds',
        'Trivy & Snyk container vulnerability scanning on every build'
      ]
    },
    github: {
      title: 'GitHub Actions Matrix CI/CD Workflows',
      desc: 'Orchestrate parallelized test execution across multiple Node and Python versions, automated linting, database migration dry-runs, and blue/green production deployment releases.',
      points: [
        'Automated pull request validation with preview staging environments',
        'Granular secret injection via GitHub Secrets and HashiCorp Vault',
        'Self-hosted runners with high concurrency for heavy test suites'
      ]
    },
    k8s: {
      title: 'Kubernetes Rolling Updates & Autoscaling',
      desc: 'Deploy resilient container workloads with Helm charts, Horizontal Pod Autoscalers (HPA), liveness and readiness health probes, and zero-downtime rolling update rollouts.',
      points: [
        'Automated canary releases with progressive traffic shifting',
        'Cluster ingress controllers with automated TLS cert-manager',
        'ConfigMap and Secret hot-reloading with zero pod downtime'
      ]
    }
  };

  return (
    <div className="dck-page-wrapper">
      {/* ── 1. HERO SECTION (Clean White Background Header) ── */}
      <section className="dck-hero-section">
        <div className="dck-container">
          <div className="dck-hero-grid">
            <div className="dck-hero-content">
              <span className="dck-eyebrow">Containerization &amp; DevOps</span>
              <h1 className="dck-hero-title">
                Automate builds, tests &amp; deployments with Docker &amp; CI/CD.
              </h1>
              <p className="dck-hero-description">
                Containerize microservices, run automated matrix test suites, and orchestrate zero-downtime blue/green rollouts across production clusters with GitHub Actions.
              </p>
              <div className="dck-hero-cta-group">
                <Link to="/offer" className="dck-btn-primary">
                  <span>Deploy CI/CD Pipeline</span>
                  <FaArrowRight size={13} />
                </Link>
                <button
                  type="button"
                  className="dck-btn-outline"
                  onClick={() => {
                    const el = document.getElementById('dck-pillars');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>Explore Blueprints</span>
                  <FaChevronDown size={12} />
                </button>
              </div>
            </div>

            {/* Right: Pure Animated Professional White-Box Logo Showcase (ONLY 3 LOGOS: Docker, GitHub, K8s) */}
            <div className="dck-white-logo-box" aria-label="DevOps Architecture Ecosystem">
              <div className="dck-visual-glow"></div>
              <div className="dck-visual-grid-bg"></div>

              {/* Connecting Bridge Line */}
              <div className="dck-center-connector"></div>

              {/* Core Trio: Docker, GitHub, Kubernetes */}
              <div className="dck-center-trio">
                <div className="dck-core-logo docker" title="Docker Containers">
                  <SiDocker size={64} />
                </div>
                <div className="dck-core-logo github" title="GitHub Actions">
                  <GitHubActionsLogo size={56} />
                </div>
                <div className="dck-core-logo k8s" title="Kubernetes">
                  <SiKubernetes size={58} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. SECTION 2: 3-PILLAR SECTION ── */}
      <section className="dck-pillars-section" id="dck-pillars">
        <div className="dck-container">
          <span className="dck-eyebrow">Enterprise Delivery</span>
          <h2 className="dck-section-heading">
            Engineered for continuous delivery and rapid releases.
          </h2>
          <p className="dck-section-desc">
            Standardized container standards and automated pipelines ensure bug-free releases from local commit to cloud clusters.
          </p>

          <div className="dck-pillars-grid-3">
            <div className="dck-pillar-card">
              <h3 className="dck-pillar-title">Multi-Stage Docker Builds</h3>
              <p className="dck-pillar-desc">
                Sub-100MB production images with Alpine and distroless base layers, stripping build dependencies for maximum security.
              </p>
            </div>
            <div className="dck-pillar-card">
              <h3 className="dck-pillar-title">GitHub Actions Matrix CI</h3>
              <p className="dck-pillar-desc">
                Parallel automated linting, unit testing, and vulnerability scanning preventing broken builds from reaching main branches.
              </p>
            </div>
            <div className="dck-pillar-card">
              <h3 className="dck-pillar-title">Zero-Downtime Rollouts</h3>
              <p className="dck-pillar-desc">
                Canary deployments, blue/green traffic splitting, automated rollback triggers, and cluster health monitoring.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. SECTION 3: TABBED SPLIT SHOWCASE (Matching Image 2 Tabs) ── */}
      <section className="dck-tabbed-section">
        <div className="dck-container">
          <div className="dck-tabs-track">
            <button
              type="button"
              className={`dck-tab-btn ${activeTab === 'docker' ? 'active' : ''}`}
              onClick={() => setActiveTab('docker')}
            >
              Docker Multi-Stage Optimization
            </button>
            <button
              type="button"
              className={`dck-tab-btn ${activeTab === 'github' ? 'active' : ''}`}
              onClick={() => setActiveTab('github')}
            >
              GitHub Actions CI/CD Workflows
            </button>
            <button
              type="button"
              className={`dck-tab-btn ${activeTab === 'k8s' ? 'active' : ''}`}
              onClick={() => setActiveTab('k8s')}
            >
              Kubernetes &amp; Orchestration
            </button>
          </div>

          <div className="dck-tab-split">
            <div>
              <h3 className="dck-tab-title">{tabData[activeTab].title}</h3>
              <p className="dck-tab-desc">{tabData[activeTab].desc}</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '28px' }}>
                {tabData[activeTab].points.map((pt, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <FaCheckCircle color="#10a37f" size={16} />
                    <span style={{ fontSize: '15.5px', color: '#1e293b', fontWeight: '500' }}>{pt}</span>
                  </div>
                ))}
              </div>

              <Link to="/offer" className="dck-btn-primary">
                <span>Deploy This Pipeline</span>
                <FaArrowRight size={13} />
              </Link>
            </div>

            {/* Pure White Box Logo Display (3 LOGOS ONLY: Docker, GitHub, K8s) */}
            <div className="dck-white-logo-box" aria-label="Active DevOps Pipeline">
              <div className="dck-visual-glow"></div>
              <div className="dck-visual-grid-bg"></div>

              {/* Connecting Bridge Line */}
              <div className="dck-center-connector"></div>

              <div className="dck-center-trio">
                <div
                  className="dck-core-logo docker"
                  title="Docker"
                  style={activeTab === 'docker' ? { transform: 'scale(1.16) translateY(-6px)', borderColor: '#2496ed', boxShadow: '0 20px 45px rgba(36, 150, 237, 0.35)' } : { opacity: 0.85 }}
                >
                  <SiDocker size={64} />
                </div>
                <div
                  className="dck-core-logo github"
                  title="GitHub Actions"
                  style={activeTab === 'github' ? { transform: 'scale(1.16) translateY(-6px)', borderColor: '#24292e', boxShadow: '0 20px 45px rgba(36, 41, 46, 0.25)' } : { opacity: 0.85 }}
                >
                  <GitHubActionsLogo size={56} />
                </div>
                <div
                  className="dck-core-logo k8s"
                  title="Kubernetes"
                  style={activeTab === 'k8s' ? { transform: 'scale(1.16) translateY(-6px)', borderColor: '#326ce5', boxShadow: '0 20px 45px rgba(50, 108, 229, 0.35)' } : { opacity: 0.85 }}
                >
                  <SiKubernetes size={58} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. SECTION 4: 3 FEATURE RESOURCE CARDS ── */}
      <section className="dck-resources-section">
        <div className="dck-container">
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <span className="dck-eyebrow">Production Standards</span>
            <h2 className="dck-section-heading">
              Explore resources for high-velocity deployment pipelines.
            </h2>
          </div>

          <div className="dck-resources-grid-3">
            <div className="dck-resource-card">
              <h3 className="dck-resource-title">Container Image Security &amp; CVE Scanning</h3>
              <p className="dck-resource-desc">
                Automated vulnerability gates blocking Docker image publishing if critical CVEs or root credentials are detected.
              </p>
            </div>
            <div className="dck-resource-card">
              <h3 className="dck-resource-title">Self-Hosted GitHub Action Runners &amp; Cache</h3>
              <p className="dck-resource-desc">
                Speed up build times by 70% with persistent yarn/npm and Docker layer caches mounted on dedicated AWS EC2 instances.
              </p>
            </div>
            <div className="dck-resource-card">
              <h3 className="dck-resource-title">Blue/Green &amp; Canary Traffic Migration</h3>
              <p className="dck-resource-desc">
                Gradual canary traffic shifting (10% -&gt; 50% -&gt; 100%) with automatic health probe rollbacks if HTTP 5xx errors increase.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. SECTION 5: 2-COLUMN CAPABILITY GRID (8 items matching Image 2) ── */}
      <section className="dck-grid8-section">
        <div className="dck-container">
          <div style={{ marginBottom: '36px' }}>
            <span className="dck-eyebrow">DevOps Toolchain</span>
            <h2 className="dck-section-heading">
              Capabilities configured for enterprise continuous delivery
            </h2>
          </div>

          <div className="dck-grid8-list">
            <div className="dck-grid8-item">
              <h3 className="dck-grid8-title">Docker Compose Multi-Service Stacks</h3>
              <p className="dck-grid8-desc">One-command local development replicating frontend, backend, PostgreSQL, and Redis identical to cloud.</p>
            </div>
            <div className="dck-grid8-item">
              <h3 className="dck-grid8-title">Automated Semantic Versioning &amp; Tags</h3>
              <p className="dck-grid8-desc">Automatic changelog generation and Git release tagging driven by conventional commit messages.</p>
            </div>
            <div className="dck-grid8-item">
              <h3 className="dck-grid8-title">Trivy &amp; Snyk Dependency Scanning</h3>
              <p className="dck-grid8-desc">Continuous automated security auditing for npm, pip, and Dockerfile base images.</p>
            </div>
            <div className="dck-grid8-item">
              <h3 className="dck-grid8-title">Kubernetes Helm Charts &amp; Manifests</h3>
              <p className="dck-grid8-desc">Parameterized, repeatable infrastructure templates with automated values-override environments.</p>
            </div>
            <div className="dck-grid8-item">
              <h3 className="dck-grid8-title">Automated Rollback on Probe Failure</h3>
              <p className="dck-grid8-desc">Instant reversion to previous stable container revisions if startup or liveness checks fail.</p>
            </div>
            <div className="dck-grid8-item">
              <h3 className="dck-grid8-title">Secret Management with Vault &amp; GitHub</h3>
              <p className="dck-grid8-desc">Encrypted environment variables injected at runtime with zero plain-text secrets in source code.</p>
            </div>
            <div className="dck-grid8-item">
              <h3 className="dck-grid8-title">Docker Layer Cache Optimization (BuildKit)</h3>
              <p className="dck-grid8-desc">Smart dependency caching cutting container build times from 8 minutes down to 35 seconds.</p>
            </div>
            <div className="dck-grid8-item">
              <h3 className="dck-grid8-title">Infrastructure as Code with Terraform</h3>
              <p className="dck-grid8-desc">Declarative cloud provisioning of AWS ECS, ECR registries, VPCs, and IAM roles.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. SECTION 6: DUAL CALL TO ACTION BANNERS ── */}
      <section className="dck-dual-banner-section">
        <Link to="/offer" className="dck-banner-box">
          <h3 className="dck-banner-title">Find pipeline configurations in the DevOps Blueprint</h3>
          <div className="dck-banner-circle-btn">
            <FaArrowRight size={14} />
          </div>
        </Link>
        <Link to="/offer" className="dck-banner-box">
          <h3 className="dck-banner-title">Ready to automate your release cycle? Schedule an Audit</h3>
          <div className="dck-banner-circle-btn">
            <FaArrowRight size={14} />
          </div>
        </Link>
      </section>

      {/* ── 7. SECTION 7: RELATED CONTENT (3x2 Grid) ── */}
      <section className="dck-related-section">
        <div className="dck-container">
          <h2 className="dck-section-heading" style={{ marginBottom: '24px' }}>
            Related cloud &amp; infrastructure solutions
          </h2>

          <div className="dck-related-grid-3x2">
            <Link to="/aws-vercel-netlify-cloud" className="dck-related-item">
              <span className="dck-related-item-text">AWS, Vercel &amp; Netlify Cloud</span>
              <FaArrowRight className="dck-related-item-arrow" />
            </Link>
            <Link to="/microservices-auth" className="dck-related-item">
              <span className="dck-related-item-text">Microservices &amp; Auth</span>
              <FaArrowRight className="dck-related-item-arrow" />
            </Link>
            <Link to="/custom-web-development" className="dck-related-item">
              <span className="dck-related-item-text">Custom Web Development</span>
              <FaArrowRight className="dck-related-item-arrow" />
            </Link>
            <Link to="/high-converting-ecommerce" className="dck-related-item">
              <span className="dck-related-item-text">High-Converting E-Commerce</span>
              <FaArrowRight className="dck-related-item-arrow" />
            </Link>
            <Link to="/full-stack-web-apps" className="dck-related-item">
              <span className="dck-related-item-text">Full-Stack Web Apps</span>
              <FaArrowRight className="dck-related-item-arrow" />
            </Link>
            <Link to="/offer" className="dck-related-item">
              <span className="dck-related-item-text">Request DevOps Consultation</span>
              <FaArrowRight className="dck-related-item-arrow" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
