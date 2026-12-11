import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import EnquiryModal from './EnquiryModal';
import './EnquiryModal.css';
import PingMetaLogo from './PingMetaLogo';
import GoogleOneTapPopover from './GoogleOneTapPopover';
import '../styles/MobileDrawer.css';

// High-Definition Circular Country Flags
function CountryFlag({ country, emoji, clipId }) {
  const cid = clipId || `flag-${Math.random().toString(36).substr(2, 6)}`;

  if (country === 'India' || country === 'India / Singapore' || country === 'India / Bangladesh') {
    return (
      <svg viewBox="0 0 36 36" className="india-flag-svg" xmlns="http://www.w3.org/2000/svg">
        <rect width="36" height="12" y="0" fill="#FF9933" />
        <rect width="36" height="12" y="12" fill="#FFFFFF" />
        <rect width="36" height="12" y="24" fill="#138808" />
        <circle cx="18" cy="18" r="4.2" fill="none" stroke="#000088" strokeWidth="0.8" />
        <circle cx="18" cy="18" r="1.1" fill="#000088" />
        <g stroke="#000088" strokeWidth="0.5">
          <line x1="18" y1="13.8" x2="18" y2="22.2" />
          <line x1="13.8" y1="18" x2="22.2" y2="18" />
          <line x1="15" y1="15" x2="21" y2="21" />
          <line x1="15" y1="21" x2="21" y2="15" />
        </g>
      </svg>
    );
  }

  if (country === 'Argentina') {
    return (
      <svg viewBox="0 0 36 36" className="india-flag-svg" xmlns="http://www.w3.org/2000/svg">
        <defs><clipPath id={cid}><circle cx="18" cy="18" r="18" /></clipPath></defs>
        <g clipPath={`url(#${cid})`}>
          <rect width="36" height="12" y="0" fill="#74ACDF" />
          <rect width="36" height="12" y="12" fill="#FFFFFF" />
          <rect width="36" height="12" y="24" fill="#74ACDF" />
          <circle cx="18" cy="18" r="3.2" fill="#F6B40E" />
          <circle cx="18" cy="18" r="1.5" fill="#85340A" />
        </g>
      </svg>
    );
  }

  if (country === 'Österreich' || country === 'Austria') {
    return (
      <svg viewBox="0 0 36 36" className="india-flag-svg" xmlns="http://www.w3.org/2000/svg">
        <defs><clipPath id={cid}><circle cx="18" cy="18" r="18" /></clipPath></defs>
        <g clipPath={`url(#${cid})`}>
          <rect width="36" height="12" y="0" fill="#ED2939" />
          <rect width="36" height="12" y="12" fill="#FFFFFF" />
          <rect width="36" height="12" y="24" fill="#ED2939" />
        </g>
      </svg>
    );
  }

  if (country === 'Australia') {
    return (
      <svg viewBox="0 0 36 36" className="india-flag-svg" xmlns="http://www.w3.org/2000/svg">
        <defs><clipPath id={cid}><circle cx="18" cy="18" r="18" /></clipPath></defs>
        <g clipPath={`url(#${cid})`}>
          <rect width="36" height="36" fill="#012169" />
          <rect width="18" height="18" fill="#00247D" />
          <polygon points="0,0 18,18 15,18 0,3" fill="#FFFFFF" />
          <polygon points="18,0 0,18 3,18 18,3" fill="#FFFFFF" />
          <polygon points="0,0 18,18 16.5,18 0,1.5" fill="#CC142B" />
          <polygon points="18,0 0,18 1.5,18 18,1.5" fill="#CC142B" />
          <rect x="6.5" y="0" width="5" height="18" fill="#FFFFFF" />
          <rect x="0" y="6.5" width="18" height="5" fill="#FFFFFF" />
          <rect x="7.5" y="0" width="3" height="18" fill="#CC142B" />
          <rect x="0" y="7.5" width="18" height="3" fill="#CC142B" />
          <circle cx="27" cy="11" r="1.4" fill="#FFFFFF" />
          <circle cx="27" cy="27" r="1.4" fill="#FFFFFF" />
          <circle cx="32" cy="19" r="1.1" fill="#FFFFFF" />
          <circle cx="22" cy="18" r="1.1" fill="#FFFFFF" />
          <circle cx="9" cy="27" r="2.2" fill="#FFFFFF" />
        </g>
      </svg>
    );
  }

  if (country === 'বাংলাদেশ' || country === 'Bangladesh') {
    return (
      <svg viewBox="0 0 36 36" className="india-flag-svg" xmlns="http://www.w3.org/2000/svg">
        <defs><clipPath id={cid}><circle cx="18" cy="18" r="18" /></clipPath></defs>
        <g clipPath={`url(#${cid})`}>
          <rect width="36" height="36" fill="#006A4E" />
          <circle cx="16" cy="18" r="7.5" fill="#F42A41" />
        </g>
      </svg>
    );
  }

  if (country === 'België' || country === 'Belgique' || country === 'Belgium') {
    return (
      <svg viewBox="0 0 36 36" className="india-flag-svg" xmlns="http://www.w3.org/2000/svg">
        <defs><clipPath id={cid}><circle cx="18" cy="18" r="18" /></clipPath></defs>
        <g clipPath={`url(#${cid})`}>
          <rect width="12" height="36" x="0" fill="#000000" />
          <rect width="12" height="36" x="12" fill="#FDDA24" />
          <rect width="12" height="36" x="24" fill="#EF3340" />
        </g>
      </svg>
    );
  }

  if (country === 'Brasil' || country === 'Brazil') {
    return (
      <svg viewBox="0 0 36 36" className="india-flag-svg" xmlns="http://www.w3.org/2000/svg">
        <defs><clipPath id={cid}><circle cx="18" cy="18" r="18" /></clipPath></defs>
        <g clipPath={`url(#${cid})`}>
          <rect width="36" height="36" fill="#009739" />
          <polygon points="18,4 32,18 18,32 4,18" fill="#FEDD00" />
          <circle cx="18" cy="18" r="6" fill="#012169" />
          <path d="M 12 18 A 6 6 0 0 1 24 16" stroke="#FFFFFF" strokeWidth="1.2" fill="none" />
        </g>
      </svg>
    );
  }

  if (country === 'Japan') {
    return (
      <svg viewBox="0 0 36 36" className="india-flag-svg" xmlns="http://www.w3.org/2000/svg">
        <defs><clipPath id={cid}><circle cx="18" cy="18" r="18" /></clipPath></defs>
        <g clipPath={`url(#${cid})`}>
          <rect width="36" height="36" fill="#FFFFFF" />
          <circle cx="18" cy="18" r="7.5" fill="#BC002D" />
        </g>
      </svg>
    );
  }

  if (country === 'China' || country === 'China / Global') {
    return (
      <svg viewBox="0 0 36 36" className="india-flag-svg" xmlns="http://www.w3.org/2000/svg">
        <defs><clipPath id={cid}><circle cx="18" cy="18" r="18" /></clipPath></defs>
        <g clipPath={`url(#${cid})`}>
          <rect width="36" height="36" fill="#DE2910" />
          <polygon points="9,7 10.2,10.8 14.2,10.8 11,13.2 12.2,17 9,14.6 5.8,17 7,13.2 3.8,10.8 7.8,10.8" fill="#FFDE00" />
          <circle cx="15" cy="7" r="1.2" fill="#FFDE00" />
          <circle cx="18" cy="10" r="1.2" fill="#FFDE00" />
          <circle cx="18" cy="15" r="1.2" fill="#FFDE00" />
          <circle cx="15" cy="18" r="1.2" fill="#FFDE00" />
        </g>
      </svg>
    );
  }

  if (country === 'Taiwan' || country === 'Taiwan / HK') {
    return (
      <svg viewBox="0 0 36 36" className="india-flag-svg" xmlns="http://www.w3.org/2000/svg">
        <defs><clipPath id={cid}><circle cx="18" cy="18" r="18" /></clipPath></defs>
        <g clipPath={`url(#${cid})`}>
          <rect width="36" height="36" fill="#FE0000" />
          <rect width="18" height="18" fill="#000095" />
          <circle cx="9" cy="9" r="4.5" fill="#FFFFFF" />
          <circle cx="9" cy="9" r="3.2" fill="#000095" />
          <circle cx="9" cy="9" r="2.2" fill="#FFFFFF" />
        </g>
      </svg>
    );
  }

  if (country === 'South Korea') {
    return (
      <svg viewBox="0 0 36 36" className="india-flag-svg" xmlns="http://www.w3.org/2000/svg">
        <defs><clipPath id={cid}><circle cx="18" cy="18" r="18" /></clipPath></defs>
        <g clipPath={`url(#${cid})`}>
          <rect width="36" height="36" fill="#FFFFFF" />
          <circle cx="18" cy="18" r="7.5" fill="#CD2E3A" />
          <path d="M18 10.5 A7.5 7.5 0 0 0 18 25.5 A3.75 3.75 0 0 0 18 18 A3.75 3.75 0 0 1 18 10.5 Z" fill="#0047A0" />
          <circle cx="18" cy="14.25" r="3.75" fill="#CD2E3A" />
          <circle cx="18" cy="21.75" r="3.75" fill="#0047A0" />
          <rect x="7" y="7" width="3.5" height="1.2" fill="#000000" transform="rotate(45 8.75 7.6)" />
          <rect x="25" y="25" width="3.5" height="1.2" fill="#000000" transform="rotate(45 26.75 25.6)" />
          <rect x="25" y="7" width="3.5" height="1.2" fill="#000000" transform="rotate(-45 26.75 7.6)" />
          <rect x="7" y="25" width="3.5" height="1.2" fill="#000000" transform="rotate(-45 8.75 25.6)" />
        </g>
      </svg>
    );
  }

  if (country === 'Deutschland' || country === 'Germany') {
    return (
      <svg viewBox="0 0 36 36" className="india-flag-svg" xmlns="http://www.w3.org/2000/svg">
        <defs><clipPath id={cid}><circle cx="18" cy="18" r="18" /></clipPath></defs>
        <g clipPath={`url(#${cid})`}>
          <rect width="36" height="12" y="0" fill="#000000" />
          <rect width="36" height="12" y="12" fill="#DD0000" />
          <rect width="36" height="12" y="24" fill="#FFCE00" />
        </g>
      </svg>
    );
  }

  if (country === 'France') {
    return (
      <svg viewBox="0 0 36 36" className="india-flag-svg" xmlns="http://www.w3.org/2000/svg">
        <defs><clipPath id={cid}><circle cx="18" cy="18" r="18" /></clipPath></defs>
        <g clipPath={`url(#${cid})`}>
          <rect width="12" height="36" x="0" fill="#002654" />
          <rect width="12" height="36" x="12" fill="#FFFFFF" />
          <rect width="12" height="36" x="24" fill="#ED2939" />
        </g>
      </svg>
    );
  }

  if (country === 'España' || country === 'Spain') {
    return (
      <svg viewBox="0 0 36 36" className="india-flag-svg" xmlns="http://www.w3.org/2000/svg">
        <defs><clipPath id={cid}><circle cx="18" cy="18" r="18" /></clipPath></defs>
        <g clipPath={`url(#${cid})`}>
          <rect width="36" height="9" y="0" fill="#AA151B" />
          <rect width="36" height="18" y="9" fill="#F1BF00" />
          <rect width="36" height="9" y="27" fill="#AA151B" />
        </g>
      </svg>
    );
  }

  if (country === 'Italia' || country === 'Italy') {
    return (
      <svg viewBox="0 0 36 36" className="india-flag-svg" xmlns="http://www.w3.org/2000/svg">
        <defs><clipPath id={cid}><circle cx="18" cy="18" r="18" /></clipPath></defs>
        <g clipPath={`url(#${cid})`}>
          <rect width="12" height="36" x="0" fill="#009246" />
          <rect width="12" height="36" x="12" fill="#FFFFFF" />
          <rect width="12" height="36" x="24" fill="#CE2B37" />
        </g>
      </svg>
    );
  }

  if (country === 'United States') {
    return (
      <svg viewBox="0 0 36 36" className="india-flag-svg" xmlns="http://www.w3.org/2000/svg">
        <defs><clipPath id={cid}><circle cx="18" cy="18" r="18" /></clipPath></defs>
        <g clipPath={`url(#${cid})`}>
          <rect width="36" height="36" fill="#B22234" />
          <rect width="36" height="4" y="4" fill="#FFFFFF" />
          <rect width="36" height="4" y="12" fill="#FFFFFF" />
          <rect width="36" height="4" y="20" fill="#FFFFFF" />
          <rect width="36" height="4" y="28" fill="#FFFFFF" />
          <rect width="18" height="18" fill="#3C3B6E" />
          <circle cx="5" cy="5" r="1" fill="#FFFFFF" />
          <circle cx="13" cy="5" r="1" fill="#FFFFFF" />
          <circle cx="9" cy="9" r="1" fill="#FFFFFF" />
          <circle cx="5" cy="13" r="1" fill="#FFFFFF" />
          <circle cx="13" cy="13" r="1" fill="#FFFFFF" />
        </g>
      </svg>
    );
  }

  if (country === 'United Kingdom') {
    return (
      <svg viewBox="0 0 36 36" className="india-flag-svg" xmlns="http://www.w3.org/2000/svg">
        <defs><clipPath id={cid}><circle cx="18" cy="18" r="18" /></clipPath></defs>
        <g clipPath={`url(#${cid})`}>
          <rect width="36" height="36" fill="#012169" />
          <polygon points="0,0 36,36 32,36 0,4" fill="#FFFFFF" />
          <polygon points="36,0 0,36 4,36 36,4" fill="#FFFFFF" />
          <polygon points="0,0 36,36 34,36 0,2" fill="#C8102E" />
          <polygon points="36,0 0,36 2,36 36,2" fill="#C8102E" />
          <rect x="14" y="0" width="8" height="36" fill="#FFFFFF" />
          <rect x="0" y="14" width="36" height="8" fill="#FFFFFF" />
          <rect x="15.5" y="0" width="5" height="36" fill="#C8102E" />
          <rect x="0" y="15.5" width="36" height="5" fill="#C8102E" />
        </g>
      </svg>
    );
  }

  return <span className="lang-flag-emoji">{emoji}</span>;
}

