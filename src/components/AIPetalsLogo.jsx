import React, { useId } from 'react';

export default function AIPetalsLogo({ size = 26, className = '', style = {} }) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ display: 'block', flexShrink: 0, filter: 'drop-shadow(0 2px 6px rgba(124, 58, 237, 0.15))', ...style }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-g1`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF3896" />
          <stop offset="100%" stopColor="#EA1E78" />
        </linearGradient>
        <linearGradient id={`${uid}-g2`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C558FC" />
          <stop offset="100%" stopColor="#A83BF2" />
        </linearGradient>
        <linearGradient id={`${uid}-g3`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#874DF8" />
          <stop offset="100%" stopColor="#6C2EEB" />
        </linearGradient>
        <linearGradient id={`${uid}-g4`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#555EF8" />
          <stop offset="100%" stopColor="#3C46EE" />
        </linearGradient>
        <linearGradient id={`${uid}-g5`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2572F8" />
          <stop offset="100%" stopColor="#1256E8" />
        </linearGradient>
        <linearGradient id={`${uid}-g6`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#389DF9" />
          <stop offset="100%" stopColor="#1E80EE" />
        </linearGradient>
        <linearGradient id={`${uid}-g7`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C66DF8" />
          <stop offset="100%" stopColor="#A746F0" />
        </linearGradient>
        <linearGradient id={`${uid}-g8`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F83E9E" />
          <stop offset="100%" stopColor="#E61E7F" />
        </linearGradient>
      </defs>
      {/* 8 Radial Oval Petals matching the requested AI aperture flower logo format */}
      <ellipse cx="20" cy="8.6" rx="3.8" ry="6.2" transform="rotate(0 20 20)" fill={`url(#${uid}-g1)`} />
      <ellipse cx="20" cy="8.6" rx="3.8" ry="6.2" transform="rotate(45 20 20)" fill={`url(#${uid}-g2)`} />
      <ellipse cx="20" cy="8.6" rx="3.8" ry="6.2" transform="rotate(90 20 20)" fill={`url(#${uid}-g3)`} />
      <ellipse cx="20" cy="8.6" rx="3.8" ry="6.2" transform="rotate(135 20 20)" fill={`url(#${uid}-g4)`} />
      <ellipse cx="20" cy="8.6" rx="3.8" ry="6.2" transform="rotate(180 20 20)" fill={`url(#${uid}-g5)`} />
      <ellipse cx="20" cy="8.6" rx="3.8" ry="6.2" transform="rotate(225 20 20)" fill={`url(#${uid}-g6)`} />
      <ellipse cx="20" cy="8.6" rx="3.8" ry="6.2" transform="rotate(270 20 20)" fill={`url(#${uid}-g7)`} />
      <ellipse cx="20" cy="8.6" rx="3.8" ry="6.2" transform="rotate(315 20 20)" fill={`url(#${uid}-g8)`} />
    </svg>
  );
}
