import React, { useState } from 'react';
import './BuildWithDragDropSection.css';

const TEMPLATES_DATA = {
  portfolio: [
    {
      id: 'maislinger',
      title: 'MAISLINGER PHOTOGRAPHY',
      category: 'Editorial & Adventure',
      kicker: 'TRAVELING THE WORLD TO...',
      img: 'https://images.unsplash.com/photo-1551524559-8af4e6624178?w=800&auto=format&fit=crop&q=80',
      theme: 'editorial'
    },
    {
      id: 'millen',
      title: 'Millen Studio',
      category: 'Fashion & Luxury',
      brand: 'Millen',
      images: [
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=600&auto=format&fit=crop&q=80'
      ],
      theme: 'multi-portrait'
    },
    {
      id: 'niko',
      title: 'Niko Moreno',
      category: 'Street & Urban',
      author: 'Niko Moreno',
      bio: "HI, MY NAME IS Niko Moreno. I'M A FREELANCE urban photographer BASED IN SYDNEY.",
      img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=700&auto=format&fit=crop&q=80',
      caption: 'STREETS OF NYC',
      subcaption: 'modern art',
      theme: 'street-magazine'
    },
    {
      id: 'lucca',
      title: 'Lucca Mayers',
      category: 'Digital Art & 3D',
      tag: 'LUCCA',
      role: 'Graphic Designer',
      img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=700&auto=format&fit=crop&q=80',
      theme: 'dark-creative'
    }
  ],
  business: [
    {
      id: 'nexus',
      title: 'Nexus Venture Capital',
      category: 'Finance & VC',
      kicker: 'BACKING TOMORROW’S FOUNDERS',
      img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop&q=80',
      theme: 'editorial'
    },
    {
      id: 'aurora',
      title: 'Aurora Architecture',
      category: 'Spatial Design',
      brand: 'Aurora',
      images: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&auto=format&fit=crop&q=80'
      ],
      theme: 'multi-portrait'
    },
    {
      id: 'zenith',
      title: 'Zenith Legal Law',
      category: 'Corporate Advisory',
      author: 'Zenith Group',
      bio: "GLOBAL COUNSEL FOR HIGH-GROWTH TECHNOLOGY ENTERPRISES & CROSS-BORDER VENTURES.",
      img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&auto=format&fit=crop&q=80',
      caption: 'LEGAL EXCELLENCE',
      subcaption: 'since 2018',
      theme: 'street-magazine'
    },
    {
      id: 'hyper',
      title: 'Hyper Performance',
      category: 'Growth Agency',
      tag: 'HYPER',
      role: 'Growth & Creative Lab',
      img: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=700&auto=format&fit=crop&q=80',
      theme: 'dark-creative'
    }
  ],
  store: [
    {
      id: 'kanso',
      title: 'Kanso Minimal Goods',
      category: 'Sustainable Apparel',
      kicker: 'HEAVYWEIGHT TOKYO ESSENTIALS',
      img: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&auto=format&fit=crop&q=80',
      theme: 'editorial'
    },
    {
      id: 'lumina',
      title: 'Lumina Ceramics',
      category: 'Artisanal Home',
      brand: 'Lumina',
      images: [
        'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1590736969955-71cc94801759?w=600&auto=format&fit=crop&q=80'
      ],
      theme: 'multi-portrait'
    },
    {
      id: 'sol',
      title: 'Sol Eyewear Tokyo',
      category: 'Luxury Titanium',
      author: 'Sol Atelier',
      bio: "HAND-CRAFTED JAPANESE TITANIUM EYEWEAR WITH POLARIZED OPTICAL-GRADE GLASS.",
      img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=700&auto=format&fit=crop&q=80',
      caption: 'HANDMADE IN SABAEN',
      subcaption: 'edition 2026',
      theme: 'street-magazine'
    },
    {
      id: 'pulse',
      title: 'Pulse Hi-Fi Audio',
      category: 'Planar Magnetic',
      tag: 'PULSE',
      role: 'Wireless Studio Monitor',
      img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&auto=format&fit=crop&q=80',
      theme: 'dark-creative'
    }
  ],
  blog: [
    {
      id: 'futurecraft',
      title: 'The Future Craft',
      category: 'Software & Design',
      kicker: 'ENGINEERING & ARCHITECTURE ESSAYS',
      img: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&auto=format&fit=crop&q=80',
      theme: 'editorial'
    },
    {
      id: 'nomad',
      title: 'Nomad Dispatches',
      category: 'Culinary Travel',
      brand: 'Nomad',
      images: [
        'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&auto=format&fit=crop&q=80'
      ],
      theme: 'multi-portrait'
    },
    {
      id: 'ferment',
      title: 'Ferment & Fire',
      category: 'Gastronomy Science',
      author: 'Chef Lab',
      bio: "EXPLORING TRADITIONAL ACID FERMENTATION, WILD YEASTS, AND OPEN WOODFIRE COOKING.",
      img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=700&auto=format&fit=crop&q=80',
      caption: 'CULINARY LAB',
      subcaption: 'field notes',
      theme: 'street-magazine'
    },
    {
      id: 'mono',
      title: 'Mono Spatial Review',
      category: 'Urban Criticism',
      tag: 'MONO',
      role: 'Quarterly Journal',
      img: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=700&auto=format&fit=crop&q=80',
      theme: 'dark-creative'
    }
  ],
  linkinbio: [
    {
      id: 'alex',
      title: 'Alex Rivera Hub',
      category: 'Creator Media',
      author: 'Alex Rivera',
      bio: "YOUTUBE, DEEP DIVES, CODE REPOSITORIES & PODCAST STREAMING.",
      img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=700&auto=format&fit=crop&q=80',
      caption: 'JOIN 500K+ CREATORS',
      subcaption: 'weekly newsletter',
      theme: 'street-magazine'
    },
    {
      id: 'maya',
      title: 'Maya Lin Official',
      category: 'Electronic Music',
      tag: 'MAYA',
      role: 'Music Producer & DJ',
      img: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=700&auto=format&fit=crop&q=80',
      theme: 'dark-creative'
    },
    {
      id: 'david',
      title: 'David Chen Coaching',
      category: 'Athletic Protocols',
      kicker: '1-ON-1 ELITE PROGRAMMING',
      img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&auto=format&fit=crop&q=80',
      theme: 'editorial'
    },
    {
      id: 'elena',
      title: 'Elena Vance Books',
      category: 'Sci-Fi Novelist',
      brand: 'Elena',
      images: [
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&auto=format&fit=crop&q=80'
      ],
      theme: 'multi-portrait'
    }
  ],
  other: [
    {
      id: 'apex',
      title: 'Apex AI Summit 2026',
      category: 'Tech Conference',
      tag: 'APEX',
      role: 'Global Keynotes & Expo',
      img: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=700&auto=format&fit=crop&q=80',
      theme: 'dark-creative'
    },
    {
      id: 'matrix',
      title: 'The Founders Matrix',
      category: 'Founder Podcast',
      author: 'Matrix Cast',
      bio: "IN-DEPTH CONVERSATIONS WITH HYPER-GROWTH UNICORN FOUNDERS & OPERATORS.",
      img: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=700&auto=format&fit=crop&q=80',
      caption: 'EPISODE 148 LIVE',
      subcaption: 'stream now',
      theme: 'street-magazine'
    },
    {
      id: 'metropolis',
      title: 'Metropolis Guild',
      category: 'Design Collective',
      kicker: 'GLOBAL CODE & UI COMMUNITY',
      img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80',
      theme: 'editorial'
    },
    {
      id: 'terra',
      title: 'Terra Reforest Org',
      category: 'Climate Impact',
      brand: 'Terra',
      images: [
        'https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&auto=format&fit=crop&q=80'
      ],
      theme: 'multi-portrait'
    }
  ]
};

