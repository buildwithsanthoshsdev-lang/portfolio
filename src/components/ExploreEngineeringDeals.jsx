import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './ExploreEngineeringDeals.css';

/* ── 1. 3D SILVER INFLATABLE FOIL BALLOON % (Left Main Hero) ── */
function SilverFoilBalloonPercent({ size = 250 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none">
      <defs>
        <radialGradient id="foilRadial" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="25%" stopColor="#e2e8f0" />
          <stop offset="55%" stopColor="#94a3b8" />
          <stop offset="85%" stopColor="#475569" />
          <stop offset="100%" stopColor="#1e293b" />
        </radialGradient>
        <linearGradient id="foilSeam" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#64748b" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0.85" />
        </linearGradient>
        <filter id="foilGloss" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="16" stdDeviation="22" floodColor="#000000" floodOpacity="0.7" />
          <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#a855f7" floodOpacity="0.35" />
        </filter>
      </defs>
      <g filter="url(#foilGloss)">
        {/* Top Balloon Donut Loop */}
        <circle cx="68" cy="60" r="36" fill="url(#foilRadial)" stroke="#ffffff" strokeWidth="2.5" />
        <circle cx="68" cy="60" r="16" fill="#090314" stroke="url(#foilSeam)" strokeWidth="2" />
        <ellipse cx="60" cy="50" rx="10" ry="5" fill="#ffffff" opacity="0.8" transform="rotate(-30 60 50)" />

        {/* Diagonal Puffed Balloon Bar */}
        <rect x="45" y="88" width="115" height="34" rx="17" transform="rotate(-45 45 88)" fill="url(#foilRadial)" stroke="#ffffff" strokeWidth="2.5" />
        {/* Balloon Wrinkle Reflections */}
        <line x1="85" y1="110" x2="105" y2="90" stroke="#ffffff" strokeWidth="2.5" opacity="0.65" strokeLinecap="round" />
        <line x1="115" y1="80" x2="135" y2="60" stroke="#ffffff" strokeWidth="2.5" opacity="0.65" strokeLinecap="round" />

        {/* Bottom Balloon Donut Loop */}
        <circle cx="132" cy="140" r="36" fill="url(#foilRadial)" stroke="#ffffff" strokeWidth="2.5" />
        <circle cx="132" cy="140" r="16" fill="#090314" stroke="url(#foilSeam)" strokeWidth="2" />
        <ellipse cx="124" cy="130" rx="10" ry="5" fill="#ffffff" opacity="0.8" transform="rotate(-30 124 130)" />
      </g>
    </svg>
  );
}

/* ── 2. 3D PURPLE VELVET / PLUSH % SYMBOL (Top Right Hero) ── */
function PurplePlushPercent({ size = 170 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none">
      <defs>
        <radialGradient id="purplePlushGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#c084fc" />
          <stop offset="35%" stopColor="#9333ea" />
          <stop offset="70%" stopColor="#6b21a8" />
          <stop offset="100%" stopColor="#3b0764" />
        </radialGradient>
        <filter id="purplePlushShadow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="14" stdDeviation="20" floodColor="#000000" floodOpacity="0.65" />
          <feDropShadow dx="0" dy="0" stdDeviation="14" floodColor="#a855f7" floodOpacity="0.5" />
        </filter>
      </defs>
      <g filter="url(#purplePlushShadow)">
        {/* Top Loop */}
        <circle cx="68" cy="60" r="35" fill="url(#purplePlushGrad)" stroke="#d8b4fe" strokeWidth="1.8" />
        <circle cx="68" cy="60" r="15" fill="#070211" stroke="#7e22ce" strokeWidth="2" />
        <ellipse cx="60" cy="50" rx="9" ry="4.5" fill="#ffffff" opacity="0.55" transform="rotate(-25 60 50)" />

        {/* Diagonal Bar */}
        <rect x="46" y="88" width="112" height="33" rx="16.5" transform="rotate(-45 46 88)" fill="url(#purplePlushGrad)" stroke="#d8b4fe" strokeWidth="1.8" />

        {/* Bottom Loop */}
        <circle cx="132" cy="140" r="35" fill="url(#purplePlushGrad)" stroke="#d8b4fe" strokeWidth="1.8" />
        <circle cx="132" cy="140" r="15" fill="#070211" stroke="#7e22ce" strokeWidth="2" />
        <ellipse cx="124" cy="130" rx="9" ry="4.5" fill="#ffffff" opacity="0.55" transform="rotate(-25 124 130)" />
      </g>
    </svg>
  );
}

/* ── 3. 3D YELLOW SPIRAL CANDY INFLATABLE % (Bottom Right Hero) ── */
function YellowSpiralBalloonPercent({ size = 180 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none">
      <defs>
        <linearGradient id="candyYellow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="25%" stopColor="#facc15" />
          <stop offset="50%" stopColor="#eab308" />
          <stop offset="75%" stopColor="#ca8a04" />
          <stop offset="100%" stopColor="#854d0e" />
        </linearGradient>
        <radialGradient id="candyHighlight" cx="30%" cy="25%" r="65%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#ffffff" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.4" />
        </radialGradient>
        <filter id="yellowGlow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="14" stdDeviation="18" floodColor="#000000" floodOpacity="0.6" />
          <feDropShadow dx="0" dy="0" stdDeviation="12" floodColor="#facc15" floodOpacity="0.4" />
        </filter>
      </defs>
      <g filter="url(#yellowGlow)">
        {/* Top Loop */}
        <circle cx="68" cy="60" r="34" fill="url(#candyYellow)" stroke="#fef08a" strokeWidth="2" />
        <circle cx="68" cy="60" r="15" fill="#070211" stroke="#ca8a04" strokeWidth="2" />
        <circle cx="68" cy="60" r="34" fill="url(#candyHighlight)" />

        {/* Diagonal Bar */}
        <rect x="46" y="88" width="112" height="32" rx="16" transform="rotate(-45 46 88)" fill="url(#candyYellow)" stroke="#fef08a" strokeWidth="2" />
        <rect x="46" y="88" width="112" height="32" rx="16" transform="rotate(-45 46 88)" fill="url(#candyHighlight)" />

        {/* Bottom Loop */}
        <circle cx="132" cy="140" r="34" fill="url(#candyYellow)" stroke="#fef08a" strokeWidth="2" />
        <circle cx="132" cy="140" r="15" fill="#070211" stroke="#ca8a04" strokeWidth="2" />
        <circle cx="132" cy="140" r="34" fill="url(#candyHighlight)" />
      </g>
    </svg>
  );
}

