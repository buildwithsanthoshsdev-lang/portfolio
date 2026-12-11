import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import WebnovasReveal from '../components/WebnovasReveal';
import CRMCluster from '../components/CRMCluster';
import AIShortsCard from '../components/AIShortsCard';
import PlansAndPricesBentoSection from '../components/PlansAndPricesBentoSection';
import AIPetalsLogo from '../components/AIPetalsLogo';
import CustomerShowcaseMasonry from '../components/CustomerShowcaseMasonry';
import WebAndAppFutureShowcase from '../components/WebAndAppFutureShowcase';
import '../styles/Home.css';

function Counter({ target, decimals = 0, suffix = '', isVisible = true }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) {
      setCount(0);
      return;
    }
    let rafId;
    const duration = 1800; // ms
    const start = performance.now();

    const easeOutQuad = (t) => t * (2 - t);

    const step = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const current = easeOutQuad(progress) * target;
      setCount(current);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, isVisible]);

  const formatted = decimals > 0 ? count.toFixed(decimals) : Math.round(count);
  return <>{formatted}{suffix}</>;
}

function HoverSocialLink({ href, color, iconClass, shadowColor }) {
  const [isHovered, setIsHovered] = useState(false);

  const style = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '35px',
    height: '35px',
    borderRadius: '50%',
    background: '#ffffff',
    color: color,
    fontSize: '1.0rem',
    textDecoration: 'none',
    boxShadow: isHovered
      ? `0 20px 40px ${shadowColor}`
      : `0 10px 30px ${shadowColor.replace('0.3', '0.1')}`,
    transition: 'all 0.4s ease',
    border: `1px solid ${shadowColor.replace('0.3', '0.1')}`,
    transform: isHovered ? 'translateY(-4px) scale(1.05)' : 'translateY(0) scale(1)'
  };

  return (
    <a
      href={href}
      style={style}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <i className={iconClass}></i>
    </a>
  );
}

const AI_PROMPT_PHRASES = [
  "⚡ How do I deploy autonomous AI models to scale enterprise ROI?",
  "⚡ Deploy autonomous AI agents to automate business workflows.",
  "⚡ Build next-gen social media apps & high-performance platforms.",
  "⚡ Engineer multi-agent AI architectures tailored for enterprise scale.",
  "⚡ Scale full-stack web platforms with custom AI models."
];

const SERVICE_PHRASES = [
  "Web Development",
  "Mobile App Development",
  "AI Solutions",
  "CRM Development",
  "E-Commerce",
  "Cloud Solutions"
];

const SERVICE_ICONS = [
  "fa-solid fa-laptop-code",
  "fa-solid fa-mobile-screen-button",
  "fa-solid fa-robot",
  "fa-solid fa-chart-pie",
  "fa-solid fa-cart-shopping",
  "fa-solid fa-cloud"
];

const ServiceTypewriter = React.memo(function ServiceTypewriter() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const currentPhrase = SERVICE_PHRASES[phraseIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(prev => prev.slice(0, -1));
      }, 40);
    } else {
      timer = setTimeout(() => {
        setTypedText(currentPhrase.slice(0, typedText.length + 1));
      }, 80);
    }

    if (!isDeleting && typedText === currentPhrase) {
      timer = setTimeout(() => setIsDeleting(true), 3000);
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setPhraseIndex(prev => (prev + 1) % SERVICE_PHRASES.length);
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, phraseIndex]);

  return (
    <span className="meta-tag dark auto-typing-nobox" style={{ display: 'inline-flex', alignItems: 'center', background: 'transparent', border: 'none', boxShadow: 'none', padding: 0 }}>
      <i className={SERVICE_ICONS[phraseIndex]} style={{ marginRight: '8px', color: '#0066cc', fontSize: '12px' }}></i>
      <span>{typedText}</span>
      <span style={{ opacity: isDeleting ? 0 : 1, transition: 'opacity 0.2s', marginLeft: '2px', color: '#0066cc', fontWeight: 800 }}>|</span>
    </span>
  );
});

const AiPromptTypewriter = React.memo(function AiPromptTypewriter() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typedText, setTypedText] = useState('⚡ ');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const currentPhrase = AI_PROMPT_PHRASES[phraseIndex];

    if (isDeleting) {
      if (typedText.length > 2) {
        timer = setTimeout(() => {
          setTypedText(prev => prev.slice(0, -1));
        }, 16);
      } else {
        setIsDeleting(false);
        setPhraseIndex(prev => (prev + 1) % AI_PROMPT_PHRASES.length);
      }
    } else {
      if (typedText.length < currentPhrase.length) {
        timer = setTimeout(() => {
          setTypedText(currentPhrase.slice(0, typedText.length + 1));
        }, 26);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 1800);
      }
    }
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, phraseIndex]);

  return (
    <span className="mobile-only-inline">
      {typedText}
      <span className="ai-typing-cursor">|</span>
    </span>
  );
});

