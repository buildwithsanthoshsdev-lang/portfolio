import React from 'react';
import './EssentialsToGoOnlineSection.css';
import hostingImg from '../assets/essentials-hosting.jpg';
import domainsImg from '../assets/essentials-domains.jpg';

export default function EssentialsToGoOnlineSection() {
  const essentials = [
    {
      id: 'hosting',
      title: 'Hosting',
      description: 'Fast, secure hosting for your site.',
      videoSrc: '/hosting.mp4',
      image: hostingImg,
      alt: 'Reliable cloud web hosting infrastructure',
      link: 'mailto:buildwithsanthosh.s.dev@gmail.com?subject=Inquiry:%20High-Performance%20Web%20Hosting'
    },
    {
      id: 'domains',
      title: 'Domains',
      description: 'Find and register the right domain for your brand.',
      videoSrc: '/domain.mp4',
      maxTime: 4.5,
      image: domainsImg,
      alt: 'Custom top-level domain registration & DNS setup',
      link: 'mailto:buildwithsanthosh.s.dev@gmail.com?subject=Inquiry:%20Custom%20Domain%20Setup'
    },
    {
      id: 'business-email',
      title: 'Business email',
      description: 'Build trust with custom branded email.',
      image: '/gmail.png',
      alt: 'Professional branded business email suite',
      link: 'mailto:buildwithsanthosh.s.dev@gmail.com?subject=Inquiry:%20Business%20Email%20Integration'
    },
    {
      id: 'migration',
      title: 'Free website migration',
      description: 'Move your site seamlessly in minutes.',
      image: '/web.jpg',
      alt: 'Zero downtime website and database migration',
      link: 'mailto:buildwithsanthosh.s.dev@gmail.com?subject=Inquiry:%20Free%20Website%20Migration'
    }
  ];

  return (
    <section className="essentials-section-wrapper" aria-label="Set up the essentials to go online">
      <div className="essentials-container">
        {/* Centered Main Section Title */}
        <h2 className="essentials-section-title">
          Set up the essentials to go online
        </h2>

        {/* 4-Card Grid Layout */}
        <div className="essentials-grid">
          {essentials.map((item) => (
            <a
              key={item.id}
              href={item.link}
              className="essentials-card"
              aria-label={`Learn more about ${item.title}`}
            >
              {/* Rounded Media Visual Card */}
              <div className="essentials-image-frame">
                {item.videoSrc ? (
                  <video
                    src={item.videoSrc}
                    className="essentials-card-video"
                    autoPlay
                    muted
                    loop={!item.maxTime && !item.trimEndSeconds}
                    playsInline
                    poster={item.image}
                    onTimeUpdate={(e) => {
                      const current = e.currentTarget.currentTime;
                      const duration = e.currentTarget.duration;
                      if (item.maxTime && current >= item.maxTime) {
                        e.currentTarget.currentTime = 0;
                        e.currentTarget.play().catch(() => { });
                      } else if (item.trimEndSeconds && duration && current >= duration - item.trimEndSeconds) {
                        e.currentTarget.currentTime = 0;
                        e.currentTarget.play().catch(() => { });
                      }
                    }}
                  />
                ) : (
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="essentials-card-img"
                    loading="lazy"
                  />
                )}

                {/* Floating Top-Right Arrow Hover Badge */}
                <div className="essentials-arrow-badge">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </div>

                <div className="essentials-hover-overlay" />
              </div>

              {/* Bottom Label & Subtitle */}
              <div className="essentials-label-row">
                <h3 className="essentials-card-label">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="essentials-card-subtext">
                    {item.description}
                  </p>
                )}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
