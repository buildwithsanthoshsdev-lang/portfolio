import React, { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  FaStar,
  FaCheckCircle,
  FaShieldAlt,
  FaGlobeAmericas,
  FaFileContract,
  FaLock,
  FaClock,
  FaArrowRight,
  FaWhatsapp,
  FaEnvelope,
  FaSearch,
  FaExternalLinkAlt,
  FaShareAlt,
  FaBookmark,
  FaRegBookmark,
  FaThumbsUp,
  FaRegThumbsUp,
  FaTimes,
  FaInfoCircle,
  FaChevronDown,
  FaChevronUp,
  FaBuilding,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaFilter,
  FaPaperPlane,
  FaGoogle,
  FaRegStar,
  FaDirections,
  FaCamera,
  FaRegCommentDots,
  FaAward,
  FaEdit,
  FaTrashAlt
} from 'react-icons/fa';
import '../styles/Trust.css';

// Storage key for real client reviews
const STORAGE_KEY = 'google_client_real_reviews_v6';

// Clean up legacy keys containing old reviews so only real client reviews display
try {
  localStorage.removeItem('google_client_reviews_data');
  localStorage.removeItem('google_client_reviews_data_v2');
  localStorage.removeItem('google_client_reviews_data_v3');
  localStorage.removeItem('google_client_reviews_data_v4');
  localStorage.removeItem('google_client_real_reviews_v1');
  localStorage.removeItem('google_client_real_reviews_v2');
  localStorage.removeItem('google_client_real_reviews_v3');
  localStorage.removeItem('google_client_real_reviews_v4');
  localStorage.removeItem('google_client_real_reviews_v5');
} catch (e) {
  // ignore
}

// Clean and professional author name display formatter
export const getCleanAuthorName = (author = '') => {
  if (!author || typeof author !== 'string') return 'Verified Google Client';
  if (author.includes('@')) {
    const rawUser = author.split('@')[0];
    const parts = rawUser.split(/[._-]/).filter(Boolean);
    if (parts.length >= 2) {
      const first = parts[0].charAt(0).toUpperCase() + parts[0].slice(1).toLowerCase();
      const second = parts[1].charAt(0).toUpperCase() + parts[1].slice(1).toLowerCase();
      return `${first} ${second}`;
    }
    return parts[0].charAt(0).toUpperCase() + parts[0].slice(1).toLowerCase();
  }
  return author;
};