/* ── 4. 3D GREEN & PINK STRIPED INFLATABLE % (Card 1) ── */
function StripedInflatablePercent({ size = 135 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 160 160" fill="none">
      <defs>
        <linearGradient id="stripeGreenPink" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a3e635" />
          <stop offset="25%" stopColor="#f472b6" />
          <stop offset="50%" stopColor="#a3e635" />
          <stop offset="75%" stopColor="#f472b6" />
          <stop offset="100%" stopColor="#a3e635" />
        </linearGradient>
        <radialGradient id="inflatableLight" cx="30%" cy="25%" r="70%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
          <stop offset="40%" stopColor="#ffffff" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.45" />
        </radialGradient>
        <filter id="puffyShadow" x="-20%" y="-20%" width="150%" height="150%">
          <feDropShadow dx="0" dy="12" stdDeviation="14" floodColor="#000000" floodOpacity="0.5" />
        </filter>
      </defs>
      <g filter="url(#puffyShadow)">
        <circle cx="56" cy="48" r="28" fill="url(#stripeGreenPink)" stroke="#ffffff" strokeWidth="1.5" />
        <circle cx="56" cy="48" r="14" fill="#070211" />
        <circle cx="56" cy="48" r="28" fill="url(#inflatableLight)" />

        <rect x="40" y="70" width="88" height="26" rx="13" transform="rotate(-40 40 70)" fill="url(#stripeGreenPink)" stroke="#ffffff" strokeWidth="1.5" />
        <rect x="40" y="70" width="88" height="26" rx="13" transform="rotate(-40 40 70)" fill="url(#inflatableLight)" />

        <circle cx="106" cy="112" r="28" fill="url(#stripeGreenPink)" stroke="#ffffff" strokeWidth="1.5" />
        <circle cx="106" cy="112" r="14" fill="#070211" />
        <circle cx="106" cy="112" r="28" fill="url(#inflatableLight)" />
      </g>
    </svg>
  );
}

/* ── 5. 3D PURPLE & WHITE CHECKERED % (Card 2) ── */
function CheckeredPercent({ size = 135 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 160 160" fill="none">
      <defs>
        <pattern id="checkeredPattern" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="10" height="10" fill="#7c3aed" />
          <rect x="10" width="10" height="10" fill="#f8fafc" />
          <rect y="10" width="10" height="10" fill="#f8fafc" />
          <rect x="10" y="10" width="10" height="10" fill="#7c3aed" />
        </pattern>
        <radialGradient id="checkeredLight" cx="30%" cy="20%" r="70%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.75" />
          <stop offset="45%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0.5" />
        </radialGradient>
        <filter id="checkeredShadow" x="-20%" y="-20%" width="150%" height="150%">
          <feDropShadow dx="0" dy="12" stdDeviation="14" floodColor="#000000" floodOpacity="0.5" />
        </filter>
      </defs>
      <g filter="url(#checkeredShadow)">
        <circle cx="56" cy="48" r="28" fill="url(#checkeredPattern)" stroke="#ffffff" strokeWidth="1.5" />
        <circle cx="56" cy="48" r="13" fill="#070211" />
        <circle cx="56" cy="48" r="28" fill="url(#checkeredLight)" />

        <rect x="38" y="72" width="90" height="26" rx="12" transform="rotate(-40 38 72)" fill="url(#checkeredPattern)" stroke="#ffffff" strokeWidth="1.5" />
        <rect x="38" y="72" width="90" height="26" rx="12" transform="rotate(-40 38 72)" fill="url(#checkeredLight)" />

        <circle cx="106" cy="112" r="28" fill="url(#checkeredPattern)" stroke="#ffffff" strokeWidth="1.5" />
        <circle cx="106" cy="112" r="13" fill="#070211" />
        <circle cx="106" cy="112" r="28" fill="url(#checkeredLight)" />
      </g>
    </svg>
  );
}

/* ── 6. 3D CHROME METALLIC PURPLE & CYAN % (Card 3) ── */
function MetallicChromePercent({ size = 140 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 160 160" fill="none">
      <defs>
        <linearGradient id="chromeBevel" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c084fc" />
          <stop offset="25%" stopColor="#38bdf8" />
          <stop offset="50%" stopColor="#0f172a" />
          <stop offset="75%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#9333ea" />
        </linearGradient>
        <linearGradient id="chromeCore" x1="10%" y1="10%" x2="90%" y2="90%">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="40%" stopColor="#3b0764" />
          <stop offset="70%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#1e1b4b" />
        </linearGradient>
        <filter id="metallicGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#000000" floodOpacity="0.75" />
        </filter>
      </defs>
      <g filter="url(#metallicGlow)">
        <circle cx="56" cy="46" r="29" fill="url(#chromeBevel)" />
        <circle cx="56" cy="46" r="22" fill="url(#chromeCore)" stroke="#ffffff" strokeWidth="1.5" />
        <circle cx="56" cy="46" r="11" fill="#070211" />

        <polygon points="120,30 134,42 46,134 32,122" fill="url(#chromeBevel)" />
        <polygon points="116,35 128,45 48,129 36,119" fill="url(#chromeCore)" stroke="#38bdf8" strokeWidth="1.2" />

        <circle cx="106" cy="112" r="29" fill="url(#chromeBevel)" />
        <circle cx="106" cy="112" r="22" fill="url(#chromeCore)" stroke="#ffffff" strokeWidth="1.5" />
        <circle cx="106" cy="112" r="11" fill="#070211" />
      </g>
    </svg>
  );
}

/* ── DIAGONAL ARROW ↗ ICON ── */
function ArrowUpRight() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <line x1="7" y1="17" x2="17" y2="7"></line>
      <polyline points="7 7 17 7 17 17"></polyline>
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════
   AUTHENTIC PROFESSIONAL TECH LOGOS (VECTOR SVGS FOR MATRIX)
   ═══════════════════════════════════════════════════════════════ */
function ReactLogo({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="-11.5 -10.23 23 20.46" fill="none" className="brand-tech-svg" aria-label="React">
      <circle cx="0" cy="0" r="2.05" fill="#61dafb" />
      <g stroke="#61dafb" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  );
}

function NextjsLogo({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 180 180" fill="none" className="brand-tech-svg" aria-label="Next.js">
      <circle cx="90" cy="90" r="90" fill="#000000" stroke="rgba(255,255,255,0.4)" strokeWidth="6" />
      <path d="M149.5 157.4L69.1 54H54v72h12.8V69.9l73 94.9c3.4-2.3 6.6-4.8 9.7-7.4z" fill="#ffffff" />
      <rect x="115" y="54" width="13" height="72" fill="#ffffff" />
    </svg>
  );
}

function NodejsLogo({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className="brand-tech-svg" aria-label="Node.js">
      <path d="M16 2.5L3.87 9.5V23.5L16 30.5L28.13 23.5V9.5L16 2.5Z" fill="#339933" />
      <path d="M16 2.5L28.13 9.5V23.5L16 30.5V2.5Z" fill="#3cd070" opacity="0.35" />
      <text x="16" y="20.5" fill="#ffffff" fontSize="10.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">JS</text>
    </svg>
  );
}

function TypeScriptLogo({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className="brand-tech-svg" aria-label="TypeScript">
      <rect width="32" height="32" rx="6" fill="#3178C6" />
      <path d="M18.8 19.8C19.4 20.4 20.2 20.8 21.3 20.8C22.4 20.8 23 20.3 23 19.6C23 18.8 22.4 18.5 21.1 18C19.2 17.3 17.8 16.5 17.8 14.6C17.8 12.8 19.3 11.4 21.4 11.4C22.9 11.4 23.9 11.8 24.7 12.5L23.6 14.3C23 13.7 22.3 13.4 21.4 13.4C20.6 13.4 20.1 13.8 20.1 14.4C20.1 15.1 20.7 15.4 22 15.9C24 16.6 25.4 17.4 25.4 19.4C25.4 21.4 23.8 22.8 21.3 22.8C19.4 22.8 18.1 22.1 17.4 21.2L18.8 19.8ZM7.5 13.4H11.2V22.5H13.6V13.4H17.3V11.5H7.5V13.4Z" fill="#FFFFFF" />
    </svg>
  );
}

