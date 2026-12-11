import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  FaChevronLeft,
  FaChevronRight,
  FaArrowLeft,
  FaArrowRight,
  FaLayerGroup,
  FaSearch,
  FaCheckCircle,
  FaCode,
  FaApple,
  FaAndroid,
  FaShoppingCart,
  FaBrain,
  FaChartLine,
  FaCloud,
  FaBullseye,
  FaCubes,
  FaHandshake,
  FaFileAlt,
  FaPlay,
  FaBookOpen,
  FaCalendarCheck,
  FaPhoneAlt,
  FaEnvelope,
  FaPaperPlane,
  FaThumbsUp,
  FaCommentDots,
  FaSignal,
  FaWifi,
  FaBatteryFull,
  FaVolumeMute,
  FaVolumeUp
} from 'react-icons/fa';
import Footer from '../components/Footer';
import '../styles/Home.css';
import './Solutions.css';

export default function Solutions() {
  const location = useLocation();
  const navigate = useNavigate();
  const sliderRef = useRef(null);
  const featuredArticlesRef = useRef(null);
  const trendingGridRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedSolution, setSelectedSolution] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const [activeFeaturedSolId, setActiveFeaturedSolId] = useState('web-dev');
  const [activeMobileOs, setActiveMobileOs] = useState('android'); // 'android' or 'apple'
  const [isHeroVideoMuted, setIsHeroVideoMuted] = useState(true);

  // Automatic 3-Second Alternating Android & Apple Logo Rotation
  useEffect(() => {
    const osCycleTimer = setInterval(() => {
      setActiveMobileOs((prev) => (prev === 'android' ? 'apple' : 'android'));
    }, 3000);
    return () => clearInterval(osCycleTimer);
  }, []);

  const scrollTrending = (direction) => {
    if (trendingGridRef.current) {
      const scrollAmount = trendingGridRef.current.clientWidth;
      trendingGridRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleFeaturedPrev = () => {
    if (featuredArticlesRef.current) {
      featuredArticlesRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  const handleFeaturedNext = () => {
    if (featuredArticlesRef.current) {
      featuredArticlesRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  const getArticleIcon = (type) => {
    switch (type) {
      case 'Video':
        return <FaPlay style={{ fontSize: '9px' }} />;
      case 'Guide':
        return <FaBookOpen style={{ fontSize: '9px' }} />;
      case 'Case Study':
        return <FaChartLine style={{ fontSize: '9px' }} />;
      default:
        return <FaFileAlt style={{ fontSize: '9px' }} />;
    }
  };

  const renderArticleCard = (art) => (
    <div key={art.id} className="featured-article-card">
      {art.visualType === 'split' ? (
        <div className="featured-card-visual visual-xbox-split">
          <div className="featured-badge-pill">
            {getArticleIcon(art.type)}
            <span>{art.duration}</span>
          </div>
          <img src={art.imageTop} alt={art.title} className="xbox-top-img" loading="lazy" decoding="async" />
          <div className="xbox-brand-strip">
            <span className="xbox-logo-icon">{art.brandIcon}</span>
            <span className="xbox-brand-text">{art.brandText}</span>
          </div>
          <img src={art.imageBottom} alt={art.title} className="xbox-bottom-img" loading="lazy" decoding="async" />
        </div>
      ) : art.visualType === 'mockup' ? (
        <div className="featured-card-visual visual-meta-quest">
          <div className="featured-badge-pill">
            {getArticleIcon(art.type)}
            <span>{art.duration}</span>
          </div>
          <div className="meta-quest-mockup">
            <img src={art.mockupImg} alt={art.title} className="meta-quest-bg-img" loading="lazy" decoding="async" />
            <div className="meta-quest-overlay-card">
              <div className="meta-quest-icon-wrap">
                <FaLayerGroup />
              </div>
              <h5>{art.mockupTitle}</h5>
              <p>{art.mockupSub}</p>
              <button className="meta-quest-btn">Learn more</button>
            </div>
          </div>
        </div>
      ) : (
        <div className="featured-card-visual">
          <div className="featured-badge-pill">
            {getArticleIcon(art.type)}
            <span>{art.duration}</span>
          </div>
          <img src={art.coverImg} alt={art.title} className="visual-cover-img" loading="lazy" decoding="async" />
        </div>
      )}

      <div className="featured-card-info">
        <span className="featured-cat-tag">{art.category}</span>
        <h4 className="featured-card-title">{art.title}</h4>
      </div>
    </div>
  );

  const renderSolutionOriginalLogo = (solId) => {
    switch (solId) {
      case 'web-dev':
        return (
          <svg width="76" height="76" viewBox="0 0 24 24" fill="none" stroke="#00D8FF" strokeWidth="1.8" className="original-brand-svg">
            <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(90 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(150 12 12)" />
            <circle cx="12" cy="12" r="2.2" fill="#00D8FF" />
          </svg>
        );
      case 'mobile-app':
        return (
          <svg width="72" height="72" viewBox="0 0 24 24" fill="none" className="original-brand-svg">
            <path fill="#02569B" d="M14.314 0L2.3 12l3.69 3.69L21.694 0h-7.38z" />
            <path fill="#0175C2" d="M14.314 11.077L7.846 17.545l3.69 3.69 2.778-2.778 7.38-7.38h-7.38z" />
            <path fill="#29B6F6" d="M11.536 21.235l2.778 2.765h7.38l-6.468-6.455-3.69 3.69z" />
          </svg>
        );
      case 'ai-solutions':
        return (
          <svg width="72" height="72" viewBox="0 0 24 24" fill="#10A37F" className="original-brand-svg">
            <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.259 23.364a6.051 6.051 0 0 0 5.7618-3.9888 5.9847 5.9847 0 0 0 3.9977-2.9 6.051 6.051 0 0 0-.7366-7.0966zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.5045 4.5045 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.47 4.47 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615l-4.8351 2.7912a4.4944 4.4944 0 0 1-6.1455-1.6463zm-1.0458-10.4573a4.474 4.474 0 0 1 2.3456-1.9723v5.6867a.7854.7854 0 0 0 .3927.6813l5.8333 3.3686-2.0152 1.1638a.0804.0804 0 0 1-.071 0l-4.8351-2.7912a4.4944 4.4944 0 0 1-1.6503-6.1369zm16.4807 4.8872l-5.8333-3.3686 2.0152-1.1638a.0804.0804 0 0 1 .071 0l4.8351 2.7912a4.4944 4.4944 0 0 1 1.6456 6.1369 4.474 4.474 0 0 1-2.3456 1.9723v-5.6867a.7854.7854 0 0 0-.388-.6813zm1.5976-3.8643l-.142-.0852-4.783-2.7582a.7712.7712 0 0 0-.7806 0l-5.8428 3.3685V8.0416a.0804.0804 0 0 1 .0332-.0615l4.8351-2.7912a4.4944 4.4944 0 0 1 6.6802 4.6606zm-12.8741-5.025a4.4755 4.4755 0 0 1 2.8764 1.0408l-.1419.0804-4.7783 2.7582a.7948.7948 0 0 0-.3927.6813v6.7369l-2.02-1.1686a.071.071 0 0 1-.038-.052V8.7188a4.5045 4.5045 0 0 1 4.4945-4.4944z" />
          </svg>
        );
      case 'ai-automation':
        return (
          <svg width="72" height="72" viewBox="0 0 24 24" fill="none" className="original-brand-svg">
            <path fill="#FF4F00" d="M13.5 2L4 14h7v8l9.5-12h-7V2z" />
          </svg>
        );
      case 'crm-erp':
        return (
          <svg width="76" height="76" viewBox="0 0 24 24" fill="#00A1E0" className="original-brand-svg">
            <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
          </svg>
        );
      case 'e-commerce':
      case 'ecommerce':
        return (
          <svg width="72" height="72" viewBox="0 0 24 24" fill="none" className="original-brand-svg">
            <path fill="#96BF48" d="M21.5 6.2c-.2-.4-.6-.7-1.1-.7H6.2L5.4 2.3C5.2 1.5 4.5 1 3.7 1H1.5C.7 1 0 1.7 0 2.5S.7 4 1.5 4h1.4l3.1 12.3c.3.9 1 1.5 1.9 1.6l10.8-.2c.8 0 1.6-.5 1.9-1.3L22 7.3c.1-.4.1-.8-.5-1.1z" />
            <circle cx="8.5" cy="20.5" r="1.8" fill="#5E8E3E" />
            <circle cx="17.5" cy="20.5" r="1.8" fill="#5E8E3E" />
          </svg>
        );
      case 'cloud-devops':
        return (
          <svg width="76" height="76" viewBox="0 0 24 24" fill="#2496ED" className="original-brand-svg">
            <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.186v1.887c0 .102.083.185.185.185zm-2.954-2.258h2.119a.186.186 0 00.185-.186V6.747a.186.186 0 00-.185-.185h-2.119a.186.186 0 00-.186.185v1.887c0 .103.083.186.186.186zm0 4.516h2.119a.186.186 0 00.185-.185v-1.887a.186.186 0 00-.185-.186h-2.119a.186.186 0 00-.186.186v1.887c0 .102.083.185.186.185zm-2.956 0h2.119a.186.186 0 00.186-.185v-1.887a.186.186 0 00-.186-.186H8.073a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm0-2.258h2.119a.186.186 0 00.186-.186V9.006a.186.186 0 00-.186-.186H8.073a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm-2.955 0h2.119a.186.186 0 00.186-.186V9.006a.186.186 0 00-.186-.186H5.118a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm0 2.258h2.119a.186.186 0 00.186-.185v-1.887a.186.186 0 00-.186-.186H5.118a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm-2.955 0h2.119a.186.186 0 00.186-.185v-1.887a.186.186 0 00-.186-.186H2.163a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm18.398-3.088c-.378-.266-.889-.427-1.579-.427-.291 0-.585.033-.878.093a4.2 4.2 0 00-.916-1.554 4.095 4.095 0 00-1.748-1.077l-.24-.067-.14.208c-.461.684-.693 1.547-.693 2.569 0 .193.008.389.026.586l.019.213-.207.054c-.675.176-1.282.493-1.802.943l-.004.004a.186.186 0 00-.022.022l-.128.125h-8.88a.186.186 0 00-.186.186v.217C.324 13.064 0 14.887 0 17.027c0 3.844 3.738 5.753 9.426 5.753 5.372 0 9.245-2.073 10.378-5.836a4.872 4.872 0 001.76-1.705l.135-.214-.234-.097c-.365-.152-.705-.226-1.01-.226a.82.82 0 00-.236.037l-.146.045.028-.15c.089-.472.134-.949.134-1.42 0-.901-.157-1.776-.467-2.604z" />
          </svg>
        );
      case 'creative-media':
        return (
          <svg width="56" height="80" viewBox="0 0 38 57" fill="none" className="original-brand-svg">
            <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38H19V28.5Z" fill="#1ABCFE" />
            <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83" />
            <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262" />
            <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E" />
            <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF" />
          </svg>
        );
      case 'digital-marketing':
        return (
          <svg width="72" height="72" viewBox="0 0 24 24" className="original-brand-svg">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
          </svg>
        );
      default:
        return (
          <svg width="72" height="72" viewBox="0 0 24 24" fill="#0056d2" className="original-brand-svg">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        );
    }
  };

  const renderTechGridCard = (solId) => {
    const getGridData = (id) => {
      switch (id) {
        case 'web-dev':
          return {
            tag: 'Cloud | Architecture',
            tagColor: '#0056d2',
            logos: [
              <svg key="react" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#00D8FF" strokeWidth="1.8"><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(90 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(150 12 12)" /><circle cx="12" cy="12" r="2.2" fill="#00D8FF" /></svg>,
              <svg key="next" width="32" height="32" viewBox="0 0 180 180" fill="none"><circle cx="90" cy="90" r="90" fill="#000000" /><path d="M149.5 157.4L69.1 54H54v72h12.6V69.9l70.8 90.9c4.2-1 8.3-2.3 12.1-3.4z" fill="#ffffff" /><path d="M115.6 54h12.6v46.3l-12.6-16.2V54z" fill="#ffffff" /></svg>,
              <svg key="ts" width="32" height="32" viewBox="0 0 24 24"><rect width="24" height="24" rx="4" fill="#3178C6" /><path d="M7 16.5c0 1.4.9 2 2.2 2 1.4 0 2.2-.8 2.2-2.1v-5.4h-1.6v5.3c0 .5-.3.8-.8.8s-.6-.3-.6-.8v-2h-1.4v2.2zm7.6-.1c.3.8 1 1.3 1.9 1.3.8 0 1.3-.4 1.3-1 0-.7-.5-1-1.5-1.4-1.4-.5-2.2-1.1-2.2-2.3 0-1.3 1.1-2.2 2.6-2.2 1.2 0 2.1.5 2.5 1.5l-1.3.8c-.2-.5-.6-.8-1.2-.8-.6 0-1 .3-1 .8 0 .5.4.8 1.4 1.2 1.5.6 2.3 1.2 2.3 2.5 0 1.4-1.1 2.4-2.8 2.4-1.6 0-2.6-.8-3-1.8l1.3-.7z" fill="#ffffff" /></svg>,
              <svg key="mongo" width="32" height="32" viewBox="0 0 24 24" fill="#13AA52"><path d="M12 1c-.3 0-.6.1-.8.4C9.5 3.6 7 7.7 7 12c0 3.7 2.2 7 5 9.8.2.2.5.2.7 0 2.8-2.8 5-6.1 5-9.8 0-4.3-2.5-8.4-4.2-10.6-.2-.3-.5-.4-.7-.4zm0 2.8c1.3 1.9 3.2 5.2 3.2 8.2 0 2.8-1.6 5.4-3.2 7.6-1.6-2.2-3.2-4.8-3.2-7.6 0-3 1.9-6.3 3.2-8.2z" /></svg>
            ]
          };
        case 'mobile-app':
          return {
            tag: 'iOS | Android Native',
            tagColor: '#9333ea',
            logos: [
              <svg key="flutter" width="32" height="32" viewBox="0 0 24 24" fill="none"><path fill="#02569B" d="M14.3 0L2.3 12l3.7 3.7L21.7 0h-7.4z" /><path fill="#0175C2" d="M14.3 11.1L7.8 17.5l3.7 3.7 2.8-2.8 7.4-7.3h-7.4z" /><path fill="#29B6F6" d="M11.5 21.2l2.8 2.8h7.4l-6.5-6.5-3.7 3.7z" /></svg>,
              <svg key="apple" width="30" height="30" viewBox="0 0 24 24" fill="#0f172a"><path d="M18.7 19.5c-.8 1.2-1.7 2.4-3 2.5-1.3 0-1.8-.8-3.3-.8-1.5 0-2 .8-3.3.8-1.3 0-2.3-1.3-3.1-2.5C4.3 17 3 12.5 4.7 9.4c.9-1.5 2.4-2.5 4.1-2.5 1.3 0 2.5.9 3.3.9.8 0 2.3-1.1 3.8-.9.6 0 2.5.3 3.6 2-.1.1-2.2 1.3-2.1 3.8 0 3 2.6 4 2.7 4-.1.1-.4 1.4-1.4 2.8M16 6.3c.7-.8 1.1-2 1-3.1-1 0-2.1.6-2.8 1.4-.6.7-1.2 1.9-1 3 1.1.1 2.2-.5 2.8-1.3z" /></svg>,
              <svg key="android" width="32" height="32" viewBox="0 0 24 24" fill="#3DDC84"><path d="M17.5 15.3c-.6 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1zm-11 0c-.6 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1zm11.4-6l2-3.5a.4.4 0 10-.7-.3l-2 3.5c-1.4-.7-3-1-4.8-1s-3.4.3-4.8 1l-2-3.5a.4.4 0 10-.7.3l2 3.5C4.4 11 2.3 14.2 2 18h20c-.3-3.8-2.4-7-5.6-8.7z" /></svg>,
              <svg key="swift" width="30" height="30" viewBox="0 0 24 24" fill="#F05138"><path d="M21.9 14.5c-.3 1.2-1 2.4-2 3.4-1.4 1.4-3.2 2.3-5.2 2.6 3.1-1.3 5.4-3.9 6-7.1.6-3-1-5.9-3.7-7.4 1.5 1.6 2.3 3.7 2.1 5.9-.2 1.8-1.1 3.4-2.5 4.5-1.9 1.5-4.4 2-6.8 1.5-3.3-.7-5.9-3.2-6.8-6.4 2.5 2.2 5.9 3.2 9.2 2.5 2.3-.5 4.3-1.8 5.6-3.7 1.2-1.7 1.6-3.8 1.1-5.8-.1-.5-.4-1-.7-1.4 2.1 1.9 3.5 4.6 3.7 7.5z" /></svg>
            ]
          };
        case 'ai-solutions':
          return {
            tag: 'LLMs | Neural Studio',
            tagColor: '#6366f1',
            logos: [
              <svg key="openai" width="32" height="32" viewBox="0 0 24 24" fill="#10A37F"><path d="M22.3 9.8a6 6 0 00-.5-4.9 6 6 0 00-6.5-2.9 6.1 6.1 0 00-10.3 2.2 6 6 0 00-4 2.9 6 6 0 00.7 7.1 6 6 0 00.5 4.9 6 6 0 006.5 2.9 6 6 0 004.6 2.4 6 6 0 005.8-4 6 6 0 004-2.9 6 6 0 00-.8-7.7zm-9 12.6a4.5 4.5 0 01-2.9-1l4.8-2.8.4-.7V11l2 1.2v5.6a4.5 4.5 0 01-4.3 4.6zm-9.7-4.1a4.5 4.5 0 01-.5-3l4.8 2.7.8 0 5.8-3.3v2.3l-4.8 2.8a4.5 4.5 0 01-6.1-1.5zm-1-10.5a4.5 4.5 0 012.3-2v5.7l.4.7 5.8 3.4-2 1.1-4.8-2.8a4.5 4.5 0 01-1.7-6.1zm16.5 4.9l-5.8-3.4 2-1.1 4.8 2.8a4.5 4.5 0 011.7 6.1 4.5 4.5 0 01-2.3 2v-5.7l-.4-.7zm1.6-3.9l-4.8-2.7-.8 0-5.8 3.4V7.9l4.8-2.8a4.5 4.5 0 016.6 4.7z" /></svg>,
              <svg key="python" width="32" height="32" viewBox="0 0 24 24"><path fill="#3776AB" d="M11.9 1c-3.1 0-5.1 1.3-5.1 3.9v2.9h5.2v.7H4.3c-2.6 0-4.3 1.7-4.3 4.3 0 2.6 1.8 4.3 4.3 4.3h1.8v-2.3c0-2.2 1.9-4.1 4.1-4.1h5.2c1.7 0 3-1.3 3-3V4.9C18.4 2.3 16.2 1 11.9 1zm-1.8 2c.6 0 1 .4 1 1s-.4 1-1 1-1-.4-1-1 .4-1 1-1z" /><path fill="#FFD43B" d="M12.1 23c3.1 0 5.1-1.3 5.1-3.9v-2.9h-5.2v-.7h7.7c2.6 0 4.3-1.7 4.3-4.3 0-2.6-1.8-4.3-4.3-4.3h-1.8v2.3c0 2.2-1.9 4.1-4.1 4.1H8.6c-1.7 0-3 1.3-3 3v2.8c0 2.6 2.2 3.9 6.5 3.9zm1.8-2c-.6 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1z" /></svg>,
              <svg key="claude" width="32" height="32" viewBox="0 0 24 24" fill="#D97706"><path d="M12 2L1 21h22L12 2zm0 4.2L18.8 19H5.2L12 6.2z" /></svg>,
              <svg key="pytorch" width="32" height="32" viewBox="0 0 24 24" fill="#EE4C2C"><path d="M12.5 2.1a1 1 0 0 0-1 0L5.3 5.7a1 1 0 0 0-.5.9v7.2a1 1 0 0 0 .5.9l6.2 3.6a1 1 0 0 0 1 0l6.2-3.6a1 1 0 0 0 .5-.9V6.6a1 1 0 0 0-.5-.9L12.5 2.1zm2.3 8.3l-2.8 1.6-2.8-1.6 2.8-1.6 2.8 1.6z" /></svg>
            ]
          };
        case 'ai-automation':
          return {
            tag: 'Zero-Touch | Automation',
            tagColor: '#9333ea',
            logos: [
              <svg key="zapier" width="32" height="32" viewBox="0 0 24 24" fill="#FF4F00"><path d="M13.5 2L4 14h7v8l9.5-12h-7V2z" /></svg>,
              <svg key="python" width="32" height="32" viewBox="0 0 24 24"><path fill="#3776AB" d="M11.9 1c-3.1 0-5.1 1.3-5.1 3.9v2.9h5.2v.7H4.3c-2.6 0-4.3 1.7-4.3 4.3 0 2.6 1.8 4.3 4.3 4.3h1.8v-2.3c0-2.2 1.9-4.1 4.1-4.1h5.2c1.7 0 3-1.3 3-3V4.9C18.4 2.3 16.2 1 11.9 1z" /><path fill="#FFD43B" d="M12.1 23c3.1 0 5.1-1.3 5.1-3.9v-2.9h-5.2v-.7h7.7c2.6 0 4.3-1.7 4.3-4.3 0-2.6-1.8-4.3-4.3-4.3h-1.8v2.3c0 2.2-1.9 4.1-4.1 4.1H8.6c-1.7 0-3 1.3-3 3v2.8c0 2.6 2.2 3.9 6.5 3.9zm1.8-2c-.6 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1z" /></svg>,
              <svg key="n8n" width="32" height="32" viewBox="0 0 24 24" fill="#EA4B71"><circle cx="6" cy="12" r="4" /><circle cx="18" cy="6" r="3" /><circle cx="18" cy="18" r="3" /><path stroke="#EA4B71" strokeWidth="2.5" d="M6 12L18 6M6 12L18 18" /></svg>,
              <svg key="webhook" width="32" height="32" viewBox="0 0 24 24" fill="#6366F1"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 14.5v-2.1c2-.4 3.5-2.2 3.5-4.4 0-2.5-2-4.5-4.5-4.5S7.5 7.5 7.5 10c0 2.2 1.5 4 3.5 4.4v2.1a6.5 6.5 0 112 0z" /></svg>
            ]
          };
        case 'crm-erp':
          return {
            tag: 'Enterprise | Workflows',
            tagColor: '#ea580c',
            logos: [
              <svg key="salesforce" width="34" height="34" viewBox="0 0 24 24" fill="#00A1E0"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" /></svg>,
              <svg key="hubspot" width="32" height="32" viewBox="0 0 24 24" fill="#FF7A59"><circle cx="12" cy="12" r="5" /><circle cx="12" cy="4" r="2.5" /><circle cx="20" cy="12" r="2.5" /><path stroke="#FF7A59" strokeWidth="2.5" d="M12 4v3M17 12h3" /></svg>,
              <svg key="postgres" width="32" height="32" viewBox="0 0 24 24" fill="#336791"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" /></svg>,
              <svg key="redis" width="32" height="32" viewBox="0 0 24 24" fill="#DC382D"><path d="M21.5 8.5L12 3 2.5 8.5 12 14l9.5-5.5zM2.5 15.5L12 21l9.5-5.5-2.2-1.3L12 18.2l-7.3-4-2.2 1.3z" /></svg>
            ]
          };
        case 'e-commerce':
        case 'ecommerce':
          return {
            tag: 'Global | Multi-Currency',
            tagColor: '#16a34a',
            logos: [
              <svg key="shopify" width="32" height="32" viewBox="0 0 24 24" fill="#96BF48"><path d="M21.5 6.2c-.2-.4-.6-.7-1.1-.7H6.2L5.4 2.3C5.2 1.5 4.5 1 3.7 1H1.5C.7 1 0 1.7 0 2.5S.7 4 1.5 4h1.4l3.1 12.3c.3.9 1 1.5 1.9 1.6l10.8-.2c.8 0 1.6-.5 1.9-1.3L22 7.3c.1-.4.1-.8-.5-1.1z" /><circle cx="8.5" cy="20.5" r="1.8" fill="#5E8E3E" /><circle cx="17.5" cy="20.5" r="1.8" fill="#5E8E3E" /></svg>,
              <svg key="stripe" width="32" height="32" viewBox="0 0 24 24"><rect width="24" height="24" rx="4" fill="#635BFF" /><path d="M13.5 9.5c0-.6-.5-1-1.3-1-.9 0-1.8.3-2.5.8l-.6-1.5c.9-.6 2.1-.9 3.2-.9 2 0 3.3 1.1 3.3 2.9 0 2.6-3.6 2.4-3.6 3.7 0 .8.7 1.1 1.6 1.1 1 0 2.1-.4 2.8-1l.6 1.5c-1 .7-2.3 1.1-3.6 1.1-2.2 0-3.5-1.2-3.5-3 0-2.8 3.6-2.5 3.6-3.7z" fill="#ffffff" /></svg>,
              <svg key="woo" width="32" height="32" viewBox="0 0 24 24" fill="#96588A"><rect width="24" height="24" rx="4" fill="#96588A" /><path d="M6 10l2 5 2-5h2l-3 7H7L4 10h2zm8 0l2 5 2-5h2l-3 7h-2l-3-7h2z" fill="#ffffff" /></svg>,
              <svg key="next" width="32" height="32" viewBox="0 0 180 180" fill="none"><circle cx="90" cy="90" r="90" fill="#000000" /><path d="M149.5 157.4L69.1 54H54v72h12.6V69.9l70.8 90.9c4.2-1 8.3-2.3 12.1-3.4z" fill="#ffffff" /><path d="M115.6 54h12.6v46.3l-12.6-16.2V54z" fill="#ffffff" /></svg>
            ]
          };
        case 'cloud-devops':
          return {
            tag: 'Multi-Cloud | DevOps',
            tagColor: '#0056d2',
            logos: [
              <svg key="aws" width="34" height="28" viewBox="0 0 24 16" fill="none"><path fill="#FF9900" d="M6.6 8.8c.4-.3.9-.5 1.5-.5.8 0 1.5.3 2 .9.5.6.8 1.4.8 2.4 0 1-.3 1.8-.8 2.4-.5.6-1.2.9-2 .9-.6 0-1.1-.2-1.5-.5v.4H5.1V5.7h1.5v3.1z" /><path fill="#232F3E" d="M11.9 14.8l-1.6-9.1h1.5l1 6.5 1.1-6.5h1.3l1.1 6.5 1-6.5h1.5l-1.6 9.1h-1.4l-1.1-6.3-1.1 6.3h-1.3z" /><path fill="#FF9900" d="M1.5 15.5c4.7 3.5 11.5 5.3 17.4 2.5 1-.5 2-1.1 2.8-1.8-1.2 0-2.4-.1-3.6-.3-5.2-.8-10.3-2.8-14.8-5.6" /></svg>,
              <svg key="docker" width="34" height="34" viewBox="0 0 24 24" fill="#2496ED"><path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.186v1.887c0 .102.083.185.185.185zm-2.954-2.258h2.119a.186.186 0 00.185-.186V6.747a.186.186 0 00-.185-.185h-2.119a.186.186 0 00-.186.185v1.887c0 .103.083.186.186.186zm0 4.516h2.119a.186.186 0 00.185-.185v-1.887a.186.186 0 00-.185-.186h-2.119a.186.186 0 00-.186.186v1.887c0 .102.083.185.186.185z" /></svg>,
              <svg key="k8s" width="32" height="32" viewBox="0 0 24 24" fill="#326CE5"><polygon points="12,2 22,7.5 22,18.5 12,24 2,18.5 2,7.5" fill="#326CE5" /><circle cx="12" cy="13" r="4" fill="#ffffff" /></svg>,
              <svg key="azure" width="32" height="32" viewBox="0 0 24 24" fill="#0089D6"><path d="M13.05 4.24l-6.8 12.08H1.4l9.2-16.32h2.45zm2.4 4.32l-3.2 5.68h6.2l-3 5.36h7.15l-7.15-12.04v1.04z" /></svg>
            ]
          };
        case 'creative-media':
          return {
            tag: '3D WebGL | Motion',
            tagColor: '#db2777',
            logos: [
              <svg key="figma" width="24" height="34" viewBox="0 0 38 57" fill="none"><path d="M19 28.5C19 23.3 23.3 19 28.5 19s9.5 4.3 9.5 9.5-4.3 9.5-9.5 9.5H19V28.5z" fill="#1ABCFE" /><path d="M0 47.5C0 42.3 4.3 38 9.5 38H19v9.5c0 5.2-4.3 9.5-9.5 9.5S0 52.7 0 47.5z" fill="#0ACF83" /><path d="M19 0v19h9.5c5.2 0 9.5-4.3 9.5-9.5S33.7 0 28.5 0H19z" fill="#FF7262" /><path d="M0 9.5C0 14.7 4.3 19 9.5 19H19V0H9.5C4.3 0 0 4.3 0 9.5z" fill="#F24E1E" /><path d="M0 28.5C0 33.7 4.3 38 9.5 38H19V19H9.5C4.3 19 0 23.3 0 28.5z" fill="#A259FF" /></svg>,
              <svg key="blender" width="32" height="32" viewBox="0 0 24 24" fill="#E87D0D"><circle cx="12" cy="14" r="5" fill="#E87D0D" /><circle cx="12" cy="14" r="2.5" fill="#ffffff" /><path stroke="#E87D0D" strokeWidth="2" d="M12 9V3M7 11L2 7M17 11l5-4" /></svg>,
              <svg key="ps" width="32" height="32" viewBox="0 0 24 24"><rect width="24" height="24" rx="4" fill="#001E36" /><path d="M7 6h4.5c1.9 0 3.5 1.1 3.5 3.1 0 2.2-1.6 3.1-3.5 3.1H9.2v4.8H7V6zm2.2 4.4h2c.9 0 1.6-.4 1.6-1.3 0-.8-.7-1.3-1.6-1.3h-2v2.6z" fill="#31A8FF" /></svg>,
              <svg key="ai" width="32" height="32" viewBox="0 0 24 24"><rect width="24" height="24" rx="4" fill="#330000" /><path d="M7.8 17l1.1-3.2h3.2l1.1 3.2h1.6L11.5 6h-1.3L6.2 17h1.6zm2.7-7.8l1.1 3.3H9.4l1.1-3.3z" fill="#FF9A00" /></svg>
            ]
          };
        case 'digital-marketing':
          return {
            tag: 'Growth | High-ROI',
            tagColor: '#0056d2',
            logos: [
              <svg key="gads" width="32" height="32" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" /><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" /></svg>,
              <svg key="meta" width="32" height="32" viewBox="0 0 24 24" fill="#0668E1"><path d="M12 6.5c-3.6 0-6.1 2.3-7.5 4.5-1.3 2-1.5 3.7-.8 4.7.7 1 2.1 1.3 3.8 1 2-.4 3.5-1.6 4.5-3.2 1 1.6 2.5 2.8 4.5 3.2 1.7.3 3.1 0 3.8-1 .7-1 .5-2.7-.8-4.7-1.4-2.2-3.9-4.5-7.5-4.5zm0 2.2c2.7 0 4.6 1.7 5.7 3.5 1 1.5 1 2.6.7 3-.3.4-1.1.6-2.3.4-1.6-.3-2.9-1.5-3.6-3l-.5-1-.5 1c-.7 1.5-2 2.7-3.6 3-1.2.2-2 0-2.3-.4-.3-.4-.3-1.5.7-3 1.1-1.8 3-3.5 5.7-3.5z" /></svg>,
              <svg key="semrush" width="32" height="32" viewBox="0 0 24 24" fill="#FF642D"><path d="M14.5 3L4 13.5L8.5 18L19 7.5L14.5 3Z" fill="#FF642D" /><circle cx="6" cy="16" r="3.5" fill="#FF642D" /></svg>,
              <svg key="analytics" width="32" height="32" viewBox="0 0 24 24" fill="#F9AB00"><rect x="4" y="14" width="3.5" height="7" rx="1" /><rect x="10.25" y="9" width="3.5" height="12" rx="1" /><rect x="16.5" y="4" width="3.5" height="17" rx="1" /></svg>
            ]
          };
        default:
          return {
            tag: 'Cloud | Enterprise',
            tagColor: '#0056d2',
            logos: [
              <svg key="code" width="32" height="32" viewBox="0 0 24 24" fill="#0056d2"><path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" /></svg>,
              <svg key="cloud" width="32" height="32" viewBox="0 0 24 24" fill="#0284c7"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" /></svg>,
              <svg key="cpu" width="32" height="32" viewBox="0 0 24 24" fill="#6366f1"><rect x="4" y="4" width="16" height="16" rx="2" /><rect x="9" y="9" width="6" height="6" fill="#ffffff" /></svg>,
              <svg key="check" width="28" height="28" viewBox="0 0 24 24" fill="#16a34a"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" /></svg>
            ]
          };
      }
    };

    const data = getGridData(solId);
    return (
      <div className="tech-showcase-browser-card">
        <div className="tech-grid-tiles-2x2">
          {data.logos.map((logo, idx) => (
            <div key={idx} className="tech-logo-tile">
              {logo}
            </div>
          ))}
        </div>
        <div className="tech-bottom-tag" style={{ color: data.tagColor, borderColor: `${data.tagColor}35`, background: `${data.tagColor}0C` }}>
          <span>{data.tag}</span>
        </div>
      </div>
    );
  };

  const renderBrandDepthCanvas = (sol) => {
    const solId = sol?.id || 'web-dev';

    switch (solId) {
      case 'web-dev':
        return (
          <div className="brand-depth-canvas-card">
            {/* Top-Left Blurred Tailwind Icon */}
            <div className="brand-depth-float float-top-left">
              <div className="depth-icon-wrapper bokeh-blur-sm">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="#06B6D4">
                  <path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z" />
                </svg>
              </div>
            </div>

            {/* Top-Right Blurred JavaScript Icon */}
            <div className="brand-depth-float float-top-right">
              <div className="depth-icon-wrapper bokeh-blur-md">
                <svg width="56" height="56" viewBox="0 0 24 24">
                  <rect width="24" height="24" rx="4" fill="#F7DF1E" />
                  <path d="M7 16.5c0 1.4.9 2 2.2 2 1.4 0 2.2-.8 2.2-2.1v-5.4h-1.6v5.3c0 .5-.3.8-.8.8s-.6-.3-.6-.8v-2h-1.4v2.2zm7.6-.1c.3.8 1 1.3 1.9 1.3.8 0 1.3-.4 1.3-1 0-.7-.5-1-1.5-1.4-1.4-.5-2.2-1.1-2.2-2.3 0-1.3 1.1-2.2 2.6-2.2 1.2 0 2.1.5 2.5 1.5l-1.3.8c-.2-.5-.6-.8-1.2-.8-.6 0-1 .3-1 .8 0 .5.4.8 1.4 1.2 1.5.6 2.3 1.2 2.3 2.5 0 1.4-1.1 2.4-2.8 2.4-1.6 0-2.6-.8-3-1.8l1.3-.7z" fill="#000000" />
                </svg>
              </div>
            </div>

            {/* Bottom-Left Blurred HTML5 Icon */}
            <div className="brand-depth-float float-bottom-left">
              <div className="depth-icon-wrapper bokeh-blur-sm">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="#E34F26">
                  <path d="M3.7 2L5.3 20.3L12 22.2L18.7 20.3L20.3 2H3.7ZM16.9 7.4H8.4L8.7 10.3H16.6L16 16.2L12 17.3L8 16.2L7.8 13.9H9.7L9.8 14.8L12 15.4L14.2 14.8L14.4 12.2H8.9L8.3 5.5H17.1L16.9 7.4Z" />
                </svg>
              </div>
            </div>

            {/* Bottom-Right Sharp React Atom */}
            <div className="brand-depth-float float-bottom-right">
              <div className="depth-icon-wrapper">
                <svg width="84" height="84" viewBox="0 0 24 24" fill="none" stroke="#00D8FF" strokeWidth="1.8">
                  <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" />
                  <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(90 12 12)" />
                  <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(150 12 12)" />
                  <circle cx="12" cy="12" r="2.2" fill="#00D8FF" />
                </svg>
              </div>
            </div>

            {/* Central Stack */}
            <div className="brand-depth-center-stack">
              <div className="brand-depth-row brand-depth-top-row">
                <svg className="brand-nextjs-icon" width="46" height="46" viewBox="0 0 180 180" fill="none">
                  <circle cx="90" cy="90" r="90" fill="#000000" />
                  <path d="M149.508 157.438L69.1415 54H54V125.97H66.6241V69.9L137.4 160.84C141.6 159.84 145.66 158.55 149.508 157.438Z" fill="url(#next_paint0)" />
                  <path d="M115.626 54H128.25V100.35L115.626 84.15V54Z" fill="url(#next_paint1)" />
                  <defs>
                    <linearGradient id="next_paint0" x1="109" y1="116.5" x2="144.5" y2="160.5" gradientUnits="userSpaceOnUse">
                      <stop stopColor="white" />
                      <stop offset="1" stopColor="white" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="next_paint1" x1="121" y1="54" x2="120.799" y2="92.115" gradientUnits="userSpaceOnUse">
                      <stop stopColor="white" />
                      <stop offset="1" stopColor="white" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
                <span className="brand-word-title">Next.js</span>
              </div>

              <div className="brand-depth-row brand-depth-mid-row">
                <span className="brand-word-headline">React</span>
              </div>

              <div className="brand-depth-row brand-depth-bottom-row">
                <div className="brand-pill-bubble" style={{ background: '#0070f3', boxShadow: '0 6px 20px rgba(0, 112, 243, 0.38)' }}>
                  <span>TS</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'mobile-app':
        return (
          <div className="brand-depth-canvas-card">
            {/* Top-Left Blurred Apple Icon */}
            <div className="brand-depth-float float-top-left">
              <div className="depth-icon-wrapper bokeh-blur-sm">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="#1f2937">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.32c.67-.82 1.12-1.96.99-3.1-.97.04-2.14.65-2.83 1.45-.62.72-1.16 1.88-1.01 3 1.08.08 2.18-.53 2.85-1.35z" />
                </svg>
              </div>
            </div>

            {/* Top-Right Blurred Android Icon */}
            <div className="brand-depth-float float-top-right">
              <div className="depth-icon-wrapper bokeh-blur-md">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="#3DDC84">
                  <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993s-.4482.9997-.9993.9997zm-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993s-.4482.9997-.9993.9997zm11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1523-.5676.416.416 0 00-.5676.1523l-2.0223 3.5028c-1.4284-.6528-3.0457-1.016-4.7896-1.016-1.7439 0-3.3612.3632-4.7896 1.016l-2.0223-3.5028a.416.416 0 00-.5676-.1523.416.416 0 00-.1523.5676l1.9973 3.4592c-3.1558 1.7188-5.3217 4.8872-5.6083 8.6534h21.6835c-.2866-3.7662-2.4525-6.9346-5.6083-8.6534z" />
                </svg>
              </div>
            </div>

            {/* Bottom-Left Blurred Firebase Icon */}
            <div className="brand-depth-float float-bottom-left">
              <div className="depth-icon-wrapper bokeh-blur-sm">
                <svg width="56" height="56" viewBox="0 0 24 24">
                  <path fill="#FFA000" d="M3.89 15.67L6.54 2.45a.72.72 0 0 1 1.37-.12l2.67 5.15L3.89 15.67z" />
                  <path fill="#F57C00" d="M13.82 8.78L10.58 2.6a.72.72 0 0 0-1.32.06L3.89 15.67l9.93-6.89z" />
                  <path fill="#FFCA28" d="M12 21.5l8.11-4.63-2.92-12.2a.72.72 0 0 0-1.35-.15L12 21.5z" />
                </svg>
              </div>
            </div>

            {/* Bottom-Right Sharp Flutter Wing */}
            <div className="brand-depth-float float-bottom-right">
              <div className="depth-icon-wrapper">
                <svg width="84" height="84" viewBox="0 0 24 24" fill="none">
                  <path fill="#02569B" d="M14.314 0L2.3 12l3.69 3.69L21.694 0h-7.38z" />
                  <path fill="#0175C2" d="M14.314 11.077L7.846 17.545l3.69 3.69 2.778-2.778 7.38-7.38h-7.38z" />
                  <path fill="#29B6F6" d="M11.536 21.235l2.778 2.765h7.38l-6.468-6.455-3.69 3.69z" />
                </svg>
              </div>
            </div>

            {/* Central Stack */}
            <div className="brand-depth-center-stack">
              <div className="brand-depth-row brand-depth-top-row">
                <svg width="44" height="44" viewBox="0 0 24 24" fill="#007AFF">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.32c.67-.82 1.12-1.96.99-3.1-.97.04-2.14.65-2.83 1.45-.62.72-1.16 1.88-1.01 3 1.08.08 2.18-.53 2.85-1.35z" />
                </svg>
                <span className="brand-word-title">iOS</span>
              </div>

              <div className="brand-depth-row brand-depth-mid-row">
                <span className="brand-word-headline">Flutter</span>
              </div>

              <div className="brand-depth-row brand-depth-bottom-row">
                <div className="brand-pill-bubble" style={{ background: '#f05138', boxShadow: '0 6px 20px rgba(240, 81, 56, 0.38)' }}>
                  <span>swift</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'ai-solutions':
      case 'ai-automation':
        return (
          <div className="brand-depth-canvas-card">
            {/* Top-Left Blurred PyTorch Icon */}
            <div className="brand-depth-float float-top-left">
              <div className="depth-icon-wrapper bokeh-blur-sm">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="#EE4C2C">
                  <path d="M12.5 2.1a1 1 0 0 0-1 0L5.3 5.7a1 1 0 0 0-.5.9v7.2a1 1 0 0 0 .5.9l6.2 3.6a1 1 0 0 0 1 0l6.2-3.6a1 1 0 0 0 .5-.9V6.6a1 1 0 0 0-.5-.9L12.5 2.1zm2.3 8.3l-2.8 1.6-2.8-1.6 2.8-1.6 2.8 1.6z" />
                </svg>
              </div>
            </div>

            {/* Top-Right Blurred Claude Icon */}
            <div className="brand-depth-float float-top-right">
              <div className="depth-icon-wrapper bokeh-blur-md">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="#D97706">
                  <path d="M12 2L1 21h22L12 2zm0 4.2L18.8 19H5.2L12 6.2z" />
                </svg>
              </div>
            </div>

            {/* Bottom-Left Blurred Python Icon */}
            <div className="brand-depth-float float-bottom-left">
              <div className="depth-icon-wrapper bokeh-blur-sm">
                <svg width="56" height="56" viewBox="0 0 24 24">
                  <path fill="#3776AB" d="M11.9 1c-3.1 0-5.1 1.3-5.1 3.9v2.9h5.2v.7H4.3c-2.6 0-4.3 1.7-4.3 4.3 0 2.6 1.8 4.3 4.3 4.3h1.8v-2.3c0-2.2 1.9-4.1 4.1-4.1h5.2c1.7 0 3-1.3 3-3V4.9C18.4 2.3 16.2 1 11.9 1zm-1.8 2c.6 0 1 .4 1 1s-.4 1-1 1-1-.4-1-1 .4-1 1-1z" />
                  <path fill="#FFD43B" d="M12.1 23c3.1 0 5.1-1.3 5.1-3.9v-2.9h-5.2v-.7h7.7c2.6 0 4.3-1.7 4.3-4.3 0-2.6-1.8-4.3-4.3-4.3h-1.8v2.3c0 2.2-1.9 4.1-4.1 4.1H8.6c-1.7 0-3 1.3-3 3v2.8c0 2.6 2.2 3.9 6.5 3.9zm1.8-2c-.6 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1z" />
                </svg>
              </div>
            </div>

            {/* Bottom-Right Sharp OpenAI Green Flagship */}
            <div className="brand-depth-float float-bottom-right">
              <div className="depth-icon-wrapper">
                <svg width="84" height="84" viewBox="0 0 24 24" fill="#10A37F">
                  <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.259 23.364a6.051 6.051 0 0 0 5.7618-3.9888 5.9847 5.9847 0 0 0 3.9977-2.9 6.051 6.051 0 0 0-.7366-7.0966zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.5045 4.5045 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.47 4.47 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615l-4.8351 2.7912a4.4944 4.4944 0 0 1-6.1455-1.6463zm-1.0458-10.4573a4.474 4.474 0 0 1 2.3456-1.9723v5.6867a.7854.7854 0 0 0 .3927.6813l5.8333 3.3686-2.0152 1.1638a.0804.0804 0 0 1-.071 0l-4.8351-2.7912a4.4944 4.4944 0 0 1-1.6503-6.1369zm16.4807 4.8872l-5.8333-3.3686 2.0152-1.1638a.0804.0804 0 0 1 .071 0l4.8351 2.7912a4.4944 4.4944 0 0 1 1.6456 6.1369 4.474 4.474 0 0 1-2.3456 1.9723v-5.6867a.7854.7854 0 0 0-.388-.6813zm1.5976-3.8643l-.142-.0852-4.783-2.7582a.7712.7712 0 0 0-.7806 0l-5.8428 3.3685V8.0416a.0804.0804 0 0 1 .0332-.0615l4.8351-2.7912a4.4944 4.4944 0 0 1 6.6802 4.6606zm-12.8741-5.025a4.4755 4.4755 0 0 1 2.8764 1.0408l-.1419.0804-4.7783 2.7582a.7948.7948 0 0 0-.3927.6813v6.7369l-2.02-1.1686a.071.071 0 0 1-.038-.052V8.7188a4.5045 4.5045 0 0 1 4.4945-4.4944z" />
                </svg>
              </div>
            </div>

            {/* Central Stack */}
            <div className="brand-depth-center-stack">
              <div className="brand-depth-row brand-depth-top-row">
                <svg width="44" height="44" viewBox="0 0 24 24" fill="#10A37F">
                  <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.259 23.364a6.051 6.051 0 0 0 5.7618-3.9888 5.9847 5.9847 0 0 0 3.9977-2.9 6.051 6.051 0 0 0-.7366-7.0966z" />
                </svg>
                <span className="brand-word-title">OpenAI</span>
              </div>

              <div className="brand-depth-row brand-depth-mid-row">
                <span className="brand-word-headline">Claude</span>
              </div>

              <div className="brand-depth-row brand-depth-bottom-row">
                <div className="brand-pill-bubble" style={{ background: '#10a37f', boxShadow: '0 6px 20px rgba(16, 163, 127, 0.38)' }}>
                  <span>gpt-4o</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'crm-erp':
        return (
          <div className="brand-depth-canvas-card">
            {/* Top-Left Blurred Postgres Elephant */}
            <div className="brand-depth-float float-top-left">
              <div className="depth-icon-wrapper bokeh-blur-sm">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="#336791">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
              </div>
            </div>

            {/* Top-Right Blurred Redis Cube */}
            <div className="brand-depth-float float-top-right">
              <div className="depth-icon-wrapper bokeh-blur-md">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="#DC382D">
                  <path d="M21.5 8.5L12 3 2.5 8.5 12 14l9.5-5.5zM2.5 15.5L12 21l9.5-5.5-2.2-1.3L12 18.2l-7.3-4-2.2 1.3z" />
                </svg>
              </div>
            </div>

            {/* Bottom-Left Blurred Dynamics/Zoho */}
            <div className="brand-depth-float float-bottom-left">
              <div className="depth-icon-wrapper bokeh-blur-sm">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="#EA580C">
                  <path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z" />
                </svg>
              </div>
            </div>

            {/* Bottom-Right Sharp Salesforce Blue Cloud */}
            <div className="brand-depth-float float-bottom-right">
              <div className="depth-icon-wrapper">
                <svg width="84" height="84" viewBox="0 0 24 24" fill="#00A1E0">
                  <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
                </svg>
              </div>
            </div>

            {/* Central Stack */}
            <div className="brand-depth-center-stack">
              <div className="brand-depth-row brand-depth-top-row">
                <svg width="44" height="44" viewBox="0 0 24 24" fill="#00A1E0">
                  <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
                </svg>
                <span className="brand-word-title">Salesforce</span>
              </div>

              <div className="brand-depth-row brand-depth-mid-row">
                <span className="brand-word-headline">HubSpot</span>
              </div>

              <div className="brand-depth-row brand-depth-bottom-row">
                <div className="brand-pill-bubble" style={{ background: '#336791', boxShadow: '0 6px 20px rgba(51, 103, 145, 0.38)' }}>
                  <span>sql</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'cloud-devops':
        return (
          <div className="brand-depth-canvas-card">
            {/* Top-Left Blurred Cloudflare */}
            <div className="brand-depth-float float-top-left">
              <div className="depth-icon-wrapper bokeh-blur-sm">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="#F38020">
                  <path d="M18.8 11.2c-.4-2.2-2.3-3.8-4.6-3.8-1.5 0-2.9.7-3.7 1.8-.4-.2-.9-.3-1.4-.3-1.7 0-3.1 1.4-3.1 3.1 0 .2 0 .4.1.6-1.8.3-3.1 1.9-3.1 3.7 0 2.1 1.7 3.8 3.8 3.8h11.7c2.3 0 4.3-1.9 4.3-4.3 0-2.1-1.6-3.9-3.7-4.2z" />
                </svg>
              </div>
            </div>

            {/* Top-Right Blurred Azure */}
            <div className="brand-depth-float float-top-right">
              <div className="depth-icon-wrapper bokeh-blur-md">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="#0089D6">
                  <path d="M13.05 4.24l-6.8 12.08H1.4l9.2-16.32h2.45zm2.4 4.32l-3.2 5.68h6.2l-3 5.36h7.15l-7.15-12.04v1.04z" />
                </svg>
              </div>
            </div>

            {/* Bottom-Left Blurred Prometheus */}
            <div className="brand-depth-float float-bottom-left">
              <div className="depth-icon-wrapper bokeh-blur-sm">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="#E6522C">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                </svg>
              </div>
            </div>

            {/* Bottom-Right Sharp Docker Blue Whale */}
            <div className="brand-depth-float float-bottom-right">
              <div className="depth-icon-wrapper">
                <svg width="84" height="84" viewBox="0 0 24 24" fill="#2496ED">
                  <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.186v1.887c0 .102.083.185.185.185zm-2.954-2.258h2.119a.186.186 0 00.185-.186V6.747a.186.186 0 00-.185-.185h-2.119a.186.186 0 00-.186.185v1.887c0 .103.083.186.186.186zm0 4.516h2.119a.186.186 0 00.185-.185v-1.887a.186.186 0 00-.185-.186h-2.119a.186.186 0 00-.186.186v1.887c0 .102.083.185.186.185zm-2.956 0h2.119a.186.186 0 00.186-.185v-1.887a.186.186 0 00-.186-.186H8.073a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm0-2.258h2.119a.186.186 0 00.186-.186V9.006a.186.186 0 00-.186-.186H8.073a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm-2.955 0h2.119a.186.186 0 00.186-.186V9.006a.186.186 0 00-.186-.186H5.118a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm0 2.258h2.119a.186.186 0 00.186-.185v-1.887a.186.186 0 00-.186-.186H5.118a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm-2.955 0h2.119a.186.186 0 00.186-.185v-1.887a.186.186 0 00-.186-.186H2.163a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm18.398-3.088c-.378-.266-.889-.427-1.579-.427-.291 0-.585.033-.878.093a4.2 4.2 0 00-.916-1.554 4.095 4.095 0 00-1.748-1.077l-.24-.067-.14.208c-.461.684-.693 1.547-.693 2.569 0 .193.008.389.026.586l.019.213-.207.054c-.675.176-1.282.493-1.802.943l-.004.004a.186.186 0 00-.022.022l-.128.125h-8.88a.186.186 0 00-.186.186v.217C.324 13.064 0 14.887 0 17.027c0 3.844 3.738 5.753 9.426 5.753 5.372 0 9.245-2.073 10.378-5.836a4.872 4.872 0 001.76-1.705l.135-.214-.234-.097c-.365-.152-.705-.226-1.01-.226a.82.82 0 00-.236.037l-.146.045.028-.15c.089-.472.134-.949.134-1.42 0-.901-.157-1.776-.467-2.604z" />
                </svg>
              </div>
            </div>

            {/* Central Stack */}
            <div className="brand-depth-center-stack">
              <div className="brand-depth-row brand-depth-top-row">
                <svg width="44" height="34" viewBox="0 0 24 16" fill="none">
                  <path fill="#FF9900" d="M6.6 8.8c.4-.3.9-.5 1.5-.5.8 0 1.5.3 2 .9.5.6.8 1.4.8 2.4 0 1-.3 1.8-.8 2.4-.5.6-1.2.9-2 .9-.6 0-1.1-.2-1.5-.5v.4H5.1V5.7h1.5v3.1zm-.1 3c0 .6.2 1.1.5 1.5.3.4.8.6 1.3.6.5 0 1-.2 1.3-.6.3-.4.5-.9.5-1.5 0-.6-.2-1.1-.5-1.5-.3-.4-.8-.6-1.3-.6-.5 0-1 .2-1.3.6-.3.4-.5.9-.5 1.5z" />
                  <path fill="#232F3E" d="M11.9 14.8l-1.6-9.1h1.5l1 6.5 1.1-6.5h1.3l1.1 6.5 1-6.5h1.5l-1.6 9.1h-1.4l-1.1-6.3-1.1 6.3h-1.3z" />
                  <path fill="#FF9900" d="M1.5 15.5c4.7 3.5 11.5 5.3 17.4 2.5 1-.5 2-1.1 2.8-1.8-1.2 0-2.4-.1-3.6-.3-5.2-.8-10.3-2.8-14.8-5.6" />
                </svg>
                <span className="brand-word-title">aws</span>
              </div>

              <div className="brand-depth-row brand-depth-mid-row">
                <span className="brand-word-headline">Docker</span>
              </div>

              <div className="brand-depth-row brand-depth-bottom-row">
                <div className="brand-pill-bubble" style={{ background: '#2496ed', boxShadow: '0 6px 20px rgba(36, 150, 237, 0.38)' }}>
                  <span>k8s</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'digital-marketing':
        return (
          <div className="brand-depth-canvas-card">
            {/* Top-Left Blurred TikTok Ads */}
            <div className="brand-depth-float float-top-left">
              <div className="depth-icon-wrapper bokeh-blur-sm">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="#000000">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                </svg>
              </div>
            </div>

            {/* Top-Right Blurred Meta */}
            <div className="brand-depth-float float-top-right">
              <div className="depth-icon-wrapper bokeh-blur-md">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="#0081FB">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9v-4H7V9h2V7.5C9 5.57 10.57 4 12.5 4H15v3h-1.5c-.83 0-1.5.67-1.5 1.5V9h3l-.5 3h-2.5v4z" />
                </svg>
              </div>
            </div>

            {/* Bottom-Left Blurred YouTube */}
            <div className="brand-depth-float float-bottom-left">
              <a href="https://www.youtube.com/@BuiltBywebnovas" target="_blank" rel="noopener noreferrer" className="depth-icon-wrapper bokeh-blur-sm" title="BuiltBywebnovas YouTube Channel" style={{ cursor: 'pointer', display: 'inline-block' }}>
                <svg width="64" height="46" viewBox="0 0 68 48">
                  <path d="M66.52,7.74c-0.78-2.93-2.49-5.41-5.42-6.19C55.79,.13,34,0,34,0S12.21,.13,6.9,1.55 C3.97,2.33,2.27,4.81,1.48,7.74C0.06,13.05,0,24,0,24s0.06,10.95,1.48,16.26c0.78,2.93,2.49,5.41,5.42,6.19 C12.21,47.87,34,48,34,48s21.79-0.13,27.1-1.55c2.93-0.78,4.64-3.26,5.42-6.19C67.94,34.95,68,24,68,24S67.94,13.05,66.52,7.74z" fill="#f00" />
                  <polygon points="45,24 27,14 27,34" fill="#fff" />
                </svg>
              </a>
            </div>

            {/* Bottom-Right Sharp Google Flagship */}
            <div className="brand-depth-float float-bottom-right">
              <div className="depth-icon-wrapper">
                <svg width="84" height="84" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
              </div>
            </div>

            {/* Central Stack */}
            <div className="brand-depth-center-stack">
              <div className="brand-depth-row brand-depth-top-row">
                <svg width="44" height="44" viewBox="0 0 24 24" fill="none">
                  <path d="M14.5 3L4 13.5L8.5 18L19 7.5L14.5 3Z" fill="#FBBC04" />
                  <path d="M19 7.5L14.5 3L18.5 1.5C19.5 1 20.5 1.5 21 2.5L22.5 5.5C23 6.5 22.5 7.5 21.5 8L19 7.5Z" fill="#EA4335" />
                  <circle cx="6" cy="16" r="3.5" fill="#4285F4" />
                </svg>
                <span className="brand-word-title">Google Engines</span>
              </div>

              <div className="brand-depth-row brand-depth-mid-row">
                <span className="brand-word-headline">Meta Engines</span>
              </div>

              <div className="brand-depth-row brand-depth-bottom-row">
                <div className="brand-pill-bubble" style={{ background: '#ff642d', boxShadow: '0 6px 20px rgba(255, 100, 45, 0.38)' }}>
                  <span>semrush</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'creative-media':
        return (
          <div className="brand-depth-canvas-card">
            {/* Top-Left Blurred Photoshop */}
            <div className="brand-depth-float float-top-left">
              <div className="depth-icon-wrapper bokeh-blur-sm">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="#31A8FF">
                  <rect width="24" height="24" rx="4" fill="#001E36" />
                  <path d="M7 6h4.5c1.9 0 3.5 1.1 3.5 3.1 0 2.2-1.6 3.1-3.5 3.1H9.2v4.8H7V6zm2.2 4.4h2c.9 0 1.6-.4 1.6-1.3 0-.8-.7-1.3-1.6-1.3h-2v2.6z" fill="#31A8FF" />
                  <path d="M15.4 12.8c.4-.7 1.1-1.1 1.9-1.1.9 0 1.6.4 1.6 1.4v3.9h-1.4v-3.7c0-.4-.3-.6-.7-.6-.5 0-.8.3-.9.7v3.6h-1.4v-5.2h1v1z" fill="#31A8FF" />
                </svg>
              </div>
            </div>

            {/* Top-Right Blurred Illustrator */}
            <div className="brand-depth-float float-top-right">
              <div className="depth-icon-wrapper bokeh-blur-md">
                <svg width="56" height="56" viewBox="0 0 24 24">
                  <rect width="24" height="24" rx="4" fill="#330000" />
                  <path d="M7.8 17l1.1-3.2h3.2l1.1 3.2h1.6L11.5 6h-1.3L6.2 17h1.6zm2.7-7.8l1.1 3.3H9.4l1.1-3.3z" fill="#FF9A00" />
                  <path d="M16 8.5c0 .5-.4.9-.9.9s-.9-.4-.9-.9.4-.9.9-.9.9.4.9.9zm-.2 2.5v6h-1.4v-6h1.4z" fill="#FF9A00" />
                </svg>
              </div>
            </div>

            {/* Bottom-Left Blurred Behance */}
            <div className="brand-depth-float float-bottom-left">
              <div className="depth-icon-wrapper bokeh-blur-sm">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="#0057FF">
                  <path d="M22 12c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2s10 4.48 10 10zM8.5 8.5H5.5v7h3c1.9 0 3-1 3-2.3 0-.9-.5-1.6-1.4-1.9.7-.3 1.1-.9 1.1-1.6 0-1.2-1.1-2.2-2.7-2.2zm7.5 2.5c-2 0-3.3 1.4-3.3 3.5 0 2.2 1.4 3.5 3.5 3.5 1.5 0 2.6-.7 3.1-1.9h-1.6c-.3.4-.8.7-1.5.7-.9 0-1.6-.5-1.8-1.5h5.1c.1-.4.1-.7.1-1 0-2-1.3-3.3-3.6-3.3zm2.2-2.2h-4.4v1h4.4v-1z" />
                </svg>
              </div>
            </div>

            {/* Bottom-Right Sharp Figma Color Segments */}
            <div className="brand-depth-float float-bottom-right">
              <div className="depth-icon-wrapper">
                <svg width="84" height="84" viewBox="0 0 38 57" fill="none">
                  <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38H19V28.5Z" fill="#1ABCFE" />
                  <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83" />
                  <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262" />
                  <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E" />
                  <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF" />
                </svg>
              </div>
            </div>

            {/* Central Stack */}
            <div className="brand-depth-center-stack">
              <div className="brand-depth-row brand-depth-top-row">
                <svg width="34" height="46" viewBox="0 0 38 57" fill="none">
                  <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38H19V28.5Z" fill="#1ABCFE" />
                  <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83" />
                  <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262" />
                  <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E" />
                  <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF" />
                </svg>
                <span className="brand-word-title">Figma</span>
              </div>

              <div className="brand-depth-row brand-depth-mid-row">
                <span className="brand-word-headline">Blender</span>
              </div>

              <div className="brand-depth-row brand-depth-bottom-row">
                <div className="brand-pill-bubble" style={{ background: '#9999ff', boxShadow: '0 6px 20px rgba(153, 153, 255, 0.38)' }}>
                  <span>3d</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'e-commerce':
      case 'ecommerce':
      default:
        return (
          <div className="brand-depth-canvas-card">
            {/* Floating Top-Left Blurred Location/Pin Icon */}
            <div className="brand-depth-float float-top-left">
              <div className="depth-icon-wrapper bokeh-blur-sm">
                <svg width="56" height="56" viewBox="0 0 24 24">
                  <path fill="#EA4335" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  <circle cx="12" cy="9" r="2.5" fill="#FFFFFF" />
                </svg>
              </div>
            </div>

            {/* Floating Top-Right Blurred Shorts/Etsy Icon */}
            <div className="brand-depth-float float-top-right">
              <div className="depth-icon-wrapper bokeh-blur-md">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="#FF0000">
                  <path d="M17.77 10.32l-1.2-.5-1.1-.47.6-1.42c.86-2.03-.1-4.38-2.13-5.24-2.03-.86-4.38.1-5.24 2.13l-.5 1.2-1.42-.6c-2.03-.86-4.38.1-5.24 2.13-.86 2.03.1 4.38 2.13 5.24l1.2.5 1.1.47-.6 1.42c-.86 2.03.1 4.38 2.13 5.24.58.25 1.18.36 1.77.36 1.5 0 2.94-.78 3.73-2.13l.5-1.2 1.42.6c.58.25 1.18.36 1.77.36 1.5 0 2.94-.78 3.73-2.13.86-2.03-.1-4.38-2.13-5.24zM10 14.5v-5l4.5 2.5-4.5 2.5z" />
                </svg>
              </div>
            </div>

            {/* Floating Bottom-Left Blurred YouTube Icon */}
            <div className="brand-depth-float float-bottom-left">
              <a href="https://www.youtube.com/@BuiltBywebnovas" target="_blank" rel="noopener noreferrer" className="depth-icon-wrapper bokeh-blur-sm" title="BuiltBywebnovas YouTube Channel" style={{ cursor: 'pointer', display: 'inline-block' }}>
                <svg width="64" height="46" viewBox="0 0 68 48">
                  <path d="M66.52,7.74c-0.78-2.93-2.49-5.41-5.42-6.19C55.79,.13,34,0,34,0S12.21,.13,6.9,1.55 C3.97,2.33,2.27,4.81,1.48,7.74C0.06,13.05,0,24,0,24s0.06,10.95,1.48,16.26c0.78,2.93,2.49,5.41,5.42,6.19 C12.21,47.87,34,48,34,48s21.79-0.13,27.1-1.55c2.93-0.78,4.64-3.26,5.42-6.19C67.94,34.95,68,24,68,24S67.94,13.05,66.52,7.74z" fill="#f00" />
                  <polygon points="45,24 27,14 27,34" fill="#fff" />
                </svg>
              </a>
            </div>

            {/* Floating Bottom-Right Sharp Rainbow Google 'G' */}
            <div className="brand-depth-float float-bottom-right">
              <div className="depth-icon-wrapper">
                <svg width="84" height="84" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
              </div>
            </div>

            {/* Central Stack */}
            <div className="brand-depth-center-stack">
              <div className="brand-depth-row brand-shopify-row">
                <svg className="shopify-bag-icon" width="46" height="52" viewBox="0 0 109 123" fill="none">
                  <path d="M79.2 17.5c-.3-.2-.7-.2-.9 0l-12.7 7.7-6.9-15.1c-.2-.4-.6-.7-1.1-.7H46.1c-.5 0-.9.3-1.1.7L38.1 25.2l-12.7-7.7c-.3-.2-.7-.2-.9 0-.3.2-.5.5-.5.8l-8.2 82.5c-.1.7.3 1.3.9 1.6 1.7.9 33.4 16.7 44.7 16.7 11.3 0 43-15.8 44.7-16.7.6-.3 1-.9.9-1.6L98.8 18.3c0-.3-.2-.6-.5-.8z" fill="#95BF47" />
                  <path d="M68.3 25.2L79.2 17.5l-19.6 100.9c1.7-.8 4.6-2.2 7.7-3.9 11.3-6.1 28.5-17.5 28.5-17.5L104 22.8c0-.3-.2-.6-.5-.8-.3-.2-.7-.2-.9 0L79.2 17.5l-10.9 7.7z" fill="#5E8E3E" />
                  <path d="M57.6 10.1c-.5 0-.9.3-1.1.7L49.6 25.9l12 7.3 6.9-15.1c-.2-.4-.6-.7-1.1-.7h-9.8z" fill="#5E8E3E" />
                  <path d="M64.7 51.5c-4.1-.7-7.4-2.8-9.8-6.4-.3-.4-.8-.4-1.1-.1l-7.7 5.9c-.3.2-.4.6-.3.9 3.5 8.7 11.6 14.7 20.8 15.6 1.5.2 3.1.2 4.6 0 10.9-1.1 19.3-10.3 19.3-21.3 0-14.7-10.5-20.4-21.3-23.7-7.3-2.2-11.8-4.4-11.8-9.4 0-4.6 3.9-8.4 9.1-8.4 6.7 0 11.4 3.7 14.1 9.4.2.4.6.6 1 .5l9.2-3.3c.4-.1.6-.6.5-1-4.7-11.1-14.4-17.8-24.8-17.8-12.7 0-22.9 9.6-22.9 22.4 0 16.9 12.3 22.8 23.8 26.3 7.8 2.4 12.7 5 12.7 10.7 0 5.4-4.8 9.7-11.7 9.7-1.5 0-3-.3-4-1z" fill="#ffffff" />
                </svg>
                <span className="brand-word-shopify">shopify</span>
              </div>

              <div className="brand-depth-row brand-wix-row">
                <span className="brand-word-wix">WIX</span>
              </div>

              <div className="brand-depth-row brand-woo-row">
                <div className="woo-pill-bubble">
                  <span>woo</span>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const element = document.getElementById(targetId);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 150);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  useEffect(() => {
    if (selectedSolution) {
      window.scrollTo(0, 0);
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
          setSelectedSolution(null);
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [selectedSolution]);

  const handleScroll = () => {
    if (!sliderRef.current) return;
    const scrollPosition = sliderRef.current.scrollLeft;
    const cardWidth = 644;
    const index = Math.round(scrollPosition / cardWidth);
    setActiveIndex(Math.min(solutions.length - 1, Math.max(0, index)));
  };

  const scrollToCard = (index) => {
    if (!sliderRef.current) return;
    const cardWidth = 644;
    sliderRef.current.scrollTo({
      left: index * cardWidth,
      behavior: 'smooth'
    });
    setActiveIndex(index);
  };

  const handlePrev = () => {
    const nextIndex = Math.max(0, activeIndex - 1);
    scrollToCard(nextIndex);
  };

  const handleNext = () => {
    const nextIndex = Math.min(solutions.length - 1, activeIndex + 1);
    scrollToCard(nextIndex);
  };

  const openSolutionDetails = (item) => {
    if (item?.id === 'digital-marketing' || item?.id === 'growth-marketing' || item?.title === 'Digital Marketing' || item?.title === 'Performance Marketing') {
      navigate('/marketing');
      return;
    }
    setSelectedSolution(item);
    setActiveTab(0);
    setIsHeroVideoMuted(true);
    window.scrollTo(0, 0);
  };

  const closeSolutionDetails = () => {
    setSelectedSolution(null);
  };

  const solutions = [
    {
      id: 'web-dev',
      category: 'dev',
      title: 'Web Development',
      color: '#4285f4',
      bgGlow: 'rgba(66, 133, 244, 0.12)',
      bgGradient: 'linear-gradient(135deg, #001e45 0%, #003785 60%, #0056d2 100%)',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=90',
      video: '/Web Development.mp4',
      description:
        'High-performance web architecture, progressive web apps, and enterprise platforms engineered for optimal scalability and security.',
      features: ['Custom Web Architectures', 'Progressive Web Apps', 'High-Scale API Gateways', 'Performance Optimization'],
      techStack: ['React.js', 'Next.js', 'TypeScript', 'Node.js'],
      linkText: 'Explore Solution',
      pages: [
        {
          tabName: 'Executive Overview',
          title: '1. Executive Summary',
          subtitle: 'Architectural Blueprint & Overview',
          content: 'Engineered for tier-1 enterprises and high-growth scale-ups, our web development infrastructure delivers sub-second load times, modular component architectures, and robust security protocols out of the box.'
        },
        {
          tabName: 'System Architecture',
          title: '2. Technical Architecture',
          subtitle: 'Monolith to Micro-Frontends',
          content: 'Utilizing Next.js SSR/SSG hybrid rendering, distributed CDN edge caching, and API-first headless microservices to achieve 99.99% uptime and zero-downtime continuous deployment.'
        },
        {
          tabName: 'Core Deliverables',
          title: '3. Core Deliverables',
          subtitle: 'Production Ready Artifacts',
          content: 'Complete design system with styled components, fully documented REST & GraphQL endpoints, automated E2E test suites, and CI/CD pipelines configured on GitHub Actions / Vercel.'
        },
        {
          tabName: 'Tech Ecosystem',
          title: '4. Tech Ecosystem',
          subtitle: 'Best-in-Class Stacks',
          content: 'React 18, TypeScript, TailwindCSS, Node.js, Express, PostgreSQL, Redis Caching, Docker Containers, AWS CloudFront, and Vercel Edge Networks.'
        },
        {
          tabName: '5-Stage Pipeline',
          title: '5. 5-Step Methodology',
          subtitle: 'Agile Delivery Cycle',
          content: '1) Requirements & UX Audit -> 2) Architecture Blueprinting -> 3) Iterative Sprint Coding -> 4) Automated Testing & Security Scan -> 5) Zero-Downtime Deployment.'
        },
        {
          tabName: 'Industry Scope',
          title: '6. Industry Verticals',
          subtitle: 'Tailored Solutions',
          content: 'FinTech Portals, HealthTech HIPAA Compliance Web Apps, E-Commerce Marketplaces, SaaS Dashboards, and Enterprise Knowledge Bases.'
        },
        {
          tabName: 'Security & Compliance',
          title: '7. Performance & Security',
          subtitle: 'Enterprise Guardrails',
          content: '100/100 Google Lighthouse targets, OWASP Top 10 mitigation, DDoS protection via Cloudflare Enterprise, automatic SSL/TLS encryption, and SOC2 compliance readiness.'
        },
        {
          tabName: 'Support & SLA',
          title: '8. Support & SLA',
          subtitle: '24/7 Reliability',
          content: 'Dedicated DevOps monitoring, guaranteed 15-minute response times for critical incidents, weekly security patches, and automated offsite database backups.'
        },
        {
          tabName: 'Delivery Timeline',
          title: '9. Delivery Milestones',
          subtitle: 'Predictable Timelines',
          content: 'Phase 1 (W1-W2): Discovery & UX Design. Phase 2 (W3-W6): Core Feature Engineering. Phase 3 (W7-W8): QA, Penetration Testing & Production Launch.'
        },
        {
          tabName: 'Client Impact & ROI',
          title: '10. Business Impact & ROI',
          subtitle: 'Proven Outcomes',
          content: 'Average 300% boost in conversion efficiency, 60% decrease in bounce rates, 4x faster page load speeds, and measurable reduction in infrastructure overhead.'
        }
      ],
      articles: [
        {
          id: 'web-1',
          type: 'Blog',
          duration: '6 mins',
          icon: 'fa-regular fa-file-lines',
          visualType: 'split',
          imageTop: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=85',
          brandText: 'Web Architecture',
          brandIcon: '⚡',
          imageBottom: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=85',
          category: 'Blog',
          title: 'Q&A with Lead Architect: Scaling Next.js SSR for Enterprise Systems'
        },
        {
          id: 'web-2',
          type: 'Blog',
          duration: '3 mins',
          icon: 'fa-regular fa-file-lines',
          visualType: 'mockup',
          mockupImg: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=85',
          mockupTitle: 'Edge Gateways',
          mockupSub: 'Sub-second CDN delivery.',
          category: 'Blog',
          title: 'A closer look at micro-frontend decoupling and edge gateway performance'
        },
        {
          id: 'web-3',
          type: 'Video',
          duration: '14 mins',
          icon: 'fa-solid fa-play',
          visualType: 'cover',
          coverImg: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=85',
          category: 'Video',
          title: 'Achieving 100/100 Core Web Vitals & Sub-Second Page Load Optimization'
        },
        {
          id: 'web-4',
          type: 'Blog',
          duration: '5 mins',
          icon: 'fa-regular fa-file-lines',
          visualType: 'cover',
          coverImg: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=85',
          category: 'Blog',
          title: 'OWASP Security Guardrails & SOC2 Compliance for Production Web Apps'
        },
        {
          id: 'web-5',
          type: 'Guide',
          duration: '8 mins',
          icon: 'fa-solid fa-book',
          visualType: 'split',
          imageTop: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=85',
          brandText: 'GraphQL Gateways',
          brandIcon: '🔌',
          imageBottom: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=85',
          category: 'Guide',
          title: 'API-First Architecture: Building Resilient GraphQL Gateways with Node.js'
        },
        {
          id: 'web-6',
          type: 'Case Study',
          duration: '4 mins',
          icon: 'fa-solid fa-chart-line',
          visualType: 'mockup',
          mockupImg: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=85',
          mockupTitle: '300% Conversion ROI',
          mockupSub: 'Zero Tech Debt Acceleration.',
          category: 'Case Study',
          title: 'How Tier-1 Enterprises Scaled Web Conversion by 300% via Headless Architecture'
        }
      ]
    },
    {
      id: 'mobile-app',
      category: 'dev',
      title: 'Mobile Apps',
      color: '#34a853',
      bgGlow: 'rgba(52, 168, 83, 0.12)',
      bgGradient: 'linear-gradient(135deg, #052e16 0%, #14532d 60%, #16a34a 100%)',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=90',
      video: '/vedio.mopile.mp4',
      description:
        'Cross-platform and native mobile software engineered for fluid user interaction, high responsiveness, and secure backend integration.',
      features: ['Native iOS & Android', 'Cross-Platform Frameworks', 'Real-Time Data Sync', 'Secure Authentication'],
      techStack: ['React Native', 'Flutter', 'Swift', 'Kotlin'],
      linkText: 'Explore Solution',
      pages: [
        { title: '1. Executive Summary', subtitle: 'Mobile Mastery', content: 'Delivering pixel-perfect native performance across iOS and Android with single-codebase velocity and offline-first capabilities.' },
        { title: '2. Technical Architecture', subtitle: 'Cross-Platform Engine', content: 'Leveraging React Native and Flutter bridging engines with C++ native modules for maximum frame rates (60-120 FPS animations).' },
        { title: '3. Core Deliverables', subtitle: 'App Store Packages', content: 'Production-ready APK/IPA builds, App Store & Google Play metadata, automated test scripts, and biometric auth integration.' },
        { title: '4. Tech Ecosystem', subtitle: 'Modern Native Tools', content: 'React Native, Flutter, Swift, Kotlin, Firebase, SQLite, GraphQL, Fastlane automated app publishing.' },
        { title: '5. 5-Step Methodology', subtitle: 'Mobile Pipeline', content: '1) Wireframing -> 2) Native Prototyping -> 3) API Integration -> 4) Beta User Testing -> 5) App Store Submission.' },
        { title: '6. Industry Verticals', subtitle: 'Mobile Solutions', content: 'On-Demand Delivery Services, Mobile Banking, Fitness Tracking, Social Networking, and Smart IoT Controllers.' },
        { title: '7. Performance & Security', subtitle: 'Mobile Shielding', content: 'Keychain / Keystore token encryption, SSL Pinning, biometrics (FaceID / TouchID), and obfuscated production code.' },
        { title: '8. Support & SLA', subtitle: 'App Store Maintenance', content: 'Proactive SDK updates for new iOS and Android OS releases, crashlytics tracking, and zero-latency patch management.' },
        { title: '9. Delivery Milestones', subtitle: 'Launch Roadmap', content: 'Phase 1: Design & Prototypes. Phase 2: Alpha Development & Backend Wiring. Phase 3: Beta Testing & Store Publishing.' },
        { title: '10. Business Impact & ROI', subtitle: 'User Engagement', content: 'Increased daily active users (DAU) by up to 250%, 4.8+ rating store reviews, and industry-leading user retention rates.' }
      ],
      articles: [
        {
          id: 'mob-1',
          type: 'Blog',
          duration: '7 mins',
          icon: 'fa-regular fa-file-lines',
          visualType: 'split',
          imageTop: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=600&q=85',
          brandText: 'Mobile Tech',
          brandIcon: '📱',
          imageBottom: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=85',
          category: 'Blog',
          title: 'Cross-Platform Velocity: React Native vs Native Swift/Kotlin in 2026'
        },
        {
          id: 'mob-2',
          type: 'Blog',
          duration: '4 mins',
          icon: 'fa-regular fa-file-lines',
          visualType: 'mockup',
          mockupImg: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=85',
          mockupTitle: 'Native Engine',
          mockupSub: '120 FPS Fluid Motion.',
          category: 'Blog',
          title: 'Optimizing 120 FPS mobile animations and offline data synchronization'
        },
        {
          id: 'mob-3',
          type: 'Video',
          duration: '15 mins',
          icon: 'fa-solid fa-play',
          visualType: 'cover',
          coverImg: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=85',
          category: 'Video',
          title: 'Biometric Authentication & Keychain Hardware Encryption for Mobile Apps'
        },
        {
          id: 'mob-4',
          type: 'Blog',
          duration: '3 mins',
          icon: 'fa-regular fa-file-lines',
          visualType: 'cover',
          coverImg: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=85',
          category: 'Blog',
          title: 'App Store Optimization (ASO) and Fastlane Automated Store Deployment'
        },
        {
          id: 'mob-5',
          type: 'Guide',
          duration: '6 mins',
          icon: 'fa-solid fa-book',
          visualType: 'split',
          imageTop: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=85',
          brandText: 'Native Bridges',
          brandIcon: '⚡',
          imageBottom: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=85',
          category: 'Guide',
          title: 'Building High-Performance C++ Native Modules for React Native Applications'
        },
        {
          id: 'mob-6',
          type: 'Case Study',
          duration: '5 mins',
          icon: 'fa-solid fa-chart-line',
          visualType: 'mockup',
          mockupImg: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=85',
          mockupTitle: '250% DAU Surge',
          mockupSub: '4.9 App Store Rating.',
          category: 'Case Study',
          title: 'Scaling Daily Active Users by 250% with Offline-First Mobile Synchronization'
        }
      ]
    },
    {
      id: 'ai-solutions',
      category: 'ai-cloud',
      title: 'AI & Automation',
      color: '#9333ea',
      bgGlow: 'rgba(147, 51, 234, 0.12)',
      bgGradient: 'linear-gradient(135deg, #2e1065 0%, #581c87 60%, #7e22ce 100%)',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=90',
      video: '/ai.mp4',
      description:
        'Custom Large Language Model (LLM) workflows, intelligent AI agents, natural language interfaces, and workflow automation.',
      features: ['Autonomous AI Agents', 'Custom LLM Pipelines', 'Retrieval-Augmented Generation', 'Process Automation'],
      techStack: ['OpenAI API', 'LangChain', 'Python', 'Vector DBs'],
      linkText: 'Explore Solution',
      pages: [
        { title: '1. Executive Summary', subtitle: 'Intelligent Enterprise', content: 'Harness the intelligence of generative AI models and autonomous agentic workflows to automate complex enterprise business operations.' },
        { title: '2. Technical Architecture', subtitle: 'RAG & Vector Pipelines', content: 'Combining Pinecone/Milvus vector databases, embedding generation, and fine-tuned Open-Source/Proprietary LLMs.' },
        { title: '3. Core Deliverables', subtitle: 'AI Agents & APIs', content: 'Custom AI agent tools, prompt-engineered pipelines, document parsing engines, and real-time streaming interfaces.' },
        { title: '4. Tech Ecosystem', subtitle: 'AI Stack', content: 'Python, OpenAI GPT-4, Anthropic Claude, LangChain, LlamaIndex, Pinecone, FastAPI, Ray Distributed Training.' },
        { title: '5. 5-Step Methodology', subtitle: 'AI Engineering', content: '1) Data Audit -> 2) Embedding Vectorization -> 3) Agent Logic -> 4) Evaluation Benchmark -> 5) Deployment & Monitoring.' },
        { title: '6. Industry Verticals', subtitle: 'Smart Automation', content: 'Customer Support Automation, Legal Contract Analysis, Financial Risk Modeling, and Autonomous Code Generation.' },
        { title: '7. Performance & Security', subtitle: 'Private AI Safety', content: 'Data privacy guardrails, zero data retention agreements, hallucination checking layers, and enterprise PII redaction.' },
        { title: '8. Support & SLA', subtitle: 'LLM Maintenance', content: 'Continuous fine-tuning, latency optimization, fallback provider routing, and cost management safeguards.' },
        { title: '9. Delivery Milestones', subtitle: 'AI Timeline', content: 'Phase 1: Knowledge Ingestion & POC. Phase 2: Agent Tooling & Fine-Tuning. Phase 3: Integration & Production Rollout.' },
        { title: '10. Business Impact & ROI', subtitle: 'Automation Output', content: '70% reduction in customer response handling time, 10x throughput in document synthesis, and automated task accuracy.' }
      ],
      articles: [
        {
          id: 'ai-1',
          type: 'Blog',
          duration: '8 mins',
          icon: 'fa-regular fa-file-lines',
          visualType: 'split',
          imageTop: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=85',
          brandText: 'OpenAI & RAG',
          brandIcon: '🤖',
          imageBottom: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=600&q=85',
          category: 'Blog',
          title: 'Architecting Enterprise RAG Pipelines with Vector DBs & Proprietary LLMs'
        },
        {
          id: 'ai-2',
          type: 'Blog',
          duration: '5 mins',
          icon: 'fa-regular fa-file-lines',
          visualType: 'mockup',
          mockupImg: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=600&q=85',
          mockupTitle: 'AI Agents',
          mockupSub: 'Autonomous Agent Workflows.',
          category: 'Blog',
          title: 'Autonomous AI Agents: Orchestrating LangChain tool execution in production'
        },
        {
          id: 'ai-3',
          type: 'Video',
          duration: '18 mins',
          icon: 'fa-solid fa-play',
          visualType: 'cover',
          coverImg: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=85',
          category: 'Video',
          title: 'Fine-Tuning Open Source LLMs for Zero Data Retention & Enterprise Privacy'
        },
        {
          id: 'ai-4',
          type: 'Blog',
          duration: '4 mins',
          icon: 'fa-regular fa-file-lines',
          visualType: 'cover',
          coverImg: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=85',
          category: 'Blog',
          title: 'Reducing API Token Costs by 60% with Semantic Prompt Caching Systems'
        },
        {
          id: 'ai-5',
          type: 'Guide',
          duration: '7 mins',
          icon: 'fa-solid fa-book',
          visualType: 'split',
          imageTop: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=85',
          brandText: 'Agentic AI Guardrails',
          brandIcon: '🧠',
          imageBottom: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=85',
          category: 'Guide',
          title: 'Building Self-Correcting LLM Pipelines with Automated Hallucination Checks'
        },
        {
          id: 'ai-6',
          type: 'Case Study',
          duration: '6 mins',
          icon: 'fa-solid fa-chart-line',
          visualType: 'mockup',
          mockupImg: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=85',
          mockupTitle: '10x Speedup · 70% Cut',
          mockupSub: 'Zero PII Data Leakage.',
          category: 'Case Study',
          title: 'Automating Enterprise Document Synthesis: 10x Throughput with Zero PII Risk'
        }
      ]
    },
    {
      id: 'crm-erp',
      category: 'ai-cloud',
      title: 'CRM & ERP Systems',
      color: '#ea4335',
      bgGlow: 'rgba(234, 67, 53, 0.12)',
      bgGradient: 'linear-gradient(135deg, #450a0a 0%, #7f1d1d 60%, #dc2626 100%)',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1000&q=90',
      video: '/crm vedio .mp4',
      description:
        'Tailored CRM & ERP software platforms, operational analytics dashboards, and integrated enterprise management ecosystems.',
      features: ['Operational Analytics', 'Workflow Orchestration', 'Multi-Tenant Architecture', 'Data Intelligence'],
      techStack: ['React', 'Express.js', 'PostgreSQL', 'ChartJS / D3'],
      linkText: 'Explore Solution',
      pages: [
        { title: '1. Executive Summary', subtitle: 'Operational Backbone', content: 'Unify sales pipelines, inventory management, customer relations, and business analytics into a centralized cloud ERP system.' },
        { title: '2. Technical Architecture', subtitle: 'Multi-Tenant Design', content: 'Isolated tenant schema data architecture, real-time web-socket data sync, and high-performance relational database indexing.' },
        { title: '3. Core Deliverables', subtitle: 'Management Platform', content: 'Interactive BI dashboards, custom role-based permission control (RBAC), automated invoicing, and lead management tools.' },
        { title: '4. Tech Ecosystem', subtitle: 'Enterprise Stack', content: 'React.js, Node.js, Express, PostgreSQL, Redis, D3.js data visualization, Docker, Kubernetes.' },
        { title: '5. 5-Step Methodology', subtitle: 'System Integration', content: '1) Process Mapping -> 2) Schema Design -> 3) Portal Development -> 4) Legacy Data Migration -> 5) Staff Training & Launch.' },
        { title: '6. Industry Verticals', subtitle: 'Enterprise Reach', content: 'Supply Chain & Logistics, B2B SaaS Operations, Manufacturing, Real Estate Asset Management, and Professional Services.' },
        { title: '7. Performance & Security', subtitle: 'Data Integrity', content: 'Strict RBAC permissions, encrypted database fields, comprehensive audit logging, and automated nightly backups.' },
        { title: '8. Support & SLA', subtitle: 'Enterprise SLA', content: 'Guaranteed 99.9% uptime SLA, dedicated technical account manager, custom module extensions, and user onboarding.' },
        { title: '9. Delivery Milestones', subtitle: 'ERP Roadmap', content: 'Phase 1: Schema & RBAC setup. Phase 2: CRM/ERP Module Build out. Phase 3: Analytics Integration & Data Migration.' },
        { title: '10. Business Impact & ROI', subtitle: 'Efficiency Gains', content: 'Elimination of manual spreadsheet tracking, 40% improvement in sales lead velocity, and unified data visibility.' }
      ],
      articles: [
        {
          id: 'crm-1',
          type: 'Blog',
          duration: '6 mins',
          icon: 'fa-regular fa-file-lines',
          visualType: 'split',
          imageTop: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=85',
          brandText: 'Enterprise ERP',
          brandIcon: '💼',
          imageBottom: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=85',
          category: 'Blog',
          title: 'Multi-Tenant Isolation Patterns: Schema-per-Tenant vs Shared PostgreSQL'
        },
        {
          id: 'crm-2',
          type: 'Blog',
          duration: '4 mins',
          icon: 'fa-regular fa-file-lines',
          visualType: 'mockup',
          mockupImg: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=85',
          mockupTitle: 'ERP Core Engine',
          mockupSub: 'Real-time WebSocket Sync.',
          category: 'Blog',
          title: 'Automating B2B lead pipelines and real-time financial ledger audits'
        },
        {
          id: 'crm-3',
          type: 'Video',
          duration: '14 mins',
          icon: 'fa-solid fa-play',
          visualType: 'cover',
          coverImg: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=85',
          category: 'Video',
          title: 'Building Executive WebSocket BI Dashboards with D3.js and React'
        },
        {
          id: 'crm-4',
          type: 'Blog',
          duration: '3 mins',
          icon: 'fa-regular fa-file-lines',
          visualType: 'cover',
          coverImg: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=85',
          category: 'Blog',
          title: 'Granular Role-Based Access Control (RBAC) & Audit Trails for Enterprise Systems'
        },
        {
          id: 'crm-5',
          type: 'Guide',
          duration: '8 mins',
          icon: 'fa-solid fa-book',
          visualType: 'split',
          imageTop: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=85',
          brandText: 'High-Scale SQL',
          brandIcon: '⚡',
          imageBottom: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=85',
          category: 'Guide',
          title: 'PostgreSQL Query Optimization: Indexing Millions of Daily ERP Transactions'
        },
        {
          id: 'crm-6',
          type: 'Case Study',
          duration: '5 mins',
          icon: 'fa-solid fa-chart-line',
          visualType: 'mockup',
          mockupImg: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=85',
          mockupTitle: '40% Lead Velocity',
          mockupSub: '100% Zero Manual Entry.',
          category: 'Case Study',
          title: 'How Supply Chain Enterprises Eliminated Manual Spreadsheet Overhead by 100%'
        }
      ]
    },
    {
      id: 'e-commerce',
      category: 'dev',
      title: 'E-Commerce',
      color: '#fbbc05',
      bgGlow: 'rgba(251, 188, 5, 0.12)',
      bgGradient: 'linear-gradient(135deg, #451a03 0%, #78350f 60%, #d97706 100%)',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1000&q=90',
      video: '/aivedio.mp4',
      description:
        'Headless e-commerce infrastructure, omni-channel checkout flows, inventory management, and conversion-optimized web stores.',
      features: ['Headless Storefronts', 'Global Payment Gateways', 'Real-Time Inventory', 'Conversion Engineering'],
      techStack: ['Shopify Plus', 'Stripe API', 'GraphQL', 'Next.js Commerce'],
      linkText: 'Explore Solution',
      pages: [
        { title: '1. Executive Summary', subtitle: 'Global Digital Commerce', content: 'Next-generation headless e-commerce built to deliver sub-second checkout, multi-currency support, and seamless inventory management.' },
        { title: '2. Technical Architecture', subtitle: 'Headless Commerce', content: 'Decoupled Next.js storefront powered by Shopify Storefront GraphQL APIs, Stripe Payments, and Algolia InstantSearch.' },
        { title: '3. Core Deliverables', subtitle: 'Commerce Engine', content: 'High-converting custom store, dynamic cart management, multi-gateway payments, order management system (OMS).' },
        { title: '4. Tech Ecosystem', subtitle: 'Retail Tech Stack', content: 'Next.js, Shopify Plus API, Stripe, GraphQL, Redis, TailwindCSS, Sanity CMS, Klaviyo marketing integration.' },
        { title: '5. 5-Step Methodology', subtitle: 'Storefront Engineering', content: '1) Conversion UX -> 2) Headless GraphQL Setup -> 3) Storefront Coding -> 4) Payment & Tax Integration -> 5) Flash Sale Load Testing.' },
        { title: '6. Industry Verticals', subtitle: 'E-Commerce Domains', content: 'Direct-to-Consumer (D2C) Brands, B2B Wholesale Portals, Digital Downloads, Subscription Box Services.' },
        { title: '7. Performance & Security', subtitle: 'PCI-DSS Compliance', content: 'PCI Level 1 compliant payment processing, tokenized checkout, fraud detection AI, and instant global CDN delivery.' },
        { title: '8. Support & SLA', subtitle: '24/7 Peak Support', content: 'Dedicated Black Friday / Cyber Monday surge monitoring, product catalog updates, and third-party app management.' },
        { title: '9. Delivery Milestones', subtitle: 'Launch Schedule', content: 'Phase 1: UX & Catalog Setup. Phase 2: Checkout & Gateway Integration. Phase 3: Load Testing & Grand Launch.' },
        { title: '10. Business Impact & ROI', subtitle: 'Sales Accelerator', content: '35% boost in average order value (AOV), 50% decrease in cart abandonment, and instant page loads under heavy traffic.' }
      ],
      articles: [
        {
          id: 'ecom-1',
          type: 'Blog',
          duration: '6 mins',
          icon: 'fa-regular fa-file-lines',
          visualType: 'split',
          imageTop: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=600&q=85',
          brandText: 'Headless Commerce',
          brandIcon: '🛒',
          imageBottom: 'https://images.unsplash.com/photo-1556742049-0a67cf6004b1?auto=format&fit=crop&w=600&q=85',
          category: 'Blog',
          title: 'Headless Commerce: Connecting Next.js Storefronts to Shopify Plus GraphQL'
        },
        {
          id: 'ecom-2',
          type: 'Blog',
          duration: '3 mins',
          icon: 'fa-regular fa-file-lines',
          visualType: 'mockup',
          mockupImg: 'https://images.unsplash.com/photo-1556742049-0a67cf6004b1?auto=format&fit=crop&w=600&q=85',
          mockupTitle: 'Instant Checkout',
          mockupSub: '50% Cart Abandonment Reduction.',
          category: 'Blog',
          title: 'Optimizing checkout flows to reduce cart abandonment by 50%'
        },
        {
          id: 'ecom-3',
          type: 'Video',
          duration: '11 mins',
          icon: 'fa-solid fa-play',
          visualType: 'cover',
          coverImg: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=85',
          category: 'Video',
          title: 'Flash Sale Scalability: Load Testing Commerce Gateways for Traffic Surges'
        },
        {
          id: 'ecom-4',
          type: 'Blog',
          duration: '4 mins',
          icon: 'fa-regular fa-file-lines',
          visualType: 'cover',
          coverImg: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=600&q=85',
          category: 'Blog',
          title: 'PCI-DSS Level 1 Security & Tokenized Credit Card Gateway Integrations'
        },
        {
          id: 'ecom-5',
          type: 'Guide',
          duration: '7 mins',
          icon: 'fa-solid fa-book',
          visualType: 'split',
          imageTop: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=85',
          brandText: 'Instant Search',
          brandIcon: '⚡',
          imageBottom: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=85',
          category: 'Guide',
          title: 'Sub-50ms Product Search & Filtering with Algolia and Edge Caching'
        },
        {
          id: 'ecom-6',
          type: 'Case Study',
          duration: '5 mins',
          icon: 'fa-solid fa-chart-line',
          visualType: 'mockup',
          mockupImg: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=85',
          mockupTitle: '35% AOV Surge',
          mockupSub: 'Global Multi-Currency.',
          category: 'Case Study',
          title: 'Scaling D2C Global Brands: 35% Higher Average Order Value via Headless UX'
        }
      ]
    },
    {
      id: 'cloud-devops',
      category: 'ai-cloud',
      title: 'Cloud & DevOps',
      color: '#0284c7',
      bgGlow: 'rgba(2, 132, 199, 0.12)',
      bgGradient: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 60%, #0284c7 100%)',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1000&q=90',
      video: '/cloude.mp4',
      description:
        'Resilient cloud hosting environments, containerized microservices, automated CI/CD pipelines, and zero-downtime infrastructure.',
      features: ['Cloud Microservices', 'Automated CI/CD Pipelines', 'Infrastructure as Code', 'Serverless Architecture'],
      techStack: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
      linkText: 'Explore Solution',
      pages: [
        { title: '1. Executive Summary', subtitle: 'Cloud Engineering', content: 'Automated, scalable cloud infrastructure designed for maximum reliability, automated self-healing, and reduced cloud spend.' },
        { title: '2. Technical Architecture', subtitle: 'Infrastructure as Code', content: 'Terraform and CloudFormation provisioned multi-AZ AWS/GCP architecture with Kubernetes (EKS/GKE) cluster orchestration.' },
        { title: '3. Core Deliverables', subtitle: 'DevOps Automation', content: 'Automated CI/CD deployment pipelines, infrastructure templates, Prometheus/Grafana monitoring, and auto-scaling policies.' },
        { title: '4. Tech Ecosystem', subtitle: 'Cloud Tooling', content: 'AWS, GCP, Azure, Docker, Kubernetes, Terraform, Helm, GitHub Actions, Datadog, Cloudflare.' },
        { title: '5. 5-Step Methodology', subtitle: 'Cloud Pipeline', content: '1) Infra Audit -> 2) IaC Template Writing -> 3) Kubernetes Orchestration -> 4) CI/CD Pipeline -> 5) Chaos Engineering & Hardening.' },
        { title: '6. Industry Verticals', subtitle: 'Cloud Solutions', content: 'SaaS Platforms, High-Traffic Media Outlets, FinTech Core Systems, Gaming Servers, and Enterprise IT Migration.' },
        { title: '7. Performance & Security', subtitle: 'Zero Trust Security', content: 'VPC isolation, IAM micro-permissions, automated secrets rotation, DDoS mitigation, and vulnerability scanning.' },
        { title: '8. Support & SLA', subtitle: '99.99% Cloud SLA', content: 'Continuous cloud cost optimization (FinOps), 24/7 incident escalation, automated cluster updates, and disaster recovery.' },
        { title: '9. Delivery Milestones', subtitle: 'DevOps Roadmap', content: 'Phase 1: Cloud Architecture & Terraform setup. Phase 2: CI/CD & Cluster setup. Phase 3: Migration & Monitoring setup.' },
        { title: '10. Business Impact & ROI', subtitle: 'Cloud Efficiency', content: 'Reduced AWS cloud costs by up to 45%, 99.99% infrastructure availability, and deployment frequency increased to 50x/day.' }
      ],
      articles: [
        {
          id: 'cloud-1',
          type: 'Blog',
          duration: '7 mins',
          icon: 'fa-regular fa-file-lines',
          visualType: 'split',
          imageTop: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=85',
          brandText: 'Cloud & AWS',
          brandIcon: '☁️',
          imageBottom: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=600&q=85',
          category: 'Blog',
          title: 'Zero-Downtime Deployments with Kubernetes EKS, Helm & GitOps Pipelines'
        },
        {
          id: 'cloud-2',
          type: 'Blog',
          duration: '4 mins',
          icon: 'fa-regular fa-file-lines',
          visualType: 'mockup',
          mockupImg: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=600&q=85',
          mockupTitle: 'FinOps Suite',
          mockupSub: '45% Cloud Spend Saved.',
          category: 'Blog',
          title: 'Slashing AWS infrastructure spend by 45% using automated spot instances'
        },
        {
          id: 'cloud-3',
          type: 'Video',
          duration: '16 mins',
          icon: 'fa-solid fa-play',
          visualType: 'cover',
          coverImg: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=85',
          category: 'Video',
          title: 'Infrastructure as Code (IaC): Terraform Best Practices for Scale'
        },
        {
          id: 'cloud-4',
          type: 'Blog',
          duration: '3 mins',
          icon: 'fa-regular fa-file-lines',
          visualType: 'cover',
          coverImg: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=85',
          category: 'Blog',
          title: 'Implementing Zero Trust Network Access (ZTNA) & VPC Micro-Segmentation'
        },
        {
          id: 'cloud-5',
          type: 'Guide',
          duration: '6 mins',
          icon: 'fa-solid fa-book',
          visualType: 'split',
          imageTop: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=85',
          brandText: 'Container Security',
          brandIcon: '🐳',
          imageBottom: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=85',
          category: 'Guide',
          title: 'Hardening Container Security: Vulnerability Scanning in CI/CD Builds'
        },
        {
          id: 'cloud-6',
          type: 'Case Study',
          duration: '5 mins',
          icon: 'fa-solid fa-chart-line',
          visualType: 'mockup',
          mockupImg: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=85',
          mockupTitle: '99.99% Uptime SLA',
          mockupSub: '50x Daily Deploys.',
          category: 'Case Study',
          title: 'Achieving 99.99% Uptime and 50x Daily Continuous Deployments at Scale'
        }
      ]
    },
    {
      id: 'digital-marketing',
      category: 'creative-growth',
      title: 'Digital Marketing',
      color: '#2563eb',
      bgGlow: 'rgba(37, 99, 235, 0.12)',
      bgGradient: 'linear-gradient(135deg, #172554 0%, #1e40af 60%, #2563eb 100%)',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=1000&q=90',
      video: '/marketting.mp4',
      description:
        'Strategic search engine optimization (SEO), targeted audience acquisition, conversion rate optimization, and growth analytics.',
      features: ['Advanced Technical SEO', 'Performance Marketing', 'Conversion Optimization', 'Attribution Modeling'],
      techStack: ['Google Analytics 4', 'Meta Pixel', 'Semrush', 'Looker Studio'],
      linkText: 'Explore Solution',
      pages: [
        { title: '1. Executive Summary', subtitle: 'Data-Driven Growth', content: 'Comprehensive performance marketing strategies engineered to scale organic visibility, drive qualified leads, and maximize return on ad spend (ROAS).' },
        { title: '2. Technical Architecture', subtitle: 'Analytics Engine', content: 'GA4 custom event tracking, server-side Google Tag Manager (sGTM), multi-touch attribution modeling, and automated reporting dashboards.' },
        { title: '3. Core Deliverables', subtitle: 'Growth Suite', content: 'Technical SEO site audits, automated PPC growth engine campaigns, landing page CRO tests, content strategies, and monthly ROI reports.' },
        { title: '4. Tech Ecosystem', subtitle: 'Marketing Tools', content: 'Google Analytics 4, Semrush, Ahrefs, Meta Marketing Manager, Google Engine API, Looker Studio, Hotjar, Optimizely.' },
        { title: '5. 5-Step Methodology', subtitle: 'Growth Cycle', content: '1) Market & Competitor Audit -> 2) SEO & Keyword Strategy -> 3) Funnel Optimization -> 4) Multi-Channel Ultra-Fast Engines -> 5) Scale & Optimize.' },
        { title: '6. Industry Verticals', subtitle: 'Growth Campaigns', content: 'B2B Lead Generation, Direct-to-Consumer Brands, Professional Services, SaaS Customer Acquisition, Local Business SEO.' },
        { title: '7. Performance & Security', subtitle: 'Privacy-First Tracking', content: 'Server-side conversion tracking compliant with GDPR/CCPA, cookie-less attribution models, and clean data governance.' },
        { title: '8. Support & SLA', subtitle: 'Continuous Optimization', content: 'Weekly performance reviews, budget allocation tuning, continuous AB testing, and dedicated growth strategist support.' },
        { title: '9. Delivery Milestones', subtitle: 'Marketing Roadmap', content: 'Month 1: Audit & Foundation. Month 2: Campaign Launch & Content Production. Month 3: Scale High-Performing Channels.' },
        { title: '10. Business Impact & ROI', subtitle: 'Measurable Growth', content: 'Average 400% increase in organic web traffic, 5x ROAS on paid channels, and 50% lower cost per acquisition (CPA).' }
      ],
      articles: [
        {
          id: 'mkt-1',
          type: 'Blog',
          duration: '6 mins',
          icon: 'fa-regular fa-file-lines',
          visualType: 'split',
          imageTop: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=600&q=85',
          brandText: 'Growth & SEO',
          brandIcon: '📈',
          imageBottom: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=85',
          category: 'Blog',
          title: 'Server-Side Google Tag Manager (sGTM) & Privacy-First GA4 Attribution'
        },
        {
          id: 'mkt-2',
          type: 'Blog',
          duration: '3 mins',
          icon: 'fa-regular fa-file-lines',
          visualType: 'mockup',
          mockupImg: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=85',
          mockupTitle: 'Conversion API',
          mockupSub: '5x ROAS Paid Marketing.',
          category: 'Blog',
          title: 'Scaling paid ad campaigns to 5x ROAS with Meta Conversion API integration'
        },
        {
          id: 'mkt-3',
          type: 'Video',
          duration: '12 mins',
          icon: 'fa-solid fa-play',
          visualType: 'cover',
          coverImg: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=85',
          category: 'Video',
          title: 'Technical SEO Audits: Fixing Core Web Vitals & Dynamic SSR Indexing'
        },
        {
          id: 'mkt-4',
          type: 'Blog',
          duration: '3 mins',
          icon: 'fa-regular fa-file-lines',
          visualType: 'cover',
          coverImg: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=85',
          category: 'Blog',
          title: 'Multi-Touch Attribution Modeling for High-Ticket B2B Enterprise Lead Gen'
        },
        {
          id: 'mkt-5',
          type: 'Guide',
          duration: '7 mins',
          icon: 'fa-solid fa-book',
          visualType: 'split',
          imageTop: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=85',
          brandText: 'CRO & A/B Testing',
          brandIcon: '🧪',
          imageBottom: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=85',
          category: 'Guide',
          title: 'Conversion Rate Optimization (CRO): Science-Backed A/B Testing Frameworks'
        },
        {
          id: 'mkt-6',
          type: 'Case Study',
          duration: '5 mins',
          icon: 'fa-solid fa-chart-line',
          visualType: 'mockup',
          mockupImg: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=85',
          mockupTitle: '400% Organic Surge',
          mockupSub: '50% Lower CPA.',
          category: 'Case Study',
          title: 'Scaling Organic Traffic by 400% in 90 Days via Technical Content Hubs'
        }
      ]
    },
    {
      id: 'creative-media',
      category: 'creative-growth',
      title: 'Creative Media',
      color: '#ec4899',
      bgGlow: 'rgba(236, 72, 153, 0.12)',
      bgGradient: 'linear-gradient(135deg, #500724 0%, #831843 60%, #db2777 100%)',
      image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=1000&q=90',
      video: '/vedio ads.mp4',
      description:
        'High-production video motion graphics, visual brand identities, digital assets, and high-converting marketing collateral.',
      features: ['Motion Graphics', 'Visual Design System', 'Digital Asset Suites', '3D Visualizations'],
      techStack: ['Adobe Premiere Pro', 'After Effects', 'Figma', 'Blender 3D'],
      linkText: 'Explore Solution',
      pages: [
        { title: '1. Executive Summary', subtitle: 'Visual Storytelling', content: 'World-class visual design, motion graphics, and 3D media production designed to elevate brand authority and drive visual engagement.' },
        { title: '2. Technical Architecture', subtitle: 'Asset Pipeline', content: 'Structured Figma design systems, vector asset libraries, optimized WebGL/3D render pipelines, and Lottie motion graphics.' },
        { title: '3. Core Deliverables', subtitle: 'Creative Assets', content: 'Brand guidelines & typography scales, 4K promotional videos, interactive UI animations, social media kits, and 3D product renders.' },
        { title: '4. Tech Ecosystem', subtitle: 'Creative Suite', content: 'Figma, Adobe Creative Cloud (After Effects, Premiere, Illustrator, Photoshop), Blender 3D, LottieFiles, Rive Animation.' },
        { title: '5. 5-Step Methodology', subtitle: 'Creative Process', content: '1) Moodboard & Brand Discovery -> 2) Storyboarding -> 3) Design System & Asset Crafting -> 4) Rendering & Animation -> 5) Final Delivery.' },
        { title: '6. Industry Verticals', subtitle: 'Brand Applications', content: 'Tech Product Launches, Corporate Rebranding, Product Commercials, Mobile App Demos, Digital Ad Campaigns.' },
        { title: '7. Performance & Security', subtitle: 'Digital Rights & Speed', content: 'Full commercial rights ownership, ultra-lightweight WebP/SVG/Lottie formats for fast loading without quality loss.' },
        { title: '8. Support & SLA', subtitle: 'Creative Partnership', content: 'Ongoing brand asset maintenance, fast-turnaround marketing collateral updates, and design system versioning.' },
        { title: '9. Delivery Milestones', subtitle: 'Production Schedule', content: 'Week 1: Concept & Storyboarding. Week 2-3: Asset Production & Rendering. Week 4: Final Polishing & Multi-Format Export.' },
        { title: '10. Business Impact & ROI', subtitle: 'Brand Equity', content: 'Increased social engagement rates by 300%, enhanced brand recall, and higher landing page conversion rates.' }
      ],
      articles: [
        {
          id: 'media-1',
          type: 'Blog',
          duration: '5 mins',
          icon: 'fa-regular fa-file-lines',
          visualType: 'split',
          imageTop: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=85',
          brandText: 'Motion & 3D',
          brandIcon: '🎨',
          imageBottom: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=85',
          category: 'Blog',
          title: 'Building Unified Visual Design Systems in Figma for Scalable Web & Apps'
        },
        {
          id: 'media-2',
          type: 'Blog',
          duration: '4 mins',
          icon: 'fa-regular fa-file-lines',
          visualType: 'mockup',
          mockupImg: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=85',
          mockupTitle: '3D WebGL Engine',
          mockupSub: '300% Higher User Engagement.',
          category: 'Blog',
          title: 'High-Impact 3D product renders and interactive WebGL canvas animations'
        },
        {
          id: 'media-3',
          type: 'Video',
          duration: '14 mins',
          icon: 'fa-solid fa-play',
          visualType: 'cover',
          coverImg: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=85',
          category: 'Video',
          title: 'Exporting Lightweight Lottie Motion Graphics for 60FPS Web Delivery'
        },
        {
          id: 'media-4',
          type: 'Blog',
          duration: '3 mins',
          icon: 'fa-regular fa-file-lines',
          visualType: 'cover',
          coverImg: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=85',
          category: 'Blog',
          title: 'Commercial Digital Rights Management & Brand Asset Governance'
        },
        {
          id: 'media-5',
          type: 'Guide',
          duration: '6 mins',
          icon: 'fa-solid fa-book',
          visualType: 'split',
          imageTop: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=85',
          brandText: 'Motion Commercials',
          brandIcon: '🎬',
          imageBottom: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=85',
          category: 'Guide',
          title: 'Crafting 4K Motion Product Commercials: From Storyboard to 60FPS Render'
        },
        {
          id: 'media-6',
          type: 'Case Study',
          duration: '5 mins',
          icon: 'fa-solid fa-chart-line',
          visualType: 'mockup',
          mockupImg: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=85',
          mockupTitle: '300% Social Surge',
          mockupSub: 'High Conversion Asset Kits.',
          category: 'Case Study',
          title: 'Elevating Brand Authority: 300% Social Media Engagement via Custom Visual Kits'
        }
      ]
    }
  ];

  if (selectedSolution) {
    return (
      <div className="solutions-page-container solution-detail-view-mode">
        <div className="solution-detail-page-wrapper">
          {/* Top Sticky Back Navigation Bar */}
          <div className="detail-top-nav-bar">
            <button className="detail-back-pill-btn" onClick={closeSolutionDetails}>
              <FaArrowLeft className="back-arrow-icon" />
              <span>Back to Solutions</span>
            </button>
          </div>

          <div className="detail-page-content">
            {/* HERO SECTION (HD Original Logo Only - Background Box Removed) */}
            <section className="detail-hero-section">
              <div className="detail-hero-container">
                <div className="detail-hero-left">
                  <h1 className="detail-hero-title">
                    {selectedSolution.title}
                  </h1>
                  <p className="detail-hero-desc">
                    {selectedSolution.description}
                  </p>
                  <p className="detail-hero-subdesc">
                    Engineered for ultra-low latency, SOC2 security compliance, and 100% intellectual property ownership.
                  </p>
                  <div className="detail-hero-btns">
                    <a
                      href={`mailto:buildwithsanthosh.s.dev@gmail.com?subject=Inquiry:${encodeURIComponent(selectedSolution.title)}`}
                      className="detail-btn-primary"
                    >
                      Get started
                    </a>
                  </div>
                </div>

                <div className="detail-hero-right">
                  {selectedSolution.id === 'creative-media' || selectedSolution.title === 'Creative Media' ? (
                    <div className="hero-single-image-card creative-media-video-box">
                      <video
                        key="creative-media-video"
                        autoPlay
                        loop
                        muted={isHeroVideoMuted}
                        playsInline
                        preload="auto"
                        className="hero-card-main-img creative-video-player"
                        poster={selectedSolution.image}
                      >
                        <source src="/vedio%20ads.mp4" type="video/mp4" />
                        <source src="/vedio ads.mp4" type="video/mp4" />
                      </video>
                      <button
                        type="button"
                        className="hero-video-sound-toggle"
                        onClick={() => setIsHeroVideoMuted(!isHeroVideoMuted)}
                        aria-label={isHeroVideoMuted ? "Unmute video" : "Mute video"}
                        title={isHeroVideoMuted ? "Unmute video" : "Mute video"}
                      >
                        {isHeroVideoMuted ? <FaVolumeMute /> : <FaVolumeUp />}
                      </button>
                    </div>
                  ) : (selectedSolution.id === 'mobile-app' || selectedSolution.id === 'web-dev') ? (
                    <div className="hero-logo-only-stage">
                      {/* ONLY HD ORIGINAL LOGOS (NO BACKGROUND BOX, 3-SECOND AUTOMATIC ROTATION) */}
                      <div className={`hd-logo-view ${activeMobileOs === 'android' ? 'active-logo' : ''}`}>
                        <FaAndroid className="hd-original-logo android-hd" />
                      </div>
                      <div className={`hd-logo-view ${activeMobileOs === 'apple' ? 'active-logo' : ''}`}>
                        <FaApple className="hd-original-logo apple-hd" />
                      </div>
                    </div>
                  ) : selectedSolution.video ? (
                    <div className="hero-single-image-card">
                      <video
                        key={selectedSolution.video}
                        src={selectedSolution.video}
                        poster={selectedSolution.image}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="hero-card-main-img"
                      />
                    </div>
                  ) : (
                    <div className="hero-single-image-card">
                      <img
                        src={selectedSolution.image}
                        alt={selectedSolution.title}
                        className="hero-card-main-img"
                        loading="eager"
                      />
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* TAB NAVIGATION PILL BAR (Matches Image 1 Pill Container Format) */}
            <section className="detail-tabs-section" id="explore-features-section">
              <div className="detail-section-header">
                <h2>
                  Start conversations that get results with {selectedSolution.title}.
                </h2>
              </div>

              <div className="dimension-pills-card">
                <span className="dimension-pills-label">BROWSE BY DIMENSION:</span>
                <div className="detail-pill-tabs">
                  {selectedSolution.pages.map((pg, idx) => (
                    <button
                      key={idx}
                      className={`detail-tab-pill ${activeTab === idx ? 'active' : ''}`}
                      onClick={() => setActiveTab(idx)}
                    >
                      {pg.tabName || pg.title.replace(/^\d+\.\s*/, '')}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Feature Block 1: Active Tab Deep Dive (Matches Meta for Business Layout: Text Left, Brand Canvas Right) */}
            <section className="detail-feature-block">
              <div className="feature-block-container">
                {/* Left Text Column */}
                <div className="feature-text-col">
                  <h3 className="meta-feature-heading">
                    {selectedSolution.title}: {selectedSolution.pages[activeTab].subtitle}
                  </h3>

                  <p className="meta-feature-paragraph">
                    {selectedSolution.pages[activeTab].content}
                  </p>

                  <p className="meta-feature-paragraph">
                    Engineered for tier-1 enterprise scale, our architecture delivers sub-second load times, modular component design, and robust security protocols out of the box.
                  </p>

                  <p className="meta-feature-paragraph">
                    Clients receive complete design systems, documented API endpoints, automated testing pipelines, and 100% intellectual property ownership.
                  </p>

                  <a
                    href={`mailto:buildwithsanthosh.s.dev@gmail.com?subject=Whitepaper%20Request%20${encodeURIComponent(selectedSolution.title)}`}
                    className="meta-clean-outline-btn"
                  >
                    Request Technical Whitepaper
                  </a>
                </div>

                {/* Right Brand Depth Logo & Wordmark Showcase (Dynamic to Selected Solution Domain) */}
                <div className="feature-media-col">
                  {renderBrandDepthCanvas(selectedSolution)}
                </div>
              </div>
            </section>


            {/* Feature Block 3: Tech Ecosystem Meta Style Circular Showcase */}
            <section className="detail-feature-block meta-circle-showcase-section">
              <div className="meta-circle-showcase-container">
                {/* Left Visual Column: Large Circle Crop with Overlapping Social Card */}
                <div className="meta-circle-visual-col">
                  <div className="meta-circle-hero-wrapper">
                    <img
                      src="/logo.png"
                      alt="Santhosh S"
                      className="meta-circle-main-img"
                      loading="lazy"
                      decoding="async"
                    />

                    {/* Overlapping Social Profile Card */}
                    <div className="meta-circle-floating-card">
                      <div className="circle-card-header">
                        <div className="circle-card-avatar">
                          <img
                            src="/logo.png"
                            alt="Santhosh S"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        <div className="circle-card-info">
                          <strong>Santhosh S</strong>
                          <span>Software &amp; Web Solutions</span>
                        </div>
                        <div className="circle-card-like-btn">
                          <FaThumbsUp />
                        </div>
                      </div>

                      <div className="circle-card-btn-row">
                        <a
                          href="mailto:buildwithsanthosh.s.dev@gmail.com?subject=Direct%20Inquiry"
                          className="circle-primary-btn"
                          style={{ textDecoration: 'none' }}
                        >
                          <FaPaperPlane /> Send Message
                        </a>
                        <button className="circle-icon-btn">
                          <FaCommentDots />
                        </button>
                        <button className="circle-icon-btn">•••</button>
                      </div>

                      <div className="circle-card-details">
                        <div className="detail-line">
                          <FaEnvelope />
                          <span>buildwithsanthosh.s.dev@gmail.com</span>
                        </div>
                        <a
                          href="mailto:buildwithsanthosh.s.dev@gmail.com?subject=Consultation%20Request"
                          className="detail-line"
                          style={{ textDecoration: 'none' }}
                        >
                          <FaPaperPlane />
                          <span>Send Message</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Text Column: Title, Paragraph, Bulleted List & Pill Button */}
                <div className="meta-circle-text-col">
                  <h3 className="meta-circle-title">
                    Tech stack for {selectedSolution.title}
                  </h3>

                  <p className="meta-circle-paragraph">
                    Modern APIs and cloud-native architecture built for enterprise scale:
                  </p>

                  <ul className="meta-circle-bullets">
                    {selectedSolution.features.slice(0, 3).map((feat, idx) => (
                      <li key={idx}>
                        <span className="bullet-dot">•</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={`mailto:buildwithsanthosh.s.dev@gmail.com?subject=Consultation:${encodeURIComponent(selectedSolution.title)}`}
                    className="meta-blue-pill-btn"
                  >
                    Explore free tools
                  </a>
                </div>
              </div>
            </section>

            {/* IMAGE 2 FORMAT: 1-TO-1 EXPERT CONSULTATION SECTION */}
            <section className="google-expert-consultation-section">
              <h2 className="expert-consultation-main-title">
                Start conversations that get results with {selectedSolution.title}.
              </h2>

              <div className="expert-consultation-body">
                {/* Left Column: Interactive Phone Mockup Chat */}
                <div className="expert-phone-mockup-wrapper">
                  <div className="expert-phone-glow-circle"></div>
                  <div className="expert-phone-device">
                    {/* Realistic Smartphone Hardware Notch / Dynamic Island */}
                    <div className="phone-hardware-notch">
                      <span className="notch-camera"></span>
                      <span className="notch-speaker"></span>
                    </div>

                    {/* Realistic Smartphone Top Status Bar */}
                    <div className="expert-phone-status-bar">
                      <span className="status-time">9:41</span>
                      <div className="status-icons">
                        <FaSignal />
                        <FaWifi />
                        <FaBatteryFull />
                      </div>
                    </div>

                    <div className="expert-phone-header">
                      <div className="phone-header-title-group">
                        <span className="online-dot"></span>
                        <span className="expert-header-title">Solution Experts</span>
                      </div>
                      <button className="expert-header-close">&times;</button>
                    </div>

                    <div className="expert-phone-screen-content">
                      <div className="expert-welcome-box">
                        <span className="wave-hand-icon">👋</span>
                        <span className="welcome-small-text">Welcome back,</span>
                        <h5 className="welcome-brand-name">Software Advisory</h5>
                      </div>

                      <div className="expert-chat-bubble greeting-bubble">
                        <span>Hello!</span>
                      </div>

                      <div className="expert-chat-bubble question-bubble">
                        <span>How can we assist you with {selectedSolution.title} today?</span>
                      </div>

                      <div className="expert-chat-action-pills">
                        <button
                          className="expert-pill-btn"
                          onClick={() => window.open(`mailto:buildwithsanthosh.s.dev@gmail.com?subject=Technical%20Architecture%20Audit:${encodeURIComponent(selectedSolution.title)}`)}
                        >
                          1. Request Architecture Audit
                        </button>
                        <button
                          className="expert-pill-btn"
                          onClick={() => window.open(`mailto:buildwithsanthosh.s.dev@gmail.com?subject=Project%20Cost%20Estimate:${encodeURIComponent(selectedSolution.title)}`)}
                        >
                          2. Estimate Timeline &amp; Cost
                        </button>
                        <button
                          className="expert-pill-btn"
                          onClick={() => window.open(`mailto:buildwithsanthosh.s.dev@gmail.com?subject=Schedule%201-on-1%20Call:${encodeURIComponent(selectedSolution.title)}`)}
                        >
                          3. Book Executive Call
                        </button>
                      </div>

                      <div className="expert-input-field-row">
                        <input type="text" placeholder="Type here |" readOnly />
                        <button className="expert-send-btn">
                          <FaPaperPlane />
                        </button>
                      </div>
                    </div>

                    {/* Realistic Smartphone Bottom Home Bar */}
                    <div className="phone-home-indicator-bar">
                      <span className="home-indicator-capsule"></span>
                    </div>
                  </div>
                </div>

                {/* Right Column: Direct Contact & Booking List */}
                <div className="expert-contact-options-col">
                  <a
                    href={`mailto:buildwithsanthosh.s.dev@gmail.com?subject=Book%20Consultation%20Call:${encodeURIComponent(selectedSolution.title)}`}
                    className="expert-contact-row-card"
                    style={{ textDecoration: 'none' }}
                  >
                    <div className="expert-icon-box calendar-box">
                      <FaCalendarCheck />
                    </div>
                    <div className="expert-contact-info">
                      <h4 className="expert-contact-heading">Book your call</h4>
                      <span className="expert-contact-sub">MON-FRI, 9AM-6PM IST</span>
                    </div>
                  </a>

                  <div className="expert-contact-divider"></div>

                  <a
                    href="https://wa.me/919751809288"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="expert-contact-row-card"
                    style={{ textDecoration: 'none' }}
                  >
                    <div className="expert-icon-box phone-box">
                      <FaPhoneAlt />
                    </div>
                    <div className="expert-contact-info">
                      <h4 className="expert-contact-heading">Direct WhatsApp Voice &amp; Chat</h4>
                      <span className="expert-contact-sub">Available 24/7 (Instant Response)</span>
                    </div>
                  </a>

                  <div className="expert-contact-divider"></div>

                  <a
                    href={`mailto:buildwithsanthosh.s.dev@gmail.com?subject=Direct%20Inquiry:${encodeURIComponent(selectedSolution.title)}`}
                    className="expert-contact-row-card"
                    style={{ textDecoration: 'none' }}
                  >
                    <div className="expert-icon-box email-box">
                      <FaEnvelope />
                    </div>
                    <div className="expert-contact-info">
                      <h4 className="expert-contact-heading">Email buildwithsanthosh.s.dev@gmail.com</h4>
                      <span className="expert-contact-sub">INSTANT 24-HOUR RESPONSE GUARANTEE</span>
                    </div>
                  </a>
                </div>
              </div>
            </section>

          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="solutions-page-container">
      {/* Top Mobile Category Navigation Tabs */}
      <div className="solutions-mobile-cat-tabs">
        {['For You', 'Web Dev', 'Mobile', 'AI Studio', 'Cloud', 'Creative', 'Marketing'].map((cat, idx) => (
          <button
            key={cat}
            className={`sol-cat-tab-btn ${activeIndex === idx ? 'active' : ''}`}
            onClick={() => scrollToCard(Math.min(idx, solutions.length - 1))}
          >
            <span>{cat}</span>
          </button>
        ))}
      </div>

      {/* Horizontal Side-Scrolling Banner Carousel */}
      <div className="solutions-slider-wrapper">
        <div
          className="solutions-slider-track"
          ref={sliderRef}
          onScroll={handleScroll}
        >
          {solutions.map((item) => {
            // Coursera Exact Content-Relative Light Banner Card Formats Matching User Screenshot
            const themeConfig = {
              'web-dev': {
                bgColor: 'linear-gradient(135deg, #dcefe3 0%, #eaf7ee 50%, #d8ebd9 100%)',
                borderColor: '#bbf7d0',
                cardShadow: '0 8px 24px -4px rgba(22, 163, 74, 0.10)',
                badgeLabel: 'webnovas',
                badgeTag: 'PLUS',
                tagBg: '#0284c7',
                tagColor: '#ffffff',
                titleColor: '#0f172a',
                descColor: '#334155',
                pinkCardBg: 'linear-gradient(135deg, #0066ff 0%, #004ecc 100%)',
                pinkCardShadow: '0 16px 36px rgba(0, 102, 255, 0.35)',
                pinkOldVal: '≤100ms SLA',
                pinkVal: '99.9%',
                pinkSub: '/uptime',
                pillText: 'Effectively Sub-80ms',
                pillBg: '#facc15',
                pillColor: '#000000',
                pillBorder: '1.5px solid #000000',
                sparkleColor: '#38bdf8',
                btnBg: '#0056d2',
                btnBorder: 'none',
                btnTextColor: '#ffffff',
                btnShadow: '0 4px 14px rgba(0, 86, 210, 0.28)',
                isDarkBg: false
              },
              'mobile-app': {
                bgColor: 'linear-gradient(135deg, #faf5ff 0%, #fcf7ff 50%, #f3e8ff 100%)',
                borderColor: '#e9d5ff',
                cardShadow: '0 8px 24px -4px rgba(168, 85, 247, 0.10)',
                badgeLabel: 'webnovas',
                badgeTag: 'FOR MOBILE',
                tagBg: '#9333ea',
                tagColor: '#ffffff',
                titleColor: '#0f172a',
                descColor: '#334155',
                pinkCardBg: 'linear-gradient(135deg, #9333ea 0%, #7e22ce 100%)',
                pinkCardShadow: '0 16px 36px rgba(147, 51, 234, 0.35)',
                pinkOldVal: 'Target 60fps',
                pinkVal: '60fps',
                pinkSub: '/native',
                pillText: 'Effectively Sub-20ms',
                pillBg: '#facc15',
                pillColor: '#000000',
                pillBorder: '1.5px solid #000000',
                sparkleColor: '#c084fc',
                btnBg: '#8b5cf6',
                btnBorder: 'none',
                btnTextColor: '#ffffff',
                btnShadow: '0 4px 14px rgba(139, 92, 246, 0.28)',
                isDarkBg: false
              },
              'ai-solutions': {
                bgColor: 'linear-gradient(135deg, #eef2ff 0%, #f8faff 50%, #e0e7ff 100%)',
                borderColor: '#c7d2fe',
                cardShadow: '0 8px 24px -4px rgba(99, 102, 241, 0.10)',
                badgeLabel: 'webnovas',
                badgeTag: 'AI STUDIO',
                tagBg: '#6366f1',
                tagColor: '#ffffff',
                titleColor: '#0f172a',
                descColor: '#334155',
                pinkCardBg: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
                pinkCardShadow: '0 16px 36px rgba(99, 102, 241, 0.35)',
                pinkOldVal: 'Standard LLM',
                pinkVal: '10x',
                pinkSub: '/inference',
                pillText: 'Sub-100ms API',
                pillBg: '#facc15',
                pillColor: '#000000',
                pillBorder: '1.5px solid #000000',
                sparkleColor: '#818cf8',
                btnBg: '#6366f1',
                btnBorder: 'none',
                btnTextColor: '#ffffff',
                btnShadow: '0 4px 14px rgba(99, 102, 241, 0.28)',
                isDarkBg: false
              },
              'ai-automation': {
                bgColor: 'linear-gradient(135deg, #faf5ff 0%, #fdf8ff 50%, #f3e8ff 100%)',
                borderColor: '#e9d5ff',
                cardShadow: '0 8px 24px -4px rgba(147, 51, 234, 0.10)',
                badgeLabel: 'webnovas',
                badgeTag: 'AUTOMATION',
                tagBg: '#9333ea',
                tagColor: '#ffffff',
                titleColor: '#0f172a',
                descColor: '#334155',
                pinkCardBg: 'linear-gradient(135deg, #9333ea 0%, #7e22ce 100%)',
                pinkCardShadow: '0 16px 36px rgba(147, 51, 234, 0.35)',
                pinkOldVal: 'Manual Ops',
                pinkVal: '99.8%',
                pinkSub: '/automated',
                pillText: '100% Zero-Touch',
                pillBg: '#facc15',
                pillColor: '#000000',
                pillBorder: '1.5px solid #000000',
                sparkleColor: '#c084fc',
                btnBg: '#9333ea',
                btnBorder: 'none',
                btnTextColor: '#ffffff',
                btnShadow: '0 4px 14px rgba(147, 51, 234, 0.28)',
                isDarkBg: false
              },
              'crm-erp': {
                bgColor: 'linear-gradient(135deg, #fff7ed 0%, #fffbf5 50%, #ffedd5 100%)',
                borderColor: '#fed7aa',
                cardShadow: '0 8px 24px -4px rgba(234, 88, 12, 0.10)',
                badgeLabel: 'webnovas',
                badgeTag: 'ENTERPRISE',
                tagBg: '#ea580c',
                tagColor: '#ffffff',
                titleColor: '#0f172a',
                descColor: '#334155',
                pinkCardBg: 'linear-gradient(135deg, #ea580c 0%, #c2410c 100%)',
                pinkCardShadow: '0 16px 36px rgba(234, 88, 12, 0.35)',
                pinkOldVal: 'Legacy ERP',
                pinkVal: '40%',
                pinkSub: '/velocity',
                pillText: 'Multi-Tenant RBAC',
                pillBg: '#facc15',
                pillColor: '#000000',
                pillBorder: '1.5px solid #000000',
                sparkleColor: '#fb923c',
                btnBg: '#ea580c',
                btnBorder: 'none',
                btnTextColor: '#ffffff',
                btnShadow: '0 4px 14px rgba(234, 88, 12, 0.28)',
                isDarkBg: false
              },
              'e-commerce': {
                bgColor: 'linear-gradient(135deg, #f0fdf4 0%, #f7fef9 50%, #dcfce7 100%)',
                borderColor: '#bbf7d0',
                cardShadow: '0 8px 24px -4px rgba(22, 163, 74, 0.10)',
                badgeLabel: 'webnovas',
                badgeTag: 'COMMERCE',
                tagBg: '#16a34a',
                tagColor: '#ffffff',
                titleColor: '#0f172a',
                descColor: '#334155',
                pinkCardBg: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
                pinkCardShadow: '0 16px 36px rgba(22, 163, 74, 0.35)',
                pinkOldVal: 'Slow Checkout',
                pinkVal: '3.5x',
                pinkSub: '/sales-roi',
                pillText: 'Global POS Ready',
                pillBg: '#facc15',
                pillColor: '#000000',
                pillBorder: '1.5px solid #000000',
                sparkleColor: '#4ade80',
                btnBg: '#16a34a',
                btnBorder: 'none',
                btnTextColor: '#ffffff',
                btnShadow: '0 4px 14px rgba(22, 163, 74, 0.28)',
                isDarkBg: false
              },
              'ecommerce': {
                bgColor: 'linear-gradient(135deg, #f0fdf4 0%, #f7fef9 50%, #dcfce7 100%)',
                borderColor: '#bbf7d0',
                cardShadow: '0 8px 24px -4px rgba(22, 163, 74, 0.10)',
                badgeLabel: 'webnovas',
                badgeTag: 'COMMERCE',
                tagBg: '#16a34a',
                tagColor: '#ffffff',
                titleColor: '#0f172a',
                descColor: '#334155',
                pinkCardBg: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
                pinkCardShadow: '0 16px 36px rgba(22, 163, 74, 0.35)',
                pinkOldVal: 'Slow Checkout',
                pinkVal: '3.5x',
                pinkSub: '/sales-roi',
                pillText: 'Global POS Ready',
                pillBg: '#facc15',
                pillColor: '#000000',
                pillBorder: '1.5px solid #000000',
                sparkleColor: '#4ade80',
                btnBg: '#16a34a',
                btnBorder: 'none',
                btnTextColor: '#ffffff',
                btnShadow: '0 4px 14px rgba(22, 163, 74, 0.28)',
                isDarkBg: false
              },
              'cloud-devops': {
                bgColor: 'linear-gradient(135deg, #f0f9ff 0%, #f8fcff 50%, #e0f2fe 100%)',
                borderColor: '#bae6fd',
                cardShadow: '0 8px 24px -4px rgba(2, 132, 199, 0.10)',
                badgeLabel: 'webnovas',
                badgeTag: 'CLOUD',
                tagBg: '#0284c7',
                tagColor: '#ffffff',
                titleColor: '#0f172a',
                descColor: '#334155',
                pinkCardBg: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                pinkCardShadow: '0 16px 36px rgba(2, 132, 199, 0.35)',
                pinkOldVal: 'High Infra Cost',
                pinkVal: '99.99%',
                pinkSub: '/uptime',
                pillText: 'Zero-Downtime EKS',
                pillBg: '#facc15',
                pillColor: '#000000',
                pillBorder: '1.5px solid #000000',
                sparkleColor: '#38bdf8',
                btnBg: '#0284c7',
                btnBorder: 'none',
                btnTextColor: '#ffffff',
                btnShadow: '0 4px 14px rgba(2, 132, 199, 0.28)',
                isDarkBg: false
              },
              'creative-media': {
                bgColor: 'linear-gradient(135deg, #fdf2f8 0%, #fff7fb 50%, #fce7f3 100%)',
                borderColor: '#fbcfe8',
                cardShadow: '0 8px 24px -4px rgba(219, 39, 119, 0.10)',
                badgeLabel: 'webnovas',
                badgeTag: 'CREATIVE',
                tagBg: '#db2777',
                tagColor: '#ffffff',
                titleColor: '#0f172a',
                descColor: '#334155',
                pinkCardBg: 'linear-gradient(135deg, #db2777 0%, #be185d 100%)',
                pinkCardShadow: '0 16px 36px rgba(219, 39, 119, 0.35)',
                pinkOldVal: 'Static VFX',
                pinkVal: '4K',
                pinkSub: '/webgl-fps',
                pillText: '3D WebGL Engine',
                pillBg: '#facc15',
                pillColor: '#000000',
                pillBorder: '1.5px solid #000000',
                sparkleColor: '#f472b6',
                btnBg: '#db2777',
                btnBorder: 'none',
                btnTextColor: '#ffffff',
                btnShadow: '0 4px 14px rgba(219, 39, 119, 0.28)',
                isDarkBg: false
              },
              'digital-marketing': {
                bgColor: 'linear-gradient(135deg, #eff6ff 0%, #f8faff 50%, #dbeafe 100%)',
                borderColor: '#bfdbfe',
                cardShadow: '0 8px 24px -4px rgba(0, 86, 210, 0.10)',
                badgeLabel: 'webnovas',
                badgeTag: 'MARKETING',
                tagBg: '#0056d2',
                tagColor: '#ffffff',
                titleColor: '#0f172a',
                descColor: '#334155',
                pinkCardBg: 'linear-gradient(135deg, #0056d2 0%, #0041a3 100%)',
                pinkCardShadow: '0 16px 36px rgba(0, 86, 210, 0.35)',
                pinkOldVal: 'Low Conversion',
                pinkVal: '4.8x',
                pinkSub: '/roas-growth',
                pillText: 'Growth Engine',
                pillBg: '#facc15',
                pillColor: '#000000',
                pillBorder: '1.5px solid #000000',
                sparkleColor: '#60a5fa',
                btnBg: '#0056d2',
                btnBorder: 'none',
                btnTextColor: '#ffffff',
                btnShadow: '0 4px 14px rgba(0, 86, 210, 0.28)',
                isDarkBg: false
              }
            };

            const cfg = themeConfig[item.id] || {
              bgColor: 'linear-gradient(135deg, #e8f5ff 0%, #f4faff 60%, #e0f2fe 100%)',
              borderColor: '#bae6fd',
              cardShadow: '0 12px 36px -8px rgba(14, 165, 233, 0.12)',
              badgeLabel: 'webnovas',
              badgeTag: 'PLUS',
              tagBg: '#0056d2',
              tagColor: '#ffffff',
              titleColor: '#0f172a',
              descColor: '#334155',
              pinkCardBg: 'linear-gradient(135deg, #0066ff 0%, #004ecc 100%)',
              pinkCardShadow: '0 16px 36px rgba(0, 102, 255, 0.35)',
              pinkOldVal: '≤100ms SLA',
              pinkVal: '99.9%',
              pinkSub: '/uptime',
              pillText: 'Effectively Sub-80ms',
              pillBg: '#facc15',
              pillColor: '#000000',
              pillBorder: '1.5px solid #000000',
              sparkleColor: '#38bdf8',
              btnBg: '#0056d2',
              btnBorder: 'none',
              btnTextColor: '#ffffff',
              btnShadow: '0 4px 14px rgba(0, 86, 210, 0.28)',
              isDarkBg: false
            };

            return (
              <div
                key={item.id}
                id={item.id}
                className="coursera-banner-card-v2"
                style={{ background: cfg.bgColor, border: `1px solid ${cfg.borderColor}`, boxShadow: cfg.cardShadow, color: cfg.titleColor }}
                onClick={() => openSolutionDetails(item)}
              >
                {/* Wavy Ambient Background Overlay */}
                <div className="banner-wavy-bg-pattern"></div>

                {/* Left Content Column */}
                <div className="banner-v2-left">
                  <div className="banner-v2-brand-badge">
                    <span className="coursera-brand-logo-wrap" style={{ fontSize: '15.5px', fontWeight: '850', marginBottom: '0', display: 'inline-flex', alignItems: 'center', gap: '0.5px' }}>
                      {cfg.isDarkBg ? (
                        <span style={{ color: '#ffffff', letterSpacing: '-0.5px', fontWeight: '900' }}>webnovas</span>
                      ) : (
                        <>
                          <span className="google-letter blue">w</span>
                          <span className="google-letter red">e</span>
                          <span className="google-letter yellow">b</span>
                          <span className="google-letter blue">n</span>
                          <span className="google-letter green">o</span>
                          <span className="google-letter red">v</span>
                          <span className="google-letter blue">a</span>
                          <span className="google-letter red">s</span>
                        </>
                      )}
                      <span className="plus-tag" style={{ background: cfg.tagBg, color: cfg.tagColor, marginLeft: '6px', fontSize: '10.5px', fontWeight: '850', padding: '2px 7px', borderRadius: '4px', textTransform: 'uppercase' }}>
                        {cfg.badgeTag}
                      </span>
                    </span>
                  </div>

                  <h3 className="banner-v2-title" style={{ color: cfg.titleColor }}>{item.title}</h3>
                  <p className="banner-v2-desc" style={{ color: cfg.descColor }}>{item.description}</p>

                  <div className="banner-v2-action">
                    <button
                      onClick={(e) => { e.stopPropagation(); openSolutionDetails(item); }}
                      className="banner-v2-btn"
                      style={{ background: cfg.btnBg, border: cfg.btnBorder, color: cfg.btnTextColor, boxShadow: cfg.btnShadow }}
                    >
                      <span>{item.linkText || 'Explore Solution'}</span>
                      <FaArrowRight style={{ fontSize: '13px', marginLeft: '4px' }} />
                    </button>
                  </div>
                </div>

                {/* Right Visual Stack: Matching Screenshot Format (2x2 Tech Grid + Angled Stat Card + Yellow Pill + Sparkles) */}
                <div className="banner-v2-right-visual">
                  {/* Clean Content-Relative HD Logo for Mobile Media Screen Only */}
                  <div className="banner-mobile-rel-logo">
                    {renderSolutionOriginalLogo(item.id)}
                  </div>

                  {/* Background White Card with Brand Depth Words & 3D Floating Logos (Ultra HD) */}
                  <div className="visual-browser-window">
                    {renderBrandDepthCanvas(item)}
                  </div>

                  {/* Left Angled Glowing Badge Card */}
                  <div className="visual-pink-badge-card" style={{ background: cfg.pinkCardBg, boxShadow: cfg.pinkCardShadow }}>
                    <div className="pink-card-dots">•••</div>
                    {cfg.pinkOldVal && <div className="pink-card-old-val strikethrough">{cfg.pinkOldVal}</div>}
                    <div className="pink-card-main-val">{cfg.pinkVal}</div>
                    <div className="pink-card-sub-val">{cfg.pinkSub}</div>
                    <div className="pink-card-cursor-arrow">◄</div>
                  </div>

                  {/* Bottom-Right Floating Yellow Pill */}
                  <div className="visual-floating-yellow-pill" style={{ background: cfg.pillBg, color: cfg.pillColor, border: cfg.pillBorder }}>
                    {cfg.pillText}
                  </div>

                  {/* Sparkling Accents */}
                  <div className="visual-sparkle sparkle-top" style={{ color: cfg.sparkleColor }}>✦</div>
                  <div className="visual-sparkle sparkle-bottom" style={{ color: cfg.sparkleColor }}>✦</div>
                  <div className="visual-sparkle sparkle-right" style={{ color: cfg.sparkleColor }}>✦</div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Carousel Navigation Footer */}
        <div className="solutions-slider-footer">
          <div className="solutions-slider-dots">
            {solutions.map((_, dotIdx) => (
              <button
                key={dotIdx}
                className={`slider-dot-bar ${activeIndex === dotIdx ? 'active' : ''}`}
                onClick={() => scrollToCard(dotIdx)}
                aria-label={`Go to slide ${dotIdx + 1}`}
              />
            ))}
          </div>

          <div className="solutions-slider-arrows">
            <button
              className="slider-arrow-btn"
              onClick={handlePrev}
              disabled={activeIndex === 0}
              aria-label="Previous card"
            >
              <FaChevronLeft />
            </button>
            <button
              className="slider-arrow-btn"
              onClick={handleNext}
              disabled={activeIndex === solutions.length - 1}
              aria-label="Next card"
            >
              <FaChevronRight />
            </button>
          </div>
        </div>
      </div>

      {/* ENTERPRISE TRUST & GOAL ACTION CARDS (Software Consulting Format) */}
      <section className="enterprise-trust-section">
        <h2 className="enterprise-trust-title">Trusted by leading global enterprises and tech leaders</h2>

        {/* Logo Chips Row (Ultra HD Format) */}
        <div className="enterprise-logo-chips-row">
          <div className="logo-chip">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
            </svg>
            <span>Google Cloud</span>
          </div>

          <div className="logo-chip">
            <svg width="26" height="20" viewBox="0 0 32 20">
              <g fill="#0f62fe">
                <path d="M0 0h8v2.2H0zm0 4h8v2.2H0zm0 4h8v2.2H0zm0 4h8v2.2H0zm0 4h8v2.2H0z" />
                <path d="M12 0h8v2.2h-8zm0 4h8v2.2h-8zm0 4h8v2.2h-8zm0 4h8v2.2h-8zm0 4h8v2.2h-8z" />
                <path d="M24 0h8v2.2h-8zm0 4h8v2.2h-8zm0 4h8v2.2h-8zm0 4h8v2.2h-8zm0 4h8v2.2h-8z" />
              </g>
            </svg>
            <span>IBM Enterprise</span>
          </div>

          <div className="logo-chip">
            <svg width="22" height="22" viewBox="0 0 23 23">
              <path fill="#f25022" d="M1 1h10v10H1z" />
              <path fill="#00a4ef" d="M12 1h10v10H12z" />
              <path fill="#7fba00" d="M1 12h10v10H1z" />
              <path fill="#ffb900" d="M12 12h10v10H12z" />
            </svg>
            <span>Microsoft Azure</span>
          </div>

          <div className="logo-chip">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#10a37f">
              <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.259 23.364a6.051 6.051 0 0 0 5.7618-3.9888 5.9847 5.9847 0 0 0 3.9977-2.9 6.051 6.051 0 0 0-.7366-7.0966zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.5045 4.5045 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.47 4.47 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615l-4.8351 2.7912a4.4944 4.4944 0 0 1-6.1455-1.6463zm-1.0458-10.4573a4.474 4.474 0 0 1 2.3456-1.9723v5.6867a.7854.7854 0 0 0 .3927.6813l5.8333 3.3686-2.0152 1.1638a.0804.0804 0 0 1-.071 0l-4.8351-2.7912a4.4944 4.4944 0 0 1-1.6503-6.1369zm16.4807 4.8872l-5.8333-3.3686 2.0152-1.1638a.0804.0804 0 0 1 .071 0l4.8351 2.7912a4.4944 4.4944 0 0 1 1.6456 6.1369 4.474 4.474 0 0 1-2.3456 1.9723v-5.6867a.7854.7854 0 0 0-.388-.6813zm1.5976-3.8643l-.142-.0852-4.783-2.7582a.7712.7712 0 0 0-.7806 0l-5.8428 3.3685V8.0416a.0804.0804 0 0 1 .0332-.0615l4.8351-2.7912a4.4944 4.4944 0 0 1 6.6802 4.6606zm-12.8741-5.025a4.4755 4.4755 0 0 1 2.8764 1.0408l-.1419.0804-4.7783 2.7582a.7948.7948 0 0 0-.3927.6813v6.7369l-2.02-1.1686a.071.071 0 0 1-.038-.052V8.7188a4.5045 4.5045 0 0 1 4.4945-4.4944z" />
            </svg>
            <span>OpenAI AI</span>
          </div>

          <div className="logo-chip">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#cc785c">
              <path d="M12 2L1 21h22L12 2zm0 4.2L18.8 19H5.2L12 6.2z" />
            </svg>
            <span>Anthropic Claude</span>
          </div>

          <div className="logo-chip">
            <svg width="30" height="22" viewBox="0 0 24 16" fill="none">
              <path fill="#FF9900" d="M6.6 8.8c.4-.3.9-.5 1.5-.5.8 0 1.5.3 2 .9.5.6.8 1.4.8 2.4 0 1-.3 1.8-.8 2.4-.5.6-1.2.9-2 .9-.6 0-1.1-.2-1.5-.5v.4H5.1V5.7h1.5v3.1zm-.1 3c0 .6.2 1.1.5 1.5.3.4.8.6 1.3.6.5 0 1-.2 1.3-.6.3-.4.5-.9.5-1.5 0-.6-.2-1.1-.5-1.5-.3-.4-.8-.6-1.3-.6-.5 0-1 .2-1.3.6-.3.4-.5.9-.5 1.5z" />
              <path fill="#232F3E" d="M11.9 14.8l-1.6-9.1h1.5l1 6.5 1.1-6.5h1.3l1.1 6.5 1-6.5h1.5l-1.6 9.1h-1.4l-1.1-6.3-1.1 6.3h-1.3z" />
              <path fill="#FF9900" d="M1.5 15.5c4.7 3.5 11.5 5.3 17.4 2.5 1-.5 2-1.1 2.8-1.8-1.2 0-2.4-.1-3.6-.3-5.2-.8-10.3-2.8-14.8-5.6" />
            </svg>
            <span>AWS Cloud</span>
          </div>

          <div className="logo-chip">
            <svg width="25" height="25" viewBox="0 0 24 24" fill="#2496ed">
              <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.186v1.887c0 .102.083.185.185.185zm-2.954-2.258h2.119a.186.186 0 00.185-.186V6.747a.186.186 0 00-.185-.185h-2.119a.186.186 0 00-.186.185v1.887c0 .103.083.186.186.186zm0 4.516h2.119a.186.186 0 00.185-.185v-1.887a.186.186 0 00-.185-.186h-2.119a.186.186 0 00-.186.186v1.887c0 .102.083.185.186.185zm-2.956 0h2.119a.186.186 0 00.186-.185v-1.887a.186.186 0 00-.186-.186H8.073a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm0-2.258h2.119a.186.186 0 00.186-.186V9.006a.186.186 0 00-.186-.186H8.073a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm-2.955 0h2.119a.186.186 0 00.186-.186V9.006a.186.186 0 00-.186-.186H5.118a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm0 2.258h2.119a.186.186 0 00.186-.185v-1.887a.186.186 0 00-.186-.186H5.118a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm-2.955 0h2.119a.186.186 0 00.186-.185v-1.887a.186.186 0 00-.186-.186H2.163a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm18.398-3.088c-.378-.266-.889-.427-1.579-.427-.291 0-.585.033-.878.093a4.2 4.2 0 00-.916-1.554 4.095 4.095 0 00-1.748-1.077l-.24-.067-.14.208c-.461.684-.693 1.547-.693 2.569 0 .193.008.389.026.586l.019.213-.207.054c-.675.176-1.282.493-1.802.943l-.004.004a.186.186 0 00-.022.022l-.128.125h-8.88a.186.186 0 00-.186.186v.217C.324 13.064 0 14.887 0 17.027c0 3.844 3.738 5.753 9.426 5.753 5.372 0 9.245-2.073 10.378-5.836a4.872 4.872 0 001.76-1.705l.135-.214-.234-.097c-.365-.152-.705-.226-1.01-.226a.82.82 0 00-.236.037l-.146.045.028-.15c.089-.472.134-.949.134-1.42 0-.901-.157-1.776-.467-2.604z" />
            </svg>
            <span>Docker Containers</span>
          </div>

          {/* App Development Logos */}
          <div className="logo-chip">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#007AFF">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.32c.67-.82 1.12-1.96.99-3.1-.97.04-2.14.65-2.83 1.45-.62.72-1.16 1.88-1.01 3 1.08.08 2.18-.53 2.85-1.35z" />
            </svg>
            <span>iOS &amp; Mobile Apps</span>
          </div>

          <div className="logo-chip">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#3DDC84">
              <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993s-.4482.9997-.9993.9997zm-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993s-.4482.9997-.9993.9997zm11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1523-.5676.416.416 0 00-.5676.1523l-2.0223 3.5028c-1.4284-.6528-3.0457-1.016-4.7896-1.016-1.7439 0-3.3612.3632-4.7896 1.016l-2.0223-3.5028a.416.416 0 00-.5676-.1523.416.416 0 00-.1523.5676l1.9973 3.4592c-3.1558 1.7188-5.3217 4.8872-5.6083 8.6534h21.6835c-.2866-3.7662-2.4525-6.9346-5.6083-8.6534z" />
            </svg>
            <span>Android Dev</span>
          </div>

          <div className="logo-chip">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#61DAFB" strokeWidth="2">
              <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(30 12 12)" />
              <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(90 12 12)" />
              <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(150 12 12)" />
              <circle cx="12" cy="12" r="1.8" fill="#61DAFB" />
            </svg>
            <span>React Native</span>
          </div>

          {/* Marketing Logos */}
          <div className="logo-chip">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="20" x2="18" y2="10" />
              <line x1="12" y1="20" x2="12" y2="4" />
              <line x1="6" y1="20" x2="6" y2="14" />
              <polyline points="4 6 11 2 15 5 21 1" />
            </svg>
            <span>SEO &amp; Growth</span>
          </div>

          <div className="logo-chip">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M14.5 3L4 13.5L8.5 18L19 7.5L14.5 3Z" fill="#FBBC04" />
              <path d="M19 7.5L14.5 3L18.5 1.5C19.5 1 20.5 1.5 21 2.5L22.5 5.5C23 6.5 22.5 7.5 21.5 8L19 7.5Z" fill="#EA4335" />
              <circle cx="6" cy="16" r="3.5" fill="#4285F4" />
            </svg>
            <span>Performance Ultra-Fast Engines</span>
          </div>

          {/* Creative Media Logos */}
          <div className="logo-chip">
            <svg width="18" height="22" viewBox="0 0 38 57" fill="none">
              <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38H19V28.5Z" fill="#1ABCFE" />
              <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83" />
              <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262" />
              <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E" />
              <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF" />
            </svg>
            <span>Figma UI/UX</span>
          </div>

          <div className="logo-chip">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#A855F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
              <line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
            <span>Motion &amp; 3D Media</span>
          </div>

          <div className="logo-chip">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#FF0000">
              <path d="M13.966 22H24V2H13.966v20zM0 22h10.034V2H0v20zM6.55 12.444l2.096 5.867H6.974l-.568-1.742H4.148l-.512 1.742H2.036L4.17 12.444h2.38zm10.74 0c1.867 0 3.167 1.096 3.167 3.013 0 2.015-1.442 3.167-3.238 3.167-1.724 0-3.013-1.04-3.013-2.97 0-2.052 1.41-3.21 3.084-3.21zm-4.887 0h2.096v5.867h-2.096v-5.867z" />
            </svg>
            <span>Creative Suite</span>
          </div>
        </div>

        {/* 3 Goal Action Cards Row (Exact Coursera Screenshot Format Match) */}
        <div className="enterprise-action-cards-grid">
          <div className="action-goal-card" onClick={() => openSolutionDetails(solutions[0])}>
            <div className="goal-card-left">
              <h4>Launch a New Software Platform</h4>
              <span className="goal-card-sub">Full-Stack Web &amp; Mobile Systems</span>
            </div>
            <div className="coursera-card-art-wrap">
              <div className="coursera-art-sheet"></div>
              <div className="coursera-art-streaks"></div>
              <div className="coursera-blue-line-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0041d0" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="13" rx="2"></rect>
                  <path d="M12 17v4m-3 0h6"></path>
                  <circle cx="16" cy="10" r="2"></circle>
                </svg>
              </div>
            </div>
          </div>

          <div className="action-goal-card" onClick={() => openSolutionDetails(solutions[0])}>
            <div className="goal-card-left">
              <h4>1-on-1 Technical Advisory</h4>
              <span className="goal-card-sub">Architecture &amp; Code Quality Audit</span>
            </div>
            <div className="coursera-card-art-wrap">
              <div className="coursera-art-sheet"></div>
              <div className="coursera-art-streaks"></div>
              <div className="coursera-blue-line-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0041d0" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 18l4-7 4 4 4-7 4 10H4z"></path>
                  <path d="M14 11l2 3.5"></path>
                </svg>
              </div>
            </div>
          </div>

          <div className="action-goal-card" onClick={() => openSolutionDetails(solutions[2])}>
            <div className="goal-card-left">
              <h4>Deploy Autonomous AI Agents</h4>
              <span className="goal-card-sub">LLM Automation &amp; Cloud Pipelines</span>
            </div>
            <div className="coursera-card-art-wrap">
              <div className="coursera-art-sheet"></div>
              <div className="coursera-art-streaks"></div>
              <div className="coursera-blue-line-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0041d0" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10L12 4 2 10l10 6 10-6z"></path>
                  <path d="M6 12.5V17c0 1.66 2.69 3 6 3s6-1.34 6-3v-4.5"></path>
                  <path d="M22 10v6"></path>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Enterprise Solutions Grid (Tailored for Global & Enterprise Clients) */}
      <div className="coursera-trending-section">
        <h2 className="coursera-trending-title">Trending Solutions</h2>

        <div className="coursera-trending-grid">
          {/* Column 1: Web & Software Engineering */}
          <div className="coursera-trending-col">
            <h3 className="coursera-col-header" onClick={() => openSolutionDetails(solutions[0])}>
              <span>Web &amp; Software Engineering</span>
              <span className="coursera-col-arrow">&rarr;</span>
            </h3>

            <div className="coursera-col-cards-list">
              <div className="coursera-item-card" onClick={() => openSolutionDetails(solutions[0])}>
                <div className="coursera-logo-badge badge-web">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#00D8FF" strokeWidth="1.8" className="tech-badge-svg">
                    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" />
                    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(90 12 12)" />
                    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(150 12 12)" />
                    <circle cx="12" cy="12" r="2.2" fill="#00D8FF" />
                  </svg>
                </div>
                <div className="coursera-item-info">
                  <div className="coursera-item-brand">
                    <FaCode style={{ color: '#0056d2', fontSize: '12px' }} /> Next.js 15 / React 19
                  </div>
                  <h4 className="coursera-item-title">Enterprise Web Architecture &amp; SaaS</h4>
                  <div className="coursera-item-meta">
                    <span className="coursera-meta-type">Full-Scale Engineering</span>
                    <span className="coursera-meta-rating">&middot; <span className="star-icon">&#9733;</span> <span className="rating-num">99.99% SLA</span></span>
                  </div>
                </div>
                <div className="coursera-card-action">
                  <FaArrowRight className="coursera-card-arrow-icon" />
                </div>
              </div>

              <div className="coursera-item-card" onClick={() => openSolutionDetails(solutions[1])}>
                <div className="coursera-logo-badge badge-mobile">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="tech-badge-svg">
                    <path fill="#02569B" d="M14.314 0L2.3 12l3.69 3.69L21.694 0h-7.38z" />
                    <path fill="#0175C2" d="M14.314 11.077L7.846 17.545l3.69 3.69 2.778-2.778 7.38-7.38h-7.38z" />
                    <path fill="#29B6F6" d="M11.536 21.235l2.778 2.765h7.38l-6.468-6.455-3.69 3.69z" />
                  </svg>
                </div>
                <div className="coursera-item-info">
                  <div className="coursera-item-brand">
                    <FaApple style={{ fontSize: '13px', color: '#1f1f1f' }} /> Native iOS &amp; Android Core
                  </div>
                  <h4 className="coursera-item-title">Cross-Platform Mobile App Systems</h4>
                  <div className="coursera-item-meta">
                    <span className="coursera-meta-type">React Native &amp; Swift</span>
                    <span className="coursera-meta-rating">&middot; <span className="star-icon">&#9733;</span> <span className="rating-num">120 FPS</span></span>
                  </div>
                </div>
                <div className="coursera-card-action">
                  <FaArrowRight className="coursera-card-arrow-icon" />
                </div>
              </div>

              <div className="coursera-item-card" onClick={() => openSolutionDetails(solutions[4])}>
                <div className="coursera-logo-badge badge-commerce">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="tech-badge-svg">
                    <path fill="#96BF48" d="M21.5 6.2c-.2-.4-.6-.7-1.1-.7H6.2L5.4 2.3C5.2 1.5 4.5 1 3.7 1H1.5C.7 1 0 1.7 0 2.5S.7 4 1.5 4h1.4l3.1 12.3c.3.9 1 1.5 1.9 1.6l10.8-.2c.8 0 1.6-.5 1.9-1.3L22 7.3c.1-.4.1-.8-.5-1.1z" />
                    <circle cx="8.5" cy="20.5" r="1.8" fill="#5E8E3E" />
                    <circle cx="17.5" cy="20.5" r="1.8" fill="#5E8E3E" />
                  </svg>
                </div>
                <div className="coursera-item-info">
                  <div className="coursera-item-brand">
                    <FaShoppingCart style={{ color: '#16a34a', fontSize: '12px' }} /> Shopify Plus &amp; Stripe
                  </div>
                  <h4 className="coursera-item-title">Headless Commerce &amp; Global Stores</h4>
                  <div className="coursera-item-meta">
                    <span className="coursera-meta-type">Global Multi-Currency</span>
                    <span className="coursera-meta-rating">&middot; <span className="star-icon">&#9733;</span> <span className="rating-num">+35% AOV</span></span>
                  </div>
                </div>
                <div className="coursera-card-action">
                  <FaArrowRight className="coursera-card-arrow-icon" />
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: AI & Data Systems */}
          <div className="coursera-trending-col">
            <h3 className="coursera-col-header" onClick={() => openSolutionDetails(solutions[2])}>
              <span>AI &amp; Data Systems</span>
              <span className="coursera-col-arrow">&rarr;</span>
            </h3>

            <div className="coursera-col-cards-list">
              <div className="coursera-item-card" onClick={() => openSolutionDetails(solutions[2])}>
                <div className="coursera-logo-badge badge-ai">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="#10A37F" className="tech-badge-svg">
                    <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.259 23.364a6.051 6.051 0 0 0 5.7618-3.9888 5.9847 5.9847 0 0 0 3.9977-2.9 6.051 6.051 0 0 0-.7366-7.0966zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.5045 4.5045 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.47 4.47 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615l-4.8351 2.7912a4.4944 4.4944 0 0 1-6.1455-1.6463zm-1.0458-10.4573a4.474 4.474 0 0 1 2.3456-1.9723v5.6867a.7854.7854 0 0 0 .3927.6813l5.8333 3.3686-2.0152 1.1638a.0804.0804 0 0 1-.071 0l-4.8351-2.7912a4.4944 4.4944 0 0 1-1.6503-6.1369zm16.4807 4.8872l-5.8333-3.3686 2.0152-1.1638a.0804.0804 0 0 1 .071 0l4.8351 2.7912a4.4944 4.4944 0 0 1 1.6456 6.1369 4.474 4.474 0 0 1-2.3456 1.9723v-5.6867a.7854.7854 0 0 0-.388-.6813zm1.5976-3.8643l-.142-.0852-4.783-2.7582a.7712.7712 0 0 0-.7806 0l-5.8428 3.3685V8.0416a.0804.0804 0 0 1 .0332-.0615l4.8351-2.7912a4.4944 4.4944 0 0 1 6.6802 4.6606zm-12.8741-5.025a4.4755 4.4755 0 0 1 2.8764 1.0408l-.1419.0804-4.7783 2.7582a.7948.7948 0 0 0-.3927.6813v6.7369l-2.02-1.1686a.071.071 0 0 1-.038-.052V8.7188a4.5045 4.5045 0 0 1 4.4945-4.4944z" />
                  </svg>
                </div>
                <div className="coursera-item-info">
                  <div className="coursera-item-brand">
                    <FaBrain style={{ color: '#9333ea', fontSize: '12px' }} /> Autonomous LLM Workflows
                  </div>
                  <h4 className="coursera-item-title">Autonomous AI Agents &amp; RAG Systems</h4>
                  <div className="coursera-item-meta">
                    <span className="coursera-meta-type">Multi-Agent LangGraph</span>
                    <span className="coursera-meta-rating">&middot; <span className="star-icon">&#9733;</span> <span className="rating-num">10x Speed</span></span>
                  </div>
                </div>
                <div className="coursera-card-action">
                  <FaArrowRight className="coursera-card-arrow-icon" />
                </div>
              </div>

              <div className="coursera-item-card" onClick={() => openSolutionDetails(solutions[3])}>
                <div className="coursera-logo-badge badge-crm">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="#00A1E0" className="tech-badge-svg">
                    <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
                  </svg>
                </div>
                <div className="coursera-item-info">
                  <div className="coursera-item-brand">
                    <FaChartLine style={{ color: '#ea580c', fontSize: '12px' }} /> Enterprise BI &amp; ERP
                  </div>
                  <h4 className="coursera-item-title">CRM &amp; ERP Enterprise Dashboards</h4>
                  <div className="coursera-item-meta">
                    <span className="coursera-meta-type">Multi-Tenant RBAC</span>
                    <span className="coursera-meta-rating">&middot; <span className="star-icon">&#9733;</span> <span className="rating-num">Live Sync</span></span>
                  </div>
                </div>
                <div className="coursera-card-action">
                  <FaArrowRight className="coursera-card-arrow-icon" />
                </div>
              </div>

              <div className="coursera-item-card" onClick={() => openSolutionDetails(solutions[5])}>
                <div className="coursera-logo-badge badge-cloud">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="#2496ED" className="tech-badge-svg">
                    <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.186v1.887c0 .102.083.185.185.185zm-2.954-2.258h2.119a.186.186 0 00.185-.186V6.747a.186.186 0 00-.185-.185h-2.119a.186.186 0 00-.186.185v1.887c0 .103.083.186.186.186zm0 4.516h2.119a.186.186 0 00.185-.185v-1.887a.186.186 0 00-.185-.186h-2.119a.186.186 0 00-.186.186v1.887c0 .102.083.185.186.185zm-2.956 0h2.119a.186.186 0 00.186-.185v-1.887a.186.186 0 00-.186-.186H8.073a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm0-2.258h2.119a.186.186 0 00.186-.186V9.006a.186.186 0 00-.186-.186H8.073a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm-2.955 0h2.119a.186.186 0 00.186-.186V9.006a.186.186 0 00-.186-.186H5.118a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm0 2.258h2.119a.186.186 0 00.186-.185v-1.887a.186.186 0 00-.186-.186H5.118a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm-2.955 0h2.119a.186.186 0 00.186-.185v-1.887a.186.186 0 00-.186-.186H2.163a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm18.398-3.088c-.378-.266-.889-.427-1.579-.427-.291 0-.585.033-.878.093a4.2 4.2 0 00-.916-1.554 4.095 4.095 0 00-1.748-1.077l-.24-.067-.14.208c-.461.684-.693 1.547-.693 2.569 0 .193.008.389.026.586l.019.213-.207.054c-.675.176-1.282.493-1.802.943l-.004.004a.186.186 0 00-.022.022l-.128.125h-8.88a.186.186 0 00-.186.186v.217C.324 13.064 0 14.887 0 17.027c0 3.844 3.738 5.753 9.426 5.753 5.372 0 9.245-2.073 10.378-5.836a4.872 4.872 0 001.76-1.705l.135-.214-.234-.097c-.365-.152-.705-.226-1.01-.226a.82.82 0 00-.236.037l-.146.045.028-.15c.089-.472.134-.949.134-1.42 0-.901-.157-1.776-.467-2.604z" />
                  </svg>
                </div>
                <div className="coursera-item-info">
                  <div className="coursera-item-brand">
                    <FaCloud style={{ color: '#0284c7', fontSize: '12px' }} /> AWS / GCP / Kubernetes
                  </div>
                  <h4 className="coursera-item-title">Cloud Infrastructure &amp; DevOps Pipelines</h4>
                  <div className="coursera-item-meta">
                    <span className="coursera-meta-type">Terraform IaC &amp; CI/CD</span>
                    <span className="coursera-meta-rating">&middot; <span className="star-icon">&#9733;</span> <span className="rating-num">Zero Downtime</span></span>
                  </div>
                </div>
                <div className="coursera-card-action">
                  <FaArrowRight className="coursera-card-arrow-icon" />
                </div>
              </div>
            </div>
          </div>

          {/* Column 3: Growth & Management */}
          <div className="coursera-trending-col">
            <h3 className="coursera-col-header" onClick={() => openSolutionDetails(solutions[6])}>
              <span>Growth &amp; Management</span>
              <span className="coursera-col-arrow">&rarr;</span>
            </h3>

            <div className="coursera-col-cards-list">
              <div className="coursera-item-card" onClick={() => openSolutionDetails(solutions[6])}>
                <div className="coursera-logo-badge badge-seo">
                  <svg width="28" height="28" viewBox="0 0 24 24" className="tech-badge-svg">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                  </svg>
                </div>
                <div className="coursera-item-info">
                  <div className="coursera-item-brand">
                    <FaBullseye style={{ color: '#2563eb', fontSize: '12px' }} /> GA4 &amp; Server-Side sGTM
                  </div>
                  <h4 className="coursera-item-title">Performance Growth &amp; Technical SEO</h4>
                  <div className="coursera-item-meta">
                    <span className="coursera-meta-type">Data Attribution Engine</span>
                    <span className="coursera-meta-rating">&middot; <span className="star-icon">&#9733;</span> <span className="rating-num">5x ROAS</span></span>
                  </div>
                </div>
                <div className="coursera-card-action">
                  <FaArrowRight className="coursera-card-arrow-icon" />
                </div>
              </div>

              <div className="coursera-item-card" onClick={() => openSolutionDetails(solutions[7])}>
                <div className="coursera-logo-badge badge-motion">
                  <svg width="22" height="30" viewBox="0 0 38 57" fill="none" className="tech-badge-svg">
                    <path d="M19 28.5C19 23.3 23.3 19 28.5 19s9.5 4.3 9.5 9.5-4.3 9.5-9.5 9.5H19V28.5z" fill="#1ABCFE" />
                    <path d="M0 47.5C0 42.3 4.3 38 9.5 38H19v9.5c0 5.2-4.3 9.5-9.5 9.5S0 52.7 0 47.5z" fill="#0ACF83" />
                    <path d="M19 0v19h9.5c5.2 0 9.5-4.3 9.5-9.5S33.7 0 28.5 0H19z" fill="#FF7262" />
                    <path d="M0 9.5C0 14.7 4.3 19 9.5 19H19V0H9.5C4.3 0 0 4.3 0 9.5z" fill="#F24E1E" />
                    <path d="M0 28.5C0 33.7 4.3 38 9.5 38H19V19H9.5C4.3 19 0 23.3 0 28.5z" fill="#A259FF" />
                  </svg>
                </div>
                <div className="coursera-item-info">
                  <div className="coursera-item-brand">
                    <FaCubes style={{ color: '#db2777', fontSize: '12px' }} /> 3D WebGL &amp; Lottie Motion
                  </div>
                  <h4 className="coursera-item-title">Motion &amp; 3D Interactive Media Assets</h4>
                  <div className="coursera-item-meta">
                    <span className="coursera-meta-type">4K Production Suite</span>
                    <span className="coursera-meta-rating">&middot; <span className="star-icon">&#9733;</span> <span className="rating-num">+300% Eng</span></span>
                  </div>
                </div>
                <div className="coursera-card-action">
                  <FaArrowRight className="coursera-card-arrow-icon" />
                </div>
              </div>

              <div className="coursera-item-card" onClick={() => openSolutionDetails(solutions[0])}>
                <div className="coursera-logo-badge badge-audit">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0056d2" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="tech-badge-svg">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                    <polyline points="9 12 11 14 15 10"></polyline>
                  </svg>
                </div>
                <div className="coursera-item-info">
                  <div className="coursera-item-brand">
                    <FaHandshake style={{ color: '#0056d2', fontSize: '12px' }} /> Senior Principal Architect
                  </div>
                  <h4 className="coursera-item-title">Enterprise Architecture &amp; Code Audit</h4>
                  <div className="coursera-item-meta">
                    <span className="coursera-meta-type">US/EU Timezone Overlap</span>
                    <span className="coursera-meta-rating">&middot; <span className="star-icon">&#9733;</span> <span className="rating-num">100% IP</span></span>
                  </div>
                </div>
                <div className="coursera-card-action">
                  <FaArrowRight className="coursera-card-arrow-icon" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Global Client Engineering Standards & Delivery Framework */}
      <section className="advance-expertise-section">
        <div className="advance-expertise-coursera-wrap">
          {/* Top 2-Column Row: Header & Value Pillars on Left, Premium Visual on Right */}
          <div className="advance-expertise-top-row">
            <div className="advance-expertise-top-left">
              <h2 className="advance-expertise-clean-title">
                High-Velocity Engineering Tailored for Global Clients
              </h2>

              <ul className="advance-expertise-clean-list">
                <li>Architect scalable web and mobile software for enterprise performance</li>
                <li>Collaborate directly with senior engineers with seamless timezone overlap</li>
                <li>Retain 100% intellectual property, clean Git code, and CI/CD pipelines</li>
                <li>Deploy secure cloud and autonomous AI solutions with guaranteed SLAs</li>
              </ul>
            </div>

            <div className="advance-expertise-top-right">
              <div className="advance-expertise-clean-img-wrap">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85"
                  alt="High-Velocity Engineering Tailored for Global Clients"
                  className="advance-expertise-clean-img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>

          {/* Bottom Row: Solution Suite Summary & Direct Consultation CTA */}
          <div className="advance-expertise-bottom-row">
            <div className="advance-expertise-series-header">
              <h3 className="advance-expertise-series-title">
                Full-Cycle Solution Delivery Suite — From Blueprint to Production
              </h3>
              <span className="advance-expertise-new-badge">
                <span className="star-icon">&#10022;</span> Enterprise SLA &amp; NDA Protected
              </span>
            </div>

            <p className="advance-expertise-bottom-desc">
              We architect, engineer, and deploy high-performance web systems, enterprise AI agent pipelines, and global cloud infrastructure for international founders and scale-ups. Every engagement includes complete technical documentation, audited security guardrails, production telemetry, and dedicated post-launch support.
            </p>

            <a
              href="mailto:buildwithsanthosh.s.dev@gmail.com?subject=Enterprise%20Software%20Advisory%20Inquiry"
              className="advance-expertise-show-more-btn"
            >
              Schedule Discovery Call &rarr;
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