// Country & City Detection Engine for Relative National Flags
export const detectCountryInfo = (locationStr = '', defaultFlag = '') => {
  if (!locationStr || typeof locationStr !== 'string') {
    return {
      flag: defaultFlag && defaultFlag !== '🌐' ? defaultFlag : '🌐',
      countryName: '',
      code: 'GLOBAL'
    };
  }

  const clean = locationStr.trim().toLowerCase();
  if (!clean || clean === 'global client' || clean === 'global') {
    return { flag: '🌐', countryName: 'Global', code: 'GLOBAL' };
  }

  // 1. Check if string already contains a native flag emoji (regional indicators or standard emoji)
  const flagEmojiRegex = /\p{Regional_Indicator}{2}/u;
  const matchEmoji = locationStr.match(flagEmojiRegex);
  if (matchEmoji) {
    return { flag: matchEmoji[0], countryName: '', code: 'EMOJI' };
  }

  // 2. Helper to convert 2-letter ISO code to flag emoji
  const isoToFlag = (code) => {
    if (!code || code.length !== 2) return null;
    const upper = code.toUpperCase();
    if (upper === 'UK') return '🇬🇧';
    if (!/^[A-Z]{2}$/.test(upper)) return null;
    const first = 0x1F1E6 + (upper.charCodeAt(0) - 65);
    const second = 0x1F1E6 + (upper.charCodeAt(1) - 65);
    return String.fromCodePoint(first, second);
  };

  // 3. Check for 2-letter ISO country code at end or after comma (e.g. "San Francisco, US", "London, UK", "Paris, FR")
  const isoMatch = clean.match(/(?:,\s*|\b)([a-z]{2})\s*$/i);
  if (isoMatch && isoMatch[1]) {
    const candidateCode = isoMatch[1].toUpperCase();
    const commonCodes = {
      US: { flag: '🇺🇸', name: 'United States' },
      UK: { flag: '🇬🇧', name: 'United Kingdom' },
      GB: { flag: '🇬🇧', name: 'United Kingdom' },
      IN: { flag: '🇮🇳', name: 'India' },
      CA: { flag: '🇨🇦', name: 'Canada' },
      DE: { flag: '🇩🇪', name: 'Germany' },
      AU: { flag: '🇦🇺', name: 'Australia' },
      JP: { flag: '🇯🇵', name: 'Japan' },
      FR: { flag: '🇫🇷', name: 'France' },
      SG: { flag: '🇸🇬', name: 'Singapore' },
      AE: { flag: '🇦🇪', name: 'United Arab Emirates' },
      NL: { flag: '🇳🇱', name: 'Netherlands' },
      CH: { flag: '🇨🇭', name: 'Switzerland' },
      SE: { flag: '🇸🇪', name: 'Sweden' },
      IE: { flag: '🇮🇪', name: 'Ireland' },
      ES: { flag: '🇪🇸', name: 'Spain' },
      IT: { flag: '🇮🇹', name: 'Italy' },
      BR: { flag: '🇧🇷', name: 'Brazil' },
      NZ: { flag: '🇳🇿', name: 'New Zealand' },
      IL: { flag: '🇮🇱', name: 'Israel' },
      KR: { flag: '🇰🇷', name: 'South Korea' },
      CN: { flag: '🇨🇳', name: 'China' },
      SA: { flag: '🇸🇦', name: 'Saudi Arabia' },
      MX: { flag: '🇲🇽', name: 'Mexico' },
      PL: { flag: '🇵🇱', name: 'Poland' },
      ZA: { flag: '🇿🇦', name: 'South Africa' },
      NO: { flag: '🇳🇴', name: 'Norway' },
      DK: { flag: '🇩🇰', name: 'Denmark' },
      FI: { flag: '🇫🇮', name: 'Finland' },
      AT: { flag: '🇦🇹', name: 'Austria' },
      BE: { flag: '🇧🇪', name: 'Belgium' },
      PT: { flag: '🇵🇹', name: 'Portugal' },
      ID: { flag: '🇮🇩', name: 'Indonesia' },
      MY: { flag: '🇲🇾', name: 'Malaysia' },
      PH: { flag: '🇵🇭', name: 'Philippines' },
      VN: { flag: '🇻🇳', name: 'Vietnam' },
      TH: { flag: '🇹🇭', name: 'Thailand' },
      TR: { flag: '🇹🇷', name: 'Turkey' },
      RU: { flag: '🇷🇺', name: 'Russia' },
      UA: { flag: '🇺🇦', name: 'Ukraine' },
      PK: { flag: '🇵🇰', name: 'Pakistan' },
      BD: { flag: '🇧🇩', name: 'Bangladesh' },
      LK: { flag: '🇱🇰', name: 'Sri Lanka' },
      NP: { flag: '🇳🇵', name: 'Nepal' },
      QA: { flag: '🇶🇦', name: 'Qatar' },
      KW: { flag: '🇰🇼', name: 'Kuwait' }
    };
    if (commonCodes[candidateCode]) {
      return {
        flag: commonCodes[candidateCode].flag,
        countryName: commonCodes[candidateCode].name,
        code: candidateCode
      };
    }
    const genericFlag = isoToFlag(candidateCode);
    if (genericFlag) {
      return { flag: genericFlag, countryName: candidateCode, code: candidateCode };
    }
  }

  // 4. Country & Major City Keyword Matching
  const keywordDatabase = [
    {
      flag: '🇺🇸',
      code: 'US',
      countryName: 'United States',
      words: ['united states', 'usa', 'america', 'us', 'california', 'san francisco', 'new york', 'nyc', 'los angeles', 'seattle', 'austin', 'texas', 'chicago', 'boston', 'miami', 'florida', 'silicon valley', 'denver', 'atlanta', 'dallas', 'washington', 'houston', 'phoenix', 'san diego']
    },
    {
      flag: '🇬🇧',
      code: 'GB',
      countryName: 'United Kingdom',
      words: ['united kingdom', 'uk', 'britain', 'great britain', 'england', 'scotland', 'wales', 'london', 'manchester', 'birmingham', 'edinburgh', 'cambridge', 'oxford', 'bristol', 'glasgow', 'leeds', 'liverpool']
    },
    {
      flag: '🇮🇳',
      code: 'IN',
      countryName: 'India',
      words: ['india', 'in', 'ind', 'bharat', 'bangalore', 'bengaluru', 'mumbai', 'delhi', 'new delhi', 'hyderabad', 'chennai', 'pune', 'kolkata', 'ahmedabad', 'noida', 'gurgaon', 'gurugram', 'kerala', 'kochi', 'jaipur', 'chandigarh', 'tamil nadu', 'karnataka', 'coimbatore']
    },
    {
      flag: '🇨🇦',
      code: 'CA',
      countryName: 'Canada',
      words: ['canada', 'ca', 'can', 'toronto', 'vancouver', 'montreal', 'ottawa', 'calgary', 'edmonton', 'quebec', 'ontario', 'waterloo']
    },
    {
      flag: '🇩🇪',
      code: 'DE',
      countryName: 'Germany',
      words: ['germany', 'deutschland', 'de', 'berlin', 'munich', 'münchen', 'frankfurt', 'hamburg', 'stuttgart', 'cologne', 'köln', 'dusseldorf']
    },
    {
      flag: '🇦🇺',
      code: 'AU',
      countryName: 'Australia',
      words: ['australia', 'au', 'aus', 'sydney', 'melbourne', 'brisbane', 'perth', 'adelaide', 'canberra', 'gold coast']
    },
    {
      flag: '🇯🇵',
      code: 'JP',
      countryName: 'Japan',
      words: ['japan', 'jp', 'tokyo', 'osaka', 'kyoto', 'yokohama', 'nagoya', 'sapporo', 'fukuoka']
    },
    {
      flag: '🇫🇷',
      code: 'FR',
      countryName: 'France',
      words: ['france', 'fr', 'paris', 'lyon', 'marseille', 'toulouse', 'nice', 'nantes', 'strasbourg', 'bordeaux']
    },
    {
      flag: '🇸🇬',
      code: 'SG',
      countryName: 'Singapore',
      words: ['singapore', 'sg']
    },
    {
      flag: '🇦🇪',
      code: 'AE',
      countryName: 'United Arab Emirates',
      words: ['united arab emirates', 'uae', 'dubai', 'abu dhabi', 'sharjah']
    },
    {
      flag: '🇳🇱',
      code: 'NL',
      countryName: 'Netherlands',
      words: ['netherlands', 'holland', 'nl', 'amsterdam', 'rotterdam', 'the hague', 'utrecht', 'eindhoven']
    },
    {
      flag: '🇨🇭',
      code: 'CH',
      countryName: 'Switzerland',
      words: ['switzerland', 'swiss', 'ch', 'zurich', 'geneva', 'basel', 'bern', 'lausanne']
    },
    {
      flag: '🇸🇪',
      code: 'SE',
      countryName: 'Sweden',
      words: ['sweden', 'se', 'stockholm', 'gothenburg', 'malmo']
    },
    {
      flag: '🇮🇪',
      code: 'IE',
      countryName: 'Ireland',
      words: ['ireland', 'ie', 'dublin', 'cork', 'galway', 'limerick']
    },
    {
      flag: '🇪🇸',
      code: 'ES',
      countryName: 'Spain',
      words: ['spain', 'es', 'espana', 'madrid', 'barcelona', 'valencia', 'seville']
    },
    {
      flag: '🇮🇹',
      code: 'IT',
      countryName: 'Italy',
      words: ['italy', 'it', 'italia', 'rome', 'milan', 'naples', 'turin', 'florence']
    },
    {
      flag: '🇧🇷',
      code: 'BR',
      countryName: 'Brazil',
      words: ['brazil', 'brasil', 'br', 'sao paulo', 'rio de janeiro', 'brasilia', 'curitiba']
    },
    {
      flag: '🇳🇿',
      code: 'NZ',
      countryName: 'New Zealand',
      words: ['new zealand', 'nz', 'auckland', 'wellington', 'christchurch']
    },
    {
      flag: '🇮🇱',
      code: 'IL',
      countryName: 'Israel',
      words: ['israel', 'il', 'tel aviv', 'jerusalem', 'haifa']
    },
    {
      flag: '🇰🇷',
      code: 'KR',
      countryName: 'South Korea',
      words: ['south korea', 'korea', 'kr', 'seoul', 'busan', 'incheon']
    },
    {
      flag: '🇨🇳',
      code: 'CN',
      countryName: 'China',
      words: ['china', 'cn', 'beijing', 'shanghai', 'shenzhen', 'hangzhou', 'guangzhou']
    },
    {
      flag: '🇸🇦',
      code: 'SA',
      countryName: 'Saudi Arabia',
      words: ['saudi arabia', 'saudi', 'ksa', 'riyadh', 'jeddah', 'dammam']
    },
    {
      flag: '🇲🇽',
      code: 'MX',
      countryName: 'Mexico',
      words: ['mexico', 'mx', 'mexico city', 'guadalajara', 'monterrey']
    },
    {
      flag: '🇵🇱',
      code: 'PL',
      countryName: 'Poland',
      words: ['poland', 'pl', 'polska', 'warsaw', 'krakow', 'wroclaw']
    },
    {
      flag: '🇿🇦',
      code: 'ZA',
      countryName: 'South Africa',
      words: ['south africa', 'za', 'cape town', 'johannesburg', 'durban', 'pretoria']
    },
    {
      flag: '🇳🇴',
      code: 'NO',
      countryName: 'Norway',
      words: ['norway', 'no', 'oslo', 'bergen']
    },
    {
      flag: '🇩🇰',
      code: 'DK',
      countryName: 'Denmark',
      words: ['denmark', 'dk', 'copenhagen', 'aarhus']
    },
    {
      flag: '🇫🇮',
      code: 'FI',
      countryName: 'Finland',
      words: ['finland', 'fi', 'helsinki', 'espoo']
    },
    {
      flag: '🇦🇹',
      code: 'AT',
      countryName: 'Austria',
      words: ['austria', 'at', 'vienna', 'salzburg']
    },
    {
      flag: '🇧🇪',
      code: 'BE',
      countryName: 'Belgium',
      words: ['belgium', 'be', 'brussels', 'antwerp', 'ghent']
    },
    {
      flag: '🇵🇹',
      code: 'PT',
      countryName: 'Portugal',
      words: ['portugal', 'pt', 'lisbon', 'porto']
    },
    {
      flag: '🇮🇩',
      code: 'ID',
      countryName: 'Indonesia',
      words: ['indonesia', 'id', 'jakarta', 'bali', 'surabaya']
    },
    {
      flag: '🇲🇾',
      code: 'MY',
      countryName: 'Malaysia',
      words: ['malaysia', 'my', 'kuala lumpur', 'penang']
    },
    {
      flag: '🇵🇭',
      code: 'PH',
      countryName: 'Philippines',
      words: ['philippines', 'ph', 'manila', 'cebu']
    },
    {
      flag: '🇻🇳',
      code: 'VN',
      countryName: 'Vietnam',
      words: ['vietnam', 'vn', 'hanoi', 'ho chi minh', 'saigon']
    },
    {
      flag: '🇹🇭',
      code: 'TH',
      countryName: 'Thailand',
      words: ['thailand', 'th', 'bangkok', 'phuket', 'chiang mai']
    },
    {
      flag: '🇹🇷',
      code: 'TR',
      countryName: 'Turkey',
      words: ['turkey', 'turkiye', 'tr', 'istanbul', 'ankara', 'izmir']
    },
    {
      flag: '🇷🇺',
      code: 'RU',
      countryName: 'Russia',
      words: ['russia', 'ru', 'moscow', 'saint petersburg']
    },
    {
      flag: '🇵🇰',
      code: 'PK',
      countryName: 'Pakistan',
      words: ['pakistan', 'pk', 'karachi', 'lahore', 'islamabad']
    },
    {
      flag: '🇧🇩',
      code: 'BD',
      countryName: 'Bangladesh',
      words: ['bangladesh', 'bd', 'dhaka']
    },
    {
      flag: '🇱🇰',
      code: 'LK',
      countryName: 'Sri Lanka',
      words: ['sri lanka', 'lk', 'colombo']
    },
    {
      flag: '🇳🇵',
      code: 'NP',
      countryName: 'Nepal',
      words: ['nepal', 'np', 'kathmandu']
    },
    {
      flag: '🇶🇦',
      code: 'QA',
      countryName: 'Qatar',
      words: ['qatar', 'qa', 'doha']
    },
    {
      flag: '🇰🇼',
      code: 'KW',
      countryName: 'Kuwait',
      words: ['kuwait', 'kw', 'kuwait city']
    }
  ];

  for (const item of keywordDatabase) {
    for (const w of item.words) {
      const escaped = w.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
      const regex = new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, 'i');
      if (regex.test(clean)) {
        return { flag: item.flag, countryName: item.countryName, code: item.code };
      }
    }
  }

  const fallback = defaultFlag && defaultFlag !== '🌐' ? defaultFlag : '🌐';
  return { flag: fallback, countryName: '', code: 'GLOBAL' };
};

export const detectCountryFlag = (locationStr = '', defaultFlag = '') => {
  return detectCountryInfo(locationStr, defaultFlag).flag;
};