const ALL_LANGUAGES = [
  // Primary Default (India & Regional)
  { code: 'EN', gtCode: 'en', name: 'India (English)', langName: 'English', country: 'India', flag: '🇮🇳', currency: 'INR' },
  { code: 'HI', gtCode: 'hi', name: 'India (हिंदी)', langName: 'हिंदी', country: 'India', flag: '🇮🇳', currency: 'INR' },
  { code: 'TE', gtCode: 'te', name: 'India (తెలుగు)', langName: 'తెలుగు', country: 'India', flag: '🇮🇳', currency: 'INR' },
  { code: 'TA', gtCode: 'ta', name: 'India (தமிழ்)', langName: 'தமிழ்', country: 'India', flag: '🇮🇳', currency: 'INR' },
  { code: 'BN', gtCode: 'bn', name: 'India (বাংলা)', langName: 'বাংলা', country: 'India', flag: '🇮🇳', currency: 'INR' },

  // Global Countries
  { code: 'ES', gtCode: 'es', name: 'Argentina (Español)', langName: 'Español', country: 'Argentina', flag: '🇦🇷', currency: 'USD' },
  { code: 'DE', gtCode: 'de', name: 'Österreich (Deutsch)', langName: 'Deutsch', country: 'Österreich', flag: '🇦🇹', currency: 'EUR' },
  { code: 'EN', gtCode: 'en', name: 'Australia (English)', langName: 'English', country: 'Australia', flag: '🇦🇺', currency: 'USD' },
  { code: 'BN', gtCode: 'bn', name: 'বাংলাদেশ (বাংলা)', langName: 'বাংলা', country: 'বাংলাদেশ', flag: '🇧🇩', currency: 'INR' },
  { code: 'NL', gtCode: 'nl', name: 'België (Nederlands)', langName: 'Nederlands', country: 'België', flag: '🇧🇪', currency: 'EUR' },
  { code: 'FR', gtCode: 'fr', name: 'Belgique (Français)', langName: 'Français', country: 'Belgique', flag: '🇧🇪', currency: 'EUR' },
  { code: 'PT', gtCode: 'pt', name: 'Brasil (Português)', langName: 'Português', country: 'Brasil', flag: '🇧🇷', currency: 'USD' },

  // Asia Pacific & East Asia
  { code: 'JA', gtCode: 'ja', name: 'Japan (日本語)', langName: '日本語', country: 'Japan', flag: '🇯🇵', currency: 'USD' },
  { code: 'ZH', gtCode: 'zh-CN', name: 'China (中文)', langName: '中文 (简体)', country: 'China', flag: '🇨🇳', currency: 'USD' },
  { code: 'ZH', gtCode: 'zh-TW', name: 'Taiwan (中文)', langName: '中文 (繁體)', country: 'Taiwan', flag: '🇹🇼', currency: 'USD' },
  { code: 'KO', gtCode: 'ko', name: 'South Korea (한국어)', langName: '한국어', country: 'South Korea', flag: '🇰🇷', currency: 'USD' },
  { code: 'EN', gtCode: 'en', name: 'Singapore (English)', langName: 'English', country: 'Singapore', flag: '🇸🇬', currency: 'USD' },
  { code: 'ID', gtCode: 'id', name: 'Indonesia (Bahasa)', langName: 'Bahasa Indonesia', country: 'Indonesia', flag: '🇮🇩', currency: 'USD' },
  { code: 'MS', gtCode: 'ms', name: 'Malaysia (Melayu)', langName: 'Bahasa Melayu', country: 'Malaysia', flag: '🇲🇾', currency: 'USD' },
  { code: 'TH', gtCode: 'th', name: 'Thailand (ไทย)', langName: 'ไทย', country: 'Thailand', flag: '🇹🇭', currency: 'USD' },
  { code: 'VI', gtCode: 'vi', name: 'Vietnam (Tiếng Việt)', langName: 'Tiếng Việt', country: 'Vietnam', flag: '🇻🇳', currency: 'USD' },
  { code: 'FIL', gtCode: 'tl', name: 'Philippines (Tagalog)', langName: 'Tagalog', country: 'Philippines', flag: '🇵🇭', currency: 'USD' },

  // Europe & Americas
  { code: 'EN', gtCode: 'en', name: 'United States (English)', langName: 'English', country: 'United States', flag: '🇺🇸', currency: 'USD' },
  { code: 'EN', gtCode: 'en', name: 'United Kingdom (English)', langName: 'English', country: 'United Kingdom', flag: '🇬🇧', currency: 'GBP' },
  { code: 'EN', gtCode: 'en', name: 'Canada (English)', langName: 'English', country: 'Canada', flag: '🇨🇦', currency: 'USD' },
  { code: 'FR', gtCode: 'fr', name: 'Canada (Français)', langName: 'Français', country: 'Canada', flag: '🇨🇦', currency: 'USD' },
  { code: 'DE', gtCode: 'de', name: 'Deutschland (Deutsch)', langName: 'Deutsch', country: 'Deutschland', flag: '🇩🇪', currency: 'EUR' },
  { code: 'FR', gtCode: 'fr', name: 'France (Français)', langName: 'Français', country: 'France', flag: '🇫🇷', currency: 'EUR' },
  { code: 'ES', gtCode: 'es', name: 'España (Español)', langName: 'Español', country: 'España', flag: '🇪🇸', currency: 'EUR' },
  { code: 'IT', gtCode: 'it', name: 'Italia (Italiano)', langName: 'Italiano', country: 'Italia', flag: '🇮🇹', currency: 'EUR' },
  { code: 'NL', gtCode: 'nl', name: 'Nederland (Nederlands)', langName: 'Nederlands', country: 'Nederland', flag: '🇳🇱', currency: 'EUR' },
  { code: 'PL', gtCode: 'pl', name: 'Polska (Polski)', langName: 'Polski', country: 'Polska', flag: '🇵🇱', currency: 'EUR' },
  { code: 'PT', gtCode: 'pt', name: 'Portugal (Português)', langName: 'Português', country: 'Portugal', flag: '🇵🇹', currency: 'EUR' },
  { code: 'SV', gtCode: 'sv', name: 'Sverige (Svenska)', langName: 'Svenska', country: 'Sverige', flag: '🇸🇪', currency: 'EUR' },
  { code: 'DA', gtCode: 'da', name: 'Danmark (Dansk)', langName: 'Dansk', country: 'Danmark', flag: '🇩🇰', currency: 'EUR' },
  { code: 'FI', gtCode: 'fi', name: 'Finland (Suomi)', langName: 'Suomi', country: 'Finland', flag: '🇫🇮', currency: 'EUR' },
  { code: 'NO', gtCode: 'no', name: 'Norge (Norsk)', langName: 'Norsk', country: 'Norge', flag: '🇳🇴', currency: 'EUR' },
  { code: 'EL', gtCode: 'el', name: 'Greece (Ελληνικά)', langName: 'Ελληνικά', country: 'Greece', flag: '🇬🇷', currency: 'EUR' },
  { code: 'CS', gtCode: 'cs', name: 'Czech Republic (Čeština)', langName: 'Čeština', country: 'Czech Republic', flag: '🇨🇿', currency: 'EUR' },
  { code: 'RO', gtCode: 'ro', name: 'România (Română)', langName: 'Română', country: 'România', flag: '🇷🇴', currency: 'EUR' },
  { code: 'HU', gtCode: 'hu', name: 'Hungary (Magyar)', langName: 'Magyar', country: 'Hungary', flag: '🇭🇺', currency: 'EUR' },
  { code: 'UK', gtCode: 'uk', name: 'Ukraine (Українська)', langName: 'Українська', country: 'Ukraine', flag: '🇺🇦', currency: 'USD' },
  { code: 'TR', gtCode: 'tr', name: 'Türkiye (Türkçe)', langName: 'Türkçe', country: 'Türkiye', flag: '🇹🇷', currency: 'USD' },
  { code: 'ES', gtCode: 'es', name: 'México (Español)', langName: 'Español', country: 'México', flag: '🇲🇽', currency: 'USD' },
  { code: 'ES', gtCode: 'es', name: 'Colombia (Español)', langName: 'Español', country: 'Colombia', flag: '🇨🇴', currency: 'USD' },
  { code: 'ES', gtCode: 'es', name: 'Chile (Español)', langName: 'Español', country: 'Chile', flag: '🇨🇱', currency: 'USD' },

  // Middle East & Africa
  { code: 'AR', gtCode: 'ar', name: 'UAE (العربية)', langName: 'العربية', country: 'UAE', flag: '🇦🇪', currency: 'USD' },
  { code: 'AR', gtCode: 'ar', name: 'Saudi Arabia (العربية)', langName: 'العربية', country: 'Saudi Arabia', flag: '🇸🇦', currency: 'USD' },
  { code: 'AR', gtCode: 'ar', name: 'Egypt (العربية)', langName: 'العربية', country: 'Egypt', flag: '🇪🇬', currency: 'USD' },
  { code: 'HE', gtCode: 'iw', name: 'Israel (עברית)', langName: 'עברית', country: 'Israel', flag: '🇮🇱', currency: 'USD' },
  { code: 'EN', gtCode: 'en', name: 'South Africa (English)', langName: 'English', country: 'South Africa', flag: '🇿🇦', currency: 'USD' },
  { code: 'SW', gtCode: 'sw', name: 'Kenya (Kiswahili)', langName: 'Kiswahili', country: 'Kenya', flag: '🇰🇪', currency: 'USD' },
];

