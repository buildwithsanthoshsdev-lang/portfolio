import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaChevronRight,
  FaChevronLeft,
  FaHeart,
  FaPlay,
  FaChartLine,
  FaSlidersH,
  FaSyncAlt,
  FaBolt,
  FaCheckCircle,
  FaCode,
  FaLayerGroup,
  FaServer,
  FaShieldAlt,
  FaTerminal
} from 'react-icons/fa';
import {
  SiTypescript,
  SiJavascript,
  SiNodedotjs
} from 'react-icons/si';
import '../styles/TypeScriptJavaScript.css';

export default function TypeScriptJavaScript() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeAccordion, setActiveAccordion] = useState(0);
  const [activeCodeTab, setActiveCodeTab] = useState('unions');

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'TypeScript & JavaScript Enterprise Architecture | Santhosh S Portfolio';
  }, []);

  // 3 Carousel slides matching reference format - 100% focused on TypeScript & JavaScript
  const slides = [
    {
      title: 'Zero-runtime exception architectures with strict null safety',
      image: '/ts_story_1.jpg',
      statNumber: '0%',
      statLabel: 'uncaught TypeErrors in production environments with strict compiler contracts and discriminated unions.*'
    },
    {
      title: 'High-throughput asynchronous microservices on Node.js',
      image: '/ts_story_2.jpg',
      statNumber: '4.8x',
      statLabel: 'higher asynchronous request throughput with optimized V8 microtask queues and zero-copy streams.*'
    },
    {
      title: 'End-to-end full-stack type contracts across distributed teams',
      image: '/ts_story_3.jpg',
      statNumber: '65%',
      statLabel: 'faster feature release cycles achieved by sharing types seamlessly between frontend and backend.*'
    }
  ];

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // 4 Accordion Items matching reference layout - TypeScript & JavaScript Architecture
  const accordionItems = [
    {
      title: 'Strict compiler configurations & migration paths.',
      content:
        'Incrementally migrate legacy JavaScript codebases to strict TypeScript without halting feature releases. Enforce isolatedModules, verbatimModuleSyntax, and noUncheckedIndexedAccess for bulletproof type safety.',
      linkText: 'Learn more',
      route: '/solutions'
    },
    {
      title: 'Type-safe state management & async event pipelines.',
      content:
        'Architect deterministic state machines with immutable reducers, strongly-typed asynchronous actions, and automated optimistic rollbacks for mission-critical enterprise workflows.',
      linkText: 'Learn more',
      route: '/full-stack-web-apps'
    },
    {
      title: 'Runtime schema validation with Zod & Valibot.',
      content:
        'Parse and validate untrusted external API payloads at runtime boundaries while automatically inferring compile-time TypeScript types, eliminating data serialization discrepancies.',
      linkText: 'Learn more',
      route: '/full-stack-web-apps'
    },
    {
      title: 'V8 engine JIT optimization & memory profiling.',
      content:
        'Audit memory allocation graphs, maintain monomorphic call-sites, eliminate hidden class transitions, and ensure client bundles are tree-shaken and featherlight.',
      linkText: 'Learn more',
      route: '/certificate'
    }
  ];

  // Interactive Code Examples for Tab Showcase
  const codeExamples = {
    unions: {
      title: 'Discriminated Unions & Exhaustiveness Checking',
      desc: 'Enforce compile-time branch coverage so that every API state, payment outcome, or data event is strictly handled without unexpected fall-throughs.',
      features: [
        'Zero runtime TypeErrors in complex business flows',
        'Exhaustive never-type verification in switch blocks',
        'Direct intellisense auto-completion across all variants'
      ],
      code: `type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T; timestamp: number }
  | { status: 'error'; error: Error; retryCount: number };

function handleOrderResponse(state: AsyncState<OrderDetails>): string {
  switch (state.status) {
    case 'idle':
      return 'Awaiting order initialization...';
    case 'loading':
      return 'Processing secure checkout...';
    case 'success':
      return \`Order #\${state.data.id} confirmed at \${state.timestamp}\`;
    case 'error':
      return \`Failed: \${state.error.message} (Retried \${state.retryCount}x)\`;
    default: {
      // Compile-time exhaustiveness guarantee
      const _exhaustiveCheck: never = state;
      return _exhaustiveCheck;
    }
  }
}`
    },
    zod: {
      title: 'Runtime Schema Validation & Inferred TypeScript Contracts',
      desc: 'Bridge the boundary between untrusted external data and strictly-typed internal domain logic with automated type inference.',
      features: [
        'Single source of truth for runtime validation and static types',
        'Detailed, field-level parsing error messages',
        'Zero manual duplicate interface declarations'
      ],
      code: `import { z } from 'zod';

export const UserRegistrationSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  role: z.enum(['admin', 'engineer', 'analyst']),
  metadata: z.record(z.string()).default({}),
  createdAt: z.coerce.date()
});

// Automatically infer the TypeScript contract:
export type UserRegistration = z.infer<typeof UserRegistrationSchema>;

export async function processRegistration(rawPayload: unknown): Promise<UserRegistration> {
  const verifiedUser = await UserRegistrationSchema.parseAsync(rawPayload);
  return verifiedUser; // 100% Type-Safe & Sanitized
}`
    },
    streams: {
      title: 'Concurrent Async Iteration & Zero-Copy Streams',
      desc: 'Harness Node.js async iterators and modern ECMAScript streams for high-throughput non-blocking data pipelines.',
      features: [
        'Minimal memory footprint during gigabyte-scale data ingestion',
        'Backpressure handling built-in with async iterators',
        'Seamless integration with edge runtimes and WebSockets'
      ],
      code: `import { Readable } from 'node:stream';

async function* transformBatchStream<T, R>(
  source: AsyncIterable<T>,
  transformFn: (item: T) => Promise<R>
): AsyncGenerator<R, void, unknown> {
  for await (const chunk of source) {
    const transformed = await transformFn(chunk);
    yield transformed;
  }
}

// Enterprise stream consumer with backpressure
export async function streamMetrics(stream: Readable): Promise<number> {
  let count = 0;
  for await (const record of transformBatchStream(stream, parseMetricChunk)) {
    count++;
  }
  return count;
}`
    }
  };

  return (
    <div className="ts-page-container">
      {/* ── 1. HERO SECTION ── */}
      <section className="ts-hero-section">
        <div className="ts-section-inner ts-hero-grid">
          <div className="ts-hero-content">
            <span className="ts-eyebrow">TypeScript &amp; JavaScript</span>
            <h1 className="ts-hero-title">
              Turn type safety<br />into engineering velocity
            </h1>
            <p className="ts-hero-subtitle">
              Build resilient enterprise software with Santhosh S—delivering end-to-end static type systems,
              modern ECMAScript standards, zero runtime type errors, and high-performance V8 engine execution
              for scalable cloud and client architectures.
            </p>
            <div className="ts-hero-cta-group">
              <Link to="/offer" className="ts-btn-primary">
                Start now
              </Link>
              <button
                type="button"
                className="ts-btn-link"
                onClick={() => {
                  const el = document.getElementById('ts-benefits');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>Learn more</span>
                <FaChevronRight size={12} />
              </button>
            </div>
          </div>

          <div className="ts-hero-media-wrapper">
            <div className="ts-hero-floating-badge">
              <SiTypescript style={{ color: '#38bdf8' }} />
              <span>TypeScript 5.8+ Strict Mode</span>
            </div>

            <div className="ts-hero-image-frame">
              <video
                src="/Web Development.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="ts-hero-video"
              />
            </div>

            {/* Overlaid Action & Status */}
            <div className="ts-hero-action-overlay">
              <div className="ts-hero-reactions-pill">
                <FaHeart style={{ color: '#ef4444' }} />
                <span>99.9% Reliable</span>
              </div>
              <Link to="/offer" className="ts-hero-shop-pill">
                Explore code
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. 4-GRID BENEFITS SECTION ── */}
      <section className="ts-benefits-section" id="ts-benefits">
        <div className="ts-section-inner">
          <div className="ts-section-heading-wrapper">
            <span className="ts-eyebrow">Benefits</span>
            <h2 className="ts-section-title">
              Ship bulletproof code with tools engineered for scale.
            </h2>
          </div>

          <div className="ts-benefits-grid">
            {/* Card 1 */}
            <div className="ts-benefit-card">
              <div className="ts-benefit-icon-box">
                <FaCode />
              </div>
              <h3 className="ts-benefit-title">Compile-time type contracts &amp; inference.</h3>
              <p className="ts-benefit-desc">
                Eliminate runtime undefined and null exceptions with strict compiler flags, discriminated unions,
                and generic type inference that guarantee correctness across your entire codebase.
              </p>
              <Link to="/solutions" className="ts-card-link">
                <span>Learn more</span>
                <FaArrowRight size={12} />
              </Link>
            </div>

            {/* Card 2 */}
            <div className="ts-benefit-card">
              <div className="ts-benefit-icon-box">
                <FaBolt />
              </div>
              <h3 className="ts-benefit-title">Modern ECMAScript &amp; event-loop efficiency.</h3>
              <p className="ts-benefit-desc">
                Harness top-level await, structured clone, microtask scheduling, and non-blocking asynchronous
                streaming to keep backend Node.js microservices and client runtimes lightning-fast.
              </p>
              <Link to="/full-stack-web-apps" className="ts-card-link">
                <span>Learn more</span>
                <FaArrowRight size={12} />
              </Link>
            </div>

            {/* Card 3 */}
            <div className="ts-benefit-card">
              <div className="ts-benefit-icon-box">
                <FaLayerGroup />
              </div>
              <h3 className="ts-benefit-title">End-to-end type sharing across services.</h3>
              <p className="ts-benefit-desc">
                Share strongly-typed schema models directly between frontend React/Next.js interfaces and
                backend APIs using tRPC and Zod, preventing silent contract regressions.
              </p>
              <Link to="/full-stack-web-apps" className="ts-card-link">
                <span>Learn more</span>
                <FaArrowRight size={12} />
              </Link>
            </div>

            {/* Card 4 */}
            <div className="ts-benefit-card">
              <div className="ts-benefit-icon-box">
                <FaChartLine />
              </div>
              <h3 className="ts-benefit-title">V8 engine optimization &amp; zero memory leaks.</h3>
              <p className="ts-benefit-desc">
                Profile monomorphic call-sites, eliminate hidden class de-optimizations, and ensure tree-shaken,
                featherlight client bundle sizes for instant load times and peak Core Web Vitals.
              </p>
              <Link to="/certificate" className="ts-card-link">
                <span>Learn more</span>
                <FaArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. MID QUESTION BANNER SECTION ── */}
      <section className="ts-mid-banner-section">
        <div className="ts-section-inner ts-mid-banner-grid">
          <h2 className="ts-mid-banner-title">
            How do TypeScript &amp; modern JavaScript architectures accelerate your delivery?
          </h2>
          <div className="ts-mid-banner-content">
            <p>
              Learn how modern engineering teams use static typing and clean ECMAScript architecture to
              eliminate production incidents, speed up developer onboarding, and refactor million-line
              codebases with absolute confidence.
            </p>
            <Link to="/project" className="ts-btn-link">
              <span>Read our case studies</span>
              <FaArrowRight size={12} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 4. CAROUSEL SHOWCASE SECTION ("Meet enterprise reliability at every layer") ── */}
      <section className="ts-carousel-section">
        <div className="ts-section-inner">
          <div className="ts-carousel-header">
            <div className="ts-section-heading-wrapper" style={{ marginBottom: 0 }}>
              <h2 className="ts-section-title">
                Meet enterprise reliability at every layer of the modern web stack.
              </h2>
            </div>
            <div className="ts-carousel-controls">
              <button
                type="button"
                className="ts-carousel-nav-btn"
                onClick={handlePrevSlide}
                aria-label="Previous slide"
              >
                <FaChevronLeft />
              </button>
              <button
                type="button"
                className="ts-carousel-nav-btn"
                onClick={handleNextSlide}
                aria-label="Next slide"
              >
                <FaChevronRight />
              </button>
            </div>
          </div>

          <div className="ts-carousel-slider-track">
            <div className="ts-carousel-card">
              <h3 className="ts-carousel-card-title">{slides[currentSlide].title}</h3>
              <div className="ts-carousel-image-box">
                <img
                  src={slides[currentSlide].image}
                  alt={slides[currentSlide].title}
                />
                <div className="ts-carousel-stat-pill">
                  <strong>{slides[currentSlide].statNumber}</strong>
                  <span>{slides[currentSlide].statLabel}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="ts-carousel-dots">
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`ts-carousel-dot ${idx === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. SPLIT FEATURE SECTION ── */}
      <section className="ts-split-feature-section">
        <div className="ts-section-inner ts-split-feature-grid">
          <div className="ts-hero-content">
            <span className="ts-eyebrow">Get started</span>
            <h2 className="ts-section-title" style={{ marginBottom: '18px' }}>
              Discover how to uplevel your code quality with modern TypeScript tooling.
            </h2>
            <p className="ts-hero-subtitle">
              Tap into advanced patterns like satisfies operator, conditional types, async iterators,
              and strict compiler boundaries that safeguard mission-critical application logic.
            </p>
            <Link to="/offer" className="ts-btn-link">
              <span>Get started with TypeScript &amp; JavaScript</span>
              <FaChevronRight size={12} />
            </Link>
          </div>

          <div className="ts-split-media-card">
            <img
              src="/ts_story_3.jpg"
              alt="Discover how to uplevel code quality with TypeScript"
            />
            <div className="ts-story-overlay-tag">
              <span className="ts-story-tag-dot"></span>
              <span>TypeScript 5.8 &amp; Node.js 22</span>
            </div>
            <div className="ts-story-frame-overlay">
              <div className="ts-story-bottom-action">View blueprints</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. INTERACTIVE ACCORDION FEATURE SECTION ── */}
      <section className="ts-accordion-section">
        <div className="ts-section-inner">
          <div className="ts-accordion-header">
            <span className="ts-eyebrow">Explore</span>
            <h2 className="ts-section-title">
              Explore solutions for every stage of your application lifecycle.
            </h2>
            <p className="ts-accordion-subtitle">
              Discover enterprise software architecture from compile-time contracts to edge execution
            </p>
          </div>

          <div className="ts-accordion-grid">
            {/* Left Image Card with TypeScript badge */}
            <div className="ts-accordion-visual-wrapper">
              <img
                src="/ts_hero_presenter.jpg"
                alt="Explore solutions for every stage of application lifecycle"
              />
              <div className="ts-visual-pill-overlay">
                <div className="ts-pill-meta-brand">
                  <SiTypescript style={{ color: '#3178c6', fontSize: '16px' }} />
                  <span>TypeScript &amp; JavaScript Suite</span>
                </div>
                <div className="ts-pill-meta-reactions">
                  <FaHeart style={{ color: '#ef4444' }} />
                  <span style={{ color: '#475569', fontWeight: 600 }}>100% Strict Mode</span>
                </div>
              </div>
            </div>

            {/* Right Accordion List */}
            <div className="ts-accordion-list">
              {accordionItems.map((item, idx) => {
                const isOpen = activeAccordion === idx;
                return (
                  <div
                    key={idx}
                    className={`ts-accordion-item ${isOpen ? 'open' : ''}`}
                    onClick={() => setActiveAccordion(isOpen ? -1 : idx)}
                  >
                    <button
                      type="button"
                      className="ts-accordion-trigger"
                      aria-expanded={isOpen}
                    >
                      <h3 className="ts-accordion-item-title">{item.title}</h3>
                      <FaChevronRight
                        style={{
                          transform: isOpen ? 'rotate(90deg)' : 'none',
                          transition: 'transform 0.25s ease',
                          color: isOpen ? '#3178c6' : '#94a3b8'
                        }}
                      />
                    </button>
                    <div className="ts-accordion-body">
                      <p className="ts-accordion-text">{item.content}</p>
                      <Link
                        to={item.route}
                        className="ts-card-link"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span>{item.linkText}</span>
                        <FaArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. INTERACTIVE ARCHITECTURE CODE CONTRACTS SECTION ── */}
      <section className="ts-code-section">
        <div className="ts-section-inner">
          <div className="ts-section-heading-wrapper">
            <span className="ts-eyebrow">Interactive Code Architecture</span>
            <h2 className="ts-section-title">
              Inspect compile-time contracts and runtime design patterns.
            </h2>
          </div>

          <div className="ts-code-card-wrapper">
            {/* Header with tabs */}
            <div className="ts-code-header-bar">
              <div className="ts-code-tabs">
                <button
                  type="button"
                  className={`ts-code-tab-btn ${activeCodeTab === 'unions' ? 'active' : ''}`}
                  onClick={() => setActiveCodeTab('unions')}
                >
                  Discriminated Unions
                </button>
                <button
                  type="button"
                  className={`ts-code-tab-btn ${activeCodeTab === 'zod' ? 'active' : ''}`}
                  onClick={() => setActiveCodeTab('zod')}
                >
                  Zod Schema &amp; Inference
                </button>
                <button
                  type="button"
                  className={`ts-code-tab-btn ${activeCodeTab === 'streams' ? 'active' : ''}`}
                  onClick={() => setActiveCodeTab('streams')}
                >
                  Async Streams
                </button>
              </div>

              <div className="ts-code-status-pill">
                <FaCheckCircle />
                <span>Typecheck Passed: 0 Errors</span>
              </div>
            </div>

            {/* Body Grid: Code Editor on Left, Details on Right */}
            <div className="ts-code-body-grid">
              <div className="ts-code-editor-pane">
                <pre className="ts-code-pre">
                  <code>{codeExamples[activeCodeTab].code}</code>
                </pre>
              </div>

              <div className="ts-code-info-pane">
                <h4 className="ts-code-info-title">{codeExamples[activeCodeTab].title}</h4>
                <p className="ts-code-info-desc">{codeExamples[activeCodeTab].desc}</p>
                <ul className="ts-code-feature-list">
                  {codeExamples[activeCodeTab].features.map((feat, i) => (
                    <li key={i}>
                      <FaCheckCircle />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/offer" className="ts-btn-primary" style={{ alignSelf: 'flex-start' }}>
                  Consult on Architecture
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. RESOURCES SPLIT (Gradient Card UI Mockup) ── */}
      <section className="ts-resources-hero-section">
        <div className="ts-section-inner ts-resources-grid">
          <div className="ts-resources-content">
            <span className="ts-eyebrow">Resources</span>
            <h2 className="ts-section-title" style={{ marginBottom: '18px' }}>
              Learn more about enterprise TypeScript &amp; modern JavaScript.
            </h2>
            <p className="ts-hero-subtitle">
              Explore certified software architecture blueprints, performance optimization audits,
              and professional certifications from Meta and industry leaders to scale your engineering team.
            </p>
            <Link to="/certificate" className="ts-btn-link">
              <span>Explore developer blueprints &amp; certifications</span>
              <FaChevronRight size={12} />
            </Link>
          </div>

          <div className="ts-resources-gradient-box">
            <div className="ts-ui-mockup-wrapper">
              {/* Badge */}
              <div className="ts-ui-badge-overlay">
                <SiJavascript style={{ fontSize: '14px', color: '#f7df1e' }} />
                <span>ECMAScript &amp; TypeScript 5.8+</span>
              </div>
              <div className="ts-ui-main-card">
                <div className="ts-ui-card-video-header">
                  <FaPlay style={{ fontSize: '24px', color: '#ffffff' }} />
                </div>
                <div className="ts-ui-grid-skeletons">
                  <div className="ts-ui-skeleton-item"></div>
                  <div className="ts-ui-skeleton-item"></div>
                  <div className="ts-ui-skeleton-item"></div>
                  <div className="ts-ui-skeleton-item"></div>
                  <div className="ts-ui-skeleton-item"></div>
                  <div className="ts-ui-skeleton-item"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
