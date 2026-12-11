import React, { useState, useEffect, useRef, useId, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveEnquiry } from '../services/enquiryDb';
import {
  auditEmailAddress,
  checkEmailTypo,
  sendChannelOtp,
  verifyChannelOtp,
  isGoogleDomain
} from '../utils/emailVerification';
import './MobileOnboardingIntro.css';

const COUNTRY_CODES = [
  { code: 'IN', dial: '+91', name: 'India' },
  { code: 'US', dial: '+1', name: 'USA' },
  { code: 'GB', dial: '+44', name: 'UK' },
  { code: 'AE', dial: '+971', name: 'UAE' },
  { code: 'SG', dial: '+65', name: 'Singapore' },
  { code: 'CA', dial: '+1', name: 'Canada' },
  { code: 'AU', dial: '+61', name: 'Australia' },
  { code: 'DE', dial: '+49', name: 'Germany' },
  { code: 'SA', dial: '+966', name: 'Saudi Arabia' },
  { code: 'QA', dial: '+974', name: 'Qatar' },
  { code: 'MY', dial: '+60', name: 'Malaysia' },
  { code: 'GLOBAL', dial: '+', name: 'Worldwide' },
];

// Social & Brand Logo Icons for Floating Glass Bubbles
// High-Definition Facebook 3D Haha / Smiling Reaction Badge (Authentic 3D Ball & Razor Sharp)
function FacebookHahaReaction({ size = 56 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 56 56"
      fill="none"
      className="fb-haha-reaction-svg"
      aria-label="Haha Reaction"
    >
      <defs>
        <radialGradient id="fbHaha3dBall" cx="32%" cy="26%" r="72%">
          <stop offset="0%" stopColor="#FFDE59" />
          <stop offset="45%" stopColor="#FFAC1C" />
          <stop offset="85%" stopColor="#FF5722" />
          <stop offset="100%" stopColor="#E64A19" />
        </radialGradient>
        <filter id="fbHahaSoftShadow" x="-20%" y="-20%" width="145%" height="145%">
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#ff5722" floodOpacity="0.4" />
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#000000" floodOpacity="0.16" />
        </filter>
        <clipPath id="fbHahaMouthClip">
          <path d="M16.5 32C16.5 32 19 44.5 28 44.5C37 44.5 39.5 32 39.5 32C39.5 32 34.5 31 28 31C21.5 31 16.5 32 16.5 32Z" />
        </clipPath>
      </defs>

      {/* Pure 3D Spherical Face with Rich Gradient */}
      <circle
        cx="28"
        cy="28"
        r="25.5"
        fill="url(#fbHaha3dBall)"
        filter="url(#fbHahaSoftShadow)"
      />

      {/* Soft Specular Light Reflection */}
      <ellipse cx="23" cy="13" rx="10" ry="3.5" fill="#ffffff" fillOpacity="0.45" transform="rotate(-15 23 13)" />

      {/* Laughing Squinting Eyes (> <) */}
      <path
        d="M14 22.5L21.5 25.5L14 28.5"
        stroke="#2c1400"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M42 22.5L34.5 25.5L42 28.5"
        stroke="#2c1400"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Wide Open Laughing Mouth */}
      <path
        d="M16.5 32C16.5 32 19 44.5 28 44.5C37 44.5 39.5 32 39.5 32C39.5 32 34.5 31 28 31C21.5 31 16.5 32 16.5 32Z"
        fill="#5a0f00"
      />

      {/* Crisp White Top Teeth Row */}
      <path
        d="M15 30H41V35H15V30Z"
        fill="#ffffff"
        clipPath="url(#fbHahaMouthClip)"
      />

      {/* Joyful Pink Curved Tongue */}
      <circle
        cx="28"
        cy="44"
        r="8"
        fill="#ff3b6b"
        clipPath="url(#fbHahaMouthClip)"
      />
    </svg>
  );
}

// High-Definition Facebook 3D Love Heart Reaction Badge (Vibrant Magenta Ball & White Heart)
function FacebookHeartReaction({ size = 54 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 54 54"
      fill="none"
      className="fb-heart-reaction-svg"
      aria-label="Love Heart Reaction"
    >
      <defs>
        <radialGradient id="fbHeart3dBall" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FF4F79" />
          <stop offset="55%" stopColor="#E91E63" />
          <stop offset="100%" stopColor="#C2185B" />
        </radialGradient>
        <filter id="fbHeartSoftShadow" x="-20%" y="-20%" width="145%" height="145%">
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#e91e63" floodOpacity="0.45" />
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#000000" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Pure 3D Spherical Heart Ball */}
      <circle
        cx="27"
        cy="27"
        r="25"
        fill="url(#fbHeart3dBall)"
        filter="url(#fbHeartSoftShadow)"
      />

      {/* Specular Highlight */}
      <ellipse cx="21" cy="12" rx="9" ry="3" fill="#ffffff" fillOpacity="0.45" transform="rotate(-15 21 12)" />

      {/* Centered White Heart */}
      <path
        d="M27 38.5L25.25 36.9C18.9 31.15 14.7 27.35 14.7 22.65C14.7 18.8 17.7 15.8 21.55 15.8C23.7 15.8 25.75 16.8 27 18.35C28.25 16.8 30.3 15.8 32.45 15.8C36.3 15.8 39.3 18.8 39.3 22.65C39.3 27.35 35.1 31.15 28.75 36.9L27 38.5Z"
        fill="#ffffff"
      />
    </svg>
  );
}

function InstagramBubbleIcon() {
  const gradId = useId();
  return (
    <svg width="26" height="26" viewBox="0 0 48 48" fill="none">
      <defs>
        <radialGradient id={gradId} cx="15%" cy="105%" r="130%">
          <stop offset="0%" stopColor="#ffda88" />
          <stop offset="25%" stopColor="#f36" />
          <stop offset="60%" stopColor="#bc1888" />
          <stop offset="100%" stopColor="#4c64d3" />
        </radialGradient>
      </defs>
      <rect x="3" y="3" width="42" height="42" rx="12" fill={`url(#${gradId})`} />
      <rect x="11" y="11" width="26" height="26" rx="7" fill="none" stroke="#fff" strokeWidth="3" />
      <circle cx="24" cy="24" r="6" fill="none" stroke="#fff" strokeWidth="3" />
      <circle cx="31.5" cy="16.5" r="1.8" fill="#fff" />
    </svg>
  );
}

function FacebookBubbleIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="#1877F2">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function LinkedInBubbleIcon() {
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="#0A66C2">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}

function ReactBubbleIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#00d8ff" strokeWidth="1.6" />
      <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#00d8ff" strokeWidth="1.6" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#00d8ff" strokeWidth="1.6" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="1.8" fill="#00d8ff" />
    </svg>
  );
}

function TypeScriptBubbleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="4" fill="#3178C6" />
      <path d="M11.5 13.5H9V8h6v1.8h-2.1v7.2h-1.4v-3.5zm2.9 2c.5.3 1.1.5 1.7.5.7 0 1.1-.3 1.1-.7 0-.5-.4-.7-1.3-1-1.3-.4-2-.9-2-2 0-1.3 1-2.2 2.6-2.2.7 0 1.3.2 1.8.5l-.5 1.5c-.4-.3-.9-.4-1.3-.4-.6 0-1 .3-1 .6 0 .4.4.6 1.3.9 1.4.5 2 1.1 2 2.1 0 1.4-1.1 2.3-2.8 2.3-.9 0-1.7-.2-2.2-.6l.6-1.4z" fill="#FFFFFF" />
    </svg>
  );
}

function JavaScriptBubbleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="4" fill="#F7DF1E" />
      <path d="M11.3 17.5c0 1.7-.9 2.6-2.5 2.6-1.1 0-1.9-.5-2.3-1.3l1.3-.8c.2.4.5.7 1 .7.5 0 .8-.2.8-1v-6h1.7v5.8zm4.7 2.6c-1.5 0-2.5-.7-3-1.7l1.3-.8c.4.6.9 1 1.7 1 .7 0 1.2-.3 1.2-.8 0-.6-.5-.8-1.4-1.2l-.5-.2c-1.4-.6-2.3-1.3-2.3-2.7 0-1.4 1.1-2.4 2.7-2.4 1.2 0 2.1.4 2.7 1.5l-1.4.9c-.3-.5-.6-.8-1.2-.8-.6 0-.9.3-.9.7 0 .5.4.7 1.2 1.1l.5.2c1.6.7 2.5 1.4 2.5 2.9 0 1.7-1.3 2.5-3.1 2.5z" fill="#111827" />
    </svg>
  );
}