// Primary Default Language (India English)
const DEFAULT_LANGUAGE = ALL_LANGUAGES.find(l => l.country === 'India' && l.langName === 'English') || ALL_LANGUAGES[0];

const PORTFOLIO_SEARCH_PAGES = [
  { title: 'Home Overview', path: '/', badge: 'Home', desc: 'Hero & Experience Overview', keywords: 'home portfolio main santhosh developer' },
  { title: 'About Santhosh S.', path: '/about', badge: 'Bio', desc: 'Career, Skills & Experience', keywords: 'about biography developer skills resume profile' },
  { title: 'Solutions Hub', path: '/solutions', badge: 'Solutions', desc: 'Full-Stack Architecture & Scale', keywords: 'solutions architecture fullstack scalable systems' },
  { title: 'Marketing & Growth Engine Hub', path: '/marketing', badge: 'Engine', desc: 'Meta & Google Ultra-Fast Growth Engines, Scale & ROI', keywords: 'marketing engine growth revenue scale meta google roi campaigns' },
  { title: 'Our Process (AI Builder)', path: '/ai-builder', badge: 'Process', desc: 'Engineering Discovery & Sprints', keywords: 'process ai builder sprints agile development' },
  { title: 'Special Deals (Engineering Solutions)', path: '/deals', badge: 'Deals', desc: 'SaaS, Autonomous AI & Cloud VPS Architecture Deals', keywords: 'special deals architecture saas ai vps engineering discount offers special day' },
  { title: 'Special Offers', path: '/offer', badge: 'Offer', desc: 'Web & Mobile Engineering Packages', keywords: 'offer pricing deals package discount rates plans' },
  { title: 'Full-Stack Web Apps', path: '/full-stack-web-apps', badge: 'Service', desc: 'React, Next.js & Node.js Apps', keywords: 'fullstack web apps react nextjs node frontend backend' },
  { title: 'RESTful API & GraphQL', path: '/rest-graphql-architectures', badge: 'Service', desc: 'Microservices & High-Speed APIs', keywords: 'rest api graphql backend endpoints microservices' },
  { title: 'Autonomous AI & Agents', path: '/autonomous-ai-assistant', badge: 'AI', desc: 'LLMs, AI Workflows & Automation', keywords: 'ai assistant autonomous agents llm automation bot' },
  { title: 'Cloud Systems & DevOps', path: '/aws-vercel-netlify-cloud', badge: 'DevOps', desc: 'AWS, Vercel, Docker & CI/CD', keywords: 'cloud aws devops docker vercel netlify deploy server' },
  { title: 'High-Converting E-Commerce', path: '/high-converting-ecommerce', badge: 'E-Com', desc: 'Shopify, Custom Cart & Checkout', keywords: 'ecommerce shopify store cart payment stripe commerce' },
  { title: 'Interactive Model Sandbox', path: '/interactive-model-sandbox', badge: 'Interactive', desc: 'Live 3D & Sandbox Prototype', keywords: 'sandbox 3d interactive models prototype threejs demo' },
  { title: 'Verified Certifications', path: '/certificate', badge: 'Credentials', desc: 'Professional Certifications & Badges', keywords: 'certificate certifications verified credentials degree diploma' },
  { title: 'Enterprise Trust & Reviews', path: '/trust', badge: 'Trust', desc: 'Client Testimonials & Ratings', keywords: 'trust reviews ratings clients testimonials feedback' },
  { title: 'Projects Portfolio', path: '/project', badge: 'Projects', desc: 'Live Applications & Codebases', keywords: 'projects portfolio apps live demos showcase works' }
];