function OpenAILogo({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="brand-tech-svg" aria-label="OpenAI">
      <path d="M20.5 10.3a4.7 4.7 0 0 0-.4-3.5 4.8 4.8 0 0 0-3.6-2.4 4.8 4.8 0 0 0-4.3.9 4.8 4.8 0 0 0-5.8 1.9 4.8 4.8 0 0 0-.8 4.2 4.8 4.8 0 0 0-3.1 3.5 4.8 4.8 0 0 0 1.2 4.4 4.8 4.8 0 0 0 4.6 2.1 4.8 4.8 0 0 0 4.2 2.2 4.8 4.8 0 0 0 4.6-3.4 4.8 4.8 0 0 0 3.1-3.5 4.8 4.8 0 0 0-.5-4.4z" stroke="#10a37f" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="2.5" fill="#10a37f" />
    </svg>
  );
}

function ClaudeLogo({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="brand-tech-svg" aria-label="Anthropic Claude">
      <path d="M12 2L14.2 8.4L20.6 10.6L14.2 12.8L12 19.2L9.8 12.8L3.4 10.6L9.8 8.4L12 2Z" fill="#d97706" />
      <circle cx="18.5" cy="5.5" r="2" fill="#f59e0b" />
      <circle cx="5.5" cy="18.5" r="1.5" fill="#f59e0b" />
    </svg>
  );
}

function LangGraphLogo({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="brand-tech-svg" aria-label="LangGraph">
      <circle cx="5" cy="12" r="3.2" fill="#a855f7" />
      <circle cx="19" cy="6" r="3.2" fill="#ec4899" />
      <circle cx="19" cy="18" r="3.2" fill="#6366f1" />
      <path d="M7.8 10.8L16.2 7.2M7.8 13.2L16.2 16.8" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="12" cy="12" r="2.2" fill="#ffffff" />
    </svg>
  );
}

function PineconeLogo({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="brand-tech-svg" aria-label="Pinecone">
      <path d="M12 2L4 7V17L12 22L20 17V7L12 2Z" stroke="#059669" strokeWidth="1.5" fill="#047857" />
      <circle cx="12" cy="7" r="2" fill="#34d399" />
      <circle cx="8" cy="12" r="2" fill="#10b981" />
      <circle cx="16" cy="12" r="2" fill="#10b981" />
      <circle cx="12" cy="17" r="2" fill="#34d399" />
    </svg>
  );
}

function DockerLogo({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#0db7ed" className="brand-tech-svg" aria-label="Docker">
      <path d="M13 8.5h2.2v2.2H13V8.5zm-2.8 0h2.2v2.2h-2.2V8.5zm-2.8 0h2.2v2.2H7.4V8.5zm-2.8 0h2.2v2.2H4.6V8.5zm8.4-2.8h2.2v2.2H13V5.7zm-2.8 0h2.2v2.2h-2.2V5.7zm-2.8 0h2.2v2.2H7.4V5.7zm5.6-2.8h2.2v2.2H13V2.9zM22.5 11.2c-.3-.2-1.3-.4-2.3.2-.2-1.2-1.1-2.1-2.1-2.2l-.4.3c-.4.5-.6 1.1-.6 1.7 0 .1 0 .2.1.3H1.5c-.3 0-.5.2-.5.5 0 2.2.8 4.2 2.3 5.7 1.7 1.7 3.8 2.6 6.2 2.6 5.8 0 10.6-3.8 11.7-8.9.7-.1 1.3-.4 1.6-.7-.1-.2-.2-.4-.3-.6h-.1z" />
    </svg>
  );
}

function LinuxLogo({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="brand-tech-svg" aria-label="Linux">
      <circle cx="12" cy="12" r="10.5" fill="#facc15" />
      <ellipse cx="12" cy="13" rx="6" ry="7" fill="#0f172a" />
      <ellipse cx="12" cy="14" rx="4.2" ry="5.2" fill="#ffffff" />
      <circle cx="10" cy="10" r="1.1" fill="#000000" />
      <circle cx="14" cy="10" r="1.1" fill="#000000" />
      <polygon points="12,11.5 10.5,13.2 13.5,13.2" fill="#ea580c" />
      <ellipse cx="9" cy="20" rx="2.5" ry="1.2" fill="#ea580c" />
      <ellipse cx="15" cy="20" rx="2.5" ry="1.2" fill="#ea580c" />
    </svg>
  );
}

function NginxLogo({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className="brand-tech-svg" aria-label="Nginx">
      <path d="M16 2L29 9.5V24.5L16 32L3 24.5V9.5L16 2Z" fill="#009639" />
      <path d="M9.5 22.5V9.5H12.8L19.5 19V9.5H22.5V22.5H19.2L12.5 13V22.5H9.5Z" fill="#ffffff" />
    </svg>
  );
}

function CloudflareLogo({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#f38020" className="brand-tech-svg" aria-label="Cloudflare">
      <path d="M18.2 12.8c-.2-1.8-1.7-3.1-3.5-3.1-.9 0-1.7.3-2.3.9-.6-1.6-2.2-2.8-4-2.8-2.2 0-4.1 1.7-4.3 3.9C2.7 12 1.5 13.3 1.5 15c0 1.9 1.6 3.5 3.5 3.5h13.2c1.8 0 3.3-1.5 3.3-3.3 0-1.4-.9-2.6-2.3-3.1-.1.2-.5.5-.9.7z" />
      <path d="M18.8 14.5c-.1 0-.2 0-.2.1-.1.3-.3.6-.5.8.5-.2.9-.5 1.1-.9-.1 0-.3 0-.4 0z" fill="#faae40" />
    </svg>
  );
}