function PythonBubbleIcon() {
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="none">
      <path d="M11.9 2c-3.1 0-2.9 1.3-2.9 1.3l.03 1.4h2.9v.4H6.2S4 4.8 4 8c0 3.1 1.9 3 1.9 3h1.1v-1.5c0-1.7 1.5-1.7 1.5-1.7h2.9c1.4 0 1.4-1.4 1.4-1.4V4.9c0-1.5-1-2.9-1-2.9zm-1.6 1c.3 0 .6.2.6.5s-.3.5-.6.5-.5-.2-.5-.5.2-.5.5-.5z" fill="#3776AB" />
      <path d="M12.1 22c3.1 0 2.9-1.3 2.9-1.3l-.03-1.4h-2.9v-.4h5.7s2.2.3 2.2-2.9c0-3.1-1.9-3-1.9-3h-1.1v1.5c0 1.7-1.5 1.7-1.5 1.7H12.6c-1.4 0-1.4 1.4-1.4 1.4v1.5c0 1.5 1 2.9 1 2.9zm1.6-1c-.3 0-.6-.2-.6-.5s.3-.5.6-.5.5.2.5.5-.2.5-.5.5z" fill="#FFD43B" />
    </svg>
  );
}

function NextjsBubbleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="#000000">
      <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.6 18.1l-6.8-8.8v8.8H9.3V5.9h1.7l7.3 9.4V5.9h1.5v12.2h-2.2z" />
    </svg>
  );
}

function NodeBubbleIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="#539E43">
      <path d="M12 2l8.5 5v10L12 22l-8.5-5V7L12 2zm0 2.3L5.5 8.1v7.8L12 19.7l6.5-3.8V8.1L12 4.3z" />
    </svg>
  );
}

function HTML5BubbleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" fill="#E34F26" />
      <path d="M12 3.6v16.7l6-1.6L19.3 3.6H12z" fill="#EF652A" />
      <path d="M7.1 7.2h9.8l-.3 2.2H9.4l.2 2.3h6.8l-.6 6-3.8 1.1-3.8-1.1-.2-2.7h2.2l.1 1.2 1.7.5 1.7-.5.2-2.3H7.7L7.1 7.2z" fill="#FFFFFF" />
    </svg>
  );
}

function CSS3BubbleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" fill="#1572B6" />
      <path d="M12 3.6v16.7l6-1.6L19.3 3.6H12z" fill="#33A9DC" />
      <path d="M7.2 7.2h9.6l-.3 2.2h-4.7l4.4 1.8-.5 6.4-3.7 1.1-3.8-1.1-.2-2.7h2.2l.1 1.2 1.7.5 1.6-.5.2-2.4H8.1l.2-2.1h4.1l-4.9-2-.3-2.4z" fill="#FFFFFF" />
    </svg>
  );
}

function TailwindBubbleIcon() {
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="#06B6D4">
      <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" />
    </svg>
  );
}

function VueBubbleIcon() {
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="none">
      <path d="M2 3h4.5l5.5 9.5L17.5 3H22L12 21 2 3z" fill="#41B883" />
      <path d="M6.5 3h3.5l2 3.5 2-3.5h3.5L12 11.5 6.5 3z" fill="#35495E" />
    </svg>
  );
}

function JavaBubbleIcon() {
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="none">
      <path d="M8.8 17.5s-.9.5.6.7c1.9.2 2.9.2 5-.2 0 0 .6.3 1.3.6-4.7 2-10.6-.1-6.9-1.1zm-.6-2.4s-1 .7.5.9c2 .2 3.6.2 6.4-.3 0 0 .4.4 1 .6-5.5 1.6-11.6.1-7.9-1.2z" fill="#5382A1" />
      <path d="M13.2 11.5c1.1 1.3-.3 2.4-.3 2.4s2.9-1.5 1.6-3.4c-1.2-1.7-2.2-2.6 3-5.6 0 0-8.1 2-4.3 6.6z" fill="#E76F00" />
      <path d="M18.3 19.3s.7.6-.8 1c-2.7.8-11.4 1.1-13.8 0-.9-.4.8-.9 1.3-1 .5-.1.8-.1.8-.1-1-.7-6.3 1.4-2.7 2 9.8 1.6 17.9-.7 15.2-1.9zM9.2 12.7s-4.2 1-1.5 1.4c1.1.1 3.4.1 5.5-.1 1.7-.1 3.4-.4 3.4-.4s-.6.3-1 .5c-4.2 1.1-12.2.6-9.9-.5 2-1 3.5-.9 3.5-.9zm7.4 4c4.3-2.2 2.3-4.3.9-4.1-.3.1-.5.2-.5.2s.1-.2.4-.3c2.8-1 5 2.9-.9 4.5 0 0 .1-.2.1-.3z" fill="#5382A1" />
      <path d="M14.3 2s2.3 2.3-2.2 5.9c-3.6 2.9-.8 4.5 0 6.4-2.1-1.9-3.6-3.6-2.6-5.1 1.5-2.3 5.6-3.4 4.8-7.2z" fill="#E76F00" />
    </svg>
  );
}

function PostgreSQLBubbleIcon() {
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="none">
      <path d="M17.2 4.2c-1.3-.9-3-.9-4.3-.1-.5.3-.9.7-1.2 1.2-.3-.5-.7-.9-1.2-1.2-1.3-.8-3-.8-4.3.1C4.3 5.4 3.8 7.8 4.4 10c.5 2 1.7 3.8 3.1 5.2.9.9 1.6 2 2 3.2.2.7.8 1.2 1.5 1.2.9 0 1.6-.7 1.6-1.6v-3.5c0-.6.4-1 1-1h.5c1.9 0 3.7-.9 4.8-2.5 1.4-2.1 1-5.1-.7-6.8z" fill="#336791" />
      <circle cx="9.2" cy="8.4" r="1.1" fill="#FFFFFF" />
      <circle cx="14.2" cy="8.4" r="1.1" fill="#FFFFFF" />
      <path d="M11.7 13.2v5.4c0 .8.6 1.4 1.4 1.4s1.4-.6 1.4-1.4" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function MongoDBBubbleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="#47A248">
      <path d="M12 0C11.5 1.5 8 7 8 13.5c0 5 2.5 8.5 4 10.5 1.5-2 4-5.5 4-10.5C16 7 12.5 1.5 12 0zm.1 19.3c-.6-.4-1.2-1.3-1.2-2.8 0-1.7 1.2-3.5 1.2-3.5s1.2 1.8 1.2 3.5c0 1.5-.6 2.4-1.2 2.8z" />
    </svg>
  );
}

function GraphQLBubbleIcon() {
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="none">
      <polygon points="12,3 19.8,7.5 19.8,16.5 12,21 4.2,16.5 4.2,7.5" stroke="#E10098" strokeWidth="1.7" />
      <polygon points="12,3 19.8,16.5 4.2,16.5" stroke="#E10098" strokeWidth="1.5" />
      <circle cx="12" cy="3" r="1.8" fill="#E10098" />
      <circle cx="19.8" cy="7.5" r="1.8" fill="#E10098" />
      <circle cx="19.8" cy="16.5" r="1.8" fill="#E10098" />
      <circle cx="12" cy="21" r="1.8" fill="#E10098" />
      <circle cx="4.2" cy="16.5" r="1.8" fill="#E10098" />
      <circle cx="4.2" cy="7.5" r="1.8" fill="#E10098" />
    </svg>
  );
}

function DockerBubbleIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="#2496ED">
      <path d="M13.9 8.2h2v1.9h-2V8.2zm-2.8 0h2v1.9h-2V8.2zm-2.8 0h2v1.9h-2V8.2zm5.6-2.5h2v1.9h-2V5.7zm-2.8 0h2v1.9h-2V5.7zm-2.8 0h2v1.9h-2V5.7zm5.6 5.1h2v1.9h-2v-1.9zm-2.8 0h2v1.9h-2v-1.9zm-2.8 0h2v1.9h-2v-1.9zm-2.8 0h2v1.9h-2v-1.9zm15.7 1.8c-.4-.3-1.4-.4-2.2.2-.2-1.3-.9-2.3-2.1-2.9l-.5-.3-.3.5c-.3.6-.4 1.3-.3 2.1-.7.4-1.8.6-2.9.6H1.5c-.4 2 .4 4.5 2.1 6 1.7 1.5 3.9 2.1 6.5 2.1 6.3 0 10.9-3.5 12.1-8.3h.2c.7 0 1.4-.2 1.8-.7.2-.2.3-.5.3-.8 0-.3-.4-.5-.6-.5z" />
    </svg>
  );
}

function KubernetesBubbleIcon() {
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="none">
      <polygon points="12,2 20.5,6.2 22.5,15.2 16.5,22 7.5,22 1.5,15.2 3.5,6.2" fill="#326CE5" />
      <circle cx="12" cy="12" r="3.4" stroke="#FFFFFF" strokeWidth="1.6" />
      <path d="M12 5.2v3.4M12 15.4v3.4M6 9.3l2.9 1.7M15.1 13l2.9 1.7M18 9.3l-2.9 1.7M8.9 13L6 14.7" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function GitHubBubbleIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="#181717">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function VSCodeBubbleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="#007ACC">
      <path d="M17.5 0L6.7 9.8 2.2 6.4.5 7.4l4.1 4.6L.5 16.6l1.7 1 4.5-3.4 10.8 9.8L23.5 21V3L17.5 0zm.5 5.5v13l-6.8-6.5L18 5.5z" />
    </svg>
  );
}

function AWSBubbleIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M7.4 9.6v1.3c-.6-.7-1.4-1-2.4-1-1.7 0-2.8 1.1-2.8 2.8 0 1.8 1.1 2.9 2.8 2.9.9 0 1.7-.4 2.3-1v1H9V9.6H7.4zm-2.2 4.6c-1 0-1.6-.7-1.6-1.6 0-1 .6-1.6 1.6-1.6 1 0 1.6.7 1.6 1.6 0 1-.6 1.6-1.6 1.6zM15.5 9.6l-1.3 4.4-1.2-4.4h-1.6l-1.2 4.4-1.3-4.4H7.2l2.2 6.8h1.6l1.2-4.1 1.2 4.1h1.6l2.2-6.8h-1.7zM20.8 13.5c-1 0-1.8-.3-2.3-.7l-.7 1.2c.8.6 1.9.9 3 .9 1.8 0 3-.9 3-2.5 0-2.4-3.3-1.7-3.3-2.8 0-.4.3-.7.9-.7.8 0 1.5.3 2 .6l.6-1.2c-.7-.5-1.6-.8-2.6-.8-1.7 0-2.8.9-2.8 2.4 0 2.3 3.3 1.7 3.3 2.8 0 .4-.4.8-1.1.8z" fill="#232F3E" />
      <path d="M19.7 18.2c-4.4 2.4-9.8 2.2-14.7-.6-.2-.1-.4.1-.3.3 4.6 3.4 10.6 3.6 15.3.8.3-.2.1-.6-.3-.5z" fill="#FF9900" />
    </svg>
  );
}

function SupabaseBubbleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M13.4 23.4c-.8.9-2.2.3-2.1-.9l.9-10H2.5c-1.1 0-1.8-1.2-1.2-2.1L10.6.6c.8-.9 2.2-.3 2.1.9l-.9 10h9.7c1.1 0 1.8 1.2 1.2 2.1L13.4 23.4z" fill="#3ECF8E" />
    </svg>
  );
}

function CloudflareBubbleIcon() {
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="#F38020">
      <path d="M19.4 12.2c-.1-2.4-2-4.3-4.4-4.3-1.6 0-3 1-3.8 2.3-.5-.3-1.1-.5-1.8-.5-1.8 0-3.3 1.5-3.3 3.3 0 .2 0 .4.1.6-1.6.4-2.8 1.9-2.8 3.6 0 2.1 1.7 3.8 3.8 3.8h11.9c1.9 0 3.5-1.6 3.5-3.5 0-1.8-1.3-3.2-3-3.4-.1-.8-.5-1.7-1.2-2.4z" />
    </svg>
  );
}

function OpenAIBubbleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="#10A37F">
      <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 8.874a4.47 4.47 0 0 1 2.342-2.025v5.69a.777.777 0 0 0 .392.68l5.82 3.359-2.02 1.168a.078.078 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 8.874zm15.829 3.257l-5.843-3.37 2.02-1.168a.078.078 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.674 8.105v-5.678a.79.79 0 0 0-.404-.68zM20.67 7.72a4.469 4.469 0 0 1 .535 3.014l-.142-.085-4.783-2.759a.77.77 0 0 0-.78 0l-5.843 3.369V8.927a.08.08 0 0 1 .033-.062L14.26 6.05a4.5 4.5 0 0 1 6.41 1.67zm-9.336 4.795l2.457-1.417 2.456 1.417v2.835L13.79 16.77l-2.456-1.418v-2.837z" />
    </svg>
  );
}

function StripeBubbleIcon() {
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="#635BFF">
      <path d="M13.976 9.15c0-.98-.79-1.39-2.09-1.39-1.87 0-3.92.6-5.46 1.57l-.88-2.64C7.386 5.6 9.876 5 12.286 5c3.81 0 6.15 1.93 6.15 5.2 0 4.96-6.81 4.19-6.81 6.34 0 .99.88 1.34 2.19 1.34 2.05 0 4.27-.72 5.86-1.77l.87 2.68c-1.89 1.18-4.52 1.76-6.98 1.76-4.04 0-6.62-1.99-6.62-5.23 0-5.27 7.02-4.27 7.02-6.17z" />
    </svg>
  );
}

function VercelBubbleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="#000000">
      <path d="M12 1L24 22H0L12 1z" />
    </svg>
  );
}

function FigmaBubbleIcon() {
  return (
    <svg width="21" height="21" viewBox="0 0 38 57" fill="none">
      <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE" />
      <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83" />
      <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262" />
      <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E" />
      <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF" />
    </svg>
  );
}

function SlackBubbleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313z" fill="#E01E5A" />
      <path d="M8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312z" fill="#36C5F0" />
      <path d="M18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312z" fill="#2EB67D" />
      <path d="M15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z" fill="#ECB22E" />
    </svg>
  );
}

function ShopifyBubbleIcon() {
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="none">
      <path d="M19.2 6.4c-.1-.5-.5-.8-.9-.8-.4 0-.8-.1-.8-.1s-1.5-1.5-1.7-1.6c-.2-.2-.5-.1-.7-.1l-.9.3c-.5-1.5-1.5-2.9-3.2-2.9h-.4C10 .5 9.2.2 8.6.2 6.5.2 5.5 2.7 5.2 4.1l-2.6.8c-.8.2-.8.3-.9 1.1L0 20.3l14.7 2.7 6.8-1.5L19.2 6.4z" fill="#95BF47" />
      <path d="M14.7 23l6.8-1.5-2.3-15.1c-.1-.5-.5-.8-.9-.8-.4 0-.8-.1-.8-.1s-1.2-1.2-1.6-1.5V23h-1.2z" fill="#5E8E3E" />
      <path d="M11.6 9.8l-.6 1.9s-.7-.4-1.6-.3c-1.3.1-1.3.9-1.3 1.1.1 1.1 3 1.3 3.1 3.9.2 2-.9 3.4-2.8 3.6-2.1.1-3.3-1.1-3.3-1.1l.4-1.8s1.2.9 2.2.8c.6 0 .9-.5.9-.9-.1-1.4-2.5-1.3-2.6-3.7-.1-2 1.2-4 4.1-4.2 1.1 0 1.5.7 1.5.7z" fill="#FFFFFF" />
    </svg>
  );
}

function HubSpotBubbleIcon() {
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="#FF7A59">
      <path d="M17.5 8.8V6.2c.8-.4 1.3-1.2 1.3-2.1 0-1.3-1-2.3-2.3-2.3s-2.3 1-2.3 2.3c0 .9.5 1.7 1.3 2.1v2.6c-1.1.2-2.1.7-2.9 1.5l-7.2-5.6c.1-.3.2-.6.2-1 0-1.4-1.1-2.5-2.5-2.5S.6 2.3.6 3.7s1.1 2.5 2.5 2.5c.5 0 1-.1 1.4-.4l7 5.4c-.5.8-.8 1.8-.8 2.8 0 1.2.4 2.3 1.1 3.2l-2.1 2.1c-.2-.1-.5-.1-.7-.1-1.3 0-2.3 1-2.3 2.3S7.7 23.8 9 23.8s2.3-1 2.3-2.3c0-.3-.1-.5-.1-.8l2.1-2.1c.9.6 2 .9 3.2.9 3.1 0 5.6-2.5 5.6-5.6 0-2.7-1.9-4.9-4.6-5.1zm-1 8.1c-1.6 0-2.9-1.3-2.9-2.9s1.3-2.9 2.9-2.9 2.9 1.3 2.9 2.9-1.3 2.9-2.9 2.9z" />
    </svg>
  );
}

function GoogleAdsBubbleIcon() {
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="none">
      <path d="M3.2 16.9L9.8 5.4c.7-1.2 2.2-1.6 3.4-.9 1.2.7 1.6 2.2.9 3.4L7.5 19.4c-.7 1.2-2.2 1.6-3.4.9-1.2-.7-1.6-2.2-.9-3.4z" fill="#FBBC05" />
      <path d="M20.8 16.9L14.2 5.4c-.7-1.2-2.2-1.6-3.4-.9-1.2.7-1.6 2.2-.9 3.4l6.6 11.5c.7 1.2 2.2 1.6 3.4.9 1.2-.7 1.6-2.2.9-3.4z" fill="#4285F4" />
      <circle cx="5.4" cy="18.1" r="2.6" fill="#34A853" />
    </svg>
  );
}

function GoogleAnalyticsBubbleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <rect x="15.8" y="3" width="4.4" height="18" rx="2.2" fill="#F9AB00" />
      <rect x="9.8" y="9.5" width="4.4" height="11.5" rx="2.2" fill="#E37400" />
      <circle cx="6" cy="18.8" r="2.2" fill="#E37400" />
    </svg>
  );
}