export default function BuildWithDragDropSection() {
  const [activeTab, setActiveTab] = useState('portfolio');
  const templates = TEMPLATES_DATA[activeTab] || TEMPLATES_DATA.portfolio;

  return (
    <section className="bwd-section-wrapper" aria-label="Build your website with drag and drop & Templates">
      
      {/* Ambient Aurora Glow Rays */}
      <div className="bwd-aurora-top" aria-hidden="true" />
      <div className="bwd-aurora-bottom" aria-hidden="true" />

      <div className="bwd-main-container">

        {/* ══════════════════════════════════════════════════════════
            PART 1: BUILD YOUR WEBSITE WITH DRAG AND DROP
            ══════════════════════════════════════════════════════════ */}
        <div className="bwd-hero-stage-layout">
          
          {/* Top-Left Copy & CTA */}
          <div className="bwd-hero-copy-block">
            <div className="bwd-eyebrow-pill">
              <span className="bwd-eyebrow-dot" />
              <span>Webnovas Visual Studio</span>
            </div>

            <h2 className="bwd-main-headline">
              Build your website with<br />drag and drop
            </h2>

            <p className="bwd-main-subtext">
              Describe what you need to get a first version in seconds. Then customize every detail with the drag–and–drop editor to make it yours.
            </p>

            <a
              href="mailto:buildwithsanthosh.s.dev@gmail.com?subject=Inquiry:%20Drag%20%26%20Drop%20Website%20Builder"
              className="bwd-cta-plans-btn"
            >
              <span>View plans</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>

          {/* Interactive Visual Canvas Mockup */}
          <div className="bwd-canvas-stage-wrapper">
            
            {/* Main Website Canvas Browser */}
            <div className="bwd-browser-mockup">
              {/* Internal Mini Nav */}
              <div className="bwd-mockup-navbar">
                <div className="bwd-mockup-links">
                  <span>ABOUT</span>
                  <span>PRODUCTS</span>
                  <span>CONTACT</span>
                </div>
                <div className="bwd-mockup-nav-icons">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1e293b" strokeWidth="2.2">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                  </svg>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1e293b" strokeWidth="2.2">
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                  </svg>
                </div>
              </div>

              {/* Mockup Canvas Visual Body */}
              <div className="bwd-mockup-body">
                {/* Outdoor Sportswear Model Image */}
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&auto=format&fit=crop&q=80"
                  alt="Outdoor Sportswear Athlete"
                  className="bwd-mockup-hero-photo"
                />

                {/* AI Writer Micro Pill */}
                <div className="bwd-ai-writer-pill">
                  <span className="bwd-ai-sparkle">✦</span>
                  <span>AI Writer</span>
                </div>

                {/* Center-Left Editable Selection Box "Velocity" with 8 Handles */}
                <div className="bwd-selection-box">
                  <div className="bwd-corner-handle bwd-h-tl" />
                  <div className="bwd-corner-handle bwd-h-tm" />
                  <div className="bwd-corner-handle bwd-h-tr" />
                  <div className="bwd-corner-handle bwd-h-mr" />
                  <div className="bwd-corner-handle bwd-h-br" />
                  <div className="bwd-corner-handle bwd-h-bm" />
                  <div className="bwd-corner-handle bwd-h-bl" />
                  <div className="bwd-corner-handle bwd-h-ml" />
                  <span className="bwd-velocity-logo">
                    Velo<span className="bwd-velocity-serif">city</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Overlapping Top-Right Sneaker Card */}
            <div className="bwd-product-card-floating">
              <div className="bwd-sneaker-checkerboard">
                <img
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&auto=format&fit=crop&q=80"
                  alt="AirBound #2 Sneaker"
                  className="bwd-sneaker-img"
                />
              </div>
              <div className="bwd-sneaker-meta">
                <span className="bwd-sneaker-name">AirBound #2</span>
                <span className="bwd-sneaker-price">$159.00</span>
              </div>
              <button type="button" className="bwd-add-to-cart-btn">
                ADD TO CART
              </button>
            </div>

            {/* Overlapping Bottom-Left Prompt Input Pill */}
            <div className="bwd-prompt-pill-floating">
              <p className="bwd-prompt-text">
                Create a minimal, modern e-commerce website for a sportswear store.
              </p>
              <div className="bwd-prompt-actions">
                <div className="bwd-prompt-icons-left">
                  <button type="button" className="bwd-icon-btn" title="Add Image">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <polyline points="21 15 16 10 5 21" />
                    </svg>
                  </button>
                  <button type="button" className="bwd-icon-btn" title="Voice Input">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                      <line x1="12" y1="19" x2="12" y2="23" />
                      <line x1="8" y1="23" x2="16" y2="23" />
                    </svg>
                  </button>
                  <button type="button" className="bwd-icon-btn" title="AI Magic Refine">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
                    </svg>
                  </button>
                </div>
                <button type="button" className="bwd-prompt-submit" title="Generate Website">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Overlapping Bottom-Right "✨ Generate" Button with Mouse Pointer */}
            <div className="bwd-generate-button-wrapper">
              <button type="button" className="bwd-generate-pill-cta">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
                </svg>
                <span>Generate</span>
              </button>
              <div className="bwd-mouse-pointer" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#ffffff">
                  <path d="M3 3L10.07 20.97L13.58 13.58L20.97 10.07L3 3Z" stroke="#111827" strokeWidth="1.6" strokeLinejoin="round" />
                </svg>
              </div>
            </div>

          </div>

        </div>

        {/* ══════════════════════════════════════════════════════════
            PART 2: 3D TILTED "Or ⬇" DIVIDER BADGE
            ══════════════════════════════════════════════════════════ */}
        <div className="bwd-or-divider-container" aria-hidden="true">
          <div className="bwd-or-3d-pill">
            <span className="bwd-or-text-label">Or</span>
            <svg className="bwd-or-down-arrow" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="4" x2="12" y2="20" />
              <polyline points="19 13 12 20 5 13" />
            </svg>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════════
            PART 3: CHOOSE A WEBSITE TEMPLATE
            ══════════════════════════════════════════════════════════ */}
        <div className="bwd-templates-section">
          
          <div className="bwd-templates-headline-group">
            <h2 className="bwd-templates-title">
              Choose a website template
            </h2>
            <p className="bwd-templates-desc">
              Take your pick from 300+ designer-made website templates that look so professional it feels like a shortcut to success.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="bwd-tab-bar" role="tablist" aria-label="Template Categories">
            {[
              { key: 'portfolio', label: 'Portfolio' },
              { key: 'business', label: 'Business showcase' },
              { key: 'store', label: 'Online store' },
              { key: 'blog', label: 'Blog' },
              { key: 'linkinbio', label: 'Link in bio' },
              { key: 'other', label: 'Other' }
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.key}
                className={`bwd-tab-item ${activeTab === tab.key ? 'bwd-tab-item-active' : ''}`}
                onClick={() => setActiveTab(tab.key)}
              >
                <span>{tab.label}</span>
                {activeTab === tab.key && <div className="bwd-active-underline" />}
              </button>
            ))}
          </div>

          {/* 4-Template Showcase Grid matching screenshot */}
          <div className="bwd-templates-row-grid">
            {templates.map((tpl) => (
              <a
                key={tpl.id}
                href="mailto:buildwithsanthosh.s.dev@gmail.com?subject=Inquiry:%20Template%20Selection"
                className={`bwd-card-item bwd-tpl-${tpl.theme}`}
              >
                {/* Template Frame Content */}
                <div className="bwd-inner-frame">
                  
                  {tpl.theme === 'editorial' && (
                    <div className="bwd-maislinger-content">
                      <div className="bwd-tpl-nav-top">
                        <span>Home</span>
                        <span>Projects •</span>
                        <span>Timeline</span>
                        <span>Contact</span>
                      </div>
                      <span className="bwd-maislinger-sub">{tpl.kicker || 'TRAVELING THE WORLD TO...'}</span>
                      <h3 className="bwd-maislinger-h1">
                        {tpl.title}
                      </h3>
                      <div className="bwd-snow-photo-box">
                        <img
                          src={tpl.img}
                          alt={tpl.title}
                          className="bwd-snow-img"
                        />
                      </div>
                    </div>
                  )}

                  {tpl.theme === 'multi-portrait' && (
                    <div className="bwd-millen-content">
                      <div className="bwd-millen-header">
                        <span className="bwd-millen-title">{tpl.brand || tpl.title}</span>
                        <div className="bwd-millen-links">
                          <span>Always</span>
                          <span>Now</span>
                          <span>Products</span>
                          <span>About</span>
                        </div>
                      </div>
                      <div className="bwd-millen-portraits-row">
                        {tpl.images ? tpl.images.map((imgUrl, i) => (
                          <img key={i} src={imgUrl} alt={`Model ${i + 1}`} />
                        )) : (
                          <img src={tpl.img} alt={tpl.title} />
                        )}
                      </div>
                    </div>
                  )}

                  {tpl.theme === 'street-magazine' && (
                    <div className="bwd-niko-content">
                      <div className="bwd-niko-burger">☰</div>
                      <p className="bwd-niko-statement">
                        {tpl.bio}
                      </p>
                      <div className="bwd-niko-art-box">
                        <img
                          src={tpl.img}
                          alt={tpl.title}
                        />
                      </div>
                      <span className="bwd-niko-footer-tag">
                        {tpl.caption}<br />
                        <small>{tpl.subcaption}</small>
                      </span>
                    </div>
                  )}

                  {tpl.theme === 'dark-creative' && (
                    <div className="bwd-lucca-content">
                      <span className="bwd-lucca-brand-tag">{tpl.tag || 'CREATIVE'}</span>
                      <h3 className="bwd-lucca-title">
                        {tpl.title}
                      </h3>
                      <div className="bwd-lucca-artwork-box">
                        <img
                          src={tpl.img}
                          alt={tpl.title}
                        />
                      </div>
                    </div>
                  )}

                </div>

                {/* Sleek Template Preview Hover Overlay */}
                <div className="bwd-hover-preview-overlay">
                  <span className="bwd-preview-chip">Preview template →</span>
                </div>
              </a>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