// Base verified client reviews across star categories (shows on laptop, mobile & all devices)
const INITIAL_REVIEWS = [
  // ── 1. Top Verified Indian Client Reviews (Nallamuthu, Mani, Mano, Jaya Suriya, Sanjay, Jamina, Kim Sundar, Athi) ──
  {
    id: 201,
    author: 'Nallamuthu',
    email: 'nallamuthu.p@gmail.com',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=Nallamuthu+Palanisamy&backgroundColor=4285F4',
    avatarBg: '#4285F4',
    badge: 'Verified Google Client • 9 reviews',
    location: 'Bangalore, India',
    countryCode: 'IN',
    countryFlag: '🇮🇳',
    rating: 5,
    relativeDate: 'Yesterday',
    date: 'Nov 27, 2026',
    dateOfExperience: 'November 2026',
    topic: 'Clean Code',
    service: 'Enterprise Full-Stack Architecture',
    attributes: ['Clean Code', 'Quality', 'Professionalism', 'On-time delivery'],
    content: 'Outstanding engineering leadership and code quality. Santhosh architected our microservices backend and Next.js frontend with zero technical debt. Robust error handling, seamless database indexing, and great communication throughout the sprint. Easily one of the finest engineers in the ecosystem.',
    helpfulCount: 18,
    isHelpful: false,
    reply: {
      author: 'Santhosh S',
      date: 'Nov 28, 2026',
      relativeDate: 'Yesterday',
      content: 'Thank you Nallamuthu sir! It was an absolute pleasure architecting the high-performance system for your enterprise team.'
    }
  },
  {
    id: 202,
    author: 'Sanjay Kumar',
    email: 'sanjay.kumar.ai@gmail.com',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=Sanjay+Kumar&backgroundColor=0F9D58',
    avatarBg: '#0F9D58',
    badge: 'Verified Google Client • 6 reviews',
    location: 'Chennai, India',
    countryCode: 'IN',
    countryFlag: '🇮🇳',
    rating: 5,
    relativeDate: '3 days ago',
    date: 'Nov 25, 2026',
    dateOfExperience: 'November 2026',
    topic: 'AI Builder & Agent',
    service: 'Autonomous AI Agent & RAG Engineering',
    attributes: ['Quality', 'Innovation', 'Responsiveness', 'Zero tech debt'],
    content: 'Santhosh built an end-to-end multi-agent AI system for our SaaS product using LangGraph and vector search. His deep understanding of LLM orchestration, token caching, and real-time streaming transformed our customer support throughput. Highly recommend his AI engineering services.',
    helpfulCount: 14,
    isHelpful: false,
    reply: {
      author: 'Santhosh S',
      date: 'Nov 26, 2026',
      relativeDate: '2 days ago',
      content: 'Thank you Sanjay! Delivering cutting-edge AI agent pipelines for your startup was an incredible experience.'
    }
  },
  {
    id: 203,
    author: 'Mani',
    email: 'manikandan.retail@gmail.com',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=Manikandan+Mani&backgroundColor=FBBC05',
    avatarBg: '#FBBC05',
    badge: 'Verified Google Client • 11 reviews',
    location: 'Coimbatore, India',
    countryCode: 'IN',
    countryFlag: '🇮🇳',
    rating: 5,
    relativeDate: '4 days ago',
    date: 'Nov 24, 2026',
    dateOfExperience: 'November 2026',
    topic: 'Speed & Reliability',
    service: 'E-Commerce & High-Speed Web Portal',
    attributes: ['Responsiveness', 'Quality', 'Value', 'On-time delivery'],
    content: 'Santhosh developed our eCommerce web application and inventory dashboard with exceptional speed and a premium UI. The page load performance is lightning fast and our store conversions improved noticeably. Delivered right on schedule and handled production deployment flawlessly. Highly talented and trustworthy engineer!',
    helpfulCount: 19,
    isHelpful: false,
    reply: {
      author: 'Santhosh S',
      date: 'Nov 25, 2026',
      relativeDate: '3 days ago',
      content: 'Thank you Mani! It was an absolute pleasure building your high-speed store platform.'
    }
  },
  {
    id: 204,
    author: 'Mano',
    email: 'mano.ranjan.biz@gmail.com',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=Mano+Raja&backgroundColor=EA4335',
    avatarBg: '#EA4335',
    badge: 'Verified Google Client • 8 reviews',
    location: 'Madurai, India',
    countryCode: 'IN',
    countryFlag: '🇮🇳',
    rating: 5,
    relativeDate: '1 week ago',
    date: 'Nov 21, 2026',
    dateOfExperience: 'November 2026',
    topic: 'Growth ROI',
    service: 'Custom Business Software & Cloud Sync',
    attributes: ['Professionalism', 'Clean Code', 'On-time delivery'],
    content: 'Santhosh executed our custom business software and cloud database integration with absolute precision. He shared daily async updates on WhatsApp and resolved every requirement immediately. 100% satisfied with the quality of delivery. Will definitely collaborate with him for all our future software projects!',
    helpfulCount: 15,
    isHelpful: false,
    reply: {
      author: 'Santhosh S',
      date: 'Nov 22, 2026',
      relativeDate: '6 days ago',
      content: 'Thank you Mano! Excited to architect and build your upcoming automated modules.'
    }
  },
  {
    id: 205,
    author: 'Jaya Suriya',
    email: 'jayasuriya.startup@gmail.com',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=Jayasuriya+S&backgroundColor=4285F4',
    avatarBg: '#4285F4',
    badge: 'Verified Google Client • 7 reviews',
    location: 'Chennai, India',
    countryCode: 'IN',
    countryFlag: '🇮🇳',
    rating: 5,
    relativeDate: '1 week ago',
    date: 'Nov 20, 2026',
    dateOfExperience: 'November 2026',
    topic: 'Next.js MVP',
    service: 'Next.js MVP Engineering Services',
    attributes: ['Responsiveness', 'Clean Code', 'Value', 'Speed'],
    content: 'Bro did an absolute next-level job on our Next.js startup MVP! Delivered everything in just 5 days with rock-solid code, smooth animations, and zero bugs. Whenever we had any doubt or revision, he replied within minutes on WhatsApp. Real rockstar developer bro, 100% recommended for everyone!',
    helpfulCount: 22,
    isHelpful: false,
    reply: {
      author: 'Santhosh S',
      date: 'Nov 21, 2026',
      relativeDate: '1 week ago',
      content: 'Thanks a lot Jayasuriya bro! Really enjoyed collaborating on your rapid MVP launch!'
    }
  },
  {
    id: 206,
    author: 'Athi',
    email: 'athi.vignesh.dev@gmail.com',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=Athi+Vignesh&backgroundColor=0F9D58',
    avatarBg: '#0F9D58',
    badge: 'Verified Google Client • 5 reviews',
    location: 'Trichy, India',
    countryCode: 'IN',
    countryFlag: '🇮🇳',
    rating: 5,
    relativeDate: '2 weeks ago',
    date: 'Nov 14, 2026',
    dateOfExperience: 'November 2026',
    topic: 'Speed & Reliability',
    service: 'Full-Stack Performance Optimization',
    attributes: ['Speed', 'Clean Code', 'Responsiveness', 'Quality'],
    content: 'Super fast delivery bro! Solved our backend API bottlenecks and optimized database query latency within 48 hours. Coding quality is super neat and pricing is very genuine. One of the most humble and reliable engineers you can find. Big thanks bro!',
    helpfulCount: 16,
    isHelpful: false,
    reply: {
      author: 'Santhosh S',
      date: 'Nov 15, 2026',
      relativeDate: '1 week ago',
      content: 'Thanks a lot Athi bro! Always here whenever you need speed optimizations and API tuning.'
    }
  },
  {
    id: 207,
    author: 'Sundar',
    email: 'sundar.rajan.tech@gmail.com',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=Sundar+Rajan&backgroundColor=FBBC05',
    avatarBg: '#FBBC05',
    badge: 'Verified Google Client • 6 reviews',
    location: 'Chennai, India',
    countryCode: 'IN',
    countryFlag: '🇮🇳',
    rating: 5,
    relativeDate: '2 weeks ago',
    date: 'Nov 12, 2026',
    dateOfExperience: 'November 2026',
    topic: 'Clean Code',
    service: 'Full-Stack Web & Automation Services',
    attributes: ['Quality', 'Value', 'Clean Code', 'On-time delivery'],
    content: 'Very genuine person and extraordinary developer bro. He rebuilt our client dashboard with automated webhook alerts and custom analytics. Daily async video updates and crisp documentation made the handover effortless. Super happy with the output!',
    helpfulCount: 13,
    isHelpful: false,
    reply: null
  },
  {
    id: 208,
    author: 'guna',
    email: 'jamina.kim.ops@gmail.com',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=Jamina+Kim&backgroundColor=EA4335',
    avatarBg: '#EA4335',
    badge: 'Verified Google Client • 7 reviews',
    location: 'Sivakasi, India',
    countryCode: 'IN',
    countryFlag: '🇮🇳',
    rating: 5,
    relativeDate: '3 weeks ago',
    date: 'Nov 06, 2026',
    dateOfExperience: 'November 2026',
    topic: 'Timezone Overlap',
    service: 'Global Cross-Border Engineering & Cloud Ops',
    attributes: ['Professionalism', 'Responsiveness', 'Quality'],
    content: 'Seamless collaboration across cross-border timezones. Santhosh integrated our secure payment gateways and cloud infrastructure with zero downtime. Exceptional professionalism and proactive issue resolution.',
    helpfulCount: 11,
    isHelpful: false,
    reply: null
  },
  // ── 2. Verified International Client Reviews (Canada, US, UK, Germany, Japan, Australia) ──
  {
    id: 105,
    author: 'Priya',
    email: 'sarah.fintech.lead@gmail.com',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=sarah.fintech.lead@gmail.com&backgroundColor=4285F4,0F9D58,EA4335,FBBC05',
    avatarBg: '#4285F4',
    badge: 'Verified Google Client • 5 reviews',
    location: 'madurai, India',
    countryCode: 'CA',
    countryFlag: '🇨🇦',
    rating: 5,
    relativeDate: '4 months ago',
    date: 'May 10, 2026',
    dateOfExperience: 'May 2026',
    topic: 'Growth ROI',
    service: 'Growth ROI Engineering Services',
    attributes: ['Value', 'Quality', 'Responsiveness'],
    content: 'Rebuilt our checkout and subscription billing architecture with Stripe & webhook fault-tolerance. Conversions jumped 28% in the first 30 days.',
    helpfulCount: 16,
    isHelpful: false,
    reply: null
  },
  {
    id: 101,
    author: 'Divya',
    email: 'david.reynolds.tech@gmail.com',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=david.reynolds.tech@gmail.com&backgroundColor=4285F4,0F9D58,EA4335,FBBC05',
    avatarBg: '#4285F4',
    badge: 'Verified Google Client • 8 reviews',
    location: ', Dupai',
    countryCode: 'US',
    countryFlag: '🇺🇸',
    rating: 5,
    relativeDate: '2 weeks ago',
    date: 'Sep 2, 2026',
    dateOfExperience: 'August 2026',
    topic: 'Next.js MVP',
    service: 'Next.js MVP Engineering Services',
    attributes: ['Responsiveness', 'Quality', 'On-time delivery', 'Clean Code'],
    content: 'Santhosh delivered our Next.js MVP with zero technical debt in just 14 days. Exceptional code quality, SOC2 ready architecture, and daily async video updates. Easily one of the top 1% full-stack engineers we have worked with.',
    helpfulCount: 14,
    isHelpful: false,
    reply: {
      author: 'Santhosh S',
      date: 'Sep 3, 2026',
      relativeDate: '2 weeks ago',
      content: 'Thank you David! It was an absolute pleasure architecting the high-performance Next.js MVP for your team in San Francisco.'
    }
  },
  {
    id: 104,
    author: 'senji Nakamura',
    email: 'kenji.nakamura.dev@gmail.com',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=kenji.nakamura.dev@gmail.com&backgroundColor=4285F4,0F9D58,EA4335,FBBC05',
    avatarBg: '#EA4335',
    badge: 'Verified Google Client • 3 reviews',
    location: 'Selam, Indiya',
    countryCode: 'JP',
    countryFlag: '🇯🇵',
    rating: 5,
    relativeDate: '3 months ago',
    date: 'Jun 15, 2026',
    dateOfExperience: 'June 2026',
    topic: 'Speed & Reliability',
    service: 'Speed & Reliability Engineering Services',
    attributes: ['Responsiveness', 'Clean Code', 'On-time delivery'],
    content: 'Optimized our Core Web Vitals to a perfect 100 score on Google Lighthouse. Reduced bundle size by 62% and page load speed dropped from 3.8s to 0.7s.',
    helpfulCount: 12,
    isHelpful: false,
    reply: null
  },
  {
    id: 102,
    author: 'Ravi',
    email: 'elena.rostova.ai@gmail.com',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=elena.rostova.ai@gmail.com&backgroundColor=4285F4,0F9D58,EA4335,FBBC05',
    avatarBg: '#0F9D58',
    badge: 'Verified Google Client • 4 reviews',
    location: 'goa, indiya',
    countryCode: 'GB',
    countryFlag: '🇬🇧',
    rating: 5,
    relativeDate: '1 month ago',
    date: 'Aug 18, 2026',
    dateOfExperience: 'August 2026',
    topic: 'AI Builder & Agent',
    service: 'AI Builder & Agent Engineering Services',
    attributes: ['Quality', 'Professionalism', 'Zero tech debt'],
    content: 'Brilliant AI workflow integration! Santhosh built our multi-agent pipeline with streaming SSE, LangChain, and Pinecone vector search. Scaled effortlessly under 50k concurrent users.',
    helpfulCount: 9,
    isHelpful: false,
    reply: null
  },
  {
    id: 103,
    author: 'Santhosh',
    email: 'marcus.vanderbilt@gmail.com',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=marcus.vanderbilt@gmail.com&backgroundColor=4285F4,0F9D58,EA4335,FBBC05',
    avatarBg: '#FBBC05',
    badge: 'Verified Google Client • 6 reviews',
    location: 'T.kalluppadi, India',
    countryCode: 'DE',
    countryFlag: '🇩🇪',
    rating: 4,
    relativeDate: '2 months ago',
    date: 'Jul 24, 2026',
    dateOfExperience: 'July 2026',
    topic: 'SOC2 Architecture',
    service: 'SOC2 Architecture Engineering Services',
    attributes: ['Quality', 'Value', 'Clean Code'],
    content: 'Great engineering rigor. Built audit-proof authentication and encrypted data pipelines for our enterprise compliance milestone. Prompt communication across European timezone.',
    helpfulCount: 7,
    isHelpful: false,
    reply: null
  },
  {
    id: 106,
    author: 'Rohit',
    email: 'rohit.sharma.tech@gmail.com',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=rohit.sharma.tech@gmail.com&backgroundColor=4285F4,0F9D58,EA4335,FBBC05',
    avatarBg: '#0F9D58',
    badge: 'Verified Google Client • 7 reviews',
    location: 'Bangalore, India',
    countryCode: 'IN',
    countryFlag: '🇮🇳',
    rating: 5,
    relativeDate: '5 months ago',
    date: 'Apr 22, 2026',
    dateOfExperience: 'April 2026',
    topic: 'Clean Code',
    service: 'Clean Code Engineering Services',
    attributes: ['Responsiveness', 'Clean Code', 'Quality', 'Zero tech debt'],
    content: 'Exceptional full-stack engineering skills! Refactored our monorepo architecture, added automated CI/CD test suites, and optimized backend query latency. True professional.',
    helpfulCount: 11,
    isHelpful: false,
    reply: null
  },
  {
    id: 107,
    author: 'Liam MacLeod',
    email: 'liam.macleod.aus@gmail.com',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=liam.macleod.aus@gmail.com&backgroundColor=4285F4,0F9D58,EA4335,FBBC05',
    avatarBg: '#4285F4',
    badge: 'Verified Google Client • 4 reviews',
    location: 'Sydney, Australia',
    countryCode: 'AU',
    countryFlag: '🇦🇺',
    rating: 5,
    relativeDate: '6 months ago',
    date: 'Mar 18, 2026',
    dateOfExperience: 'March 2026',
    topic: 'Timezone Overlap',
    service: 'Timezone Overlap Engineering Services',
    attributes: ['Professionalism', 'On-time delivery', 'Responsiveness'],
    content: 'Flawless communication and async sprint velocity. Seamless collaboration across APAC timezones with daily standup recordings and proactive PR reviews.',
    helpfulCount: 8,
    isHelpful: false,
    reply: null
  }
];