function PostgreSQLLogo({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="brand-tech-svg" aria-label="PostgreSQL">
      <circle cx="12" cy="12" r="10" fill="#336791" />
      <path d="M16.5 8.5C15.8 7.6 14.7 7 13.5 7C11.6 7 10 8.6 10 10.5C10 12.4 11.6 14 13.5 14C14.7 14 15.8 13.4 16.5 12.5" stroke="#ffffff" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <circle cx="8" cy="15" r="1.5" fill="#ffffff" />
      <path d="M8 15V11C8 9.3 9.3 8 11 8" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function MongoDBLogo({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="brand-tech-svg" aria-label="MongoDB">
      <path d="M12 2C12 2 6 8.5 6 14C6 17.5 8.7 20.5 12 22C15.3 20.5 18 17.5 18 14C18 8.5 12 2 12 2Z" fill="#13aa52" />
      <path d="M12 2V22C11.8 22 6 17.5 6 14C6 8.5 12 2 12 2Z" fill="#116149" opacity="0.6" />
      <path d="M12 6V18" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function StripeLogo({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="brand-tech-svg" aria-label="Stripe">
      <rect width="24" height="24" rx="5" fill="#635bff" />
      <path d="M15.4 11.2C15.4 9.9 14.3 9.3 12.8 9.3C11.1 9.3 9.6 10 9.6 10L9.1 8.2C9.1 8.2 10.8 7.4 13.1 7.4C16.4 7.4 18.2 9 18.2 11.5C18.2 15 13.4 14.5 13.4 16.2C13.4 16.9 14.2 17.3 15.3 17.3C17.2 17.3 18.9 16.3 18.9 16.3L19.4 18.1C19.4 18.1 17.4 19.1 14.8 19.1C11.4 19.1 10.6 17.4 10.6 15.2C10.6 11.8 15.4 12.3 15.4 11.2Z" fill="#ffffff" />
    </svg>
  );
}

function GitHubLogo({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#ffffff" className="brand-tech-svg" aria-label="GitHub">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

function WhatsAppLogo({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#25d366" className="brand-tech-svg" aria-label="WhatsApp">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.04 20.15C10.56 20.15 9.11 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.81 13.47 3.81 11.91C3.81 7.37 7.5 3.68 12.04 3.68C14.25 3.68 16.31 4.54 17.87 6.1C19.42 7.66 20.28 9.72 20.27 11.92C20.28 16.46 16.58 20.15 12.04 20.15Z" />
      <path d="M16.56 14.33C16.31 14.21 15.09 13.61 14.86 13.53C14.63 13.44 14.47 13.4 14.3 13.65C14.13 13.9 13.66 14.46 13.51 14.63C13.37 14.8 13.22 14.82 12.97 14.7C12.72 14.57 11.92 14.31 10.97 13.46C10.23 12.8 9.73 11.99 9.58 11.74C9.44 11.49 9.57 11.36 9.69 11.23C9.8 11.12 9.94 10.95 10.06 10.8C10.18 10.66 10.22 10.55 10.31 10.39C10.39 10.22 10.35 10.08 10.29 9.95C10.22 9.83 9.73 8.63 9.53 8.13C9.33 7.65 9.13 7.71 8.97 7.71C8.83 7.7 8.66 7.7 8.5 7.7C8.33 7.7 8.06 7.76 7.84 8.01C7.61 8.26 6.98 8.85 6.98 10.06C6.98 11.27 7.86 12.44 7.98 12.6C8.11 12.77 9.71 15.24 12.16 16.3C12.74 16.55 13.19 16.7 13.55 16.81C14.14 17 14.67 16.97 15.09 16.91C15.56 16.84 16.54 16.32 16.74 15.74C16.95 15.16 16.95 14.67 16.89 14.56C16.83 14.46 16.72 14.41 16.47 14.28L16.56 14.33Z" fill="#ffffff" />
    </svg>
  );
}

function SpeedGaugeIcon({ size = 18, color = "#22c55e" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="brand-tech-svg">
      <path d="M12 14l3-3" />
      <path d="M3.34 19a10 10 0 1 1 17.32 0" />
    </svg>
  );
}

function ShieldCheckIcon({ size = 18, color = "#38bdf8" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="brand-tech-svg">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

function ClockFastIcon({ size = 18, color = "#38bdf8" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="brand-tech-svg">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

export default function ExploreEngineeringDeals() {
  const [activeTab, setActiveTab] = useState('all');
  const [openFaq, setOpenFaq] = useState(null);
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 38,
    seconds: 45
  });

  const matrixData = [
    {
      category: 'perf',
      catTitle: 'Performance & Delivery SLAs',
      catIcon: '⚡',
      catAccent: '#f59e0b',
      items: [
        {
          name: 'Turnaround Timeline',
          desc: 'Production deployment turnaround',
          iconNode: <ClockFastIcon size={18} color="#38bdf8" />,
          saas: {
            text: '7–10 Business Days',
            logos: [<ClockFastIcon key="clk" size={15} color="#38bdf8" />],
            badge: 'fast'
          },
          ai: {
            text: '5–8 Business Days',
            logos: [<ClockFastIcon key="clk2" size={15} color="#f59e0b" />],
            badge: 'fast'
          },
          vps: {
            text: '2–4 Business Days',
            logos: [<ClockFastIcon key="clk3" size={15} color="#22c55e" />],
            badge: 'instant'
          }
        },
        {
          name: 'Performance SLA',
          desc: 'Lighthouse vitals & latency guarantee',
          iconNode: <SpeedGaugeIcon size={18} color="#22c55e" />,
          saas: {
            text: '< 80ms Vitals • 99.9% Uptime',
            logos: [<SpeedGaugeIcon key="sp1" size={15} color="#22c55e" />],
            badge: 'sla'
          },
          ai: {
            text: 'Sub-second Agents • Zero Loops SLA',
            logos: [<SpeedGaugeIcon key="sp2" size={15} color="#f59e0b" />],
            badge: 'sla-gold'
          },
          vps: {
            text: '99.99% Hardware Availability',
            logos: [<SpeedGaugeIcon key="sp3" size={15} color="#38bdf8" />],
            badge: 'sla'
          }
        },
        {
          name: 'Scalability Target',
          desc: 'Tested concurrency capacity',
          iconNode: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="brand-tech-svg">
              <path d="M18 20V10M12 20V4M6 20v-6" />
            </svg>
          ),
          saas: {
            text: 'Up to 100K+ Monthly Active Users',
            logos: [<ReactLogo key="r1" size={16} />],
            badge: 'metric'
          },
          ai: {
            text: '1M+ Automated Token Operations/mo',
            logos: [<OpenAILogo key="oa1" size={16} />],
            badge: 'metric'
          },
          vps: {
            text: 'High-IOPS Dedicated NVMe Storage',
            logos: [<DockerLogo key="d1" size={16} />],
            badge: 'metric'
          }
        }
      ]
    },
    {
      category: 'tech',
      catTitle: 'Core Technologies & Architecture',
      catIcon: '🛠️',
      catAccent: '#a855f7',
      items: [
        {
          name: 'Primary Technology',
          desc: 'Core battle-tested frameworks',
          iconNode: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="brand-tech-svg">
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
          ),
          saas: {
            text: 'React 19, Next.js 15, Node.js',
            logos: [<ReactLogo key="l1" size={16} />, <NextjsLogo key="l2" size={16} />, <NodejsLogo key="l3" size={16} />],
            badge: 'tech'
          },
          ai: {
            text: 'LangGraph, Claude, OpenAI, Pinecone',
            logos: [<LangGraphLogo key="l4" size={16} />, <ClaudeLogo key="l5" size={16} />, <OpenAILogo key="l6" size={16} />],
            badge: 'tech'
          },
          vps: {
            text: 'Docker, Linux NVMe, Nginx, Cloudflare',
            logos: [<DockerLogo key="l7" size={16} />, <LinuxLogo key="l8" size={16} />, <CloudflareLogo key="l9" size={16} />],
            badge: 'tech'
          }
        },
        {
          name: 'Database Architecture',
          desc: 'Persistent transactional & vector storage',
          iconNode: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="brand-tech-svg">
              <ellipse cx="12" cy="5" rx="9" ry="3" />
              <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
              <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
            </svg>
          ),
          saas: {
            text: 'PostgreSQL & MongoDB Cluster',
            logos: [<PostgreSQLLogo key="db1" size={16} />, <MongoDBLogo key="db2" size={16} />],
            badge: 'db'
          },
          ai: {
            text: 'Pinecone Vector Semantic Embeddings',
            logos: [<PineconeLogo key="db3" size={16} />],
            badge: 'db'
          },
          vps: {
            text: 'Isolated NVMe Persistent Volumes',
            logos: [<DockerLogo key="db4" size={16} />],
            badge: 'db'
          }
        },
        {
          name: 'Security & Auth',
          desc: 'Enterprise protection & payment gateways',
          iconNode: <ShieldCheckIcon size={18} color="#f43f5e" />,
          saas: {
            text: 'Stripe Billing & RBAC JWT Auth',
            logos: [<StripeLogo key="s1" size={16} />],
            badge: 'sec'
          },
          ai: {
            text: 'Deterministic Guardrails & Sandbox',
            logos: [<ShieldCheckIcon key="s2" size={16} color="#ef4444" />],
            badge: 'sec'
          },
          vps: {
            text: 'UFW Firewall, Fail2ban & Auto SSL',
            logos: [<ShieldCheckIcon key="s3" size={16} color="#22c55e" />],
            badge: 'sec'
          }
        }
      ]
    },
    {
      category: 'ownership',
      catTitle: 'IP Ownership, Hypercare & Developer Access',
      catIcon: '📦',
      catAccent: '#10b981',
      items: [
        {
          name: 'IP & Code Transfer',
          desc: '100% Client Intellectual Property',
          iconNode: <GitHubLogo size={18} />,
          saas: {
            text: '100% Full Client Source Ownership',
            logos: [<GitHubLogo key="ip1" size={16} />],
            badge: 'ip'
          },
          ai: {
            text: '100% Full Client Source Ownership',
            logos: [<GitHubLogo key="ip2" size={16} />],
            badge: 'ip'
          },
          vps: {
            text: '100% Dedicated Infrastructure IP',
            logos: [<ShieldCheckIcon key="ip3" size={16} color="#10b981" />],
            badge: 'ip'
          }
        },
        {
          name: 'Included Hypercare',
          desc: 'Post-launch engineering warranty',
          iconNode: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c084fc" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="brand-tech-svg">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="rgba(192,132,252,0.2)" />
            </svg>
          ),
          saas: {
            text: '30 Days Hypercare & Bug Fixes',
            logos: [<ShieldCheckIcon key="hc1" size={15} color="#c084fc" />],
            badge: 'support'
          },
          ai: {
            text: '30 Days Prompt & Pipeline Tuning',
            logos: [<ClaudeLogo key="hc2" size={15} />],
            badge: 'support'
          },
          vps: {
            text: '60 Days DevOps & Uptime Monitor',
            logos: [<DockerLogo key="hc3" size={15} />],
            badge: 'support'
          }
        },
        {
          name: 'Direct Engineer Access',
          desc: 'No account managers or middleman lag',
          iconNode: <WhatsAppLogo size={18} />,
          saas: {
            text: 'Direct WhatsApp & Video Sprints',
            logos: [<WhatsAppLogo key="c1" size={16} />],
            badge: 'contact'
          },
          ai: {
            text: 'Direct WhatsApp & Video Sprints',
            logos: [<WhatsAppLogo key="c2" size={16} />],
            badge: 'contact'
          },
          vps: {
            text: 'Direct Priority Tech Escalations',
            logos: [<WhatsAppLogo key="c3" size={16} />],
            badge: 'contact'
          }
        }
      ]
    }
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Special Architecture Deals | Santhosh S';

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return { days: 2, hours: 14, minutes: 38, seconds: 45 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleOpenEnquiry = (dealTitle) => {
    window.dispatchEvent(new CustomEvent('open-enquiry-modal', {
      detail: { deal: dealTitle }
    }));
  };

  const handleClaimMainDeal = () => {
    const el = document.getElementById('bf-deals-grid');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    handleOpenEnquiry('Special Architecture Deal (Up to 67% OFF)');
  };

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const faqs = [
    {
      q: 'How do I claim a special architecture deal?',
      a: 'Click "Claim Deal" on any package or tap the "Ping" button. You will connect directly with Santhosh S. to discuss your project scope, verify timeline availability, and lock in the discounted promotional rate.'
    },
    {
      q: 'Can the deliverables be customized to my specific company requirements?',
      a: 'Absolutely. Every package serves as a battle-tested baseline. Custom integrations, external enterprise APIs, bespoke database models, or custom AI fine-tuning can be added seamlessly.'
    },
    {
      q: 'What is the payment milestone structure?',
      a: 'We operate on a transparent 0%-risk milestone schedule: 40% upon architecture blueprint approval, 30% upon staging environment demo, and 30% upon final production deployment and IP transfer.'
    },
    {
      q: 'Are there any hidden costs or ongoing vendor lock-in?',
      a: 'Zero. You receive 100% full source code, IP ownership, GitHub repository admin rights, and Docker infrastructure scripts so your team has total independence.'
    }
  ];

  return (
    <div className="eed-page-wrapper">
      {/* ── BREADCRUMB STRIP ── */}
      <div className="eed-top-bar">
        <div className="eed-top-bar-inner">
          <div className="eed-breadcrumbs">
            <Link to="/">Home</Link>
            <span className="eed-bc-sep">/</span>
            <span className="eed-bc-current">Special Deals</span>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
         FULL-PAGE EXECUTIVE HERO STAGE (EXPANSIVE & LUXURIOUS)
         ═══════════════════════════════════════════════════════════════ */}
      <section className="adv-hero-section" aria-label="Special Architecture Deals">
        {/* Floating 3D Foil Balloon Objects */}
        <div className="adv-vector-floating-left" aria-hidden="true">
          <SilverFoilBalloonPercent size={250} />
        </div>

        <div className="adv-vector-floating-top-right" aria-hidden="true">
          <PurplePlushPercent size={170} />
        </div>

        <div className="adv-vector-floating-bottom-right" aria-hidden="true">
          <YellowSpiralBalloonPercent size={180} />
        </div>

        {/* Center Stage Content */}
        <div className="adv-hero-content">
          <h1 className="adv-main-title">Special Architecture Deals</h1>

          {/* Starburst UP TO badge + 67% OFF Coral Pill */}
          <div className="adv-discount-pill-wrap">
            <div className="adv-starburst-badge">
              <svg viewBox="0 0 48 48" className="adv-starburst-svg" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M24 0 L27.5 5.5 L34 4 L36 10.5 L42.5 11.5 L42 18 L48 22 L44.5 27.5 L47 33.5 L40.5 36.5 L39.5 43 L33 42 L29 47.5 L24 44 L19 47.5 L15 42 L8.5 43 L7.5 36.5 L1 33.5 L3.5 27.5 L0 22 L6 18 L5.5 11.5 L12 10.5 L14 4 L20.5 5.5 Z"
                  fill="#ffffff"
                />
              </svg>
              <div className="adv-starburst-text">
                <span>UP</span>
                <span>TO</span>
              </div>
            </div>
            <div className="adv-discount-pill">
              67% OFF
            </div>
          </div>

          {/* Short, Professional Executive Subtitle */}
          <p className="adv-subtitle">
            Production SaaS Platforms, Autonomous AI Agents &amp; Dedicated Cloud Infrastructure.
          </p>

          {/* Live Promotional Countdown Timer Strip */}
          <div className="adv-countdown-wrapper" aria-label="Special Deals Countdown">
            <div className="adv-timer-box">
              <span className="adv-timer-num">{String(timeLeft.days).padStart(2, '0')}</span>
              <span className="adv-timer-lbl">Days</span>
            </div>
            <span className="adv-timer-sep">:</span>
            <div className="adv-timer-box">
              <span className="adv-timer-num">{String(timeLeft.hours).padStart(2, '0')}</span>
              <span className="adv-timer-lbl">Hours</span>
            </div>
            <span className="adv-timer-sep">:</span>
            <div className="adv-timer-box">
              <span className="adv-timer-num">{String(timeLeft.minutes).padStart(2, '0')}</span>
              <span className="adv-timer-lbl">Mins</span>
            </div>
            <span className="adv-timer-sep">:</span>
            <div className="adv-timer-box">
              <span className="adv-timer-num">{String(timeLeft.seconds).padStart(2, '0')}</span>
              <span className="adv-timer-lbl">Secs</span>
            </div>
          </div>

          {/* Punchy CTA Button matching clean Hostinger style */}
          <div className="adv-cta-wrapper">
            <button
              type="button"
              className="adv-claim-btn"
              onClick={handleClaimMainDeal}
            >
              <span>Claim Deal</span>
              <span className="adv-btn-arrow">→</span>
            </button>
          </div>

          {/* Compact Trust Guarantees Row */}
          <div className="adv-guarantee-row">
            <span className="adv-g-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <polyline points="9 12 11 14 15 10" />
              </svg>
              100% Code Ownership
            </span>
            <span className="adv-g-dot">•</span>
            <span className="adv-g-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              30-Day Support
            </span>
            <span className="adv-g-dot">•</span>
            <span className="adv-g-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
              &lt; 80ms SLA
            </span>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
         THE 3 SIGNATURE CORAL DEAL BOXES (COMPACT & PROFESSIONAL)
         ═══════════════════════════════════════════════════════════════ */}
      <section className="eed-section" id="bf-deals-grid" aria-label="Explore High-Performance Engineering Solutions">
        <div className="eed-container">

          {/* Clean Filter Tabs Bar */}
          <div className="eed-tabs-container">
            <div className="eed-filter-tabs">
              <button
                type="button"
                className={`eed-tab-btn ${activeTab === 'all' ? 'active' : ''}`}
                onClick={() => setActiveTab('all')}
              >
                All Special Deals (3)
              </button>
              <button
                type="button"
                className={`eed-tab-btn ${activeTab === 'saas' ? 'active' : ''}`}
                onClick={() => setActiveTab('saas')}
              >
                Full-Stack SaaS
              </button>
              <button
                type="button"
                className={`eed-tab-btn ${activeTab === 'ai' ? 'active' : ''}`}
                onClick={() => setActiveTab('ai')}
              >
                AI Automation
              </button>
              <button
                type="button"
                className={`eed-tab-btn ${activeTab === 'vps' ? 'active' : ''}`}
                onClick={() => setActiveTab('vps')}
              >
                Cloud VPS
              </button>
            </div>
          </div>

          {/* ── 3 SIGNATURE CORAL BOXES ── */}
          <div className="eed-grid-3box">

            {/* ═══════════════════════════════════════════════════════════════
               BOX 1: FULL-STACK SAAS & WEB APPS
               ═══════════════════════════════════════════════════════════════ */}
            {(activeTab === 'all' || activeTab === 'saas') && (
              <div className="eed-card-wrapper">
                <Link
                  to="/custom-web-development"
                  className="eed-box-card"
                  title="Explore Full-Stack SaaS & Web Applications"
                >
                  <span className="eed-pill-badge">FULL-STACK SAAS</span>
                  <div className="eed-arrow-btn">
                    <ArrowUpRight />
                  </div>

                  <div className="eed-symbol-wrap">
                    <StripedInflatablePercent size={135} />
                  </div>

                  <div className="eed-card-content">
                    <span className="eed-card-save-tag">SAVE 60%</span>
                    <h3 className="eed-card-title">
                      Scalable Full-Stack SaaS &amp; Web Apps
                    </h3>
                    <p className="eed-card-desc">
                      High-performance full-stack web applications engineered for speed, scale, and enterprise reliability.
                    </p>

                    <div className="eed-card-specs-list">
                      <div className="eed-spec-row">
                        <span className="eed-spec-check">✓</span>
                        <span>React 19 + Next.js 15 App Router</span>
                      </div>
                      <div className="eed-spec-row">
                        <span className="eed-spec-check">✓</span>
                        <span>Node.js / Express Microservices API</span>
                      </div>
                      <div className="eed-spec-row">
                        <span className="eed-spec-check">✓</span>
                        <span>PostgreSQL / MongoDB Schemas</span>
                      </div>
                      <div className="eed-spec-row">
                        <span className="eed-spec-check">✓</span>
                        <span>Stripe Billing &amp; RBAC Auth</span>
                      </div>
                    </div>

                    <div className="eed-card-pricing-block">
                      <span className="eed-card-pricing-from">FROM</span>
                      <div className="eed-card-pricing-figures">
                        <span className="eed-card-price-strike">2,499</span>
                        <span className="eed-card-price-active">$999</span>
                        <span className="eed-card-price-period">/project</span>
                      </div>
                    </div>
                  </div>
                </Link>

                <div className="eed-card-actions">
                  <button
                    type="button"
                    className="eed-claim-btn"
                    onClick={() => handleOpenEnquiry('Scalable Full-Stack SaaS & Web Apps ($999)')}
                  >
                    <span>Claim Deal</span>
                    <span className="eed-btn-arrow">→</span>
                  </button>
                  <Link to="/custom-web-development" className="eed-specs-link">
                    View Architecture Specs ↗
                  </Link>
                </div>
              </div>
            )}

            {/* ═══════════════════════════════════════════════════════════════
               BOX 2: AUTONOMOUS AI AGENTS & WORKFLOWS
               ═══════════════════════════════════════════════════════════════ */}
            {(activeTab === 'all' || activeTab === 'ai') && (
              <div className="eed-card-wrapper">
                <Link
                  to="/ai-builder"
                  className="eed-box-card"
                  title="Explore Autonomous AI Agents & Workflows"
                >
                  <span className="eed-pill-badge">AI AUTOMATION</span>
                  <div className="eed-arrow-btn">
                    <ArrowUpRight />
                  </div>

                  <div className="eed-symbol-wrap">
                    <CheckeredPercent size={135} />
                  </div>

                  <div className="eed-card-content">
                    <span className="eed-card-save-tag">SAVE 59%</span>
                    <h3 className="eed-card-title">
                      Autonomous AI Agents &amp; Workflows
                    </h3>
                    <p className="eed-card-desc">
                      Autonomous multi-agent pipelines designed for 24/7 intelligent reasoning and business workflow automation.
                    </p>

                    <div className="eed-card-specs-list">
                      <div className="eed-spec-row">
                        <span className="eed-spec-check">✓</span>
                        <span>LangGraph Multi-Agent Workflows</span>
                      </div>
                      <div className="eed-spec-row">
                        <span className="eed-spec-check">✓</span>
                        <span>Enterprise RAG &amp; Vector Pinecone</span>
                      </div>
                      <div className="eed-spec-row">
                        <span className="eed-spec-check">✓</span>
                        <span>WhatsApp &amp; Email Auto-Pilots</span>
                      </div>
                      <div className="eed-spec-row">
                        <span className="eed-spec-check">✓</span>
                        <span>Zero Infinite Loops Guarantee</span>
                      </div>
                    </div>

                    <div className="eed-card-pricing-block">
                      <span className="eed-card-pricing-from">FROM</span>
                      <div className="eed-card-pricing-figures">
                        <span className="eed-card-price-strike">3,200</span>
                        <span className="eed-card-price-active">$1,299</span>
                        <span className="eed-card-price-period">/system</span>
                      </div>
                    </div>
                  </div>
                </Link>

                <div className="eed-card-actions">
                  <button
                    type="button"
                    className="eed-claim-btn"
                    onClick={() => handleOpenEnquiry('Autonomous AI Agents & Workflows ($1,299)')}
                  >
                    <span>Claim Deal</span>
                    <span className="eed-btn-arrow">→</span>
                  </button>
                  <Link to="/ai-builder" className="eed-specs-link">
                    View Architecture Specs ↗
                  </Link>
                </div>
              </div>
            )}

            {/* ═══════════════════════════════════════════════════════════════
               BOX 3: DEDICATED CLOUD VPS & DEVOPS INFRASTRUCTURE
               ═══════════════════════════════════════════════════════════════ */}
            {(activeTab === 'all' || activeTab === 'vps') && (
              <div className="eed-card-wrapper">
                <Link
                  to="/cloud-infrastructure"
                  className="eed-box-card"
                  title="Explore Dedicated Cloud VPS & DevOps Architecture"
                >
                  <span className="eed-pill-badge">VPS HOSTING</span>
                  <div className="eed-arrow-btn">
                    <ArrowUpRight />
                  </div>

                  <div className="eed-symbol-wrap">
                    <MetallicChromePercent size={140} />
                  </div>

                  <div className="eed-card-content">
                    <span className="eed-card-save-tag">SAVE 67%</span>
                    <h3 className="eed-card-title">
                      Dedicated Cloud VPS &amp; Architecture
                    </h3>
                    <p className="eed-card-desc">
                      High-availability cloud compute with isolated resources, container orchestration, and dedicated DevOps support.
                    </p>

                    <div className="eed-card-specs-list">
                      <div className="eed-spec-row">
                        <span className="eed-spec-check">✓</span>
                        <span>Dedicated CPU &amp; NVMe Instances</span>
                      </div>
                      <div className="eed-spec-row">
                        <span className="eed-spec-check">✓</span>
                        <span>Docker Containerization &amp; CI/CD</span>
                      </div>
                      <div className="eed-spec-row">
                        <span className="eed-spec-check">✓</span>
                        <span>Nginx Reverse Proxy &amp; SSL Auto</span>
                      </div>
                      <div className="eed-spec-row">
                        <span className="eed-spec-check">✓</span>
                        <span>99.9% Uptime Hardware SLA</span>
                      </div>
                    </div>

                    <div className="eed-card-pricing-block">
                      <span className="eed-card-pricing-from">FROM</span>
                      <div className="eed-card-pricing-figures">
                        <span className="eed-card-price-strike">19.49</span>
                        <span className="eed-card-price-active">$6.49</span>
                        <span className="eed-card-price-period">/month</span>
                      </div>
                    </div>
                  </div>
                </Link>

                <div className="eed-card-actions">
                  <button
                    type="button"
                    className="eed-claim-btn"
                    onClick={() => handleOpenEnquiry('Dedicated Cloud VPS & Architecture ($6.49/mo)')}
                  >
                    <span>Claim Deal</span>
                    <span className="eed-btn-arrow">→</span>
                  </button>
                  <Link to="/cloud-infrastructure" className="eed-specs-link">
                    View Architecture Specs ↗
                  </Link>
                </div>
              </div>
            )}

          </div>

          {/* ═══════════════════════════════════════════════════════════════
             REDESIGNED LUXURY ARCHITECTURE COMPARISON MATRIX (SPECIAL OFFER RELATIVE)
             ═══════════════════════════════════════════════════════════════ */}
          <div className="eed-matrix-section">
            {/* Special Offer Atmospheric Background & Aurora Animations */}
            <div className="matrix-offer-aurora-purple" aria-hidden="true"></div>
            <div className="matrix-offer-aurora-coral" aria-hidden="true"></div>
            <div className="matrix-offer-aurora-cyan" aria-hidden="true"></div>
            <div className="matrix-cyber-grid" aria-hidden="true"></div>

            {/* Floating 3D Special Offer Elements on Left & Right Margins */}
            <div className="matrix-offer-balloon-left" aria-hidden="true">
              <MetallicChromePercent size={135} />
            </div>
            <div className="matrix-offer-balloon-right" aria-hidden="true">
              <CheckeredPercent size={125} />
            </div>

            <div className="eed-matrix-header">
              <h2 className="eed-matrix-title">
                Architecture Deliverables <span className="eed-title-gradient">Matrix</span>
              </h2>
              <p className="eed-matrix-subtitle">
                Side-by-side technical breakdown of engineering deliverables, SLAs, and commercial guarantees.
              </p>
            </div>

            {/* Mobile Horizontal Swipe Indicator Hint */}
            <div className="eed-mobile-table-hint" aria-hidden="true">
              <span>← Swipe horizontally to compare tiers →</span>
            </div>

            <div className="eed-table-responsive">
              <table className="eed-comparison-table-v2">
                <thead>
                  <tr>
                    <th className="col-spec-label">
                      <div className="th-spec-box">
                        <span className="th-spec-title">SPECIFICATIONS</span>
                        <span className="th-spec-sub">Technical Deliverables &amp; SLAs</span>
                      </div>
                    </th>
                    <th className="col-tier-tier">
                      <div className="th-tier-card">
                        <div className="th-tier-top">
                          <span className="th-tier-pill">FULL-STACK SAAS</span>
                          <span className="th-tier-save-tag">SAVE 60%</span>
                        </div>
                        {/* Official Tech Logos Strip */}
                        <div className="th-tier-logos" title="React 19, Next.js 15, Node.js, TypeScript">
                          <span className="th-logo-badge" title="React 19"><ReactLogo size={18} /></span>
                          <span className="th-logo-badge" title="Next.js 15"><NextjsLogo size={18} /></span>
                          <span className="th-logo-badge" title="Node.js API"><NodejsLogo size={18} /></span>
                          <span className="th-logo-badge" title="TypeScript"><TypeScriptLogo size={18} /></span>
                        </div>
                        <div className="th-tier-price-row">
                          <span className="th-tier-old">$2,499</span>
                          <span className="th-tier-cur">$999</span>
                        </div>
                        <span className="th-tier-delivery-pill">⚡ 7–10 Days Delivery</span>
                        <button
                          type="button"
                          className="th-tier-claim-btn"
                          onClick={() => handleOpenEnquiry('Scalable Full-Stack SaaS ($999)')}
                        >
                          <span>Claim SaaS</span>
                          <span className="th-btn-arrow">→</span>
                        </button>
                      </div>
                    </th>
                    <th className="col-tier-tier col-featured">
                      <div className="th-tier-card th-featured-card">
                        <div className="th-featured-badge">
                          <span className="badge-flame">🔥</span>
                          <span>MOST POPULAR • 59% OFF</span>
                        </div>
                        <div className="th-tier-top">
                          <span className="th-tier-pill th-featured-pill">AUTONOMOUS AI</span>
                          <span className="th-tier-save-tag th-save-featured">SAVE 59%</span>
                        </div>
                        {/* Official AI Tech Logos Strip */}
                        <div className="th-tier-logos" title="LangGraph, Claude 3.5, OpenAI GPT-4o, Pinecone">
                          <span className="th-logo-badge th-logo-ai" title="LangGraph Multi-Agent"><LangGraphLogo size={18} /></span>
                          <span className="th-logo-badge th-logo-ai" title="Claude 3.5 Sonnet"><ClaudeLogo size={18} /></span>
                          <span className="th-logo-badge th-logo-ai" title="OpenAI GPT-4o"><OpenAILogo size={18} /></span>
                          <span className="th-logo-badge th-logo-ai" title="Pinecone Vector DB"><PineconeLogo size={18} /></span>
                        </div>
                        <div className="th-tier-price-row">
                          <span className="th-tier-old">$3,200</span>
                          <span className="th-tier-cur th-cur-featured">$1,299</span>
                        </div>
                        <span className="th-tier-delivery-pill th-pill-featured">🚀 5–8 Days Fast Track</span>
                        <button
                          type="button"
                          className="th-tier-claim-btn th-claim-featured"
                          onClick={() => handleOpenEnquiry('Autonomous AI Agents ($1,299)')}
                        >
                          <span>Claim AI Deal</span>
                          <span className="th-btn-arrow">→</span>
                        </button>
                      </div>
                    </th>
                    <th className="col-tier-tier">
                      <div className="th-tier-card">
                        <div className="th-tier-top">
                          <span className="th-tier-pill">CLOUD VPS</span>
                          <span className="th-tier-save-tag">SAVE 67%</span>
                        </div>
                        {/* Official Infra Tech Logos Strip */}
                        <div className="th-tier-logos" title="Docker, Linux NVMe, Nginx, Cloudflare">
                          <span className="th-logo-badge" title="Docker Container"><DockerLogo size={18} /></span>
                          <span className="th-logo-badge" title="Linux NVMe"><LinuxLogo size={18} /></span>
                          <span className="th-logo-badge" title="Nginx Reverse Proxy"><NginxLogo size={18} /></span>
                          <span className="th-logo-badge" title="Cloudflare Edge CDN"><CloudflareLogo size={18} /></span>
                        </div>
                        <div className="th-tier-price-row">
                          <span className="th-tier-old">$19.49</span>
                          <span className="th-tier-cur">$6.49<span className="th-tier-mo">/mo</span></span>
                        </div>
                        <span className="th-tier-delivery-pill">⚡ 2–4 Days Setup</span>
                        <button
                          type="button"
                          className="th-tier-claim-btn"
                          onClick={() => handleOpenEnquiry('Dedicated Cloud VPS ($6.49/mo)')}
                        >
                          <span>Claim VPS</span>
                          <span className="th-btn-arrow">→</span>
                        </button>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {matrixData.map((section, sIdx) => (
                      <React.Fragment key={sIdx}>
                        {/* Section Divider Bar */}
                        <tr className="matrix-cat-divider-row">
                          <td colSpan={4}>
                            <div className="matrix-cat-divider" style={{ borderLeftColor: section.catAccent }}>
                              <span className="cat-divider-icon">{section.catIcon}</span>
                              <span className="cat-divider-title">{section.catTitle}</span>
                              <span className="cat-divider-line"></span>
                            </div>
                          </td>
                        </tr>

                        {/* Feature Rows */}
                        {section.items.map((item, iIdx) => (
                          <tr key={iIdx} className="matrix-feature-row">
                            <td className="matrix-cell-spec">
                              <div className="spec-name-wrap">
                                <span className="spec-icon-box">{item.iconNode}</span>
                                <div className="spec-text-block">
                                  <span className="spec-name">{item.name}</span>
                                  {item.desc && <span className="spec-desc">{item.desc}</span>}
                                </div>
                              </div>
                            </td>
                            <td className="matrix-cell-val">
                              <div className={`matrix-chip chip-${item.saas.badge}`}>
                                {item.saas.logos && item.saas.logos.length > 0 && (
                                  <div className="matrix-chip-logos">{item.saas.logos}</div>
                                )}
                                <span>{item.saas.text}</span>
                              </div>
                            </td>
                            <td className="matrix-cell-val col-featured-cell">
                              <div className={`matrix-chip chip-${item.ai.badge} chip-featured`}>
                                {item.ai.logos && item.ai.logos.length > 0 && (
                                  <div className="matrix-chip-logos">{item.ai.logos}</div>
                                )}
                                <span>{item.ai.text}</span>
                              </div>
                            </td>
                            <td className="matrix-cell-val">
                              <div className={`matrix-chip chip-${item.vps.badge}`}>
                                {item.vps.logos && item.vps.logos.length > 0 && (
                                  <div className="matrix-chip-logos">{item.vps.logos}</div>
                                )}
                                <span>{item.vps.text}</span>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </React.Fragment>
                    ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ── TRUST & GUARANTEES GRID WITH RICH 3D ICONS ── */}
          <div className="eed-trust-grid">
            <div className="eed-trust-card">
              <div className="eed-trust-icon-box eed-trust-shield">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <polyline points="9 12 11 14 15 10" />
                </svg>
              </div>
              <h3 className="eed-trust-heading">Zero-Risk Milestones</h3>
              <p className="eed-trust-desc">
                Pay in structured stages aligned with deliverables. Never pay full price upfront until you see concrete staging demos.
              </p>
            </div>
            <div className="eed-trust-card">
              <div className="eed-trust-icon-box eed-trust-bolt">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
              </div>
              <h3 className="eed-trust-heading">Sub-80ms Speed SLA</h3>
              <p className="eed-trust-desc">
                Engineered for maximum core web vitals, minified bundles, memory caching, and lightning-fast database indexing.
              </p>
            </div>
            <div className="eed-trust-card">
              <div className="eed-trust-icon-box eed-trust-cube">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                  <line x1="12" y1="22.08" x2="12" y2="12" />
                </svg>
              </div>
              <h3 className="eed-trust-heading">Complete Source Code Transfer</h3>
              <p className="eed-trust-desc">
                You retain complete IP rights, GitHub repositories, environment secrets, and documentation with zero vendor lock-in.
              </p>
            </div>
            <div className="eed-trust-card">
              <div className="eed-trust-icon-box eed-trust-chat">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#25d366" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </div>
              <h3 className="eed-trust-heading">Direct Developer Contact</h3>
              <p className="eed-trust-desc">
                Direct Slack, Telegram, or WhatsApp access with Santhosh S. for rapid feedback iterations and zero middleman delay.
              </p>
            </div>
          </div>

          {/* ── DEALS FAQ ACCORDION ── */}
          <div className="eed-faq-section">
            <div className="eed-matrix-header">
              <span className="eed-matrix-badge">DEALS FAQ</span>
              <h2 className="eed-matrix-title">Frequently Asked Questions</h2>
            </div>

            <div className="eed-faq-list">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className={`eed-faq-item ${openFaq === idx ? 'open' : ''}`}
                  onClick={() => toggleFaq(idx)}
                >
                  <div className="eed-faq-question">
                    <span>{faq.q}</span>
                    <span className="eed-faq-toggle-icon">{openFaq === idx ? '−' : '+'}</span>
                  </div>
                  {openFaq === idx && (
                    <div className="eed-faq-answer">
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