// 33 Full-Stack Coding, Languages, Cloud/DB, SaaS & Marketing Icons (+ Only Instagram, Facebook, LinkedIn for Social Media)
const ALL_BUBBLE_ICONS = [
  { name: 'react', label: 'React', domain: 'Frontend Architecture', accent: '#00d8ff', Icon: ReactBubbleIcon },
  { name: 'typescript', label: 'TypeScript', domain: 'Type-Safe Engineering', accent: '#3178C6', Icon: TypeScriptBubbleIcon },
  { name: 'javascript', label: 'JavaScript', domain: 'Interactive Web Core', accent: '#F7DF1E', Icon: JavaScriptBubbleIcon },
  { name: 'python', label: 'Python', domain: 'AI & Backend Systems', accent: '#3776AB', Icon: PythonBubbleIcon },
  { name: 'nextjs', label: 'Next.js', domain: 'Full-Stack Production', accent: '#0f172a', Icon: NextjsBubbleIcon },
  { name: 'openai', label: 'OpenAI', domain: 'Autonomous AI Agents', accent: '#10A37F', Icon: OpenAIBubbleIcon },
  { name: 'node', label: 'Node.js', domain: 'Scalable APIs', accent: '#539E43', Icon: NodeBubbleIcon },
  { name: 'aws', label: 'AWS', domain: 'Enterprise Cloud', accent: '#FF9900', Icon: AWSBubbleIcon },
  { name: 'stripe', label: 'Stripe', domain: 'Global Payments', accent: '#635BFF', Icon: StripeBubbleIcon },
  { name: 'supabase', label: 'Supabase', domain: 'Realtime Postgres', accent: '#3ECF8E', Icon: SupabaseBubbleIcon },
  { name: 'docker', label: 'Docker', domain: 'Containerized Deploy', accent: '#2496ED', Icon: DockerBubbleIcon },
  { name: 'kubernetes', label: 'Kubernetes', domain: 'Cloud Orchestration', accent: '#326CE5', Icon: KubernetesBubbleIcon },
  { name: 'tailwind', label: 'Tailwind CSS', domain: 'Design Systems', accent: '#06B6D4', Icon: TailwindBubbleIcon },
  { name: 'postgresql', label: 'PostgreSQL', domain: 'Enterprise Data', accent: '#336791', Icon: PostgreSQLBubbleIcon },
  { name: 'mongodb', label: 'MongoDB', domain: 'NoSQL Scale', accent: '#47A248', Icon: MongoDBBubbleIcon },
  { name: 'graphql', label: 'GraphQL', domain: 'Unified Data Layer', accent: '#E10098', Icon: GraphQLBubbleIcon },
  { name: 'github', label: 'GitHub', domain: 'CI/CD & DevOps', accent: '#181717', Icon: GitHubBubbleIcon },
  { name: 'vercel', label: 'Vercel', domain: 'Edge Deployment', accent: '#0f172a', Icon: VercelBubbleIcon },
  { name: 'cloudflare', label: 'Cloudflare', domain: 'Global Edge Security', accent: '#F38020', Icon: CloudflareBubbleIcon },
  { name: 'figma', label: 'Figma', domain: 'UI/UX Craftsmanship', accent: '#A259FF', Icon: FigmaBubbleIcon },
  { name: 'html5', label: 'HTML5', domain: 'Semantic Standards', accent: '#E34F26', Icon: HTML5BubbleIcon },
  { name: 'css3', label: 'CSS3', domain: 'Motion & Layout', accent: '#1572B6', Icon: CSS3BubbleIcon },
  { name: 'vue', label: 'Vue.js', domain: 'Reactive Interfaces', accent: '#41B883', Icon: VueBubbleIcon },
  { name: 'java', label: 'Java', domain: 'Enterprise Services', accent: '#E76F00', Icon: JavaBubbleIcon },
  { name: 'vscode', label: 'VS Code', domain: 'Developer Tooling', accent: '#007ACC', Icon: VSCodeBubbleIcon },
  { name: 'shopify', label: 'Shopify', domain: 'E-Commerce Scale', accent: '#95BF47', Icon: ShopifyBubbleIcon },
  { name: 'hubspot', label: 'HubSpot', domain: 'CRM & Automation', accent: '#FF7A59', Icon: HubSpotBubbleIcon },
  { name: 'googleads', label: 'Google Ads', domain: 'Performance Growth', accent: '#4285F4', Icon: GoogleAdsBubbleIcon },
  { name: 'analytics', label: 'Analytics', domain: 'Conversion Insights', accent: '#F9AB00', Icon: GoogleAnalyticsBubbleIcon },
  { name: 'instagram', label: 'Instagram', domain: 'Brand Storytelling', accent: '#E1306C', Icon: InstagramBubbleIcon },
  { name: 'facebook', label: 'Facebook', domain: 'Audience Reach', accent: '#1877F2', Icon: FacebookBubbleIcon },
  { name: 'linkedin', label: 'LinkedIn', domain: 'B2B Authority', accent: '#0A66C2', Icon: LinkedInBubbleIcon },
  { name: 'slack', label: 'Slack', domain: 'Team Workflows', accent: '#E01E5A', Icon: SlackBubbleIcon },
];

const MOBILE_EXEC_TOTAL = ALL_BUBBLE_ICONS.length;

const TAGLINE_ITEMS = [
  { word: 'Innovate' },
  { word: 'Build' },
  { word: 'Elevate' }
];