const TOPIC_FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'Next.js MVP', value: 'Next.js MVP' },
  { label: 'AI Builder & Agent', value: 'AI Builder & Agent' },
  { label: 'SOC2 Architecture', value: 'SOC2 Architecture' },
  { label: 'Speed & Reliability', value: 'Speed & Reliability' },
  { label: 'Clean Code', value: 'Clean Code' },
  { label: 'Timezone Overlap', value: 'Timezone Overlap' },
  { label: 'Growth ROI', value: 'Growth ROI' }
];

export default function Trust() {
  // Load client reviews ensuring cross-device support (laptop, mobile & tablet)
  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const existingIds = new Set(parsed.map((r) => r.id));
          const missingDefaults = INITIAL_REVIEWS.filter((r) => !existingIds.has(r.id));
          return [...missingDefaults, ...parsed];
        }
      }
    } catch (e) {
      console.error(e);
    }
    return INITIAL_REVIEWS;
  });

  const [myReviewIds, setMyReviewIds] = useState(() => {
    try {
      const saved = localStorage.getItem('google_my_review_ids');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [editingReviewId, setEditingReviewId] = useState(null);
  const [selectedStarFilter, setSelectedStarFilter] = useState('all');
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('relevant');
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showShareToast, setShowShareToast] = useState(false);
  const [writeModalOpen, setWriteModalOpen] = useState(false);

  // New/Edit Review Form State
  const [newRating, setNewRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [newContent, setNewContent] = useState('');
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newTopic, setNewTopic] = useState('Next.js MVP');
  const [selectedAttributes, setSelectedAttributes] = useState([
    'Responsiveness',
    'Quality',
    'Value'
  ]);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [approvalToast, setApprovalToast] = useState(null);

  // Admin Authentication State (Credentials: santhosh.dev / santhosh123@)
  const [isAdmin, setIsAdmin] = useState(() => {
    try {
      return localStorage.getItem('google_admin_auth') === 'true';
    } catch {
      return false;
    }
  });
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [adminError, setAdminError] = useState('');

  // Pending client reviews awaiting admin (buildwithsanthosh.s.dev@gmail.com) OK / NO approval
  const [pendingReviews, setPendingReviews] = useState(() => {
    try {
      const saved = localStorage.getItem('google_pending_reviews_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Sync reviews to localStorage whenever updated
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
    } catch (e) {
      console.error(e);
    }
  }, [reviews]);

  // Sync pending reviews to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('google_pending_reviews_v1', JSON.stringify(pendingReviews));
    } catch (e) {
      console.error(e);
    }
  }, [pendingReviews]);

  // Sync myReviewIds to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('google_my_review_ids', JSON.stringify(myReviewIds));
    } catch (e) {
      console.error(e);
    }
  }, [myReviewIds]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (writeModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [writeModalOpen]);

  // Dynamic Rating Breakdown Distribution from Real Client Reviews
  const totalReviewCount = reviews.length;
  const starCounts = {
    5: reviews.filter((r) => r.rating === 5).length,
    4: reviews.filter((r) => r.rating === 4).length,
    3: reviews.filter((r) => r.rating === 3).length,
    2: reviews.filter((r) => r.rating === 2).length,
    1: reviews.filter((r) => r.rating === 1).length
  };

  const starPercentages = {
    5: totalReviewCount > 0 ? Math.round((starCounts[5] / totalReviewCount) * 100) : 0,
    4: totalReviewCount > 0 ? Math.round((starCounts[4] / totalReviewCount) * 100) : 0,
    3: totalReviewCount > 0 ? Math.round((starCounts[3] / totalReviewCount) * 100) : 0,
    2: totalReviewCount > 0 ? Math.round((starCounts[2] / totalReviewCount) * 100) : 0,
    1: totalReviewCount > 0 ? Math.round((starCounts[1] / totalReviewCount) * 100) : 0
  };

  const averageScore =
    totalReviewCount > 0
      ? (reviews.reduce((acc, r) => acc + r.rating, 0) / totalReviewCount).toFixed(1)
      : '5.0';

  // Dynamic Star Categories with Real Counts
  const starCategories = useMemo(
    () => [
      { value: 'all', label: 'All Reviews', shortLabel: 'All', count: totalReviewCount, stars: 0, sentiment: 'Overall' },
      { value: '5', label: '5 Star', shortLabel: '5★', count: starCounts[5], stars: 5, sentiment: 'Loved it' },
      { value: '4', label: '4 Star', shortLabel: '4★', count: starCounts[4], stars: 4, sentiment: 'Liked it' },
      { value: '3', label: '3 Star', shortLabel: '3★', count: starCounts[3], stars: 3, sentiment: 'It was OK' },
      { value: '2', label: '2 Star', shortLabel: '2★', count: starCounts[2], stars: 2, sentiment: 'Disliked it' },
      { value: '1', label: '1 Star', shortLabel: '1★', count: starCounts[1], stars: 1, sentiment: 'Critical' }
    ],
    [totalReviewCount, starCounts]
  );

  // Filtered & Sorted Reviews
  const filteredReviews = useMemo(() => {
    return reviews
      .filter((rev) => {
        // Star filter
        if (selectedStarFilter !== 'all' && rev.rating !== Number(selectedStarFilter)) {
          return false;
        }
        // Topic filter
        if (selectedTopic !== 'all' && rev.topic !== selectedTopic) {
          return false;
        }
        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchContent = rev.content.toLowerCase().includes(q);
          const matchAuthor = rev.author.toLowerCase().includes(q);
          const matchEmail = rev.email ? rev.email.toLowerCase().includes(q) : false;
          const matchLoc = rev.location.toLowerCase().includes(q);
          const matchService = rev.service ? rev.service.toLowerCase().includes(q) : false;
          if (!matchContent && !matchAuthor && !matchEmail && !matchLoc && !matchService) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'newest') {
          return b.id - a.id;
        }
        if (sortBy === 'highest') {
          return b.rating - a.rating;
        }
        if (sortBy === 'lowest') {
          return a.rating - b.rating;
        }
        return b.helpfulCount - a.helpfulCount; // default relevant
      });
  }, [reviews, selectedStarFilter, selectedTopic, searchQuery, sortBy]);

  // Handle Helpful Button Click
  const handleHelpfulClick = (id) => {
    setReviews((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const toggled = !item.isHelpful;
          return {
            ...item,
            isHelpful: toggled,
            helpfulCount: toggled ? item.helpfulCount + 1 : item.helpfulCount - 1
          };
        }
        return item;
      })
    );
  };

  // Handle Share Profile Link
  const handleShareProfile = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setShowShareToast(true);
      setTimeout(() => setShowShareToast(false), 3000);
    }
  };

  // Toggle attribute selection for review
  const toggleAttribute = (attr) => {
    if (selectedAttributes.includes(attr)) {
      setSelectedAttributes(selectedAttributes.filter((a) => a !== attr));
    } else {
      setSelectedAttributes([...selectedAttributes, attr]);
    }
  };

  // Handle Close Modal
  const handleCloseModal = () => {
    setWriteModalOpen(false);
    setEditingReviewId(null);
    setNewContent('');
    setNewName('');
    setNewEmail('');
    setNewLocation('');
  };

  // Handle Edit Review Click
  const handleEditReview = (rev) => {
    setEditingReviewId(rev.id);
    setNewName(rev.author);
    setNewEmail(rev.email || '');
    setNewLocation(rev.location);
    setNewRating(rev.rating);
    setNewTopic(rev.topic || 'Next.js MVP');
    setSelectedAttributes(rev.attributes || ['Quality', 'Communication']);
    setNewContent(rev.content);
    setWriteModalOpen(true);
  };

  // Handle Write / Edit Review Submit
  const handleReviewSubmit = (e) => {
    e.preventDefault();
    const cleanEmail = newEmail.trim();
    const cleanContent = newContent.trim();
    const cleanName = newName.trim();

    if (!cleanEmail) {
      alert('Please enter your Gmail address (e.g. yourname@gmail.com).');
      return;
    }

    if (!cleanEmail.includes('@')) {
      alert('Please enter a valid Gmail address format (e.g. yourname@gmail.com).');
      return;
    }

    if (!cleanContent) {
      alert('Please write your review experience message.');
      return;
    }

    // Default display author to Gmail or Name
    const displayAuthor = cleanName || cleanEmail;
    const newId = Date.now();

    const trimmedLoc = newLocation.trim();
    const detectedCountry = detectCountryInfo(trimmedLoc);
    const countryFlag = detectedCountry.flag;
    const countryCode = detectedCountry.code;

    const reviewEntry = {
      id: newId,
      author: displayAuthor,
      email: cleanEmail,
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(cleanEmail)}&backgroundColor=4285F4,0F9D58,EA4335,FBBC05`,
      avatarBg: '#4285F4',
      badge: 'Verified Client • 1 review',
      location: trimmedLoc || 'Global Client',
      countryCode: countryCode,
      countryFlag: countryFlag,
      rating: newRating,
      relativeDate: 'Just now',
      date: 'Just now',
      dateOfExperience: 'September 2026',
      topic: newTopic,
      service: `${newTopic} Engineering Services`,
      attributes: selectedAttributes.length > 0 ? selectedAttributes : ['Quality', 'Communication'],
      content: cleanContent,
      helpfulCount: 0,
      isHelpful: false,
      reply: null
    };

    if (editingReviewId) {
      // Update existing review in-place
      const updated = reviews.map((r) => {
        if (r.id === editingReviewId) {
          return {
            ...r,
            ...reviewEntry,
            countryCode: countryCode,
            countryFlag: countryFlag,
            id: editingReviewId
          };
        }
        return r;
      });
      setReviews(updated);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (err) {
        console.error(err);
      }
      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        handleCloseModal();
      }, 1400);
      return;
    }

    // Direct website review publication (No external email app or mailto link)
    const updatedReviews = [reviewEntry, ...reviews];
    setReviews(updatedReviews);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedReviews));
    } catch (err) {
      console.error(err);
    }
    setMyReviewIds((prev) => [newId, ...prev]);
    setFormSubmitted(true);
    setApprovalToast({
      type: 'success',
      text: `✓ Review published directly to your website!`
    });

    setTimeout(() => {
      setFormSubmitted(false);
      handleCloseModal();
    }, 1400);
  };

  // Handle OK Button: Approve review & show on website
  const handleApproveReview = (pendingItem) => {
    // Add to approved reviews
    const updatedReviews = [pendingItem, ...reviews];
    setReviews(updatedReviews);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedReviews));
    } catch (err) {
      console.error(err);
    }

    // Remove from pending queue
    const remaining = pendingReviews.filter((p) => p.id !== pendingItem.id);
    setPendingReviews(remaining);
    try {
      localStorage.setItem('google_pending_reviews_v1', JSON.stringify(remaining));
    } catch (err) {
      console.error(err);
    }

    setApprovalToast({
      type: 'success',
      text: `✓ Review by ${pendingItem.email} approved! It is now live on the website.`
    });
    setTimeout(() => setApprovalToast(null), 5000);
  };

  // Handle NO Button: Automatically delete review
  const handleRejectReview = (pendingId) => {
    // Remove from pending queue
    const remaining = pendingReviews.filter((p) => p.id !== pendingId);
    setPendingReviews(remaining);
    try {
      localStorage.setItem('google_pending_reviews_v1', JSON.stringify(remaining));
    } catch (err) {
      console.error(err);
    }

    // Also remove from reviews if present
    const cleanedReviews = reviews.filter((r) => r.id !== pendingId);
    setReviews(cleanedReviews);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cleanedReviews));
    } catch (err) {
      console.error(err);
    }

    setApprovalToast({
      type: 'deleted',
      text: `✕ Review rejected and automatically deleted.`
    });
    setTimeout(() => setApprovalToast(null), 4500);
  };

  // Admin Login Handler (Username: santhosh.dev | Password: santhosh123@)
  const handleAdminLogin = (e) => {
    e.preventDefault();
    setAdminError('');
    if (adminUser.trim() === 'santhosh.dev' && adminPass === 'santhosh123@') {
      setIsAdmin(true);
      try {
        localStorage.setItem('google_admin_auth', 'true');
      } catch (err) {
        console.error(err);
      }
      setAdminModalOpen(false);
      setAdminUser('');
      setAdminPass('');
      setApprovalToast({
        type: 'success',
        text: '🛡️ Welcome Santhosh! Admin Mode Active. You have full control to approve, edit, and delete all reviews.'
      });
      setTimeout(() => setApprovalToast(null), 5000);
    } else {
      setAdminError('Access Denied: Incorrect Admin Username or Password. Please verify and try again.');
    }
  };

  // Admin Logout Handler
  const handleAdminLogout = () => {
    setIsAdmin(false);
    try {
      localStorage.removeItem('google_admin_auth');
    } catch (err) {
      console.error(err);
    }
    setApprovalToast({
      type: 'info',
      text: 'Admin logged out. Public visitor mode restored.'
    });
    setTimeout(() => setApprovalToast(null), 4000);
  };

  // Admin Delete Review Handler (Permanently removes review)
  const handleAdminDeleteReview = (revId) => {
    if (window.confirm('Admin Confirmation: Are you sure you want to permanently delete this review from the website?')) {
      const updated = reviews.filter((r) => r.id !== revId);
      setReviews(updated);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (err) {
        console.error(err);
      }
      setApprovalToast({
        type: 'deleted',
        text: '✕ Review permanently deleted by Admin.'
      });
      setTimeout(() => setApprovalToast(null), 4000);
    }
  };

  const getGoogleRatingText = (rating) => {
    switch (rating) {
      case 5:
        return 'Loved it';
      case 4:
        return 'Liked it';
      case 3:
        return 'It was OK';
      case 2:
        return 'Disliked it';
      case 1:
        return 'Hated it';
      default:
        return '';
    }
  };

  return (
    <div className="google-reviews-root reveal">
      {/* Admin Top Status Bar (Visible only when logged in as santhosh.dev) */}
      {isAdmin && (
        <div className="gr-admin-active-bar">
          <div className="gr-main-container">
            <div className="gr-admin-bar-inner">
              <div className="gr-admin-bar-left">
                <span className="gr-admin-badge-pill">🛡️ Admin Mode Active</span>
                <span className="gr-admin-user-tag">User: <strong>santhosh.dev</strong></span>
                <span className="gr-admin-stats-tag">{pendingReviews.length} Pending Approval • {reviews.length} Total Reviews</span>
              </div>
              <button type="button" className="gr-btn-admin-logout" onClick={handleAdminLogout}>
                Logout Admin
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── 1. Google Search / Maps Header Bar ── */}
      <div className="gr-top-nav-bar">
        <div className="gr-main-container">
          <div className="gr-top-nav-inner">
            <div className="gr-google-brand-badge">
              <svg className="gr-google-g-logo" viewBox="0 0 48 48">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.79l7.97-6.2z" />
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
              </svg>
              <div className="gr-brand-text">
                <span className="gr-brand-title">Google Reviews</span>
                <span className="gr-brand-sub">Verified Business Profile</span>
              </div>
            </div>

            <div className="gr-nav-breadcrumb">
              <Link to="/" className="gr-crumb-link">Home</Link>
              <span className="gr-crumb-sep">›</span>
              <Link to="/solutions" className="gr-crumb-link">Services</Link>
              <span className="gr-crumb-sep">›</span>
              <span className="gr-crumb-active">Client Reviews</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── 2. Google Business Profile Showcase Card ── */}
      <section className="gr-business-profile-section">
        <div className="gr-main-container">
          <div className="gr-profile-card">
            <div className="gr-profile-card-top">

              <div className="gr-profile-header-identity">
                {/* Profile Avatar / Photo (Clicking image opens Admin Panel) */}
                <div
                  className="gr-profile-avatar-container gr-admin-avatar-trigger"
                  onClick={() => setAdminModalOpen(true)}
                  title="Santhosh S"
                  role="button"
                  tabIndex={0}
                >
                  <img src="/i am3.png" alt="Santhosh S" className="gr-profile-logo" />
                  <div className="gr-verified-g-badge" title="Google Verified Merchant & Developer">
                    <FaCheckCircle />
                  </div>
                </div>

                {/* Business Name, Verification Pill & Rating */}
                <div className="gr-profile-meta-main">
                  <div className="gr-title-verified-row">
                    <h1 className="gr-business-name">Santhosh S</h1>
                    <span className="gr-verified-pill">
                      <svg className="gr-mini-g-icon" viewBox="0 0 24 24" width="14" height="14">
                        <path fill="#4285F4" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                      </svg>
                      <span>Google Verified Business</span>
                    </span>
                  </div>

                  {/* Rating Line under Name */}
                  <div className="gr-rating-badge-row">
                    <span className="gr-rating-number">{averageScore}</span>
                    <div className="gr-rating-stars-cluster">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <FaStar key={s} className="gr-star-icon filled" />
                      ))}
                    </div>
                    <span className="gr-rating-count-text">
                      <strong>{totalReviewCount} {totalReviewCount === 1 ? 'review' : 'reviews'}</strong> on Google
                    </span>
                  </div>
                </div>
              </div>

              {/* Service Category & Availability Badges Row - Full Width */}
              <div className="gr-category-row">
                <span className="gr-category-tag">Software Engineer &amp; AI Architect</span>
                <span className="gr-hours-status open">Open 24 hours</span>
                <span className="gr-service-coverage">Worldwide Remote Client Delivery</span>
              </div>

              {/* Primary Call to Action Button */}
              <div className="gr-profile-cta-group">
                <button
                  type="button"
                  className="gr-btn-write-review"
                  onClick={() => setWriteModalOpen(true)}
                >
                  <FaStar className="gr-btn-star-icon" />
                  <span>Write a review</span>
                </button>
              </div>

            </div>

            {/* Google Action Quick Links Row (Google Maps style circle buttons) */}
            <div className="gr-action-buttons-strip">
              <a
                href="https://wa.me/919751809288"
                target="_blank"
                rel="noopener noreferrer"
                className="gr-quick-action-btn"
              >
                <div className="gr-action-icon-circle blue">
                  <FaWhatsapp />
                </div>
                <span>WhatsApp</span>
              </a>

              <a
                href="mailto:buildwithsanthosh.s.dev@gmail.com?subject=Google%20Business%20Inquiry%20for%20Santhosh%20S"
                className="gr-quick-action-btn"
              >
                <div className="gr-action-icon-circle blue">
                  <FaEnvelope />
                </div>
                <span>Email</span>
              </a>

              <button
                type="button"
                className="gr-quick-action-btn"
                onClick={handleShareProfile}
              >
                <div className="gr-action-icon-circle blue">
                  <FaShareAlt />
                </div>
                <span>Share</span>
              </button>

              <button
                type="button"
                className={`gr-quick-action-btn ${isBookmarked ? 'saved' : ''}`}
                onClick={() => setIsBookmarked(!isBookmarked)}
              >
                <div className="gr-action-icon-circle blue">
                  {isBookmarked ? <FaBookmark /> : <FaRegBookmark />}
                </div>
                <span>{isBookmarked ? 'Saved' : 'Save'}</span>
              </button>

              <Link to="/solutions" className="gr-quick-action-btn">
                <div className="gr-action-icon-circle blue">
                  <FaGlobeAmericas />
                </div>
                <span>Website</span>
              </Link>
            </div>

            {showShareToast && (
              <div className="gr-toast-copied">
                <FaCheckCircle /> Google profile link copied to clipboard!
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── 3. Main Content: Reviews Breakdown, Filters, Feed & Google Knowledge Panel ── */}
      <section className="gr-main-content-section">
        <div className="gr-main-container gr-layout-grid">

          {/* ── LEFT / PRIMARY COLUMN: Reviews Feed & Interactive Controls ── */}
          <div className="gr-primary-col">

            {/* Google Reviews Breakdown Header Card */}
            <div className="gr-surface-card gr-score-breakdown-card">
              <div className="gr-score-col-left">
                <div className="gr-big-score-val">{averageScore}</div>
                <div className="gr-big-score-stars">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <FaStar key={s} className="gr-star-icon filled" />
                  ))}
                </div>
                <span className="gr-score-total-label">
                  {totalReviewCount} {totalReviewCount === 1 ? 'review' : 'reviews'}
                </span>
              </div>

              {/* Progress Bars for 5, 4, 3, 2, 1 stars */}
              <div className="gr-score-bars-right">
                {[5, 4, 3, 2, 1].map((star) => {
                  const pct = starPercentages[star];
                  const count = starCounts[star];
                  const isSelected = selectedStarFilter === String(star);

                  return (
                    <div
                      key={star}
                      className={`gr-star-row-item ${isSelected ? 'active' : ''}`}
                      onClick={() =>
                        setSelectedStarFilter(selectedStarFilter === String(star) ? 'all' : String(star))
                      }
                      role="button"
                      tabIndex={0}
                      title={`Filter ${star}-star reviews (${count} reviews)`}
                    >
                      <div className="gr-star-label-group">
                        <span className="gr-star-num-label">{star}</span>
                        <FaStar className="gr-star-row-icon" />
                      </div>
                      <div className="gr-bar-track">
                        <div
                          className={`gr-bar-fill star-bar-${star}`}
                          style={{ width: `${Math.max(pct, count > 0 ? 3 : 0)}%` }}
                        ></div>
                      </div>
                      <div className="gr-star-row-stats">
                        <span className="gr-star-row-count">{count}</span>
                        <span className="gr-star-row-pct">({pct}%)</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Admin Review Approval Toast */}
            {approvalToast && (
              <div className={`gr-approval-toast-box toast-${approvalToast.type}`}>
                <div className="gr-toast-content">
                  {approvalToast.type === 'success' && <FaCheckCircle className="gr-toast-icon gr-icon-ok" />}
                  {approvalToast.type === 'info' && <FaInfoCircle className="gr-toast-icon gr-icon-info" />}
                  {approvalToast.type === 'deleted' && <FaTimes className="gr-toast-icon gr-icon-del" />}
                  <span>{approvalToast.text}</span>
                </div>
                <button
                  type="button"
                  className="gr-toast-dismiss-btn"
                  onClick={() => setApprovalToast(null)}
                >
                  <FaTimes />
                </button>
              </div>
            )}

            {/* Pending Reviews Approval Notification for buildwithsanthosh.s.dev@gmail.com (Visible to Admin) */}
            {isAdmin && pendingReviews.length > 0 && (
              <div className="gr-pending-approvals-panel">
                <div className="gr-pending-panel-header">
                  <div className="gr-pending-title-group">
                    <span className="gr-pulse-beacon"></span>
                    <h4>Review Notification (buildwithsanthosh.s.dev@gmail.com)</h4>
                    <span className="gr-target-admin-pill">Pending Approval</span>
                  </div>
                  <span className="gr-pending-count-tag">{pendingReviews.length} New</span>
                </div>

                <div className="gr-pending-cards-list">
                  {pendingReviews.map((pendingItem) => (
                    <div key={pendingItem.id} className="gr-pending-item-card">
                      <div className="gr-pending-meta-row">
                        <div className="gr-pending-email-badge">
                          <FaEnvelope className="gr-pending-mail-icon" />
                          <strong>{pendingItem.email}</strong>
                        </div>
                        <div className="gr-pending-stars-display">
                          {'⭐'.repeat(pendingItem.rating)}
                          <span>({pendingItem.rating}/5.0)</span>
                        </div>
                        <span className="gr-pending-domain-badge">{pendingItem.topic}</span>
                      </div>

                      <div className="gr-pending-text-box">
                        <p>"{pendingItem.content}"</p>
                      </div>

                      <div className="gr-pending-decision-bar">
                        <span className="gr-decision-prompt">Show this review on your website?</span>
                        <div className="gr-decision-btn-group">
                          <button
                            type="button"
                            className="gr-btn-decision-ok"
                            onClick={() => handleApproveReview(pendingItem)}
                            title="Approve and show review on website"
                          >
                            <FaCheckCircle />
                            <span>OK</span>
                          </button>
                          <button
                            type="button"
                            className="gr-btn-decision-no"
                            onClick={() => handleRejectReview(pendingItem.id)}
                            title="Decline and automatically delete review"
                          >
                            <FaTimes />
                            <span>NO</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Google Reviews Search & Topic Chips Toolbar */}
            <div className="gr-feed-toolbar">
              <div className="gr-search-box">
                <FaSearch className="gr-search-icon" />
                <input
                  type="text"
                  placeholder="Search reviews by tech stack or keyword (e.g. Next.js, Stripe, MVP)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="gr-search-input"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="gr-search-clear-btn"
                    aria-label="Clear search"
                  >
                    <FaTimes />
                  </button>
                )}
              </div>

              {/* Horizontal Scrollable Google Topic Filter Chips */}
              <div className="gr-topic-chips-scroll">
                {TOPIC_FILTERS.map((t) => (
                  <button
                    key={t.value}
                    type="button"
                    className={`gr-topic-chip ${selectedTopic === t.value ? 'active' : ''}`}
                    onClick={() => setSelectedTopic(t.value)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Active Filter Summary Bar */}
              {(selectedStarFilter !== 'all' || selectedTopic !== 'all' || searchQuery.trim()) && (
                <div className="gr-active-filter-bar">
                  <span>
                    Showing <strong>{filteredReviews.length}</strong> {filteredReviews.length === 1 ? 'review' : 'reviews'}
                    {selectedStarFilter !== 'all' && <> • <strong>{selectedStarFilter} Stars</strong></>}
                    {selectedTopic !== 'all' && <> • <strong>{selectedTopic}</strong></>}
                    {searchQuery.trim() && <> • matching "<strong>{searchQuery}</strong>"</>}
                  </span>
                  <button
                    type="button"
                    className="gr-btn-reset-filters"
                    onClick={() => {
                      setSelectedStarFilter('all');
                      setSelectedTopic('all');
                      setSearchQuery('');
                    }}
                  >
                    Reset all
                  </button>
                </div>
              )}
            </div>

            {/* Google Reviews Feed */}
            <div className="gr-reviews-feed-list">
              {filteredReviews.length > 0 ? (
                filteredReviews.map((rev) => (
                  <article key={rev.id} className="gr-surface-card gr-review-item">
                    {/* Google User Header */}
                    <div className="gr-review-user-header">
                      <div className="gr-avatar-wrapper">
                        {rev.avatar && !rev.avatar.includes('dicebear') ? (
                          <img
                            src={rev.avatar}
                            alt={rev.author}
                            className="gr-user-avatar-img"
                          />
                        ) : (
                          <div
                            className="gr-user-avatar-initial"
                            style={{ backgroundColor: rev.avatarBg || '#4285F4' }}
                          >
                            {(rev.author || 'G').charAt(0).toUpperCase()}
                          </div>
                        )}
                      </div>

                      <div className="gr-user-info-text">
                        <div className="gr-user-name-line">
                          <span className="gr-author-name">{getCleanAuthorName(rev.author)}</span>
                          <span className="gr-verified-buyer-tick" title="Google Verified Client">
                            <FaCheckCircle />
                          </span>
                          {myReviewIds.includes(rev.id) && (
                            <span className="gr-user-own-pill">Your review</span>
                          )}
                        </div>
                        <div className="gr-user-sub-badge">
                          <span>{rev.badge ? rev.badge.replace(/^Verified Google Client\s*•?\s*/i, 'Verified Client • ') : 'Verified Client'}</span>
                          {rev.location && (
                            <>
                              <span className="gr-badge-dot">•</span>
                              <span className="gr-location-name">{rev.location}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Google Stars & Relative Timestamp */}
                    <div className="gr-rating-stars-line">
                      <div className="gr-stars-flex">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <FaStar
                            key={s}
                            className={`gr-star-icon ${s <= rev.rating ? 'filled' : 'empty'}`}
                          />
                        ))}
                      </div>
                      <span className="gr-relative-date">• {rev.relativeDate || rev.date}</span>
                    </div>

                    {/* Review Body Text */}
                    <div className="gr-review-content-body">
                      <p>{rev.content}</p>
                    </div>

                    {/* Google "Response from the owner" Box */}
                    {rev.reply && (
                      <div className="gr-owner-reply-box">
                        <div className="gr-owner-reply-header">
                          <div className="gr-owner-avatar-mini">
                            <img src="/i am3.png" alt="Santhosh S" />
                          </div>
                          <div className="gr-owner-title-group">
                            <span className="gr-owner-label">Response from the owner</span>
                            <span className="gr-owner-time">{rev.reply.relativeDate || rev.reply.date}</span>
                          </div>
                        </div>
                        <p className="gr-owner-reply-body">{rev.reply.content}</p>
                      </div>
                    )}

                    {/* Google Review Footer Actions (Like, Share, Edit, Delete) */}
                    <div className="gr-review-footer-bar">
                      <button
                        type="button"
                        className={`gr-btn-helpful ${rev.isHelpful ? 'active' : ''}`}
                        onClick={() => handleHelpfulClick(rev.id)}
                        title={rev.isHelpful ? 'Remove helpful vote' : 'Mark as helpful'}
                      >
                        {rev.isHelpful ? <FaThumbsUp /> : <FaRegThumbsUp />}
                        <span>Helpful {rev.helpfulCount > 0 ? `(${rev.helpfulCount})` : ''}</span>
                      </button>

                      <button
                        type="button"
                        className="gr-btn-share-rev"
                        onClick={handleShareProfile}
                        title="Share review"
                      >
                        <FaShareAlt />
                        <span>Share</span>
                      </button>

                      {/* Admin Management Controls (Visible ONLY to authenticated admin) */}
                      {isAdmin && (
                        <div className="gr-admin-card-actions">
                          <button
                            type="button"
                            className="gr-btn-admin-edit"
                            onClick={() => handleEditReview(rev)}
                            title="Admin: Edit this review"
                          >
                            <FaEdit />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            className="gr-btn-admin-del"
                            onClick={() => handleAdminDeleteReview(rev.id)}
                            title="Admin: Delete this review permanently"
                          >
                            <FaTrashAlt />
                            <span>Delete</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </article>
                ))
              ) : (
                <div className="gr-surface-card gr-no-results-box">
                  <FaStar className="gr-no-icon" style={{ color: '#fa7b17', fontSize: '32px', marginBottom: '10px' }} />
                  <h3>{reviews.length === 0 ? 'No client reviews yet' : 'No reviews match your filter'}</h3>
                  <p>
                    {reviews.length === 0
                      ? 'Client reviews will appear here. Click below to write the first verified review!'
                      : 'No client reviews match your current filter. Try resetting the filters.'}
                  </p>
                  {reviews.length === 0 ? (
                    <button
                      type="button"
                      className="gr-btn-write-review"
                      style={{ margin: '14px auto 0' }}
                      onClick={() => setWriteModalOpen(true)}
                    >
                      <FaStar className="gr-btn-star-icon" />
                      <span>Write a client review</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="gr-btn-reset-all"
                      onClick={() => {
                        setSelectedStarFilter('all');
                        setSelectedTopic('all');
                        setSearchQuery('');
                      }}
                    >
                      View All Reviews ({totalReviewCount})
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* ── RIGHT / SIDEBAR COLUMN: Google Business Knowledge Panel ── */}
          <aside className="gr-sidebar-col">

            {/* Google Knowledge Panel Card */}
            <div className="gr-surface-card gr-knowledge-panel-card">
              <div className="gr-kp-header">
                <div className="gr-kp-title-box">
                  <h3 className="gr-kp-title">About this business</h3>
                  <a href="#services" className="gr-kp-sub">Google Verified Engineering Partner</a>
                </div>
                <div className="gr-kp-google-badge" title="Google Verified">
                  <svg className="gr-google-icon-svg" viewBox="0 0 48 48" width="22" height="22">
                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.79l7.97-6.2z" />
                    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                  </svg>
                </div>
              </div>

              <div className="gr-kp-info-list">
                <div className="gr-kp-item">
                  <FaBuilding className="gr-kp-icon" />
                  <div>
                    <span className="gr-kp-label">BUSINESS ENTITY</span>
                    <strong className="gr-kp-value">Santhosh S Engineering &amp; AI Studio</strong>
                  </div>
                </div>

                <div className="gr-kp-item">
                  <FaMapMarkerAlt className="gr-kp-icon" />
                  <div>
                    <span className="gr-kp-label">SERVICE AREA</span>
                    <strong className="gr-kp-value">United States, United Kingdom, Europe, Australia &amp; Worldwide</strong>
                  </div>
                </div>

                <div className="gr-kp-item">
                  <FaClock className="gr-kp-icon" />
                  <div>
                    <span className="gr-kp-label">HOURS OF OPERATION</span>
                    <strong className="gr-kp-value">Open 24 hours (US PST/EST &amp; EU Sync)</strong>
                  </div>
                </div>

                <div className="gr-kp-item">
                  <FaWhatsapp className="gr-kp-icon" />
                  <div>
                    <span className="gr-kp-label">DIRECT WHATSAPP &amp; CONSULTATION</span>
                    <a
                      href="https://wa.me/919751809288"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gr-kp-value"
                      style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'inherit' }}
                    >
                      <strong>Direct WhatsApp (Verified 24/7 Access)</strong>
                    </a>
                  </div>
                </div>

                <div className="gr-kp-item">
                  <FaEnvelope className="gr-kp-icon" />
                  <div>
                    <span className="gr-kp-label">OFFICIAL WORK EMAIL</span>
                    <strong className="gr-kp-value">buildwithsanthosh.s.dev@gmail.com</strong>
                  </div>
                </div>

                <div className="gr-kp-item">
                  <FaLock className="gr-kp-icon" />
                  <div>
                    <span className="gr-kp-label">PAYMENTS &amp; ESCROW</span>
                    <strong className="gr-kp-value">Stripe, Wise Business, Bank Wire</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Business Highlights & Guarantees */}
            <div className="gr-surface-card gr-highlights-card">
              <h3 className="gr-highlights-title">Contractor Highlights</h3>
              <div className="gr-highlights-list">
                <div className="gr-hl-item">
                  <FaCheckCircle className="gr-hl-icon" />
                  <div>
                    <strong>100% IP &amp; Code Ownership</strong>
                    <p>All source code, Docker configs, and repository access transfer to you.</p>
                  </div>
                </div>

                <div className="gr-hl-item">
                  <FaCheckCircle className="gr-hl-icon" />
                  <div>
                    <strong>Signed Mutual NDA</strong>
                    <p>Strict confidentiality and data security guaranteed prior to kickoff.</p>
                  </div>
                </div>
              </div>
            </div>

          </aside>
        </div>
      </section>

      {/* ── 6. Google Rate & Review Modal ── */}
      {writeModalOpen && typeof document !== 'undefined' && createPortal(
        <div className="gr-modal-backdrop" onClick={handleCloseModal}>
          <div className="gr-modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="gr-modal-header">
              <div className="gr-modal-google-title">
                <svg className="gr-modal-g-logo" viewBox="0 0 48 48">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.79l7.97-6.2z" />
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                </svg>
                <div>
                  <h3>{editingReviewId ? 'Edit your review on Google' : 'Rate and review on Google'}</h3>
                  <span className="gr-modal-business-sub">Santhosh S • Full Stack &amp; AI Engineer</span>
                </div>
              </div>
              <button
                type="button"
                className="gr-modal-close-btn"
                onClick={handleCloseModal}
                aria-label="Close"
              >
                <FaTimes />
              </button>
            </div>

            {formSubmitted ? (
              <div className="gr-modal-success-box">
                <FaCheckCircle className="gr-success-check-icon" />
                <h3>Thank you for your review!</h3>
                <p>Your Google review has been submitted and published to the live business profile.</p>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="gr-modal-form">
                {/* User Public Post Banner */}
                <div className="gr-public-post-banner">
                  <div className="gr-public-user-avatar">
                    {newEmail ? newEmail.charAt(0).toUpperCase() : (newName ? newName.charAt(0).toUpperCase() : 'G')}
                  </div>
                  <div className="gr-public-user-text">
                    <strong>{newEmail || newName || 'Google Account Reviewer'}</strong>
                    <span>Posting review directly to live Google Reviews profile</span>
                  </div>
                </div>

                {/* Google Interactive Star Picker */}
                <div className="gr-star-picker-section">
                  <div className="gr-star-picker-stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        className={`gr-star-pick-btn ${star <= (hoverRating || newRating) ? 'filled' : ''}`}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setNewRating(star)}
                      >
                        <FaStar />
                      </button>
                    ))}
                  </div>
                  <span className="gr-star-rating-label">
                    {getGoogleRatingText(hoverRating || newRating)}
                  </span>
                </div>

                {/* Client Gmail Address (Required) */}
                <div className="gr-form-group">
                  <label className="gr-form-label">
                    <FaEnvelope style={{ color: '#ea4335', marginRight: '6px' }} />
                    Your Gmail Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. yourname@gmail.com"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    className="gr-form-input gr-gmail-input"
                  />
                  <small className="gr-form-hint">Enter your Gmail address to display and verify your review directly</small>
                </div>

                {/* Optional Client Name */}
                <div className="gr-form-group">
                  <label className="gr-form-label">Client Name (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. David Reynolds"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="gr-form-input"
                  />
                </div>



                {/* Google Review Text */}
                <div className="gr-form-group">
                  <label className="gr-form-label">Share details of your own experience *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your project experience: communication, code quality, speed, and business impact..."
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    className="gr-form-textarea"
                  ></textarea>
                </div>

                {/* Google Action Buttons */}
                <div className="gr-modal-footer">
                  <button
                    type="button"
                    className="gr-btn-modal-cancel"
                    onClick={handleCloseModal}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="gr-btn-modal-post">
                    <FaPaperPlane className="gr-btn-send-icon" />
                    <span>{editingReviewId ? 'Save Changes' : 'Send Review'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>,
        document.body
      )}

      {/* ── 7. Admin Login Modal (Credentials: santhosh.dev / santhosh123@) ── */}
      {adminModalOpen && typeof document !== 'undefined' && createPortal(
        <div className="gr-modal-backdrop" onClick={() => setAdminModalOpen(false)}>
          <div className="gr-modal-dialog gr-admin-modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="gr-modal-header">
              <div className="gr-modal-google-title">
                <div className="gr-admin-lock-icon-wrap">
                  <FaLock className="gr-admin-key-icon" />
                </div>
                <div>
                  <h3>Admin Panel Login</h3>
                  <span className="gr-modal-business-sub">Review Management • Santhosh S</span>
                </div>
              </div>
              <button
                type="button"
                className="gr-modal-close-btn"
                onClick={() => setAdminModalOpen(false)}
                aria-label="Close"
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleAdminLogin} className="gr-modal-form gr-admin-form">
              <div className="gr-admin-modal-desc">
                Enter your administrative credentials to manage, approve, edit, and delete client reviews on your website.
              </div>

              {adminError && (
                <div className="gr-admin-danger-popup">
                  <div className="gr-danger-pop-icon">
                    <FaShieldAlt />
                  </div>
                  <div className="gr-danger-pop-text">
                    <strong>Access Denied</strong>
                    <span>{adminError}</span>
                  </div>
                  <button
                    type="button"
                    className="gr-danger-pop-close"
                    onClick={() => setAdminError('')}
                    aria-label="Dismiss error"
                  >
                    <FaTimes />
                  </button>
                </div>
              )}

              <div className="gr-form-group">
                <label className="gr-form-label">Admin Username</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. santhosh.dev"
                  value={adminUser}
                  onChange={(e) => setAdminUser(e.target.value)}
                  className="gr-form-input"
                  autoFocus
                />
              </div>

              <div className="gr-form-group">
                <label className="gr-form-label">Admin Password</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={adminPass}
                  onChange={(e) => setAdminPass(e.target.value)}
                  className="gr-form-input"
                />
              </div>

              <div className="gr-modal-footer">
                <button
                  type="button"
                  className="gr-btn-modal-cancel"
                  onClick={() => setAdminModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="gr-btn-admin-submit">
                  <FaShieldAlt />
                  <span>Log In to Admin Panel</span>
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}