export default function Home() {
  const [activeFilter, setActiveFilter] = useState('Full-Stack');
  const [isVisible, setIsVisible] = useState(false);
  const statsRef = useRef(null);
  const skillsTrackRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkSkillsScroll = () => {
    if (skillsTrackRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = skillsTrackRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    const track = skillsTrackRef.current;
    if (track) {
      checkSkillsScroll();
      track.addEventListener('scroll', checkSkillsScroll, { passive: true });
      window.addEventListener('resize', checkSkillsScroll, { passive: true });
      return () => {
        track.removeEventListener('scroll', checkSkillsScroll);
        window.removeEventListener('resize', checkSkillsScroll);
      };
    }
  }, []);

  const scrollSkillsLeft = () => {
    if (skillsTrackRef.current) {
      skillsTrackRef.current.scrollBy({ left: -340, behavior: 'smooth' });
    }
  };

  const scrollSkillsRight = () => {
    if (skillsTrackRef.current) {
      skillsTrackRef.current.scrollBy({ left: 340, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      });
    }, { threshold: 0.3 });

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }
    return () => observer.disconnect();
  }, []);

  const [aiSlide, setAiSlide] = useState(0);
  useEffect(() => {
    const aiInterval = setInterval(() => {
      setAiSlide(prev => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(aiInterval);
  }, []);

  const [dmSlide, setDmSlide] = useState(0);
  useEffect(() => {
    const dmInterval = setInterval(() => {
      setDmSlide(prev => (prev + 1) % 4);
    }, 5000);
    return () => clearInterval(dmInterval);
  }, []);

  const [heroCardActiveIndex, setHeroCardActiveIndex] = useState(0);
  const [isHeroClusterHovered, setIsHeroClusterHovered] = useState(false);

  useEffect(() => {
    if (isHeroClusterHovered || (typeof window !== 'undefined' && window.innerWidth <= 1024)) return;
    const interval = setInterval(() => {
      setHeroCardActiveIndex(prev => (prev + 1) % 3);
    }, 2000); // 2 second auto hover cycle for laptop/desktop screens
    return () => clearInterval(interval);
  }, [isHeroClusterHovered]);

  return (
    <main className="home-main">
      {/* 0.001s Instant Load - Eliminate 2s White Screen Delay on Home Page */}
      <style>{`
        .reveal,
        .reveal.active,
        .home-main section,
        .sol-section,
        .csm-fullpage-section,
        .ai-vision-section,
        .cs-feature-showcase-section,
        .pb-section-wrapper,
        .map-home-section,
        .skills-pill-carousel-section {
          opacity: 1 !important;
          transform: none !important;
          visibility: visible !important;
          transition: none !important;
          animation: none !important;
        }
      `}</style>
      <div className="tech-grid-overlay"></div>

      <section className="hero">
        <div className="tech-grid-overlay"></div>
        <div className="hero-title reveal">
          <div className="title-main">
            <span className="desktop-only-inline">Engineering Scalable Systems<span className="accent-emerald">.</span></span>
            <span className="mobile-only-block mobile-signature-title">
              Digital Architect<span className="stripe-blue-dot">.</span>
            </span>
          </div>
          <div className="title-meta">
            <ServiceTypewriter />
          </div>
        </div>
        <div className="hero-grid">
          <div className="reveal">
            <p className="hero-desc">
              Architecting enterprise web applications, mobile platforms, CRM infrastructure, cloud microservices, and AI products engineered for global scale.
            </p>
            <div className="hero-cta">
              <Link to="/project" className="btn-supreme">
                <span className="desktop-only-inline">Explore Work <span style={{ marginLeft: '6px', fontSize: '18px', fontWeight: '900' }}>→</span></span>
                <span className="mobile-only-inline">Explore Work <span style={{ marginLeft: '4px', fontSize: '16px' }}>→</span></span>
              </Link>
              <a href="mailto:buildwithsanthosh.s.dev@gmail.com" className="editorial-link">
                <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#0064e0" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginRight: '8px' }}>
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 16 16 12 12 8"></polyline>
                    <line x1="8" y1="12" x2="16" y2="12"></line>
                  </svg>
                  Contact Me
                </span>
              </a>
            </div>
            {/* Ultra-Clean Official Google Reviews Social Proof Card */}
            <Link to="/trust" className="hero-creators-bar reveal" title="Read Verified Client Reviews on Google">
              <div className="google-badge-icon-box">
                <svg width="22" height="22" viewBox="0 0 48 48">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.79l7.97-6.2z" />
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                </svg>
              </div>

              <div className="hero-tp-badge">
                <div className="hero-tp-top">
                  <span className="hero-tp-excellent">Google Rating</span>
                  <span className="hero-tp-score">4.9</span>
                  <div className="hero-tp-stars">
                    <span className="hero-tp-star-gold">★</span>
                    <span className="hero-tp-star-gold">★</span>
                    <span className="hero-tp-star-gold">★</span>
                    <span className="hero-tp-star-gold">★</span>
                    <span className="hero-tp-star-gold">★</span>
                  </div>
                </div>
                <div className="hero-tp-bottom">
                  <span className="hero-tp-count">148 Verified Client Reviews</span>
                  <span className="hero-tp-arrow">→</span>
                </div>
              </div>
            </Link>
          </div>
          <div className="hero-visual reveal">
            <div
              className="hero-multi-card-cluster"
              onMouseEnter={() => setIsHeroClusterHovered(true)}
              onMouseLeave={() => setIsHeroClusterHovered(false)}
            >
              {/* Center Main Card */}
              <div className={`hero-card-main ${heroCardActiveIndex === 0 ? 'is-auto-hovered' : ''}`}>
                <div className="hero-card-glare"></div>
                <video
                  src="/homehero1.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="hero-card-img"
                />
              </div>

              {/* Top Right Card (homehero4.mp4) */}
              <div className={`hero-card-top-right ${heroCardActiveIndex === 1 ? 'is-auto-hovered' : ''}`}>
                <div className="hero-card-glare"></div>
                <video
                  src="/homehero4.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="hero-card-img"
                />
              </div>

              {/* Bottom Right Card */}
              <div className={`hero-card-bottom-right ${heroCardActiveIndex === 2 ? 'is-auto-hovered' : ''}`}>
                <div className="hero-card-glare"></div>
                <video
                  src="/homeher3.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="hero-card-img"
                />
                <div className="learn-more-pill">Learn more</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="skills-pill-carousel-section reveal" ref={statsRef}>
        <div className="skills-pill-carousel-container">

          <div className="skills-pill-track" ref={skillsTrackRef}>

            {/* Pill 1: React.js Developer */}
            <div className="skill-pill-card pill-blue">
              <span className="skill-pill-title">React.js Developer</span>
              <div className="skill-pill-right">
                <div className="gfx-mini-cluster-3d" title="React 19 Architecture SLA">
                  <div className="mini-base-card">
                    <div className="mini-icons-row">
                      <i className="fa-brands fa-react" style={{ color: '#0284c7' }}></i>
                      <i className="fa-brands fa-js" style={{ color: '#eab308' }}></i>
                    </div>
                    <span className="mini-base-tag">JSX | React 19</span>
                  </div>
                  <div className="mini-tilted-badge badge-blue">
                    <div className="mini-badge-dots"><span></span><span></span><span></span></div>
                    <span className="mini-badge-sub">&lt;100ms SLA</span>
                    <span className="mini-badge-val">99.9%</span>
                    <span className="mini-badge-unit">/uptime</span>
                  </div>
                  <div className="mini-accent-pill">
                    <span>Sub-80ms</span>
                    <div className="mini-speed-ticks"><span></span><span></span></div>
                  </div>
                  <span className="mini-sparkle">✦</span>
                </div>
                <Link to="/capability/react-dev" className="pill-explore-btn">
                  Explore <i className="fa-solid fa-arrow-right"></i>
                </Link>
              </div>
            </div>

            {/* Pill 2: Single Page Apps */}
            <div className="skill-pill-card pill-yellow">
              <span className="skill-pill-title">Single Page Apps</span>
              <div className="skill-pill-right">
                <div className="gfx-mini-cluster-3d" title="Single Page App FCP">
                  <div className="mini-base-card">
                    <div className="mini-icons-row">
                      <i className="fa-solid fa-window-maximize" style={{ color: '#d97706' }}></i>
                      <i className="fa-solid fa-bolt" style={{ color: '#f59e0b' }}></i>
                    </div>
                    <span className="mini-base-tag">SPA | Routing</span>
                  </div>
                  <div className="mini-tilted-badge badge-amber">
                    <div className="mini-badge-dots"><span></span><span></span><span></span></div>
                    <span className="mini-badge-sub">&lt;0.5s FCP</span>
                    <span className="mini-badge-val">0.2s</span>
                    <span className="mini-badge-unit">/instant</span>
                  </div>
                  <div className="mini-accent-pill">
                    <span>SEO 100</span>
                    <div className="mini-speed-ticks"><span></span><span></span></div>
                  </div>
                  <span className="mini-sparkle">✦</span>
                </div>
                <Link to="/capability/spa" className="pill-explore-btn">
                  Explore <i className="fa-solid fa-arrow-right"></i>
                </Link>
              </div>
            </div>

            {/* Pill 3: RESTful API Design */}
            <div className="skill-pill-card pill-green">
              <span className="skill-pill-title">RESTful API Design</span>
              <div className="skill-pill-right">
                <div className="gfx-mini-cluster-3d" title="REST API Performance">
                  <div className="mini-base-card">
                    <div className="mini-icons-row">
                      <i className="fa-solid fa-code-pull-request" style={{ color: '#059669' }}></i>
                      <i className="fa-solid fa-server" style={{ color: '#10b981' }}></i>
                    </div>
                    <span className="mini-base-tag">REST | gRPC</span>
                  </div>
                  <div className="mini-tilted-badge badge-emerald">
                    <div className="mini-badge-dots"><span></span><span></span><span></span></div>
                    <span className="mini-badge-sub">&lt;45ms Latency</span>
                    <span className="mini-badge-val">99.9%</span>
                    <span className="mini-badge-unit">/SLA</span>
                  </div>
                  <div className="mini-accent-pill">
                    <span>Zero-Lag</span>
                    <div className="mini-speed-ticks"><span></span><span></span></div>
                  </div>
                  <span className="mini-sparkle">✦</span>
                </div>
                <Link to="/capability/rest-api" className="pill-explore-btn">
                  Explore <i className="fa-solid fa-arrow-right"></i>
                </Link>
              </div>
            </div>

            {/* Pill 4: Node.js & Express */}
            <div className="skill-pill-card pill-rose">
              <span className="skill-pill-title">Node.js & Express</span>
              <div className="skill-pill-right">
                <div className="gfx-mini-cluster-3d" title="Node.js High Concurrency">
                  <div className="mini-base-card">
                    <div className="mini-icons-row">
                      <i className="fa-brands fa-node-js" style={{ color: '#e11d48' }}></i>
                      <i className="fa-solid fa-cubes-stacked" style={{ color: '#f43f5e' }}></i>
                    </div>
                    <span className="mini-base-tag">Node | API</span>
                  </div>
                  <div className="mini-tilted-badge badge-rose">
                    <div className="mini-badge-dots"><span></span><span></span><span></span></div>
                    <span className="mini-badge-sub">Concurrency</span>
                    <span className="mini-badge-val">10k+</span>
                    <span className="mini-badge-unit">/req/s</span>
                  </div>
                  <div className="mini-accent-pill">
                    <span>Async</span>
                    <div className="mini-speed-ticks"><span></span><span></span></div>
                  </div>
                  <span className="mini-sparkle">✦</span>
                </div>
                <Link to="/capability/node-express" className="pill-explore-btn">
                  Explore <i className="fa-solid fa-arrow-right"></i>
                </Link>
              </div>
            </div>

            {/* Pill 5: Database Management */}
            <div className="skill-pill-card pill-purple">
              <span className="skill-pill-title">Database Management</span>
              <div className="skill-pill-right">
                <div className="gfx-mini-cluster-3d" title="Database ACID Sharding">
                  <div className="mini-base-card">
                    <div className="mini-icons-row">
                      <i className="fa-solid fa-database" style={{ color: '#4f46e5' }}></i>
                      <i className="fa-solid fa-shield-halved" style={{ color: '#6366f1' }}></i>
                    </div>
                    <span className="mini-base-tag">SQL | NoSQL</span>
                  </div>
                  <div className="mini-tilted-badge badge-purple">
                    <div className="mini-badge-dots"><span></span><span></span><span></span></div>
                    <span className="mini-badge-sub">Zero Loss</span>
                    <span className="mini-badge-val">100%</span>
                    <span className="mini-badge-unit">/ACID</span>
                  </div>
                  <div className="mini-accent-pill">
                    <span>Sub-10ms</span>
                    <div className="mini-speed-ticks"><span></span><span></span></div>
                  </div>
                  <span className="mini-sparkle">✦</span>
                </div>
                <Link to="/capability/db-management" className="pill-explore-btn">
                  Explore <i className="fa-solid fa-arrow-right"></i>
                </Link>
              </div>
            </div>

            {/* Pill 6: Responsive Web Design */}
            <div className="skill-pill-card pill-cyan">
              <span className="skill-pill-title">Responsive Web Design</span>
              <div className="skill-pill-right">
                <div className="gfx-mini-cluster-3d" title="Responsive Layout Matrix">
                  <div className="mini-base-card">
                    <div className="mini-icons-row">
                      <i className="fa-solid fa-mobile-screen-button" style={{ color: '#0284c7' }}></i>
                      <i className="fa-solid fa-laptop" style={{ color: '#38bdf8' }}></i>
                    </div>
                    <span className="mini-base-tag">Mobile | 4K</span>
                  </div>
                  <div className="mini-tilted-badge badge-cyan">
                    <div className="mini-badge-dots"><span></span><span></span><span></span></div>
                    <span className="mini-badge-sub">Adaptive</span>
                    <span className="mini-badge-val">60fps</span>
                    <span className="mini-badge-unit">/fluid</span>
                  </div>
                  <div className="mini-accent-pill">
                    <span>HD 4K</span>
                    <div className="mini-speed-ticks"><span></span><span></span></div>
                  </div>
                  <span className="mini-sparkle">✦</span>
                </div>
                <Link to="/capability/responsive-design" className="pill-explore-btn">
                  Explore <i className="fa-solid fa-arrow-right"></i>
                </Link>
              </div>
            </div>

            {/* Pill 7: State Management */}
            <div className="skill-pill-card pill-amber">
              <span className="skill-pill-title">State Management</span>
              <div className="skill-pill-right">
                <div className="gfx-mini-cluster-3d" title="State Management Redux Zustand">
                  <div className="mini-base-card">
                    <div className="mini-icons-row">
                      <i className="fa-solid fa-diagram-project" style={{ color: '#ea580c' }}></i>
                      <i className="fa-solid fa-arrows-rotate" style={{ color: '#f97316' }}></i>
                    </div>
                    <span className="mini-base-tag">Flux | Store</span>
                  </div>
                  <div className="mini-tilted-badge badge-orange">
                    <div className="mini-badge-dots"><span></span><span></span><span></span></div>
                    <span className="mini-badge-sub">Real-Time</span>
                    <span className="mini-badge-val">0-Bug</span>
                    <span className="mini-badge-unit">/sync</span>
                  </div>
                  <div className="mini-accent-pill">
                    <span>Atomic</span>
                    <div className="mini-speed-ticks"><span></span><span></span></div>
                  </div>
                  <span className="mini-sparkle">✦</span>
                </div>
                <Link to="/capability/state-mgmt" className="pill-explore-btn">
                  Explore <i className="fa-solid fa-arrow-right"></i>
                </Link>
              </div>
            </div>

            {/* Pill 8: Performance Tuning */}
            <div className="skill-pill-card pill-violet">
              <span className="skill-pill-title">Performance Tuning</span>
              <div className="skill-pill-right">
                <div className="gfx-mini-cluster-3d" title="Performance Tuning Web Vitals">
                  <div className="mini-base-card">
                    <div className="mini-icons-row">
                      <i className="fa-solid fa-gauge-high" style={{ color: '#9333ea' }}></i>
                      <i className="fa-solid fa-fire" style={{ color: '#a855f7' }}></i>
                    </div>
                    <span className="mini-base-tag">Core | Vitals</span>
                  </div>
                  <div className="mini-tilted-badge badge-violet">
                    <div className="mini-badge-dots"><span></span><span></span><span></span></div>
                    <span className="mini-badge-sub">Lighthouse</span>
                    <span className="mini-badge-val">100%</span>
                    <span className="mini-badge-unit">/score</span>
                  </div>
                  <div className="mini-accent-pill">
                    <span>Sub-50ms</span>
                    <div className="mini-speed-ticks"><span></span><span></span></div>
                  </div>
                  <span className="mini-sparkle">✦</span>
                </div>
                <Link to="/capability/perf-tuning" className="pill-explore-btn">
                  Explore <i className="fa-solid fa-arrow-right"></i>
                </Link>
              </div>
            </div>

            {/* Pill 9: Custom React Hooks */}
            <div className="skill-pill-card pill-mint">
              <span className="skill-pill-title">Custom React Hooks</span>
              <div className="skill-pill-right">
                <div className="gfx-mini-cluster-3d" title="Custom React Hooks Engine">
                  <div className="mini-base-card">
                    <div className="mini-icons-row">
                      <i className="fa-solid fa-cubes" style={{ color: '#0d9488' }}></i>
                      <i className="fa-solid fa-code" style={{ color: '#14b8a6' }}></i>
                    </div>
                    <span className="mini-base-tag">Logic | Hook</span>
                  </div>
                  <div className="mini-tilted-badge badge-mint">
                    <div className="mini-badge-dots"><span></span><span></span><span></span></div>
                    <span className="mini-badge-sub">Pure Logic</span>
                    <span className="mini-badge-val">Zero</span>
                    <span className="mini-badge-unit">/rerender</span>
                  </div>
                  <div className="mini-accent-pill">
                    <span>Type-Safe</span>
                    <div className="mini-speed-ticks"><span></span><span></span></div>
                  </div>
                  <span className="mini-sparkle">✦</span>
                </div>
                <Link to="/capability/custom-hooks" className="pill-explore-btn">
                  Explore <i className="fa-solid fa-arrow-right"></i>
                </Link>
              </div>
            </div>

          </div>

          {/* Navigation Controls */}
          <div className="skills-carousel-controls">
            <button
              className={`skills-nav-btn skills-nav-left ${!canScrollLeft ? 'is-hidden' : ''}`}
              onClick={scrollSkillsLeft}
              aria-label="Previous Skills"
            >
              <i className="fa-solid fa-chevron-left"></i>
            </button>
            <button
              className={`skills-nav-btn skills-nav-right ${!canScrollRight ? 'is-hidden' : ''}`}
              onClick={scrollSkillsRight}
              aria-label="Next Skills"
            >
              <i className="fa-solid fa-chevron-right"></i>
            </button>
          </div>

        </div>
      </section>

      <section className="sol-section reveal">
        <div className="sol-content">
          <div className="sol-badge-group">
            <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" className="sol-hd-logo">
              <ellipse cx="22" cy="7.5" rx="3.8" ry="5.8" fill="#d946ef" />
              <ellipse cx="32.2" cy="11.8" rx="3.8" ry="5.8" transform="rotate(45 32.2 11.8)" fill="#a855f7" />
              <ellipse cx="36.5" cy="22" rx="3.8" ry="5.8" transform="rotate(90 36.5 22)" fill="#7c3aed" />
              <ellipse cx="32.2" cy="32.2" rx="3.8" ry="5.8" transform="rotate(135 32.2 32.2)" fill="#4f46e5" />
              <ellipse cx="22" cy="36.5" rx="3.8" ry="5.8" fill="#2563eb" />
              <ellipse cx="11.8" cy="32.2" rx="3.8" ry="5.8" transform="rotate(225 11.8 32.2)" fill="#3b82f6" />
              <ellipse cx="7.5" cy="22" rx="3.8" ry="5.8" transform="rotate(270 7.5 22)" fill="#a855f7" />
              <ellipse cx="11.8" cy="11.8" rx="3.8" ry="5.8" transform="rotate(315 11.8 11.8)" fill="#ec4899" />
            </svg>
            <span>Full-Stack Platform</span>
          </div>

          <h2 className="sol-title-short">
            Bespoke <span style={{ color: '#2563eb' }}>Digital Systems</span>,<br />Built to Scale<span className="accent-emerald">.</span>
          </h2>

          <p className="sol-desc-text">
            Building secure, scalable, and high-performance digital solutions for modern businesses.
          </p>

          <Link to="/project" className="fb-style-cta-btn">
            <span className="fb-btn-icon-bg">
              <i className="fa-solid fa-layer-group"></i>
            </span>
            <span>Explore Custom Solutions</span>
            <i className="fa-solid fa-arrow-right fb-btn-arrow"></i>
          </Link>
        </div>

        <div className="sol-mobile-cluster" style={{ transform: 'scale(0.95)', transformOrigin: 'center' }}>
          <CRMCluster />
        </div>
      </section>

      {/* Customer Showcase Masonry (Websites, CRM, Mobile Apps, SaaS & eCommerce) */}
      <CustomerShowcaseMasonry />

      <section className="ai-vision-section reveal" style={{ padding: '110px 8%', borderTop: '1px solid rgba(0, 0, 0, 0.05)', overflow: 'hidden' }}>
        <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
          <style>{`
            .ai-meta-wrapper {
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: clamp(40px, 6vw, 90px);
            }
            .ai-meta-visual-col {
              position: relative;
              width: 100%;
              max-width: 500px;
              height: 460px;
              flex-shrink: 0;
            }
            .ai-meta-base-card {
              position: absolute;
              bottom: 0;
              left: 0;
              width: 340px;
              height: 360px;
              border-radius: 26px;
              overflow: hidden;
              box-shadow: 0 24px 50px rgba(0,0,0,0.1);
              border: 1px solid rgba(0,0,0,0.04);
            }
            .ai-meta-base-img {
              width: 100%;
              height: 100%;
              object-fit: cover;
              filter: contrast(1.05) brightness(1.02);
            }
            .ai-meta-mobile-video,
            .ai-meta-3d-badge,
            .ai-meta-3d-gloss {
              display: none !important;
            }
            .ai-meta-top-card {
              position: absolute;
              top: 10px;
              right: 10px;
              width: 220px;
              background: #ffffff;
              border-radius: 20px;
              padding: 14px;
              box-shadow: 0 20px 45px rgba(0,0,0,0.14);
              border: 1px solid rgba(0,0,0,0.06);
              z-index: 2;
              transition: transform 0.3s ease;
            }
            .ai-meta-top-card:hover {
              transform: translateY(-4px);
            }
            .ai-meta-top-card-header {
              display: flex;
              align-items: center;
              gap: 9px;
              margin-bottom: 12px;
            }
            .ai-meta-top-card-icon {
              width: 26px;
              height: 26px;
              border-radius: 50%;
              background: #e0f2fe;
              display: flex;
              align-items: center;
              justify-content: center;
              color: #0284c7;
              font-size: 12px;
            }
            .ai-meta-top-card-info {
              display: flex;
              flex-direction: column;
            }
            .ai-meta-top-card-title {
              font-size: 11.5px;
              font-weight: 800;
              color: #0f172a;
              line-height: 1.1;
            }
            .ai-meta-top-card-sub {
              font-size: 9.5px;
              color: #64748b;
              font-weight: 600;
            }
            .ai-meta-top-card-img {
              width: 100%;
              height: 135px;
              border-radius: 12px;
              object-fit: cover;
              margin-bottom: 10px;
            }
            .ai-meta-top-card-footer {
              display: flex;
              align-items: center;
              justify-content: space-between;
            }
            .ai-meta-shop-btn {
              background: linear-gradient(135deg, #1a73e8, #1557b0);
              border: none;
              border-radius: 12px;
              padding: 4px 11px;
              font-size: 9.5px;
              font-weight: 700;
              color: #ffffff;
              box-shadow: 0 2px 6px rgba(26, 115, 232, 0.25);
            }
            .ai-meta-prompt-pill {
              position: absolute;
              bottom: 25px;
              left: 15px;
              background: linear-gradient(135deg, #ffffff 0%, #fcfaff 45%, #f4f6ff 100%);
              border-radius: 9999px;
              padding: 12px 22px;
              display: flex;
              align-items: center;
              gap: 14px;
              box-shadow: 
                0 20px 45px -8px rgba(37, 99, 235, 0.24),
                0 6px 18px rgba(147, 51, 234, 0.12),
                inset 0 2px 4px rgba(255, 255, 255, 1),
                inset 0 -2px 6px rgba(99, 102, 241, 0.08);
              border: 1.5px solid rgba(99, 102, 241, 0.4);
              backdrop-filter: blur(16px);
              -webkit-backdrop-filter: blur(16px);
              z-index: 3;
              white-space: nowrap;
              transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
            }
            .ai-meta-prompt-pill:hover {
              transform: translateY(-4px);
              box-shadow: 
                0 26px 54px -8px rgba(37, 99, 235, 0.32),
                0 8px 24px rgba(147, 51, 234, 0.18),
                inset 0 2px 4px rgba(255, 255, 255, 1);
            }
            .ai-meta-ai-icon-wrap {
              width: 36px;
              height: 36px;
              border-radius: 50%;
              background: linear-gradient(135deg, #eff6ff 0%, #f3e8ff 100%);
              border: 1.5px solid rgba(99, 102, 241, 0.35);
              display: flex;
              align-items: center;
              justify-content: center;
              flex-shrink: 0;
              box-shadow: 0 4px 14px rgba(99, 102, 241, 0.28), inset 0 1.5px 1.5px #ffffff;
            }
            .ai-meta-ai-icon {
              width: 24px;
              height: 24px;
              flex-shrink: 0;
            }
            .ai-meta-prompt-text {
              font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
              font-size: 13.5px;
              font-weight: 700;
              color: #0f172a;
              letter-spacing: -0.015em;
            }

            /* Right Text Content */
            .ai-meta-text-col {
              flex: 1;
              display: flex;
              flex-direction: column;
              align-items: flex-start;
              text-align: left;
            }

            @media (max-width: 900px) {
              .ai-meta-wrapper {
                flex-direction: column;
                gap: 36px;
                width: 100%;
                max-width: 100%;
                padding: 0 8px;
                box-sizing: border-box;
                overflow: hidden;
              }
              .ai-meta-visual-col {
                display: flex !important;
                flex-direction: column !important;
                align-items: center !important;
                width: 100% !important;
                max-width: 100% !important;
                height: auto !important;
                margin: 0 auto 10px auto !important;
                padding: 0 !important;
                position: relative !important;
              }
              .ai-meta-base-card {
                display: none !important;
              }
              .ai-meta-base-img {
                display: none !important;
              }
              .ai-meta-mobile-video,
              .ai-meta-3d-badge,
              .ai-meta-3d-gloss {
                display: none !important;
              }
              .ai-meta-top-card {
                display: none !important;
              }
              .ai-meta-prompt-pill {
                display: flex !important;
                position: relative !important;
                bottom: auto !important;
                left: auto !important;
                right: auto !important;
                margin: 0 auto !important;
                width: 100% !important;
                max-width: 100% !important;
                box-sizing: border-box !important;
                white-space: normal !important;
                padding: 13px 20px !important;
                border-radius: 9999px !important;
                z-index: 6 !important;
                align-items: center !important;
                gap: 14px !important;
                box-shadow: 
                  0 18px 40px -8px rgba(99, 102, 241, 0.24), 
                  0 6px 18px rgba(147, 51, 234, 0.12), 
                  inset 0 2px 4px rgba(255, 255, 255, 1),
                  inset 0 -2px 6px rgba(99, 102, 241, 0.08) !important;
                border: 1.5px solid rgba(99, 102, 241, 0.4) !important;
                background: linear-gradient(135deg, #ffffff 0%, #fcfaff 45%, #f4f6ff 100%) !important;
                backdrop-filter: blur(16px) !important;
                -webkit-backdrop-filter: blur(16px) !important;
                transform: none !important;
                transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1) !important;
              }
              .ai-meta-ai-icon-wrap {
                width: 36px !important;
                height: 36px !important;
                border-radius: 50% !important;
                background: linear-gradient(135deg, #eff6ff 0%, #f3e8ff 100%) !important;
                border: 1.5px solid rgba(99, 102, 241, 0.35) !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                flex-shrink: 0 !important;
                box-shadow: 0 4px 14px rgba(99, 102, 241, 0.28), inset 0 1.5px 1.5px #ffffff !important;
              }
              .ai-meta-prompt-text {
                font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif !important;
                font-size: 13.5px !important;
                line-height: 1.45 !important;
                text-align: left !important;
                word-break: break-word !important;
                font-weight: 700 !important;
                color: #0f172a !important;
                letter-spacing: -0.015em !important;
                min-height: 38px !important;
                display: flex !important;
                align-items: center !important;
              }
              .ai-typing-cursor {
                display: inline-block;
                margin-left: 2px;
                font-weight: 700;
                color: #3b82f6;
                text-shadow: 0 0 10px rgba(59, 130, 246, 0.8), 0 0 3px rgba(59, 130, 246, 0.9);
                animation: aiBlink 0.75s infinite;
              }
              @keyframes aiBlink {
                0%, 100% { opacity: 1; }
                50% { opacity: 0; }
              }
              .ai-meta-text-col {
                width: 100% !important;
                max-width: 100% !important;
                align-items: flex-start !important;
                text-align: left !important;
                padding: 0 4px !important;
                box-sizing: border-box !important;
              }
              .hostinger-minimal-card {
                width: 100% !important;
                align-items: flex-start !important;
                text-align: left !important;
              }
              .hm-title {
                font-size: clamp(24px, 6vw, 34px) !important;
                line-height: 1.25 !important;
                text-align: left !important;
                word-break: break-word !important;
              }
              .hm-desc {
                font-family: 'DM Sans', 'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
                font-size: 17.5px !important;
                line-height: 1.72 !important;
                font-weight: 500 !important;
                letter-spacing: -0.01em !important;
                word-spacing: normal !important;
                color: #374151 !important;
                text-align: left !important;
                text-wrap: pretty !important;
                -webkit-hyphens: none !important;
                hyphens: none !important;
                max-width: 100% !important;
                margin: 0 0 24px 0 !important;
                -webkit-font-smoothing: antialiased !important;
                -moz-osx-font-smoothing: grayscale !important;
              }
              .hm-links-list {
                width: 100% !important;
                align-items: flex-start !important;
              }
              .coursera-style-btn {
                width: 100% !important;
                box-sizing: border-box !important;
                text-align: left !important;
              }
            }
          `}</style>

          <div className="ai-meta-wrapper">
            {/* Left Visual Column - Meta AI Style Overlapping Stack */}
            <div className="ai-meta-visual-col">
              {/* Base Photo Card (AI Platform Visual - ai1.png) */}
              <div className="ai-meta-base-card">
                <img
                  src="/ai1.png"
                  alt="AI Systems Development"
                  className="ai-meta-base-img"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              {/* Top Floating Card (Webnovas Neural AI Preview) */}
              <div className="ai-meta-top-card">
                <div className="ai-meta-top-card-header">
                  <div className="ai-meta-top-card-icon">
                    <i className="fa-solid fa-brain"></i>
                  </div>
                  <div className="ai-meta-top-card-info">
                    <span className="ai-meta-top-card-title">Webnovas AI</span>
                    <span className="ai-meta-top-card-sub">Active Model v4.2</span>
                  </div>
                </div>
                <video
                  src="/ai.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="ai-meta-top-card-img"
                  style={{ objectFit: 'cover' }}
                ></video>
                <div className="ai-meta-top-card-footer" style={{ justifyContent: 'flex-end' }}>
                  <span className="ai-meta-shop-btn" style={{ cursor: 'pointer' }}>Deploy Model</span>
                </div>
              </div>

              {/* Bottom Floating Prompt Pill with Colorful AI Icon & Auto Typing on Mobile */}
              <div className="ai-meta-prompt-pill">
                <div className="ai-meta-ai-icon-wrap">
                  <AIPetalsLogo size={19} className="ai-meta-ai-icon" />
                </div>
                <span className="ai-meta-prompt-text">
                  <span className="desktop-only-inline">⚡ How do I deploy autonomous AI models to scale enterprise ROI?</span>
                  <AiPromptTypewriter />
                </span>
              </div>
            </div>

            {/* Right Text Column - Hostinger Minimal Card Typography & Layout */}
            <div className="ai-meta-text-col" style={{ flex: '1', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', textAlign: 'left' }}>
              <div className="hostinger-minimal-card">
                <div className="hm-badge">
                  <AIPetalsLogo size={26} />
                  <span className="desktop-only-inline">Artificial Intelligence</span>
                  <span className="mobile-only-inline">AI</span>
                </div>

                <h2 className="hm-title">
                  Build with App &amp; AI<span className="hm-dot"></span>
                </h2>

                <p className="hm-desc hero-desc">
                  Building next-gen social media apps, high-performance web platforms, creative portfolios, and scalable full-stack architectures engineered for global growth.
                </p>

                <div className="hm-links-list" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '14px' }}>
                  <Link to="/ai-builder" className="coursera-style-btn">
                    <span className="cs-btn-title">Get AI Consultation</span>
                    <span className="cs-btn-sub">Tailored for Enterprise Scale</span>
                  </Link>

                  {/* Hostinger-Style Content-Relative AI Logos Proof Stack */}
                  <div className="hostinger-proof-stack">
                    <div className="hostinger-avatars-group">
                      {/* OpenAI Logo Circle */}
                      <div className="hostinger-avatar-circle" title="OpenAI GPT-4o" style={{ background: '#0f172a', color: '#10a37f' }}>
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M22.3 9.8a6 6 0 00-.5-4.9 6 6 0 00-6.5-2.9 6.1 6.1 0 00-10.3 2.2 6 6 0 00-4 2.9 6 6 0 00.7 7.1 6 6 0 00.5 4.9 6 6 0 006.5 2.9 6 6 0 004.6 2.4 6 6 0 005.8-4 6 6 0 004-2.9 6 6 0 00-.8-7.7zm-9 12.6a4.5 4.5 0 01-2.9-1l4.8-2.8.4-.7V11l2 1.2v5.6a4.5 4.5 0 01-4.3 4.6zm-9.7-4.1a4.5 4.5 0 01-.5-3l4.8 2.7.8 0 5.8-3.3v2.3l-4.8 2.8a4.5 4.5 0 01-6.1-1.5zm-1-10.5a4.5 4.5 0 012.3-2v5.7l.4.7 5.8 3.4-2 1.1-4.8-2.8a4.5 4.5 0 01-1.7-6.1zm16.5 4.9l-5.8-3.4 2-1.1 4.8 2.8a4.5 4.5 0 011.7 6.1 4.5 4.5 0 01-2.3 2v-5.7l-.4-.7zm1.6-3.9l-4.8-2.7-.8 0-5.8 3.4V7.9l4.8-2.8a4.5 4.5 0 016.6 4.7z" />
                        </svg>
                      </div>

                      {/* Google Gemini Logo Circle */}
                      <div className="hostinger-avatar-circle" title="Google Gemini 1.5 Pro" style={{ background: '#ffffff' }}>
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                          <path d="M12 2C12 7.52285 7.52285 12 2 12C7.52285 12 12 16.4771 12 22C12 16.4771 16.4771 12 22 12C16.4771 12 12 7.52285 12 2Z" fill="url(#gemini-sparkle-proof)" />
                          <defs>
                            <linearGradient id="gemini-sparkle-proof" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                              <stop stopColor="#1E88E5" />
                              <stop offset="0.5" stopColor="#9C27B0" />
                              <stop offset="1" stopColor="#E91E63" />
                            </linearGradient>
                          </defs>
                        </svg>
                      </div>

                      {/* Anthropic Claude Logo Circle */}
                      <div className="hostinger-avatar-circle" title="Anthropic Claude 3.5" style={{ background: '#fff7ed', color: '#ea580c' }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M17.48 4.25h-3.7l6.22 15.5h3.7L17.48 4.25zm-10.96 0L.3 19.75h3.7l1.32-3.41h6.06l1.32 3.41h3.7L10.22 4.25H6.52zm.44 9.17l1.83-4.73 1.83 4.73H6.96z" />
                        </svg>
                      </div>

                      {/* Meta AI / LLaMA Logo Circle */}
                      <div className="hostinger-avatar-circle" title="Meta LLaMA 3.3" style={{ background: '#eff6ff', color: '#0064e0' }}>
                        <i className="fa-brands fa-meta" style={{ fontSize: '19px', color: '#0064e0' }}></i>
                      </div>

                      {/* Hostinger Purple 100+ Badge */}
                      <div className="hostinger-avatar-badge" title="100+ Active AI Models">
                        100+
                      </div>
                    </div>

                    <div className="hostinger-proof-text">
                      <span className="hostinger-proof-top">100+ AI Models</span>
                      <span className="hostinger-proof-bottom">Deployed &amp; Active Worldwide</span>
                    </div>
                  </div>

                  <div className="cs-badge-line">
                    <a href="mailto:buildwithsanthosh.s.dev@gmail.com" className="cs-learn-link">Let's Build with AI</a>
                    <span className="desktop-only-inline">
                      <span className="cs-dot-sep"> • </span> Included with{' '}
                      <span className="cs-brand-plus" style={{ fontFamily: "'Outfit', 'Google Sans', 'Product Sans', sans-serif", fontSize: '15px', fontWeight: '800', letterSpacing: '-0.3px', display: 'inline-flex', alignItems: 'center' }}>
                        <span style={{ color: '#4285F4' }}>W</span><span style={{ color: '#EA4335' }}>e</span><span style={{ color: '#FBBC05' }}>b</span><span style={{ color: '#4285F4' }}>n</span><span style={{ color: '#34A853' }}>o</span><span style={{ color: '#EA4335' }}>v</span><span style={{ color: '#FBBC05' }}>a</span><span style={{ color: '#4285F4' }}>s</span>
                        <span className="cs-plus-tag" style={{ background: '#0056d2', color: '#ffffff', fontSize: '10px', fontWeight: '800', padding: '2px 5px', borderRadius: '3px', marginLeft: '4px', letterSpacing: '0.5px' }}>PRO</span>
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Futuristic Web & Mobile App Architecture Showcase (Client-Impress Format) */}
      <WebAndAppFutureShowcase />

      {/* Plans and Prices / AI Agent Bento Section (matching reference layout) */}
      <PlansAndPricesBentoSection />

      <section className="map-home-section" style={{ padding: '70px 8%', borderTop: 'none', borderBottom: 'none', textAlign: 'center' }}>
        <div className="map-home-container" style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div className="map-home-info" style={{ textAlign: 'left', maxWidth: '750px', margin: '0 0 40px 0', alignSelf: 'flex-start' }}>
            <h2 className="hm-title responsive-map-heading" style={{ maxWidth: '100%', marginBottom: '14px' }}>
              Collaborating Worldwide
            </h2>
            <p className="hm-desc responsive-map-paragraph" style={{ maxWidth: '100%', marginBottom: '0' }}>
              Partnering with visionary clients across the globe to deliver scalable, high-performance web solutions. Distance is no barrier when it comes to crafting digital excellence. Let's connect and turn your ideas into reality, wherever you are.
            </p>
          </div>

          <div className="map-home-image-wrapper" style={{ width: '100%', maxWidth: '850px', margin: '20px auto', display: 'flex', justifyContent: 'center' }}>
            <img src="/map3.png" alt="Worldwide Global Map" className="responsive-map-image" loading="lazy" decoding="async" style={{ maxWidth: '100%', maxHeight: '420px', height: 'auto', display: 'block', borderRadius: '16px', objectFit: 'contain' }} />
          </div>

          <div className="map-home-connect desktop-only-block" style={{ textAlign: 'right', marginTop: '40px', width: '100%', alignSelf: 'flex-end' }}>
            <h3 className="responsive-connect-heading" style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', color: '#94a3b8', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: '700', marginBottom: '20px' }}>Connect With Me</h3>
            <div className="responsive-social-links" style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <HoverSocialLink href="https://github.com/SSanthosh38" color="#181717" iconClass="fa-brands fa-github" shadowColor="rgba(24, 23, 23, 0.3)" />
              <HoverSocialLink href="https://www.linkedin.com/in/santhosh-merndeveloper" color="#0a66c2" iconClass="fa-brands fa-linkedin-in" shadowColor="rgba(10, 102, 194, 0.3)" />
              <HoverSocialLink href="https://instagram.com/" color="#ac2bac" iconClass="fa-brands fa-instagram" shadowColor="rgba(172, 43, 172, 0.3)" />
              <HoverSocialLink href="https://twitter.com/" color="#1da1f2" iconClass="fa-brands fa-x-twitter" shadowColor="rgba(29, 161, 242, 0.3)" />
              <HoverSocialLink href="https://www.youtube.com/@BuiltBywebnovas" color="#ff0000" iconClass="fa-brands fa-youtube" shadowColor="rgba(255, 0, 0, 0.3)" />
              <HoverSocialLink href="mailto:buildwithsanthosh.s.dev@gmail.com" color="#ea4335" iconClass="fa-solid fa-envelope" shadowColor="rgba(234, 67, 53, 0.3)" />
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