export default function MobileOnboardingIntro() {
  const [isOpen, setIsOpen] = useState(false);
  const [phase, setPhase] = useState('welcome'); // 'welcome' | 'connect'
  const [selectedRole, setSelectedRole] = useState('Client'); // 'Client' | 'Company Owner'
  const selectedCountry = COUNTRY_CODES[0];
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [forcePreview, setForcePreview] = useState(false);
  const [toast, setToast] = useState(null); // { type: 'warning' | 'error' | 'success', text: string }

  // Multi-Channel OTP Verification States (WhatsApp / SMS / Gmail)
  const [otpStage, setOtpStage] = useState('input'); // 'input' | 'verify'
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [otpError, setOtpError] = useState('');
  const [otpAttemptsLeft, setOtpAttemptsLeft] = useState(5);
  const [otpShake, setOtpShake] = useState(false);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [otpVerifiedState, setOtpVerifiedState] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [otpExpiresAt, setOtpExpiresAt] = useState(0);
  const [expirySecondsLeft, setExpirySecondsLeft] = useState(0);
  const [otpDeliveryMeta, setOtpDeliveryMeta] = useState(null);

  const [activeTaglineIdx, setActiveTaglineIdx] = useState(0);
  const [isTaglineVisible, setIsTaglineVisible] = useState(true);
  const [isTaglineFading, setIsTaglineFading] = useState(false);

  const videoRef = useRef(null);
  const desktopOtpRefs = useRef([]);
  const mobileOtpRefs = useRef([]);
  const navigate = useNavigate();

  // Sequential word-by-word ticker for top tagline (Innovate -> Build -> Elevate)
  // When user visits website on mobile screen:
  // Shows 3 options one-by-one with 0.5s speed (500ms):
  // 1. Innovate (0s to 0.5s)
  // 2. Build (0.5s to 1.0s)
  // 3. Elevate (1.0s to 1.5s)
  // 0.5s after the 3rd option shows (at 1.5s): smoothly fades out and does not show anymore
  useEffect(() => {
    if (!isOpen || phase !== 'welcome') return;
    setActiveTaglineIdx(0);
    setIsTaglineVisible(true);
    setIsTaglineFading(false);

    const timer1 = setTimeout(() => {
      setActiveTaglineIdx(1); // Word 2: Build (at 0.5s)
    }, 500);

    const timer2 = setTimeout(() => {
      setActiveTaglineIdx(2); // Word 3: Elevate (at 1.0s)
    }, 1000);

    const timer3 = setTimeout(() => {
      setIsTaglineFading(true); // Smooth fade-out starts at 1.5s (0.5s after 3rd option shown)
    }, 1500);

    const timer4 = setTimeout(() => {
      setIsTaglineVisible(false); // Completely remove/hide after fade-out transition finishes
    }, 1850);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [isOpen, phase]);

  const handlePrivacyClick = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const policyUrl = '/privacy-policy?standalone=1';
    const openedTab = typeof window !== 'undefined'
      ? window.open(policyUrl, '_blank', 'noopener,noreferrer')
      : null;

    // Fallback if browser popup blocker prevented opening a new tab
    if (!openedTab) {
      navigate(policyUrl);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  // Auto-dismiss warning toast after 3.8 seconds
  useEffect(() => {
    if (!toast) return;
    if (toast.type === 'warning' || toast.type === 'error') {
      const timer = setTimeout(() => setToast(null), 3800);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Resend cooldown countdown (60s)
  useEffect(() => {
    if (resendCooldown <= 0) return undefined;
    const timer = setTimeout(() => setResendCooldown((prev) => Math.max(0, prev - 1)), 1000);
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  // Live 5-minute OTP expiry countdown
  useEffect(() => {
    if (otpStage !== 'verify' || !otpExpiresAt) {
      setExpirySecondsLeft(0);
      return undefined;
    }
    const tick = () => {
      const remaining = Math.max(0, Math.ceil((otpExpiresAt - Date.now()) / 1000));
      setExpirySecondsLeft(remaining);
    };
    tick();
    const intervalId = setInterval(tick, 1000);
    return () => clearInterval(intervalId);
  }, [otpStage, otpExpiresAt]);

  // Determine display on mount: enabled across all media screens (mobile, tablet, laptop, desktop)
  useEffect(() => {
    const checkDisplayCondition = () => {
      if (typeof window === 'undefined') return;
      const pathname = window.location.pathname;
      const urlParams = new URLSearchParams(window.location.search);
      const isPolicyPage =
        pathname === '/privacy-policy' ||
        pathname === '/privacy' ||
        pathname === '/cookies' ||
        urlParams.get('standalone') === '1';

      if (isPolicyPage) {
        setIsOpen(false);
        return;
      }

      const isIntroQuery = urlParams.get('intro') === 'true' || urlParams.get('mobile_intro') === 'true';
      const isOtpVerifiedUser = localStorage.getItem('portfolio_mobile_intro_otp_verified_v2') === 'true';
      let isDismissedThisSession = false;
      try {
        isDismissedThisSession = sessionStorage.getItem('portfolio_intro_dismissed_v1') === 'true';
      } catch {
        isDismissedThisSession = false;
      }

      // Detect browser page reload/refresh so refreshing only refreshes the current page
      let isPageReload = false;
      try {
        const navEntries = typeof performance !== 'undefined' && performance.getEntriesByType
          ? performance.getEntriesByType('navigation')
          : [];
        if (navEntries && navEntries.length > 0) {
          isPageReload = navEntries[0].type === 'reload';
        } else if (typeof performance !== 'undefined' && performance.navigation) {
          isPageReload = performance.navigation.type === 1;
        }
      } catch {
        isPageReload = false;
      }

      if (isIntroQuery) {
        setForcePreview(true);
        setIsOpen(true);
        setPhase('welcome');
        setActiveTaglineIdx(0);
        setIsTaglineVisible(true);
        setIsTaglineFading(false);
        return;
      }

      // Never show onboarding intro on page refresh/reload, on non-home subpages, or after being dismissed/verified
      if (isPageReload || pathname !== '/' || isDismissedThisSession || isOtpVerifiedUser) {
        setIsOpen(false);
        return;
      }

      // Show on initial visit to home page unless user already dismissed or verified
      setIsOpen(true);
      setPhase('welcome');
      setActiveTaglineIdx(0);
      setIsTaglineVisible(true);
      setIsTaglineFading(false);
    };

    checkDisplayCondition();

    const handleManualOpen = () => {
      setIsOpen(true);
      setPhase('welcome');
      setIsExiting(false);
      setOtpStage('input');
      setOtpDigits(['', '', '', '', '', '']);
      setOtpError('');
      setOtpVerifiedState(false);
      setToast(null);
      setActiveTaglineIdx(0);
      setIsTaglineVisible(true);
      setIsTaglineFading(false);
    };

    window.addEventListener('open-mobile-intro', handleManualOpen);
    window.openMobileIntro = handleManualOpen;

    return () => {
      window.removeEventListener('open-mobile-intro', handleManualOpen);
    };
  }, [forcePreview]);

  // Mobile media screen only:
  // - When "I am a Client" opens Connect step (phase === 'connect' && selectedRole === 'Client'): play only first 3 seconds (0s - 3s)
  // - Otherwise (welcome screen or Company Owner): play full video except the last 4 seconds (0s to duration - 4s)
  const isClientConnectPhase = phase === 'connect' && selectedRole === 'Client';

  const enforceMobileVideoFormat = useCallback((vid) => {
    if (!vid) return;
    if (isClientConnectPhase) {
      if (vid.currentTime >= 3) {
        vid.currentTime = 0;
        if (vid.paused) vid.play().catch(() => { });
      }
      return;
    }

    const duration = vid.duration;
    if (!Number.isFinite(duration) || duration <= 4) return;
    const cutoffTime = duration - 4;
    if (vid.currentTime >= cutoffTime) {
      vid.currentTime = 0;
      if (vid.paused) vid.play().catch(() => { });
    }
  }, [isClientConnectPhase]);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!isOpen || !videoEl) return undefined;

    videoEl.muted = true;
    videoEl.defaultMuted = true;
    videoEl.playsInline = true;
    if (isClientConnectPhase) {
      videoEl.currentTime = 0;
    }
    enforceMobileVideoFormat(videoEl);
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Autoplay policy fallback (video has muted and playsInline)
      });
    }

    let rafId = 0;
    const enforceCutoff = () => {
      enforceMobileVideoFormat(videoEl);
      rafId = window.requestAnimationFrame(enforceCutoff);
    };
    rafId = window.requestAnimationFrame(enforceCutoff);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isOpen, isClientConnectPhase, enforceMobileVideoFormat]);

  // Lock body scroll while overlay is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.classList.add('mobile-intro-active');
    } else {
      document.body.style.overflow = '';
      document.body.classList.remove('mobile-intro-active');
    }
    return () => {
      document.body.style.overflow = '';
      document.body.classList.remove('mobile-intro-active');
    };
  }, [isOpen]);

  const handleSelectRole = (role) => {
    setSelectedRole(role);
    setOtpStage('input');
    setOtpDigits(['', '', '', '', '', '']);
    setOtpError('');
    setOtpVerifiedState(false);
    setToast(null);
    setPhase('connect');
  };

  const resetOtpFlow = () => {
    setOtpStage('input');
    setOtpDigits(['', '', '', '', '', '']);
    setOtpError('');
    setOtpAttemptsLeft(5);
    setOtpShake(false);
    setOtpVerifiedState(false);
    setOtpExpiresAt(0);
    setExpirySecondsLeft(0);
    setOtpDeliveryMeta(null);
  };

  const focusOtpBox = (idx, isDesktopOverride) => {
    const isDesktopActive =
      typeof isDesktopOverride === 'boolean'
        ? isDesktopOverride
        : typeof window !== 'undefined' && window.innerWidth >= 900 && !forcePreview;
    const refs = isDesktopActive ? desktopOtpRefs : mobileOtpRefs;
    const targetEl = refs.current[idx];
    if (targetEl && typeof targetEl.focus === 'function') {
      targetEl.focus();
    }
  };

  const handleCompleteAndEnter = async (roleLabel, contactValue = '', otpMeta = null) => {
    // Allow client login ONLY after successful email OTP verification
    if (!otpMeta?.verified || !contactValue || !contactValue.trim()) {
      setToast({
        type: 'warning',
        text: 'Please complete 6-digit Email OTP verification before logging in.',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const trimmedEmail = contactValue.trim().toLowerCase();
      localStorage.setItem(
        'portfolio_client_user',
        JSON.stringify({
          role: roleLabel,
          channel: 'email',
          otpChannel: 'email',
          otpVerified: true,
          verificationToken: otpMeta.verificationToken || '',
          verifiedAt: otpMeta.verifiedAt || new Date().toISOString(),
          contact: trimmedEmail,
          timestamp: new Date().toISOString(),
        })
      );
      localStorage.setItem('portfolio_mobile_intro_otp_verified_v2', 'true');

      const clientName = `${roleLabel} (${trimmedEmail})`;
      const service = roleLabel === 'Company Owner'
        ? 'Executive Architecture & Tech Consultation'
        : 'Custom Software & Web Application';
      const budget = roleLabel === 'Company Owner'
        ? 'Enterprise / Custom Solution'
        : 'Professional Client Project';

      const projectScope =
        `📧 CLIENT EMAIL OTP VERIFIED CRM LEAD\n• Role: ${roleLabel}\n• Email: ${trimmedEmail}\n• Country: ${selectedCountry.name} (${selectedCountry.dial})\n• OTP Provider: Resend Email API\n• Security Status: ✓ Verified via 6-Digit Email OTP`;

      const formattedQuery = [
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
        `📌 CLIENT LOGIN LEAD [EMAIL OTP VERIFIED]`,
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
        `👤 Role: ${roleLabel}`,
        `🌍 Country: ${selectedCountry.name} (${selectedCountry.dial})`,
        `📧 Email Address: ${trimmedEmail}`,
        `🔐 Verification: ✓ Verified via Resend Email OTP`,
        `💼 Inquired Service: ${service}`,
        `💰 Budget Tier: ${budget}`,
        `⚡ Lead Source: Client Email OTP Portal`,
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      ].join('\n');

      try {
        await saveEnquiry({
          clientName,
          email: trimmedEmail,
          emailVerified: true,
          phone: '',
          fullPhone: 'Not provided',
          country: selectedCountry,
          countryFormatted: `${selectedCountry.name} (${selectedCountry.dial})`,
          city: selectedCountry.name || 'Worldwide',
          preferredMethod: 'Gmail',
          channel: 'Gmail',
          service,
          budget,
          timeline: 'Immediate Fast-Track',
          projectScope,
          formattedQuery,
          status: 'New',
          priority: roleLabel === 'Company Owner' ? 'Urgent' : 'Normal',
          source: 'Client Portal (Resend Email OTP Verified)',
        });
      } catch (dbErr) {
        console.warn('Database save warning (saved locally):', dbErr);
      }
    } catch (err) {
      console.warn('Onboarding storage warning:', err);
    }

    setTimeout(() => {
      setIsExiting(true);
      setTimeout(() => {
        setIsOpen(false);
        setIsExiting(false);
        setIsSubmitting(false);
        setToast(null);
        resetOtpFlow();
        window.scrollTo({ top: 0, behavior: 'instant' });
      }, 450);
    }, 450);
  };

  const handleSkipPortal = () => {
    try {
      sessionStorage.setItem('portfolio_intro_dismissed_v1', 'true');
    } catch { }
    setIsExiting(true);
    setTimeout(() => {
      setIsOpen(false);
      setIsExiting(false);
      setIsSubmitting(false);
      setToast(null);
      resetOtpFlow();
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 350);
  };

  const formatShortEmail = (rawEmail = '') => {
    const clean = String(rawEmail).trim().toLowerCase();
    const parts = clean.split('@');
    if (parts.length !== 2 || !parts[0]) return clean;
    const prefix = parts[0].slice(0, Math.min(2, parts[0].length));
    return `${prefix}***@${parts[1]}`;
  };

  const focusContactInput = () => {
    const isDesktopActive = typeof window !== 'undefined' && window.innerWidth >= 900 && !forcePreview;
    const inputId = isDesktopActive ? 'desktop-onboarding-contact-input' : 'onboarding-contact-input';
    const inputEl = document.getElementById(inputId);
    if (inputEl) inputEl.focus();
  };

  const handleRequestOtp = async (_unused = null, isDesktopOrigin = null) => {
    setToast(null);
    setOtpError('');

    if (isSendingOtp || isSubmitting) return;

    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail) {
      setToast({
        type: 'warning',
        text: 'Please enter your Gmail / Email address to receive an OTP.',
      });
      focusContactInput();
      return;
    }

    const audit = auditEmailAddress(trimmedEmail);
    if (!audit.isValid) {
      setToast({
        type: 'warning',
        text: audit.error || 'Please enter a valid email address (e.g., name@gmail.com).',
      });
      focusContactInput();
      return;
    }

    if (audit.isDisposable) {
      setToast({
        type: 'warning',
        text: 'Temporary burner emails are blocked. Please enter an active personal or work email.',
      });
      focusContactInput();
      return;
    }

    setIsSendingOtp(true);
    const res = await sendChannelOtp({
      channel: 'email',
      email: audit.cleanEmail,
    });
    setIsSendingOtp(false);

    if (!res.success) {
      if (res.secondsRemaining) setResendCooldown(res.secondsRemaining);
      setToast({
        type: 'warning',
        text: res.error || 'Could not dispatch verification OTP to email.',
      });
      return;
    }

    setOtpDeliveryMeta(res);
    setOtpStage('verify');
    setOtpDigits(['', '', '', '', '', '']);
    setOtpError('');
    setOtpAttemptsLeft(5);
    setOtpVerifiedState(false);
    setResendCooldown(res.cooldownSeconds || 60);
    setOtpExpiresAt(res.expiresAt || Date.now() + 5 * 60 * 1000);
    setToast(null);

    setTimeout(() => focusOtpBox(0, isDesktopOrigin), 120);
  };

  const triggerOtpShake = (msg) => {
    setOtpShake(true);
    setOtpError(msg);
    setToast(null);
    setTimeout(() => setOtpShake(false), 520);
  };

  const handleVerifyOtpCode = async (overrideCode = null, isDesktopOrigin = null) => {
    if (isVerifyingOtp || isSubmitting || otpVerifiedState) return;
    const code = (overrideCode ?? otpDigits.join('')).replace(/\D/g, '');

    if (code.length < 6) {
      triggerOtpShake('Please enter all 6 digits of your OTP verification code.');
      const firstEmpty = otpDigits.findIndex((d) => !d);
      focusOtpBox(firstEmpty >= 0 ? firstEmpty : 0, isDesktopOrigin);
      return;
    }

    const trimmedEmail = email.trim().toLowerCase();

    setIsVerifyingOtp(true);
    setOtpError('');

    const res = await verifyChannelOtp({
      channel: 'email',
      email: trimmedEmail,
      otp: code,
    });
    setIsVerifyingOtp(false);

    if (!res.success) {
      if (typeof res.attemptsRemaining === 'number') {
        setOtpAttemptsLeft(res.attemptsRemaining);
      }
      triggerOtpShake(res.error || 'Wrong OTP entered. Please check your inbox and enter the correct 6-digit code.');
      setOtpDigits(['', '', '', '', '', '']);
      setTimeout(() => focusOtpBox(0, isDesktopOrigin), 60);
      return;
    }

    // Correct Email OTP Verified -> Unlock Client Login & CRM Entry (never show intro again)
    try {
      localStorage.setItem('portfolio_mobile_intro_otp_verified_v2', 'true');
    } catch {
      // ignore storage errors
    }
    setOtpVerifiedState(true);
    setOtpError('');
    setToast(null);

    handleCompleteAndEnter(selectedRole, res.destination || trimmedEmail, {
      verified: true,
      channel: 'email',
      verifiedAt: res.verifiedAt,
      verificationToken: res.verificationToken,
    });
  };

  const handleOtpDigitChange = (index, rawVal, isDesktopOrigin) => {
    const cleanChars = rawVal.replace(/\D/g, '');
    setOtpError('');

    // Handle mobile SMS autofill or multi-digit paste cleanly inside onChange
    if (cleanChars.length > 1) {
      const sliced = cleanChars.slice(0, 6).split('');
      const filled = ['', '', '', '', '', ''];
      sliced.forEach((ch, idx) => {
        filled[idx] = ch;
      });
      setOtpDigits(filled);
      const focusIdx = Math.min(sliced.length - 1, 5);
      focusOtpBox(focusIdx, isDesktopOrigin);
      if (sliced.length === 6) {
        handleVerifyOtpCode(filled.join(''), isDesktopOrigin);
      }
      return;
    }

    const digit = cleanChars.slice(-1);
    const updated = [...otpDigits];
    updated[index] = digit;
    setOtpDigits(updated);

    if (digit && index < 5) {
      focusOtpBox(index + 1, isDesktopOrigin);
    }

    const combined = updated.join('');
    if (combined.length === 6 && !updated.includes('')) {
      handleVerifyOtpCode(combined, isDesktopOrigin);
    }
  };

  const handleOtpKeyDown = (index, e, isDesktopOrigin) => {
    if (e.key === 'Backspace') {
      if (otpDigits[index]) {
        const updated = [...otpDigits];
        updated[index] = '';
        setOtpDigits(updated);
        setOtpError('');
      } else if (index > 0) {
        const updated = [...otpDigits];
        updated[index - 1] = '';
        setOtpDigits(updated);
        focusOtpBox(index - 1, isDesktopOrigin);
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      focusOtpBox(index - 1, isDesktopOrigin);
    } else if (e.key === 'ArrowRight' && index < 5) {
      e.preventDefault();
      focusOtpBox(index + 1, isDesktopOrigin);
    }
  };

  const handleOtpPaste = (e, isDesktopOrigin) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    const filled = ['', '', '', '', '', ''];
    for (let i = 0; i < pasted.length; i += 1) {
      filled[i] = pasted[i];
    }
    setOtpDigits(filled);
    setOtpError('');
    focusOtpBox(Math.min(pasted.length, 5), isDesktopOrigin);
    if (pasted.length === 6) {
      handleVerifyOtpCode(pasted, isDesktopOrigin);
    }
  };

  const handleFormSubmit = (e, isDesktopOrigin = null) => {
    if (e && e.preventDefault) e.preventDefault();
    if (otpStage === 'verify') {
      handleVerifyOtpCode(null, isDesktopOrigin);
    } else {
      handleRequestOtp(null, isDesktopOrigin);
    }
  };

  const renderConnectStep = (isDesktop = false) => {
    const inputId = isDesktop ? 'desktop-onboarding-contact-input' : 'onboarding-contact-input';
    const activeOtpRefs = isDesktop ? desktopOtpRefs : mobileOtpRefs;
    const emailTypo = checkEmailTypo(email);
    const isGmailAddr = isGoogleDomain(email);

    const activeChannelTitle = isGmailAddr || !email.trim() ? 'Gmail OTP' : 'Email OTP';

    const formatTimer = (totalSec) => {
      const mins = Math.floor(totalSec / 60);
      const secs = totalSec % 60;
      return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    };

    const enteredOtpLength = otpDigits.join('').length;

    return (
      <div className={`portal-step-container step-2-view ${isDesktop ? 'desktop-right-step-container' : ''}`}>
        {/* Top Bar with Professional Navigation */}
        <div className="step-2-topbar">
          <button
            type="button"
            className="step-2-back-btn"
            onClick={() => {
              setToast(null);
              if (otpStage === 'verify') {
                resetOtpFlow();
              } else {
                setPhase('welcome');
              }
            }}
            aria-label="Back"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            <span>{otpStage === 'verify' ? 'Change' : 'Back'}</span>
          </button>

          <button
            type="button"
            className="step-2-skip-btn"
            onClick={handleSkipPortal}
            aria-label="Skip"
          >
            <span>Skip</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="13 17 18 12 13 7" />
              <polyline points="6 17 11 12 6 7" />
            </svg>
          </button>
        </div>

        {/* Clean Fluid Form with frosted blur (Email-Only OTP Login) */}
        <form
          className="connect-fluid-stage"
          onSubmit={(e) => handleFormSubmit(e, isDesktop)}
        >
          <div className="sheet-icon-cluster" aria-hidden="true">
            <div className="cluster-dot dot-left">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <div className={`cluster-dot dot-center ${otpStage === 'verify' ? 'channel-gmail' : ''}`}>
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </div>
            <div className="cluster-dot dot-right">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
          </div>

          <h2 className="sheet-title">
            {otpStage === 'verify' ? `Enter ${activeChannelTitle}` : `Connect as ${selectedRole}`}
          </h2>
          <p className="sheet-subtitle">
            {otpStage === 'verify'
              ? `6-digit code sent to ${otpDeliveryMeta?.maskedDestination || formatShortEmail(email)}`
              : 'Verify your Gmail or Email to continue.'}
          </p>

          {/* Compact Alert Banner (Input stage errors/warnings only — verify stage uses crisp inline card) */}
          {toast && otpStage === 'input' && (
            <div className={`portal-toast-popup toast-${toast.type}`} role="alert">
              <svg className="toast-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <span className="toast-text">{toast.text}</span>
            </div>
          )}

          {otpStage === 'input' ? (
            <>
              {/* Email-Only Authentication Header Pill */}
              <div className="sheet-channel-tabs single-email-mode" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected="true"
                  className="channel-tab-pill active"
                >
                  Gmail / Email OTP Only
                </button>
              </div>

              {/* Clean Email Input Pill */}
              <div className="sheet-input-section">
                <div className="sheet-single-input-pill">
                  <span className="pill-gmail-badge">
                    <svg width="18" height="18" viewBox="0 0 48 48" fill="none">
                      <path fill="#4285F4" d="M45 16.2l-5 2.75-5 4.75L24 30 13 23.7l-5-4.75-5-2.75C1.14 15.18 0 13.21 0 11.08V39c0 2.76 2.24 5 5 5h34c2.76 0 5-2.24 5-5V11.08c0 2.13-1.14 4.1-3 5.12z" />
                      <path fill="#34A853" d="M3 11.08V39c0 2.76 2.24 5 5 5h4V22.25L3 16.2C2.16 14.41 3 12.79 3 11.08z" />
                      <path fill="#FBBC05" d="M45 11.08c-.84 1.71 0 3.33 0 5.12l-9 6.05V44h4c2.76 0 5-2.24 5-5V11.08z" />
                      <path fill="#EA4335" d="M36 9.5L24 18.5 12 9.5l-9 6.7V11.08c0-2.13 1.14-4.1 3-5.12l15.18-8.35c1.75-.96 3.89-.96 5.64 0L42 5.96c1.86 1.02 3 2.99 3 5.12V16.2L36 9.5z" />
                    </svg>
                  </span>
                  <div className="pill-divider"></div>
                  <input
                    id={inputId}
                    type="email"
                    className="pill-text-input"
                    placeholder="name@gmail.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setToast(null);
                    }}
                    autoComplete="email"
                    autoFocus
                  />
                </div>

                {/* Smart Typo Suggestion Chip */}
                {emailTypo?.hasTypo && (
                  <button
                    type="button"
                    className="otp-typo-fix-pill"
                    onClick={() => {
                      setEmail(emailTypo.suggestedEmail);
                    }}
                  >
                    <span>Did you mean <strong>{emailTypo.suggestedEmail}</strong>? Tap to fix</span>
                  </button>
                )}

                <div className="sheet-domain-chips">
                  {['@gmail.com', '@outlook.com', '@company.com'].map((dom) => (
                    <button
                      key={dom}
                      type="button"
                      className="sheet-domain-chip"
                      onClick={() => {
                        const localPart = email.split('@')[0].trim();
                        setEmail((localPart || 'client') + dom);
                      }}
                    >
                      {dom}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bottom Actions Stack: Login Requires Email OTP */}
              <div className="sheet-bottom-actions">
                <button
                  type="button"
                  onClick={() => handleRequestOtp(null, isDesktop)}
                  className="portal-pill-btn btn-enter-submit"
                  disabled={isSendingOtp || isSubmitting}
                >
                  <span>
                    {isSendingOtp
                      ? 'Sending Email OTP...'
                      : isGmailAddr || !email.trim()
                        ? 'Send OTP to Gmail'
                        : 'Send Email OTP'}
                  </span>
                </button>
                <div className="otp-security-footnote">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <span>Email OTP verification required to log in</span>
                </div>
              </div>
            </>
          ) : (
            /* ── ULTRA-CLEAN EMAIL OTP VERIFICATION STAGE ── */
            <div className="otp-verify-stage">
              {/* Compact Target Email Bar */}
              <div className="otp-target-chip">
                <div className="otp-target-left">
                  <span className="otp-channel-mail-badge" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 48 48" fill="none">
                      <path fill="#4285F4" d="M45 16.2l-5 2.75-5 4.75L24 30 13 23.7l-5-4.75-5-2.75C1.14 15.18 0 13.21 0 11.08V39c0 2.76 2.24 5 5 5h34c2.76 0 5-2.24 5-5V11.08c0 2.13-1.14 4.1-3 5.12z" />
                      <path fill="#34A853" d="M3 11.08V39c0 2.76 2.24 5 5 5h4V22.25L3 16.2C2.16 14.41 3 12.79 3 11.08z" />
                      <path fill="#FBBC05" d="M45 11.08c-.84 1.71 0 3.33 0 5.12l-9 6.05V44h4c2.76 0 5-2.24 5-5V11.08z" />
                      <path fill="#EA4335" d="M36 9.5L24 18.5 12 9.5l-9 6.7V11.08c0-2.13 1.14-4.1 3-5.12l15.18-8.35c1.75-.96 3.89-.96 5.64 0L42 5.96c1.86 1.02 3 2.99 3 5.12V16.2L36 9.5z" />
                    </svg>
                  </span>
                  <span className="otp-target-value">
                    {otpDeliveryMeta?.maskedDestination || formatShortEmail(email)}
                  </span>
                </div>
                <button
                  type="button"
                  className="otp-edit-target-btn"
                  onClick={() => {
                    resetOtpFlow();
                  }}
                >
                  Change
                </button>
              </div>

              {/* 6-Digit Split Input Boxes */}
              <div
                className={`otp-boxes-row ${otpShake ? 'shake' : ''} ${otpVerifiedState ? 'verified' : ''}`}
                onPaste={(e) => handleOtpPaste(e, isDesktop)}
              >
                {otpDigits.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => {
                      activeOtpRefs.current[idx] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={6}
                    value={digit}
                    disabled={isVerifyingOtp || otpVerifiedState}
                    onChange={(e) => handleOtpDigitChange(idx, e.target.value, isDesktop)}
                    onKeyDown={(e) => handleOtpKeyDown(idx, e, isDesktop)}
                    className={`otp-digit-box ${digit ? 'filled' : ''} ${otpError ? 'has-error' : ''} ${otpVerifiedState ? 'is-success' : ''}`}
                    aria-label={`OTP digit ${idx + 1}`}
                    autoComplete={idx === 0 ? 'one-time-code' : 'off'}
                  />
                ))}
              </div>

              {/* Single Crisp Status / Warning Strip (Never duplicated) */}
              {otpError ? (
                <div className="otp-warning-card" role="alert">
                  <svg className="otp-warning-svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  <span className="otp-warning-text">{otpError}</span>
                </div>
              ) : otpVerifiedState ? (
                <div className="otp-delivery-status-bar is-verified" role="status">
                  <span className="status-live-dot" aria-hidden="true"></span>
                  <span>Verified! Entering portal...</span>
                </div>
              ) : (
                <div className="otp-delivery-status-bar" role="status">
                  <span className="status-live-dot" aria-hidden="true"></span>
                  <span>OTP sent • Check Gmail inbox</span>
                </div>
              )}

              {/* Compact Timer & Resend Row */}
              <div className="otp-meta-bar">
                <span className={`otp-expiry-pill ${expirySecondsLeft === 0 ? 'expired' : expirySecondsLeft <= 30 ? 'low' : ''}`}>
                  {expirySecondsLeft > 0 ? `Expires ${formatTimer(expirySecondsLeft)}` : 'Expired'}
                </span>

                <div className="otp-meta-right">
                  {otpError && otpAttemptsLeft > 0 && otpAttemptsLeft < 5 && (
                    <span className="otp-attempts-tag">{otpAttemptsLeft}/5 left</span>
                  )}
                  <button
                    type="button"
                    className="otp-resend-link"
                    disabled={resendCooldown > 0 || isSendingOtp}
                    onClick={() => handleRequestOtp(null, isDesktop)}
                  >
                    {isSendingOtp
                      ? 'Sending...'
                      : resendCooldown > 0
                        ? `Resend in ${resendCooldown}s`
                        : 'Resend OTP'}
                  </button>
                </div>
              </div>

              {/* Verify & Enter Website Action */}
              <div className="sheet-bottom-actions otp-verify-actions">
                <button
                  type="button"
                  onClick={() => handleVerifyOtpCode(null, isDesktop)}
                  className="portal-pill-btn btn-enter-submit"
                  disabled={isVerifyingOtp || isSubmitting || otpVerifiedState || enteredOtpLength < 6}
                >
                  <span>
                    {otpVerifiedState
                      ? 'Verified • Opening...'
                      : isVerifyingOtp
                        ? 'Verifying...'
                        : 'Verify & Enter'}
                  </span>
                </button>
                <div className="otp-security-footnote">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <span>Encrypted • 5-min OTP</span>
                </div>
              </div>
            </div>
          )}
        </form>
      </div>
    );
  };

  if (!isOpen) return null;

  return (
    <div
      className={`mobile-onboarding-portal ${isExiting ? 'portal-exiting' : ''} ${forcePreview ? 'force-preview-mode' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Santhosh S"
    >
      {/* ─────────────────────────────────────────────────────────────
          1. LAPTOP & DESKTOP SCREEN ONLY: 2-COLUMN SPLIT (EXACT FACEBOOK DESKTOP LAYOUT)
             (Matches media_1796018930508_a6e3b2a7.jpg: Left branding/media, Right auth)
         ───────────────────────────────────────────────────────────── */}
      <div className="desktop-laptop-view" aria-label="Desktop Onboarding Experience">
        {/* Left Column: Brand Logo + Visual Media Collage */}
        <div className="desktop-split-left">
          {/* Top Website Brand Logo & Direct Gmail Handle */}
          <header className="desktop-brand-header">
            <div className="desktop-website-logo" title="Santhosh S">
              <img
                src="/logo2.png"
                alt="Santhosh S Logo"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/logo.png';
                }}
              />
            </div>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=buildwithsanthosh.s.dev@gmail.com&su=Project%20%26%20Architecture%20Inquiry"
              target="_blank"
              rel="noopener noreferrer"
              className="desktop-brand-email-link"
              title="Open Gmail to contact buildwithsanthosh.s.dev@gmail.com"
              aria-label="Open Gmail to email buildwithsanthosh"
            >
              buildwithsanthosh
            </a>
          </header>

          {/* Center Visual Showcase Image (intro1.png) */}
          <div className="desktop-visual-cards-container" aria-hidden="true">
            <img
              src="/intro1.png"
              alt="Explore Showcase"
              className="desktop-intro-showcase-img"
              loading="eager"
            />
          </div>
        </div>

        {/* Right Column: Pure White Background + 2-Button Format */}
        <div className="desktop-split-right">
          {/* Step 1 (Laptop & Desktop Screen Only): Precision-Aligned Executive 2-Button Format */}
          {phase === 'welcome' && (
            <div className="portal-step-container step-1-view desktop-right-step-container">
              <footer className="portal-action-bottom desktop-cta-dock">
                <button
                  type="button"
                  className="portal-pill-btn btn-client-primary desktop-role-btn"
                  onClick={() => handleSelectRole('Client')}
                >
                  <span className="desktop-btn-icon-badge badge-client" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </span>
                  <span className="desktop-btn-copy">
                    <span className="desktop-btn-title">I am a Client</span>
                    <span className="desktop-btn-sub">Explore custom web, AI &amp; app solutions</span>
                  </span>
                  <span className="desktop-btn-arrow" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </button>

                <button
                  type="button"
                  className="portal-pill-btn btn-company-secondary desktop-role-btn"
                  onClick={() => handleSelectRole('Company Owner')}
                >
                  <span className="desktop-btn-icon-badge badge-owner" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                    </svg>
                  </span>
                  <span className="desktop-btn-copy">
                    <span className="desktop-btn-title">Company Owner</span>
                    <span className="desktop-btn-sub">Enterprise architecture &amp; growth scaling</span>
                  </span>
                  <span className="desktop-btn-arrow" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </button>

                <p className="portal-legal-disclaimer">
                  Trusted by startups &amp; global enterprises •{' '}
                  <button
                    type="button"
                    className="legal-privacy-link"
                    onClick={handlePrivacyClick}
                  >
                    Privacy Policy
                  </button>
                </p>
              </footer>
            </div>
          )}

          {/* Step 2: Clean Frosted Blur Connect Step (Phone / Gmail) */}
          {phase === 'connect' && renderConnectStep(true)}
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          2. MOBILE SCREEN ONLY: CLEAR HD VIDEO & ULTRA HD LOGO SHOWCASE
         ───────────────────────────────────────────────────────────── */}
      <div className="mobile-phone-view" aria-label="Mobile Onboarding Experience">
        {/* Mobile Media Screen Only: Full-Screen Edge-to-Edge Studio Video (build.mp4) */}
        <div className={`mobile-portal-video-container ${phase === 'connect' ? 'video-frosted-mode' : ''}`} aria-hidden="true">
          <video
            ref={videoRef}
            src="/build.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onLoadedMetadata={(e) => enforceMobileVideoFormat(e.currentTarget)}
            onTimeUpdate={(e) => enforceMobileVideoFormat(e.currentTarget)}
            onSeeked={(e) => enforceMobileVideoFormat(e.currentTarget)}
            onCanPlay={(e) => {
              const vid = e.currentTarget;
              vid.muted = true;
              if (vid.paused) vid.play().catch(() => { });
            }}
            className="mobile-intro-bg-video"
          />
          <div className="mobile-portal-video-overlay"></div>
        </div>

        {/* =================================================================
          STEP 1: BACKGROUND VIDEO WITH 2 BUTTONS ("I am a Client" & "Company Owner")
         ================================================================= */}
        {phase === 'welcome' && (
          <div className="portal-step-container step-1-view">
            {/* Top Clean Executive Badge: Innovate (2s) -> Build (2s) -> Elevate (2s) -> Hide */}
            {isTaglineVisible && (
              <header
                className={`portal-top-tagline-wrap ${isTaglineFading ? 'tagline-fade-out' : ''}`}
                aria-label="Innovate Build Elevate"
              >
                <div className="tagline-clean-pill">
                  <div className="tagline-word-stage">
                    <span key={activeTaglineIdx} className="tagline-clean-word">
                      {TAGLINE_ITEMS[activeTaglineIdx].word}
                    </span>
                  </div>
                </div>
              </header>
            )}

            {/* Spacer to push buttons to the bottom as in video screenshot */}
            <div className="portal-step-1-spacer" />

            {/* Bottom Action Stack: Strictly 2 Buttons ("I am a Client" & "Company Owner") */}
            <footer className="portal-action-bottom">
              <button
                type="button"
                className="portal-pill-btn btn-client-primary"
                onClick={() => handleSelectRole('Client')}
              >
                I am a Client
              </button>

              <button
                type="button"
                className="portal-pill-btn btn-company-secondary"
                onClick={() => handleSelectRole('Company Owner')}
              >
                Company Owner
              </button>

              <p className="portal-legal-disclaimer">
                Trusted by startups &amp; global enterprises •{' '}
                <button
                  type="button"
                  className="legal-privacy-link"
                  onClick={handlePrivacyClick}
                >
                  Privacy Policy
                </button>
              </p>
            </footer>
          </div>
        )}

        {/* =================================================================
          STEP 2: CLEAN FROSTED BLUR CONNECT STEP (PHONE / GMAIL)
         ================================================================= */}
        {phase === 'connect' && renderConnectStep(false)}
      </div>
    </div>
  );
}