function readGmailSession() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem('santhosh_gmail_session_v1');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && parsed.email ? parsed : null;
  } catch {
    return null;
  }
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const [mobileSubView, setMobileSubView] = useState(null);
  const [langModalOpen, setLangModalOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState(DEFAULT_LANGUAGE);
  const [langSearch, setLangSearch] = useState('');
  const [mobileSearch, setMobileSearch] = useState('');
  const [mobileSearchFocused, setMobileSearchFocused] = useState(false);
  const [gmailUser, setGmailUser] = useState(() => readGmailSession());
  const [googleAuthOpen, setGoogleAuthOpen] = useState(false);
  const [mobileGoogleAuthOpen, setMobileGoogleAuthOpen] = useState(false);
  const [mobileBuildCardOpen, setMobileBuildCardOpen] = useState(true);
  const langModalRef = useRef(null);
  const googleAuthRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const filteredSearchPages = PORTFOLIO_SEARCH_PAGES.filter(p => {
    const q = mobileSearch.toLowerCase().trim();
    if (!q) return true;
    return (
      p.title.toLowerCase().includes(q) ||
      p.badge.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.keywords.toLowerCase().includes(q)
    );
  });

  const handleSelectSearchPage = (path) => {
    closeMenu();
    setMobileSearch('');
    setMobileSearchFocused(false);
    navigate(path);
  };

  const handleContactClick = (e) => {
    if (e) e.preventDefault();
    closeMenu();
    setDropdownOpen(false);
    const footer = document.getElementById('site-footer');
    if (footer && location.pathname === '/') {
      footer.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/');
      setTimeout(() => {
        const footerEl = document.getElementById('site-footer');
        if (footerEl) footerEl.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  };

  const isSolutionsActive = ['/solutions', '/marketing'].includes(location.pathname);

  const filteredLanguages = ALL_LANGUAGES.filter(item => {
    const q = langSearch.toLowerCase().trim();
    if (!q) return true;
    return (
      (item.name && item.name.toLowerCase().includes(q)) ||
      (item.country && item.country.toLowerCase().includes(q)) ||
      (item.langName && item.langName.toLowerCase().includes(q)) ||
      (item.code && item.code.toLowerCase().includes(q))
    );
  });

  // Restore saved user language on initial page load (defaults to India English)
  useEffect(() => {
    try {
      const saved = localStorage.getItem('selected_portfolio_lang');
      if (saved) {
        const parsed = JSON.parse(saved);
        const matched = ALL_LANGUAGES.find(l => (l.gtCode && l.gtCode === parsed.gtCode) || (l.country === parsed.country && l.langName === parsed.langName)) || parsed;
        setSelectedLang(matched);
        if (['ar', 'iw', 'he'].includes(matched.gtCode)) {
          document.documentElement.dir = 'rtl';
        } else {
          document.documentElement.dir = 'ltr';
        }
      } else {
        setSelectedLang(DEFAULT_LANGUAGE);
      }
    } catch (e) {
      setSelectedLang(DEFAULT_LANGUAGE);
    }
  }, []);

  // Full-Site Instant Language Translation Master Handler (Ultra-Fast Seamless Switch)
  const handleSelectLanguage = (lang) => {
    setSelectedLang(lang);
    setLangModalOpen(false);
    setLangSearch('');

    const targetCode = lang.gtCode || (lang.code ? lang.code.toLowerCase() : 'en');

    // Persist user selection immediately
    try {
      localStorage.setItem('selected_portfolio_lang', JSON.stringify(lang));
    } catch (e) { }

    // Hostinger Multi-Currency Sync: automatically switch local pricing currency based on selected country
    const targetCurrency = lang.currency || (lang.country === 'India' ? 'INR' : (lang.country === 'United Kingdom' ? 'GBP' : 'USD'));
    try {
      localStorage.setItem('selected_portfolio_currency', targetCurrency);
      window.dispatchEvent(new CustomEvent('portfolio-currency-change', { detail: targetCurrency }));
    } catch (e) { }

    // Adjust text direction for Arabic / Hebrew
    if (['ar', 'iw', 'he'].includes(targetCode)) {
      document.documentElement.dir = 'rtl';
    } else {
      document.documentElement.dir = 'ltr';
    }

    // Trigger auto-refresh translation format (seamlessly reloads with cookie into translated language)
    if (typeof window !== 'undefined' && window.translateWebsiteTo) {
      window.translateWebsiteTo(targetCode, lang.langName || lang.name);
    } else {
      var isEnglish = (targetCode === 'en');
      var cookieVal = isEnglish ? '' : `/en/${targetCode}`;
      var expires = isEnglish ? 'expires=Thu, 01 Jan 1970 00:00:00 UTC;' : 'expires=Fri, 31 Dec 9999 23:59:59 GMT;';
      document.cookie = `googtrans=${cookieVal}; path=/; ${expires}`;
      setTimeout(() => {
        window.location.reload();
      }, 120);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLangModalOpen(false);
        setGoogleAuthOpen(false);
      }
    };
    const handleOutsideClick = (e) => {
      if (googleAuthOpen && googleAuthRef.current && !googleAuthRef.current.contains(e.target)) {
        setGoogleAuthOpen(false);
      }
      if (langModalOpen && window.innerWidth > 1024 && langModalRef.current && !langModalRef.current.contains(e.target)) {
        setLangModalOpen(false);
      }
    };
    if (langModalOpen || googleAuthOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [langModalOpen, googleAuthOpen]);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          setIsScrolled(scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleOpenEnquiry = () => setEnquiryOpen(true);
    window.addEventListener('open-enquiry-modal', handleOpenEnquiry);
    if (typeof window !== 'undefined') {
      window.openEnquiryModal = () => setEnquiryOpen(true);
    }
    return () => window.removeEventListener('open-enquiry-modal', handleOpenEnquiry);
  }, []);

  useEffect(() => {
    const syncGmailUser = () => setGmailUser(readGmailSession());
    window.addEventListener('gmail-auth-changed', syncGmailUser);
    window.addEventListener('gmail-auth-change', syncGmailUser);
    window.addEventListener('storage', syncGmailUser);
    return () => {
      window.removeEventListener('gmail-auth-changed', syncGmailUser);
      window.removeEventListener('gmail-auth-change', syncGmailUser);
      window.removeEventListener('storage', syncGmailUser);
    };
  }, []);

  useEffect(() => {
    if (isSolutionsActive) {
      setMobileSolutionsOpen(true);
    }
  }, [location.pathname, isSolutionsActive]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  const closeMenu = () => {
    setIsOpen(false);
    setDropdownOpen(false);
    setMobileSubView(null);
    document.body.style.overflow = '';
  };

  const handlePingClick = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      try { navigator.vibrate(12); } catch (err) { }
    }
    setEnquiryOpen(true);
  };

  return (
    <>
      <nav id="navbar" className={isScrolled ? 'scrolled' : ''}>
        <NavLink to="/" className="nav-logo" onClick={closeMenu}>
          <div className="logo-circle">
            <img src="/logo2.png" alt="Logo" />
          </div>
        </NavLink>

        {/* Mobile Header 'Ping' Capsule Trigger (Meta 3D Infinity Ribbon Format) */}
        <button
          type="button"
          className="mobile-nav-enquiry-btn"
          onClick={handlePingClick}
          aria-label="Ping: Instant project enquiry"
          title="Ping Santhosh S. & Get Instant Architecture Quote"
        >
          <PingMetaLogo
            width={26}
            height={17.5}
            className="enquiry-neon-icon ping-meta-loop-icon"
            idPrefix="nav-mob-ping"
          />
          <span className="mobile-ping-text">Ping</span>
        </button>


        <div className="nav-links">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>About</NavLink>
          <NavLink to="/project" className={({ isActive }) => isActive ? 'active' : ''}>Projects</NavLink>

          {/* Solutions Dropdown Menu (Marketing & AI Builder) */}
          <div
            className={`nav-item-dropdown ${dropdownOpen ? 'open' : ''}`}
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <NavLink
              to="/solutions"
              className={({ isActive }) => (isActive || isSolutionsActive) ? 'active nav-dropdown-trigger' : 'nav-dropdown-trigger'}
            >
              <span>Solutions</span>
              <svg className="dropdown-arrow-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </NavLink>

            <div className="nav-dropdown-menu solutions-hub-card">
              {/* Header with Title and External/Up-Right Arrow */}
              <div className="hub-card-header">
                <span className="hub-card-tag">GROWTH ENGINES &amp; AI HUB</span>
                <NavLink
                  to="/marketing"
                  className="hub-card-ext-link"
                  onClick={() => { closeMenu(); setDropdownOpen(false); }}
                  aria-label="Open Marketing Hub"
                >
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </NavLink>
              </div>

              {/* Central Glowing Visual Tile with Sparkles and Mouse Cursor */}
              <NavLink
                to="/marketing"
                className="hub-card-visual-link"
                onClick={() => { closeMenu(); setDropdownOpen(false); }}
              >
                <div className="hub-card-visual">
                  <div className="hub-visual-rings">
                    <div className="hub-ring ring-3"></div>
                    <div className="hub-ring ring-2"></div>
                    <div className="hub-ring ring-1"></div>
                    <div className="hub-center-tile">
                      <svg className="hub-sparkle-large" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C12 7.523 7.523 12 2 12C7.523 12 12 16.477 12 22C12 16.477 16.477 12 22 12C16.477 12 12 7.523 12 2Z" />
                      </svg>
                      <svg className="hub-sparkle-small" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C12 7.523 7.523 12 2 12C7.523 12 12 16.477 12 22C12 16.477 16.477 12 22 12C16.477 12 12 7.523 12 2Z" />
                      </svg>
                    </div>
                    {/* Floating White Pointer Cursor */}
                    <div className="hub-pointer-cursor">
                      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M4.5 3.5L11.5 20.5L14.5 13.5L21.5 10.5L4.5 3.5Z"
                          fill="#FFFFFF"
                          stroke="#0E1017"
                          strokeWidth="2"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </NavLink>

              {/* Headline & Subtitle */}
              <div className="hub-card-body">
                <h4 className="hub-card-title">Scale engines. Drive ROI. Boost revenue.</h4>
                <p className="hub-card-desc">High-impact Meta &amp; Google Ultra-Fast Engine ecosystem built for enterprise growth.</p>
              </div>

              {/* Ultra-Professional Dual Action Buttons */}
              <div className="hub-card-action-group">
                <NavLink
                  to="/marketing"
                  className="hub-btn-primary"
                  onClick={() => { closeMenu(); setDropdownOpen(false); }}
                >
                  <span>Explore Growth Engine Hub</span>
                  <i className="fa-solid fa-arrow-right hub-btn-primary-arrow"></i>
                </NavLink>

                <NavLink
                  to="/solutions"
                  className="hub-btn-secondary"
                  onClick={() => { closeMenu(); setDropdownOpen(false); }}
                >
                  <span>All Solutions &amp; Architecture</span>
                  <i className="fa-solid fa-arrow-right hub-btn-arrow"></i>
                </NavLink>
              </div>
            </div>
          </div>

          <NavLink to="/ai-builder" className={({ isActive }) => isActive ? 'active' : ''}>Our Process</NavLink>
          <NavLink
            to="/offer"
            onClick={closeMenu}
            className={({ isActive }) => isActive ? 'active' : ''}
          >
            Offer
          </NavLink>
        </div>

        <div className="nav-contact">
          {/* Executive Enquiry Button (Meta 3D Infinity Ribbon Format) */}
          <button
            type="button"
            className="nav-enquiry-btn"
            onClick={handlePingClick}
            title="Ping Santhosh S. & Get Instant Architecture Quote"
            aria-label="Ping Santhosh S."
          >
            <PingMetaLogo
              width={25}
              height={17}
              className="enquiry-neon-icon ping-meta-loop-icon"
              idPrefix="nav-desk-ping"
            />
            <span>Ping</span>
          </button>

          {/* Hostinger-Style Interactive Language & Region Selector */}
          <div className="nav-lang-container notranslate" ref={langModalRef}>
            <button
              type="button"
              className={`nav-lang-badge ${langModalOpen ? 'active' : ''}`}
              onClick={() => setLangModalOpen(!langModalOpen)}
              title={`Selected: ${selectedLang.name} (${selectedLang.country}) - Click to change language`}
            >
              <div className="flag-circle-wrap">
                <CountryFlag country={selectedLang.country} emoji={selectedLang.flag} clipId="nav-badge-flag-clip" />
              </div>
              <span className="lang-text">{selectedLang.code}</span>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={`lang-chevron ${langModalOpen ? 'open' : ''}`}>
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>

            {/* Hostinger-Style Global Language & Region Dropdown Modal */}
            {langModalOpen && (
              <div className="hostinger-lang-dropdown">
                <div className="lang-drop-header">
                  <h4 className="hostinger-pure-title">Select location &amp; language</h4>

                  {/* Search Bar */}
                  <div className="lang-search-box">
                    <svg className="search-icon-svg" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="8"></circle>
                      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                    <input
                      type="text"
                      placeholder="Search"
                      value={langSearch}
                      onChange={(e) => setLangSearch(e.target.value)}
                      autoFocus
                    />
                    {langSearch && (
                      <button type="button" className="clear-search-btn" onClick={() => setLangSearch('')}>
                        <i className="fa-solid fa-circle-xmark"></i>
                      </button>
                    )}
                  </div>
                </div>

                {/* Languages List */}
                <div className="lang-grid-scroll">
                  {filteredLanguages.length > 0 ? (
                    filteredLanguages.map((item, idx) => {
                      const isSelected = selectedLang.langName === item.langName && selectedLang.country === item.country;
                      return (
                        <button
                          type="button"
                          key={`${item.code}-${item.country}-${item.langName}-${idx}`}
                          className={`hostinger-lang-row ${isSelected ? 'active' : ''}`}
                          onClick={() => handleSelectLanguage(item)}
                        >
                          <div className="hostinger-flag-wrap">
                            <CountryFlag country={item.country} emoji={item.flag} clipId={`flag-item-${idx}-${item.code}`} />
                          </div>
                          <div className="hostinger-label-group">
                            <span className="hostinger-country-bold">{item.country}</span>
                            <span className="hostinger-lang-muted">{item.langName}</span>
                          </div>
                          {isSelected && (
                            <svg className="hostinger-row-check" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.8">
                              <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                          )}
                        </button>
                      );
                    })
                  ) : (
                    <div className="no-lang-results">
                      <p>No results found</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Executive Google One-Tap Gmail Verification Trigger */}
          <div className="nav-user-container" ref={googleAuthRef}>
            <button
              type="button"
              onClick={() => {
                setLangModalOpen(false);
                setGoogleAuthOpen((prev) => !prev);
              }}
              className={`nav-user-btn ${googleAuthOpen ? 'active' : ''} ${gmailUser ? 'signed-in' : ''}`}
              title="Build Apps, n8n, Deploy & More"
              aria-label="Build"
              aria-expanded={googleAuthOpen}
            >
              {gmailUser ? (
                <>
                  <span className="nav-user-avatar">{gmailUser.email.charAt(0).toUpperCase()}</span>
                  <span className="nav-user-label">{gmailUser.name || 'Account'}</span>
                  <span className="nav-user-verified-dot" aria-hidden="true" />
                  <svg className={`nav-user-chevron ${googleAuthOpen ? 'open' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </>
              ) : (
                <>
                  <svg viewBox="0 0 24 24" fill="none" className="nav-user-svg nav-user-w-logo" shapeRendering="geometricPrecision" aria-hidden="true">
                    <path d="M2 4.5H5.6L9.3 19.5H5.7L2 4.5Z" fill="#4285F4" />
                    <path d="M5.7 19.5L10.2 6.5H13.8L9.3 19.5H5.7Z" fill="#EA4335" />
                    <path d="M10.2 6.5H13.8L18.3 19.5H14.7L10.2 6.5Z" fill="#FBBC05" />
                    <path d="M14.7 19.5L18.4 4.5H22L18.3 19.5H14.7Z" fill="#34A853" />
                    <path d="M5.7 19.5L7.5 14.3L9.3 19.5H5.7Z" fill="#1967D2" fillOpacity="0.32" />
                    <path d="M10.2 6.5L12 11.7L13.8 6.5H10.2Z" fill="#C5221F" fillOpacity="0.28" />
                    <path d="M14.7 19.5L16.5 14.3L18.3 19.5H14.7Z" fill="#E37400" fillOpacity="0.28" />
                  </svg>
                  <span className="nav-user-label">Build</span>
                  <svg className={`nav-user-chevron ${googleAuthOpen ? 'open' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </>
              )}
            </button>

            <GoogleOneTapPopover
              isOpen={googleAuthOpen}
              onClose={() => setGoogleAuthOpen(false)}
              gmailUser={gmailUser}
            />
          </div>
        </div>

        <button
          className={`hamburger ${isOpen ? 'active' : ''}`}
          id="hamburger"
          aria-label="Toggle menu"
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>

      {/* ULTRA-PROFESSIONAL EXECUTIVE MOBILE NAVIGATION DRAWER */}
      <div className={`mobile-overlay ${isOpen ? 'open' : ''}`} id="mobileOverlay" onClick={closeMenu}>
        <div className="mobile-menu-container" onClick={(e) => e.stopPropagation()}>

          {/* SUBVIEW FOR HOME OPTIONS (MATCHES CLEAN DRAWER FORMAT) */}
          {mobileSubView === 'home' ? (
            <>
              {/* SUBVIEW HEADER WITH BACK BUTTON */}
              <div className="clean-drawer-header">
                <button
                  type="button"
                  className="clean-subview-back-btn"
                  onClick={() => setMobileSubView(null)}
                  aria-label="Back to main menu"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6"></polyline>
                  </svg>
                  <span>Home</span>
                </button>

                <button className="clean-drawer-close-btn" onClick={closeMenu} aria-label="Close menu">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>

              <div className="clean-drawer-body">
                <div className="clean-drawer-section-label">CORE CAPABILITIES</div>

                <div className="clean-drawer-nav-list">
                  {/* 1. React.js Developer */}
                  <NavLink
                    to="/react-nextjs-ui"
                    onClick={() => { closeMenu(); setMobileSubView(null); }}
                    className="clean-drawer-nav-item"
                  >
                    <div className="clean-drawer-item-left">
                      <span className="clean-drawer-item-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polygon points="12 2 2 7 12 12 22 7 12 2" />
                          <polyline points="2 17 12 22 22 17" />
                          <polyline points="2 12 12 17 22 12" />
                        </svg>
                      </span>
                      <span className="clean-drawer-item-label">React.js Developer</span>
                    </div>
                    <div className="clean-drawer-item-right">
                      <span className="clean-sub-badge badge-popular">Popular</span>
                      <svg className="clean-drawer-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6"></polyline>
                      </svg>
                    </div>
                  </NavLink>

                  {/* 2. Single Page Apps */}
                  <NavLink
                    to="/full-stack-web-apps"
                    onClick={() => { closeMenu(); setMobileSubView(null); }}
                    className="clean-drawer-nav-item"
                  >
                    <div className="clean-drawer-item-left">
                      <span className="clean-drawer-item-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect width="20" height="16" x="2" y="4" rx="2" />
                          <path d="M6 8h.01M9 8h.01M12 8h.01" />
                          <path d="m9 13-2 2 2 2m6-4 2 2-2 2" />
                        </svg>
                      </span>
                      <span className="clean-drawer-item-label">Single Page Apps</span>
                    </div>
                    <div className="clean-drawer-item-right">
                      <span className="clean-sub-badge badge-new">New</span>
                      <svg className="clean-drawer-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6"></polyline>
                      </svg>
                    </div>
                  </NavLink>

                  {/* 3. RESTful API Design */}
                  <NavLink
                    to="/rest-graphql-architectures"
                    onClick={() => { closeMenu(); setMobileSubView(null); }}
                    className="clean-drawer-nav-item"
                  >
                    <div className="clean-drawer-item-left">
                      <span className="clean-drawer-item-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect width="20" height="7" x="2" y="3" rx="2" ry="2" />
                          <rect width="20" height="7" x="2" y="14" rx="2" ry="2" />
                          <line x1="6" x2="6.01" y1="6.5" y2="6.5" />
                          <line x1="6" x2="6.01" y1="17.5" y2="17.5" />
                        </svg>
                      </span>
                      <span className="clean-drawer-item-label">RESTful API Design</span>
                    </div>
                    <div className="clean-drawer-item-right">
                      <span className="clean-sub-badge badge-fast">Zero-Lag</span>
                      <svg className="clean-drawer-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6"></polyline>
                      </svg>
                    </div>
                  </NavLink>

                  {/* 4. Autonomous AI & Agents */}
                  <NavLink
                    to="/autonomous-ai-assistant"
                    onClick={() => { closeMenu(); setMobileSubView(null); }}
                    className="clean-drawer-nav-item"
                  >
                    <div className="clean-drawer-item-left">
                      <span className="clean-drawer-item-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
                        </svg>
                      </span>
                      <span className="clean-drawer-item-label">Autonomous AI &amp; Agents</span>
                    </div>
                    <div className="clean-drawer-item-right">
                      <span className="clean-sub-badge badge-new">New</span>
                      <svg className="clean-drawer-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6"></polyline>
                      </svg>
                    </div>
                  </NavLink>

                  {/* 5. Cloud Systems & DevOps */}
                  <NavLink
                    to="/aws-vercel-netlify-cloud"
                    onClick={() => { closeMenu(); setMobileSubView(null); }}
                    className="clean-drawer-nav-item"
                  >
                    <div className="clean-drawer-item-left">
                      <span className="clean-drawer-item-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
                        </svg>
                      </span>
                      <span className="clean-drawer-item-label">Cloud Systems &amp; DevOps</span>
                    </div>
                    <div className="clean-drawer-item-right">
                      <svg className="clean-drawer-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6"></polyline>
                      </svg>
                    </div>
                  </NavLink>

                  {/* 6. High-Converting E-Commerce */}
                  <NavLink
                    to="/high-converting-ecommerce"
                    onClick={() => { closeMenu(); setMobileSubView(null); }}
                    className="clean-drawer-nav-item"
                  >
                    <div className="clean-drawer-item-left">
                      <span className="clean-drawer-item-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="8" cy="21" r="1" />
                          <circle cx="19" cy="21" r="1" />
                          <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                        </svg>
                      </span>
                      <span className="clean-drawer-item-label">High-Converting E-Commerce</span>
                    </div>
                    <div className="clean-drawer-item-right">
                      <svg className="clean-drawer-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6"></polyline>
                      </svg>
                    </div>
                  </NavLink>

                  {/* 7. Interactive Model Sandbox */}
                  <NavLink
                    to="/interactive-model-sandbox"
                    onClick={() => { closeMenu(); setMobileSubView(null); }}
                    className="clean-drawer-nav-item"
                  >
                    <div className="clean-drawer-item-left">
                      <span className="clean-drawer-item-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m21 16-4 4-4-4" />
                          <path d="M17 20V4" />
                          <path d="m3 8 4-4 4 4" />
                          <path d="M7 4v16" />
                        </svg>
                      </span>
                      <span className="clean-drawer-item-label">Interactive Model Sandbox</span>
                    </div>
                    <div className="clean-drawer-item-right">
                      <span className="clean-sub-badge badge-popular">Popular</span>
                      <svg className="clean-drawer-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6"></polyline>
                      </svg>
                    </div>
                  </NavLink>

                  {/* 8. Engineering Discovery & Sprints */}
                  <NavLink
                    to="/ai-builder"
                    onClick={() => { closeMenu(); setMobileSubView(null); }}
                    className="clean-drawer-nav-item"
                  >
                    <div className="clean-drawer-item-left">
                      <span className="clean-drawer-item-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="18" cy="5" r="3" />
                          <circle cx="6" cy="12" r="3" />
                          <circle cx="18" cy="19" r="3" />
                          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                        </svg>
                      </span>
                      <span className="clean-drawer-item-label">Engineering Discovery &amp; Sprints</span>
                    </div>
                    <div className="clean-drawer-item-right">
                      <svg className="clean-drawer-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6"></polyline>
                      </svg>
                    </div>
                  </NavLink>
                </div>

                <div className="clean-drawer-divider"></div>

                {/* Secondary Direct Home Overview Link */}
                <div className="clean-drawer-plain-list">
                  <NavLink
                    to="/"
                    end
                    onClick={() => { closeMenu(); setMobileSubView(null); }}
                    className="clean-drawer-nav-item clean-drawer-home-overview-link"
                  >
                    <div className="clean-drawer-item-left">
                      <span className="clean-drawer-item-icon clean-home-icon-wrap">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                          <polyline points="9 22 9 12 15 12 15 22" />
                        </svg>
                      </span>
                      <span className="clean-drawer-item-label" style={{ fontWeight: 650, color: '#0056d2' }}>
                        Visit Home Overview
                      </span>
                    </div>
                    <div className="clean-drawer-item-right">
                      <svg className="clean-drawer-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0056d2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="7" y1="17" x2="17" y2="7"></line>
                        <polyline points="7 7 17 7 17 17"></polyline>
                      </svg>
                    </div>
                  </NavLink>
                </div>
              </div>

              {/* Bottom Utility Row (Language & Consultation/Hire) */}
              <div className="clean-drawer-utility-row">
                <button
                  type="button"
                  className="clean-drawer-lang-btn nav-lang-badge notranslate"
                  onClick={() => {
                    closeMenu();
                    setLangModalOpen(true);
                  }}
                  title={`Selected: ${selectedLang.name} (${selectedLang.country}) - Click to change language`}
                >
                  <div className="flag-circle-wrap">
                    <CountryFlag
                      country={selectedLang.country}
                      emoji={selectedLang.flag}
                      clipId="mobile-sub-lang-flag"
                    />
                  </div>
                  <span className="lang-text">{selectedLang.code}</span>
                  <svg
                    className="lang-chevron"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ width: 12, height: 12, marginLeft: 2 }}
                  >
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </button>
              </div>

              {/* Very Bottom Search Bar */}
              <div className="clean-drawer-search-bar">
                <form
                  className="clean-drawer-search-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    closeMenu();
                    navigate('/project');
                  }}
                >
                  <svg className="clean-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                  </svg>
                  <input
                    type="text"
                    className="clean-search-input"
                    placeholder="Search portfolio, skills..."
                    aria-label="Search"
                  />
                  <button type="submit" className="clean-search-submit" aria-label="Search">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </button>
                </form>
              </div>
            </>
          ) : (
            <>
              {/* CLEAN FORMAT MOBILE DRAWER HEADER */}
              <div className="clean-drawer-header">
                <Link to="/" onClick={closeMenu} className="clean-drawer-brand-mark" aria-label="Santhosh S Home">
                  <div className="clean-drawer-logo-circle">
                    <img
                      src="/logo2.png"
                      alt="Santhosh S"
                      className="clean-drawer-avatar"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/logo.png';
                      }}
                    />
                  </div>
                  <span className="clean-drawer-brand-name">Santhosh S</span>
                </Link>

                <button className="clean-drawer-close-btn" onClick={closeMenu} aria-label="Close menu">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>

              <div className="clean-drawer-body">
                <div className="clean-drawer-nav-list">
                  {/* Special Deals Featured Entry */}
                  <NavLink
                    to="/deals"
                    onClick={closeMenu}
                    className="clean-drawer-nav-item clean-drawer-deals-item"
                  >
                    <div className="clean-drawer-item-left">
                      <span className="clean-drawer-item-icon clean-deals-icon-wrap nav-deals-round-logo">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                          <path
                            d="M12 2C10.5 4.5 9 6.5 9 9C9 10.5 9.8 11.8 11 12.5C10 12.5 7 13.5 7 17C7 19.8 9.2 22 12 22C14.8 22 17 19.8 17 17C17 13.5 14 11 14 8C14 5.5 13 3.5 12 2Z"
                            fill="#ffffff"
                          />
                        </svg>
                      </span>
                      <span className="clean-drawer-item-label" style={{ fontWeight: 700, color: '#e11d48' }}>
                        Deals
                      </span>
                    </div>
                    <div className="clean-drawer-item-right">
                      <span className="clean-sub-badge badge-deal">Save 60%</span>
                      <svg className="clean-drawer-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6"></polyline>
                      </svg>
                    </div>
                  </NavLink>

                  {/* 1. Home (Clicking opens Options Subview) */}
                  <div
                    className="clean-drawer-nav-item"
                    onClick={() => setMobileSubView('home')}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="clean-drawer-item-left">
                      <span className="clean-drawer-item-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                          <polyline points="9 22 9 12 15 12 15 22" />
                        </svg>
                      </span>
                      <span className="clean-drawer-item-label">Home</span>
                    </div>
                    <svg className="clean-drawer-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </div>

                  {/* 2. About */}
                  <NavLink to="/about" onClick={closeMenu} className="clean-drawer-nav-item">
                    <div className="clean-drawer-item-left">
                      <span className="clean-drawer-item-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                          <circle cx="12" cy="7" r="4" />
                        </svg>
                      </span>
                      <span className="clean-drawer-item-label">About</span>
                    </div>
                    <svg className="clean-drawer-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </NavLink>

                  {/* 3. Solutions (Expandable Submenu) */}
                  <div className="clean-drawer-expandable-group">
                    <div
                      className={`clean-drawer-nav-item ${isSolutionsActive ? 'active' : ''}`}
                      onClick={() => setMobileSolutionsOpen(!mobileSolutionsOpen)}
                      style={{ cursor: 'pointer' }}
                    >
                      <div className="clean-drawer-item-left">
                        <span className="clean-drawer-item-icon">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polygon points="12 2 2 7 12 12 22 7 12 2" />
                            <polyline points="2 17 12 22 22 17" />
                            <polyline points="2 12 12 17 22 12" />
                          </svg>
                        </span>
                        <span className="clean-drawer-item-label">Solutions</span>
                      </div>
                      <svg className={`clean-drawer-chevron ${mobileSolutionsOpen ? 'expanded' : ''}`} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </div>

                    {mobileSolutionsOpen && (
                      <div className="clean-drawer-sub-menu">
                        <NavLink to="/solutions" end onClick={closeMenu} className="clean-drawer-sub-item">
                          <span className="clean-sub-bullet">•</span>
                          <span>All Solutions &amp; Architecture</span>
                        </NavLink>
                        <NavLink to="/marketing" onClick={closeMenu} className="clean-drawer-sub-item">
                          <span className="clean-sub-bullet">•</span>
                          <span>Marketing &amp; AI Hub</span>
                        </NavLink>
                      </div>
                    )}
                  </div>

                  {/* 4. Our Process */}
                  <NavLink to="/ai-builder" onClick={closeMenu} className="clean-drawer-nav-item">
                    <div className="clean-drawer-item-left">
                      <span className="clean-drawer-item-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="18" cy="5" r="3" />
                          <circle cx="6" cy="12" r="3" />
                          <circle cx="18" cy="19" r="3" />
                          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                        </svg>
                      </span>
                      <span className="clean-drawer-item-label">Our Process</span>
                    </div>
                    <svg className="clean-drawer-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </NavLink>

                  {/* 5. Offer */}
                  <NavLink to="/offer" onClick={closeMenu} className="clean-drawer-nav-item">
                    <div className="clean-drawer-item-left">
                      <span className="clean-drawer-item-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                          <polyline points="14 2 14 8 20 8" />
                          <line x1="16" y1="13" x2="8" y2="13" />
                          <line x1="16" y1="17" x2="8" y2="17" />
                          <polyline points="10 9 9 9 8 9" />
                        </svg>
                      </span>
                      <span className="clean-drawer-item-label">Offer</span>
                    </div>
                    <svg className="clean-drawer-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </NavLink>

                  {/* Build Card Box (Above 48+ Projects) */}
                  {mobileBuildCardOpen && (
                    <div className="clean-drawer-projects-card">
                      <div className="clean-projects-card-top">
                        <div className="clean-projects-card-icons" aria-hidden="true">
                          <span className="clean-projects-icon-bubble">
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" shapeRendering="geometricPrecision">
                              <path d="M2.2 4.8H5.8L9.4 19.2H5.8L2.2 4.8Z" fill="#4285F4" />
                              <path d="M5.8 19.2L10.2 6.8H13.8L9.4 19.2H5.8Z" fill="#EA4335" />
                              <path d="M10.2 6.8H13.8L18.2 19.2H14.6L10.2 6.8Z" fill="#FBBC05" />
                              <path d="M14.6 19.2L18.2 4.8H21.8L18.2 19.2H14.6Z" fill="#34A853" />
                            </svg>
                          </span>
                          <span className="clean-projects-icon-bubble">
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" shapeRendering="geometricPrecision">
                              <defs>
                                <linearGradient id="hdReactGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                                  <stop offset="0%" stopColor="#06b6d4" />
                                  <stop offset="100%" stopColor="#0284c7" />
                                </linearGradient>
                              </defs>
                              <circle cx="12" cy="12" r="2.3" fill="url(#hdReactGrad)" />
                              <ellipse cx="12" cy="12" rx="9.5" ry="3.9" stroke="url(#hdReactGrad)" strokeWidth="1.75" transform="rotate(30 12 12)" />
                              <ellipse cx="12" cy="12" rx="9.5" ry="3.9" stroke="url(#hdReactGrad)" strokeWidth="1.75" transform="rotate(-30 12 12)" />
                              <ellipse cx="12" cy="12" rx="9.5" ry="3.9" stroke="url(#hdReactGrad)" strokeWidth="1.75" transform="rotate(90 12 12)" />
                            </svg>
                          </span>
                          <span className="clean-projects-icon-bubble">
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" shapeRendering="geometricPrecision">
                              <defs>
                                <linearGradient id="hdAiGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                                  <stop offset="0%" stopColor="#4f46e5" />
                                  <stop offset="50%" stopColor="#9333ea" />
                                  <stop offset="100%" stopColor="#ec4899" />
                                </linearGradient>
                              </defs>
                              <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="url(#hdAiGrad)" />
                            </svg>
                          </span>
                          <span className="clean-projects-icon-bubble">
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" shapeRendering="geometricPrecision">
                              <defs>
                                <linearGradient id="hdTermGrad" x1="3" y1="4" x2="21" y2="20" gradientUnits="userSpaceOnUse">
                                  <stop offset="0%" stopColor="#10b981" />
                                  <stop offset="100%" stopColor="#047857" />
                                </linearGradient>
                              </defs>
                              <rect x="3" y="4" width="18" height="16" rx="4" fill="url(#hdTermGrad)" />
                              <polyline points="8 9.5 11 12 8 14.5" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                              <line x1="12.8" y1="14.5" x2="16.2" y2="14.5" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                          </span>
                          <span className="clean-projects-icon-bubble">
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" shapeRendering="geometricPrecision">
                              <defs>
                                <linearGradient id="hdCloudGrad" x1="3" y1="6" x2="21" y2="19" gradientUnits="userSpaceOnUse">
                                  <stop offset="0%" stopColor="#38bdf8" />
                                  <stop offset="100%" stopColor="#1d4ed8" />
                                </linearGradient>
                              </defs>
                              <path d="M17.5 19H8.5a5 5 0 0 1-.45-9.98 6 6 0 0 1 11.48 1.98A4 4 0 0 1 17.5 19Z" fill="url(#hdCloudGrad)" />
                            </svg>
                          </span>
                        </div>
                        <button
                          type="button"
                          className="clean-projects-card-close"
                          onClick={() => setMobileBuildCardOpen(false)}
                          aria-label="Close Build card"
                        >
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                          </svg>
                        </button>
                      </div>
                      <h4 className="clean-projects-card-title">Build Apps, AI &amp; Deploy</h4>
                      <p className="clean-projects-card-desc">
                        Launch full-stack web apps, AI automation, and cloud deployments directly with Google Build access.
                      </p>
                      <div className="clean-projects-card-actions">
                        <button
                          type="button"
                          className="clean-projects-card-primary"
                          style={{ background: 'transparent', border: 'none', padding: 0, cursor: 'pointer' }}
                          onClick={() => {
                            closeMenu();
                            setMobileGoogleAuthOpen(true);
                          }}
                        >
                          {gmailUser ? `Connected (${gmailUser.name || 'Account'})` : 'Open Build Studio'}
                        </button>
                        <button
                          type="button"
                          className="clean-projects-card-secondary"
                          onClick={() => setMobileBuildCardOpen(false)}
                        >
                          Not now
                        </button>
                      </div>
                    </div>
                  )}

                  {/* 6. 48+ Production Projects */}
                  <NavLink to="/project" onClick={closeMenu} className="clean-drawer-nav-item">
                    <div className="clean-drawer-item-left">
                      <span className="clean-drawer-item-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                        </svg>
                      </span>
                      <span className="clean-drawer-item-label">48+ Projects</span>
                    </div>
                    <svg className="clean-drawer-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </NavLink>

                  {/* 7. Full-Stack Web Apps */}
                  <NavLink to="/full-stack-web-apps" onClick={closeMenu} className="clean-drawer-nav-item">
                    <div className="clean-drawer-item-left">
                      <span className="clean-drawer-item-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect width="20" height="16" x="2" y="4" rx="2" />
                          <path d="M6 8h.01M9 8h.01M12 8h.01" />
                          <path d="m9 13-2 2 2 2m6-4 2 2-2 2" />
                        </svg>
                      </span>
                      <span className="clean-drawer-item-label">Web Apps</span>
                    </div>
                    <svg className="clean-drawer-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </NavLink>

                  {/* 8. Verified Certifications */}
                  <NavLink to="/certificate" onClick={closeMenu} className="clean-drawer-nav-item">
                    <div className="clean-drawer-item-left">
                      <span className="clean-drawer-item-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="8" r="6" />
                          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                        </svg>
                      </span>
                      <span className="clean-drawer-item-label">Certifications</span>
                    </div>
                    <svg className="clean-drawer-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </NavLink>
                </div>
              </div>

              {/* Bottom Utility Row (Language & Consultation/Hire) */}
              <div className="clean-drawer-utility-row">
                <button
                  type="button"
                  className="clean-drawer-lang-btn nav-lang-badge notranslate"
                  onClick={() => {
                    closeMenu();
                    setLangModalOpen(true);
                  }}
                  title={`Selected: ${selectedLang.name} (${selectedLang.country}) - Click to change language`}
                >
                  <div className="flag-circle-wrap">
                    <CountryFlag
                      country={selectedLang.country}
                      emoji={selectedLang.flag}
                      clipId="mobile-drawer-lang-flag"
                    />
                  </div>
                  <span className="lang-text">{selectedLang.code}</span>
                  <svg
                    className="lang-chevron"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ width: 12, height: 12, marginLeft: 2 }}
                  >
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </button>
              </div>

              {/* Very Bottom Search Bar (Portfolio Specific - Pure White & Live Suggestions) */}
              <div className="clean-drawer-search-bar">
                {/* Floating Live Page Suggestions Dropdown */}
                {(mobileSearchFocused || mobileSearch.trim().length > 0) && (
                  <div className="clean-drawer-search-results-dropdown">
                    <div className="search-results-header">
                      <span>{mobileSearch.trim() ? 'Matching Website Pages' : 'Explore Portfolio Pages'}</span>
                      <button
                        type="button"
                        className="search-results-close-btn"
                        onClick={() => setMobileSearchFocused(false)}
                        aria-label="Close suggestions"
                      >
                        ✕
                      </button>
                    </div>

                    <div className="search-results-list">
                      {filteredSearchPages.length > 0 ? (
                        filteredSearchPages.map((page) => (
                          <button
                            type="button"
                            key={page.path}
                            className="search-result-item"
                            onClick={() => handleSelectSearchPage(page.path)}
                          >
                            <span className={`search-item-badge badge-${page.badge.toLowerCase().replace(/[^a-z0-9]/g, '')}`}>
                              {page.badge}
                            </span>
                            <div className="search-item-info">
                              <span className="search-item-title">{page.title}</span>
                              <span className="search-item-desc">{page.desc}</span>
                            </div>
                            <span className="search-arrow-circle">
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="9 18 15 12 9 6"></polyline>
                              </svg>
                            </span>
                          </button>
                        ))
                      ) : (
                        <div className="search-no-results">
                          <p>No matching page found for &ldquo;{mobileSearch}&rdquo;</p>
                          <button
                            type="button"
                            className="search-fallback-btn"
                            onClick={() => handleSelectSearchPage('/project')}
                          >
                            Browse All Projects
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                <form
                  className="clean-drawer-search-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (filteredSearchPages.length > 0) {
                      handleSelectSearchPage(filteredSearchPages[0].path);
                    } else {
                      handleSelectSearchPage('/project');
                    }
                  }}
                >
                  <svg className="clean-search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                  </svg>
                  <input
                    type="text"
                    placeholder="Search skills, tech, projects..."
                    className="clean-search-input"
                    value={mobileSearch}
                    onChange={(e) => setMobileSearch(e.target.value)}
                    onFocus={() => setMobileSearchFocused(true)}
                  />
                  {mobileSearch && (
                    <button
                      type="button"
                      className="clean-search-clear"
                      onClick={() => setMobileSearch('')}
                      aria-label="Clear search"
                    >
                      ✕
                    </button>
                  )}
                  <button type="submit" className="clean-search-submit" aria-label="Search portfolio">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="8"></circle>
                      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                  </button>
                </form>
              </div>
            </>
          )}
        </div>
      </div>

      {/* GLOBAL / MOBILE LANGUAGE SELECTOR MODAL (WORKS FLAWLESSLY ON MOBILE, TABLET & ALL SCREENS) */}
      {langModalOpen && (
        <div
          className="hostinger-mobile-lang-backdrop notranslate"
          onClick={() => setLangModalOpen(false)}
        >
          <div
            className="hostinger-mobile-lang-sheet"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lang-drop-header">
              <div className="hostinger-sheet-title-row">
                <h4 className="hostinger-pure-title">Select location &amp; language</h4>
                <button
                  type="button"
                  className="hostinger-close-sheet-btn"
                  onClick={() => setLangModalOpen(false)}
                  aria-label="Close language selector"
                >
                  &times;
                </button>
              </div>

              {/* Search Bar */}
              <div className="lang-search-box">
                <svg className="search-icon-svg" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <input
                  type="text"
                  placeholder="Search"
                  value={langSearch}
                  onChange={(e) => setLangSearch(e.target.value)}
                  autoFocus
                />
                {langSearch && (
                  <button type="button" className="clear-search-btn" onClick={() => setLangSearch('')}>
                    ✕
                  </button>
                )}
              </div>
            </div>

            {/* Languages List */}
            <div className="lang-grid-scroll">
              {filteredLanguages.length > 0 ? (
                filteredLanguages.map((item, idx) => {
                  const isSelected = selectedLang.langName === item.langName && selectedLang.country === item.country;
                  return (
                    <button
                      type="button"
                      key={`mob-lang-${item.code}-${item.country}-${item.langName}-${idx}`}
                      className={`hostinger-lang-row ${isSelected ? 'active' : ''}`}
                      onClick={() => handleSelectLanguage(item)}
                    >
                      <div className="hostinger-flag-wrap">
                        <CountryFlag country={item.country} emoji={item.flag} clipId={`mob-flag-${idx}-${item.code}`} />
                      </div>
                      <div className="hostinger-label-group">
                        <span className="hostinger-country-bold">{item.country}</span>
                        <span className="hostinger-lang-muted">{item.langName}</span>
                      </div>
                      {isSelected && (
                        <svg className="hostinger-row-check" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.8">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      )}
                    </button>
                  );
                })
              ) : (
                <div className="no-lang-results">
                  <p>No results found</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MOBILE GOOGLE ONE-TAP BUILD / AUTH MODAL */}
      {mobileGoogleAuthOpen && (
        <div
          className="mobile-onetap-backdrop"
          onClick={() => setMobileGoogleAuthOpen(false)}
        >
          <GoogleOneTapPopover
            isOpen={mobileGoogleAuthOpen}
            onClose={() => setMobileGoogleAuthOpen(false)}
            gmailUser={gmailUser}
          />
        </div>
      )}

      {/* PROFESSIONAL ENQUIRY MODAL */}
      <EnquiryModal isOpen={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </>
  );
}




