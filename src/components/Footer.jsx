import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { openCookiePreferencesModal } from '../utils/cookieConsent';
import {
  FaCode,
  FaBrain,
  FaApple,
  FaChartLine,
  FaBullhorn,
  FaCube,
  FaBullseye,
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
  FaEnvelope,
  FaGlobe,
  FaClock,
  FaArrowRight,
  FaArrowUp,
  FaLaptopCode,
  FaCompass,
  FaPaintBrush,
  FaChevronRight,
  FaWhatsapp,
  FaShieldAlt,
  FaGift,
  FaAward,
  FaServer,
  FaCloudUploadAlt,
  FaRobot,
  FaShoppingCart,
  FaMapMarkerAlt,
  FaTags,
  FaBolt,
  FaEnvelopeOpenText,
  FaHeadset,
  FaBuilding,
  FaUserGraduate,
  FaCheck,
  FaPercent,
  FaBoxes,
  FaRoute,
  FaLinkedin,
  FaFacebookF,
  FaYoutube,
  FaRedditAlien,
  FaTiktok
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiPostgresql,
  SiDocker
} from 'react-icons/si';
import '../styles/Footer.css';

export default function Footer() {
  const [indiaTime, setIndiaTime] = useState('');
  const [openSections, setOpenSections] = useState({});

  const toggleSection = (id) => {
    setOpenSections((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  useEffect(() => {
    const updateTime = () => {
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      };
      setIndiaTime(new Intl.DateTimeFormat('en-US', options).format(new Date()));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="calendly-footer reveal" id="site-footer">
      {/* ── 1. Tech Stack Live Marquee Strip (Image 2 Ultra HD Pill Format) ── */}
      <div className="coursera-tech-marquee-container" aria-label="Technology Stack Banner">
        <div className="coursera-tech-marquee-track">
          {[...Array(3)].map((_, setIdx) => (
            <React.Fragment key={setIdx}>
              {/* Google Cloud */}
              <div className="coursera-tech-pill-badge">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>Google Cloud</span>
              </div>

              {/* IBM Enterprise */}
              <div className="coursera-tech-pill-badge">
                <svg width="24" height="16" viewBox="0 0 32 20">
                  <g fill="#0f62fe">
                    <path d="M0 0h8v2.2H0zm0 4h8v2.2H0zm0 4h8v2.2H0zm0 4h8v2.2H0zm0 4h8v2.2H0z" />
                    <path d="M12 0h8v2.2h-8zm0 4h8v2.2h-8zm0 4h8v2.2h-8zm0 4h8v2.2h-8zm0 4h8v2.2h-8z" />
                    <path d="M24 0h8v2.2h-8zm0 4h8v2.2h-8zm0 4h8v2.2h-8zm0 4h8v2.2h-8zm0 4h8v2.2h-8z" />
                  </g>
                </svg>
                <span>IBM Enterprise</span>
              </div>

              {/* Microsoft Azure */}
              <div className="coursera-tech-pill-badge">
                <svg width="20" height="20" viewBox="0 0 23 23">
                  <path fill="#f25022" d="M1 1h10v10H1z" />
                  <path fill="#00a4ef" d="M12 1h10v10H12z" />
                  <path fill="#7fba00" d="M1 12h10v10H1z" />
                  <path fill="#ffb900" d="M12 12h10v10H12z" />
                </svg>
                <span>Microsoft Azure</span>
              </div>

              {/* OpenAI AI */}
              <div className="coursera-tech-pill-badge">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#10a37f">
                  <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.259 23.364a6.051 6.051 0 0 0 5.7618-3.9888 5.9847 5.9847 0 0 0 3.9977-2.9 6.051 6.051 0 0 0-.7366-7.0966zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.5045 4.5045 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.47 4.47 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615l-4.8351 2.7912a4.4944 4.4944 0 0 1-6.1455-1.6463zm-1.0458-10.4573a4.474 4.474 0 0 1 2.3456-1.9723v5.6867a.7854.7854 0 0 0 .3927.6813l5.8333 3.3686-2.0152 1.1638a.0804.0804 0 0 1-.071 0l-4.8351-2.7912a4.4944 4.4944 0 0 1-1.6503-6.1369zm16.4807 4.8872l-5.8333-3.3686 2.0152-1.1638a.0804.0804 0 0 1 .071 0l4.8351 2.7912a4.4944 4.4944 0 0 1 1.6456 6.1369 4.474 4.474 0 0 1-2.3456 1.9723v-5.6867a.7854.7854 0 0 0-.388-.6813zm1.5976-3.8643l-.142-.0852-4.783-2.7582a.7712.7712 0 0 0-.7806 0l-5.8428 3.3685V8.0416a.0804.0804 0 0 1 .0332-.0615l4.8351-2.7912a4.4944 4.4944 0 0 1 6.6802 4.6606zm-12.8741-5.025a4.4755 4.4755 0 0 1 2.8764 1.0408l-.1419.0804-4.7783 2.7582a.7948.7948 0 0 0-.3927.6813v6.7369l-2.02-1.1686a.071.071 0 0 1-.038-.052V8.7188a4.5045 4.5045 0 0 1 4.4945-4.4944z" />
                </svg>
                <span>OpenAI AI</span>
              </div>

              {/* Anthropic Claude */}
              <div className="coursera-tech-pill-badge">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#cc785c">
                  <path d="M12 2L1 21h22L12 2zm0 4.2L18.8 19H5.2L12 6.2z" />
                </svg>
                <span>Anthropic Claude</span>
              </div>

              {/* AWS Cloud */}
              <div className="coursera-tech-pill-badge">
                <svg width="26" height="18" viewBox="0 0 24 16" fill="none">
                  <path fill="#FF9900" d="M6.6 8.8c.4-.3.9-.5 1.5-.5.8 0 1.5.3 2 .9.5.6.8 1.4.8 2.4 0 1-.3 1.8-.8 2.4-.5.6-1.2.9-2 .9-.6 0-1.1-.2-1.5-.5v.4H5.1V5.7h1.5v3.1zm-.1 3c0 .6.2 1.1.5 1.5.3.4.8.6 1.3.6.5 0 1-.2 1.3-.6.3-.4.5-.9.5-1.5 0-.6-.2-1.1-.5-1.5-.3-.4-.8-.6-1.3-.6-.5 0-1 .2-1.3.6-.3.4-.5.9-.5 1.5z" />
                  <path fill="#232F3E" d="M11.9 14.8l-1.6-9.1h1.5l1 6.5 1.1-6.5h1.3l1.1 6.5 1-6.5h1.5l-1.6 9.1h-1.4l-1.1-6.3-1.1 6.3h-1.3z" />
                  <path fill="#FF9900" d="M1.5 15.5c4.7 3.5 11.5 5.3 17.4 2.5 1-.5 2-1.1 2.8-1.8-1.2 0-2.4-.1-3.6-.3-5.2-.8-10.3-2.8-14.8-5.6" />
                </svg>
                <span>AWS Cloud</span>
              </div>

              {/* Docker Containers */}
              <div className="coursera-tech-pill-badge">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#2496ed">
                  <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.186v1.887c0 .102.083.185.185.185zm-2.954-2.258h2.119a.186.186 0 00.185-.186V6.747a.186.186 0 00-.185-.185h-2.119a.186.186 0 00-.186.185v1.887c0 .103.083.186.186.186zm0 4.516h2.119a.186.186 0 00.185-.185v-1.887a.186.186 0 00-.185-.186h-2.119a.186.186 0 00-.186.186v1.887c0 .102.083.185.186.185zm-2.956 0h2.119a.186.186 0 00.186-.185v-1.887a.186.186 0 00-.186-.186H8.073a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm0-2.258h2.119a.186.186 0 00.186-.186V9.006a.186.186 0 00-.186-.186H8.073a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm-2.955 0h2.119a.186.186 0 00.186-.186V9.006a.186.186 0 00-.186-.186H5.118a.186.186 0 00-.185.185v1.887c0 .102.083.185.185.185zm0 2.258h2.119a.186.186 0 00.186-.185v-1.887a.186.186 0 00-.186-.186H5.118a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm-2.955 0h2.119a.186.186 0 00.186-.185v-1.887a.186.186 0 00-.186-.186H2.163a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm18.398-3.088c-.378-.266-.889-.427-1.579-.427-.291 0-.585.033-.878.093a4.2 4.2 0 00-.916-1.554 4.095 4.095 0 00-1.748-1.077l-.24-.067-.14.208c-.461.684-.693 1.547-.693 2.569 0 .193.008.389.026.586l.019.213-.207.054c-.675.176-1.282.493-1.802.943l-.004.004a.186.186 0 00-.022.022l-.128.125h-8.88a.186.186 0 00-.186.186v.217C.324 13.064 0 14.887 0 17.027c0 3.844 3.738 5.753 9.426 5.753 5.372 0 9.245-2.073 10.378-5.836a4.872 4.872 0 001.76-1.705l.135-.214-.234-.097c-.365-.152-.705-.226-1.01-.226a.82.82 0 00-.236.037l-.146.045.028-.15c.089-.472.134-.949.134-1.42 0-.901-.157-1.776-.467-2.604z" />
                </svg>
                <span>Docker Containers</span>
              </div>

              {/* Next.js 15 */}
              <div className="coursera-tech-pill-badge">
                <i className="devicon-nextjs-original" style={{ color: '#0f172a', fontSize: '20px' }}></i>
                <span>Next.js 15</span>
              </div>

              {/* React 19 */}
              <div className="coursera-tech-pill-badge">
                <i className="devicon-react-original colored" style={{ color: '#61DAFB', fontSize: '20px' }}></i>
                <span>React 19</span>
              </div>

              {/* TypeScript */}
              <div className="coursera-tech-pill-badge">
                <i className="devicon-typescript-plain colored" style={{ color: '#3178C6', fontSize: '19px' }}></i>
                <span>TypeScript</span>
              </div>

              {/* Node.js & Express */}
              <div className="coursera-tech-pill-badge">
                <i className="devicon-nodejs-plain colored" style={{ color: '#339933', fontSize: '20px' }}></i>
                <span>Node.js &amp; Express</span>
              </div>

              {/* AI Agents & LangGraph */}
              <div className="coursera-tech-pill-badge">
                <FaBrain style={{ color: '#9333ea', fontSize: '18px' }} />
                <span>AI Agents &amp; LangGraph</span>
              </div>

              {/* MongoDB & PostgreSQL */}
              <div className="coursera-tech-pill-badge">
                <i className="devicon-mongodb-plain colored" style={{ color: '#47A248', fontSize: '20px' }}></i>
                <span>MongoDB &amp; PostgreSQL</span>
              </div>

              {/* GraphQL & REST */}
              <div className="coursera-tech-pill-badge">
                <i className="devicon-graphql-plain colored" style={{ color: '#E10098', fontSize: '20px' }}></i>
                <span>GraphQL &amp; REST</span>
              </div>

              {/* Tailwind CSS */}
              <div className="coursera-tech-pill-badge">
                <i className="devicon-tailwindcss-original colored" style={{ color: '#06B6D4', fontSize: '20px' }}></i>
                <span>Tailwind CSS</span>
              </div>

              {/* Figma UI/UX */}
              <div className="coursera-tech-pill-badge">
                <i className="devicon-figma-plain colored" style={{ color: '#F24E1E', fontSize: '19px' }}></i>
                <span>Figma UI/UX</span>
              </div>

              {/* Git & CI/CD */}
              <div className="coursera-tech-pill-badge">
                <i className="devicon-git-plain colored" style={{ color: '#F05032', fontSize: '19px' }}></i>
                <span>Git &amp; CI/CD</span>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="cal-footer-inner-container">
        {/* ── 2. Top Header Executive CTA Banner (Relevant to Santhosh S) ── */}
        <div className="cal-footer-top">
          <div className="cal-cta-text">
            <h2>Let's build scalable, high-performance software.</h2>
            <p>
              Full-Stack Engineering • Autonomous AI Agents • Enterprise Cloud • Modern Web Apps
            </p>
          </div>

          <div className="cal-cta-buttons">
            <Link to="/offer" className="cal-btn-solid">
              <span>Start a Project / Hire Me</span>
              <FaArrowRight className="btn-arrow" />
            </Link>
            <Link to="/project" className="cal-btn-outline">
              <span>Browse 48+ Projects</span>
            </Link>
          </div>
        </div>

        {/* ── 3. 5-Column Navigation Matrix (100% Relevant to Portfolio) ── */}
        <div className="cal-footer-grid">
          {/* Col 1: Core Engineering */}
          <div className={`cal-col ${openSections[1] ? 'open' : ''}`}>
            <div
              className="cal-col-header"
              onClick={() => toggleSection(1)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleSection(1);
                }
              }}
              aria-expanded={!!openSections[1]}
            >
              <h4>Core Engineering</h4>
              <span className="cal-col-toggle-icon" aria-hidden="true">+</span>
            </div>
            <ul className="cal-nav-list">
              <li>
                <Link to="/full-stack-web-apps" className="cal-nav-link">
                  <span className="cal-nav-text">Full-Stack Web Apps</span>
                </Link>
              </li>
              <li>
                <Link to="/react-nextjs-ui" className="cal-nav-link">
                  <span className="cal-nav-text">React 19 &amp; Next.js 15 UI</span>
                </Link>
              </li>
              <li>
                <Link to="/typescript-javascript" className="cal-nav-link">
                  <span className="cal-nav-text">TypeScript &amp; JavaScript</span>
                </Link>
              </li>
              <li>
                <Link to="/nodejs-express-apis" className="cal-nav-link">
                  <span className="cal-nav-text">Node.js &amp; Express APIs</span>
                </Link>
              </li>
              <li>
                <Link to="/mongodb-postgresql" className="cal-nav-link">
                  <span className="cal-nav-text">MongoDB &amp; PostgreSQL</span>
                </Link>
              </li>
              <li>
                <Link to="/rest-graphql-architectures" className="cal-nav-link">
                  <span className="cal-nav-text">REST &amp; GraphQL Architectures</span>
                </Link>
              </li>
              <li>
                <Link to="/microservices-auth" className="cal-nav-link">
                  <span className="cal-nav-text">Microservices &amp; Auth</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: AI & Agentic Systems */}
          <div className={`cal-col ${openSections[2] ? 'open' : ''}`}>
            <div
              className="cal-col-header"
              onClick={() => toggleSection(2)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleSection(2);
                }
              }}
              aria-expanded={!!openSections[2]}
            >
              <h4>AI &amp; Agentic Systems</h4>
              <span className="cal-col-toggle-icon" aria-hidden="true">+</span>
            </div>
            <ul className="cal-nav-list">
              <li>
                <Link to="/autonomous-ai-assistant" className="cal-nav-link">
                  <span className="cal-nav-text">Autonomous AI Assistant</span>
                </Link>
              </li>
              <li>
                <Link to="/langgraph-agent-workflows" className="cal-nav-link">
                  <span className="cal-nav-text">LangGraph Agent Workflows</span>
                </Link>
              </li>
              <li>
                <Link to="/enterprise-rag-retrieval" className="cal-nav-link">
                  <span className="cal-nav-text">Enterprise RAG Retrieval</span>
                </Link>
              </li>
              <li>
                <Link to="/openai-anthropic-claude" className="cal-nav-link">
                  <span className="cal-nav-text">OpenAI &amp; Anthropic Claude</span>
                </Link>
              </li>
              <li>
                <Link to="/whatsapp-email-automation" className="cal-nav-link">
                  <span className="cal-nav-text">WhatsApp &amp; Email Automation</span>
                </Link>
              </li>
              <li>
                <Link to="/vector-search-pinecone" className="cal-nav-link">
                  <span className="cal-nav-text">Vector Search &amp; Pinecone</span>
                </Link>
              </li>
              <li>
                <Link to="/interactive-model-sandbox" className="cal-nav-link">
                  <span className="cal-nav-text">Interactive Model Sandbox</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Solutions & Cloud Infra */}
          <div className={`cal-col ${openSections[3] ? 'open' : ''}`}>
            <div
              className="cal-col-header"
              onClick={() => toggleSection(3)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleSection(3);
                }
              }}
              aria-expanded={!!openSections[3]}
            >
              <h4>Solutions &amp; Cloud</h4>
              <span className="cal-col-toggle-icon" aria-hidden="true">+</span>
            </div>
            <ul className="cal-nav-list">
              <li>
                <Link to="/custom-web-development" className="cal-nav-link">
                  <span className="cal-nav-text">Custom Web Development</span>
                </Link>
              </li>
              <li>
                <Link to="/high-converting-ecommerce" className="cal-nav-link">
                  <span className="cal-nav-text">High-Converting E-Commerce</span>
                </Link>
              </li>
              <li>
                <Link to="/aws-vercel-netlify-cloud" className="cal-nav-link">
                  <span className="cal-nav-text">AWS, Vercel &amp; Netlify Cloud</span>
                </Link>
              </li>
              <li>
                <Link to="/docker-cicd-pipelines" className="cal-nav-link">
                  <span className="cal-nav-text">Docker &amp; CI/CD Pipelines</span>
                </Link>
              </li>
              <li>
                <Link to="/edge-cdn-custom-dns" className="cal-nav-link">
                  <span className="cal-nav-text">Edge CDN &amp; Custom DNS</span>
                </Link>
              </li>
              <li>
                <Link to="/lighthouse-speed-audits" className="cal-nav-link">
                  <span className="cal-nav-text">Lighthouse 99+ Speed Audits</span>
                </Link>
              </li>
              <li>
                <Link to="/zero-downtime-sla-migration" className="cal-nav-link">
                  <span className="cal-nav-text">Zero-Downtime SLA Migration</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Certifications & Trust */}
          <div className={`cal-col ${openSections[4] ? 'open' : ''}`}>
            <div
              className="cal-col-header"
              onClick={() => toggleSection(4)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleSection(4);
                }
              }}
              aria-expanded={!!openSections[4]}
            >
              <h4>Certifications &amp; Trust</h4>
              <span className="cal-col-toggle-icon" aria-hidden="true">+</span>
            </div>
            <ul className="cal-nav-list">
              <li>
                <Link to="/meta-certified-fullstack" className="cal-nav-link">
                  <span className="cal-nav-text">Meta Certified Full-Stack</span>
                </Link>
              </li>
              <li>
                <Link to="/google-cloud-data-engineer" className="cal-nav-link">
                  <span className="cal-nav-text">Google Cloud &amp; Data Engineer</span>
                </Link>
              </li>
              <li>
                <Link to="/ibm-enterprise-software" className="cal-nav-link">
                  <span className="cal-nav-text">IBM Enterprise Software</span>
                </Link>
              </li>
              <li>
                <Link to="/deeplearning-ai-agentic-systems" className="cal-nav-link">
                  <span className="cal-nav-text">DeepLearning.AI Agentic Systems</span>
                </Link>
              </li>
              <li>
                <Link to="/trust" className="cal-nav-link">
                  <span className="cal-nav-text">Global Client Endorsements</span>
                </Link>
              </li>
              <li>
                <Link to="/marketing" className="cal-nav-link">
                  <span className="cal-nav-text">Growth Marketing &amp; SEO</span>
                </Link>
              </li>
              <li>
                <Link to="/certificate" className="cal-nav-link">
                  <span className="cal-nav-text">Certified Specialist</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Directory & Reachout */}
          <div className={`cal-col ${openSections[5] ? 'open' : ''}`}>
            <div
              className="cal-col-header"
              onClick={() => toggleSection(5)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleSection(5);
                }
              }}
              aria-expanded={!!openSections[5]}
            >
              <h4>Directory &amp; Reachout</h4>
              <span className="cal-col-toggle-icon" aria-hidden="true">+</span>
            </div>
            <ul className="cal-nav-list">
              <li>
                <Link to="/" className="cal-nav-link">
                  <span className="cal-nav-text">Home Overview</span>
                </Link>
              </li>
              <li>
                <Link to="/about" className="cal-nav-link">
                  <span className="cal-nav-text">About &amp; Developer Story</span>
                </Link>
              </li>
              <li>
                <Link to="/project" className="cal-nav-link">
                  <span className="cal-nav-text">Featured Projects Gallery</span>
                </Link>
              </li>
              <li>
                <Link to="/solutions" className="cal-nav-link">
                  <span className="cal-nav-text">Solutions Matrix</span>
                </Link>
              </li>
              <li>
                <Link to="/trust" className="cal-nav-link">
                  <span className="cal-nav-text">Client Trust &amp; Reviews</span>
                </Link>
              </li>
              <li>
                <Link to="/hire-me-work-with-me" className="cal-nav-link">
                  <span className="cal-nav-text">Hire Me / Work With Me</span>
                </Link>
              </li>
              <li className="cal-footer-mobile-only">
                <Link to="/verify-email" className="cal-nav-link">
                  <span className="cal-nav-text">Email Verification Suite</span>
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="cal-nav-link">
                  <span className="cal-nav-text">Privacy Policy &amp; Cookies</span>
                </Link>
              </li>
              <li className="cal-footer-mobile-only">
                <a
                  href="mailto:buildwithsanthosh.s.dev@gmail.com?subject=Enterprise%20Software%20Consultation%20Inquiry"
                  className="cal-nav-link"
                >
                  <span className="cal-nav-text">Direct Email Contact</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* ── 5. Professional Bottom Area (Exact Image 1 Look Format • 100% Portfolio Content) ── */}
        <div className="hostinger-bottom-section">
          {/* Row 1: Brand Logo & 8 Social Icons */}
          <div className="hostinger-footer-row hostinger-brand-row">
            <Link
              to="/about"
              className="footer-google-avatar-wrapper"
              title="About Santhosh S"
              onClick={() => {
                window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
              }}
            >
              <div className="footer-google-avatar-ring">
                <img
                  src="/i am3.png"
                  alt="Santhosh S"
                  className="footer-google-avatar-img"
                  loading="eager"
                />
              </div>
              <span className="footer-brand-name">SANTHOSH S</span>
            </Link>

            {/* SVG Defs for High-Definition Official Brand Gradients */}
            <svg width="0" height="0" style={{ position: 'absolute', pointerEvents: 'none' }} aria-hidden="true">
              <defs>
                <linearGradient id="hostinger-instagram-gradient" x1="100%" y1="100%" x2="0%" y2="0%">
                  <stop stopColor="#fdf497" offset="0%" />
                  <stop stopColor="#f58529" offset="30%" />
                  <stop stopColor="#dd2a7b" offset="60%" />
                  <stop stopColor="#8134af" offset="85%" />
                  <stop stopColor="#515bd4" offset="100%" />
                </linearGradient>
              </defs>
            </svg>

            <div className="hostinger-social-icons">
              <a href="https://github.com/SSanthosh38" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hostinger-social-link social-github" title="GitHub">
                <FaGithub size={21} color="#181717" />
              </a>
              <a href="https://www.linkedin.com/in/santhosh-merndeveloper" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hostinger-social-link social-linkedin" title="LinkedIn">
                <FaLinkedin size={21} color="#0A66C2" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hostinger-social-link social-instagram" title="Instagram">
                <FaInstagram size={21} style={{ fill: 'url(#hostinger-instagram-gradient)' }} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="X Twitter" className="hostinger-social-link social-twitter" title="X Twitter">
                <FaXTwitter size={20} color="#000000" />
              </a>
              <a href="https://www.youtube.com/@BuiltBywebnovas" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="hostinger-social-link social-youtube" title="YouTube Channel (@BuiltBywebnovas)">
                <FaYoutube size={21} color="#FF0000" />
              </a>
              <a href="https://www.reddit.com/u/build_with_santhosh/s/gNRsDs7Ybr" target="_blank" rel="noopener noreferrer" aria-label="Reddit" className="hostinger-social-link social-reddit" title="Reddit">
                <FaRedditAlien size={21} color="#FF4500" />
              </a>
              <a href="https://wa.me/919751809288" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="hostinger-social-link social-whatsapp" title="WhatsApp Chat">
                <FaWhatsapp size={21} color="#25D366" />
              </a>
              <a href="mailto:buildwithsanthosh.s.dev@gmail.com" target="_blank" rel="noopener noreferrer" aria-label="Direct Email" className="hostinger-social-link social-email" title="Email Contact">
                <FaEnvelope size={20} color="#EA4335" />
              </a>
            </div>
          </div>

          {/* Row 2: 6 Verified Stack Cards + and more + 4 Engineering Trust Links */}
          <div className="hostinger-footer-row hostinger-cards-row">
            <div className="hostinger-payment-group">
              {/* React 19 */}
              <Link to="/react-nextjs-ui" className="hostinger-payment-card" title="React 19 & Next.js Architecture">
                <SiReact size={24} color="#087EA4" />
              </Link>
              {/* Next.js 15 */}
              <Link to="/full-stack-web-apps" className="hostinger-payment-card" title="Full-Stack Web Applications">
                <SiNextdotjs size={23} color="#000000" />
              </Link>
              {/* Node.js */}
              <Link to="/nodejs-express-apis" className="hostinger-payment-card" title="Node.js & Express API Services">
                <SiNodedotjs size={23} color="#339933" />
              </Link>
              {/* Python */}
              <Link to="/interactive-model-sandbox" className="hostinger-payment-card" title="Python & AI Model Sandbox">
                <SiPython size={23} color="#3776AB" />
              </Link>
              {/* PostgreSQL */}
              <Link to="/mongodb-postgresql" className="hostinger-payment-card" title="PostgreSQL & Distributed Databases">
                <SiPostgresql size={23} color="#336791" />
              </Link>
              {/* Docker */}
              <Link to="/docker-cicd-pipelines" className="hostinger-payment-card" title="Docker & CI/CD Cloud Infrastructure">
                <SiDocker size={25} color="#2496ED" />
              </Link>
              {/* and more */}
              <Link to="/solutions" className="hostinger-and-more" title="Explore All Engineering Capabilities">and more</Link>
            </div>

            <div className="hostinger-policy-links">
              <Link to="/offer">Architecture review</Link>
              <Link to="/privacy-policy">Privacy policy</Link>
              <button
                type="button"
                className="hostinger-policy-btn"
                onClick={openCookiePreferencesModal}
                title="Manage Cookie Preferences"
              >
                Cookie preferences
              </button>
              <Link to="/verify-email">Email verification</Link>
              <Link to="/trust">Client SLA terms</Link>
              <Link to="/certificate">Verified credentials</Link>
            </div>
          </div>

          {/* Row 3: Copyright & SLA Guarantee Disclaimer */}
          <div className="hostinger-footer-row hostinger-copyright-row">
            <div className="hostinger-copyright-text">
              &copy; {new Date().getFullYear()} Santhosh S &ndash; Full-Stack &amp; AI Systems Architect. High-performance software engineered for scale.
            </div>
            <div className="hostinger-vat-text">
              Guaranteed 99.999% SLA &amp; Zero Downtime
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
