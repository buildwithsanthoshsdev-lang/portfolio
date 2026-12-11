import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import './ServiceDetail.css';
import sunglassesImg from '../assets/hostinger-pink-sunglasses.jpg';
import fashionModelImg from '../assets/hostinger-fashion-model.jpg';
import radiateModelImg from '../assets/hostinger-radiate-hero.jpg';
import websiteCmsImg from '../assets/website-cms-preview.jpg';
import UKPricingPlansSection from '../components/UKPricingPlansSection';

const HOSTINGER_SERVICES = {
  'custom-website-development': {
    id: 'custom-website-development',
    eyebrow: 'BUSINESS WEBSITE',
    title: 'Custom Website',
    highlightTitle: 'Development',
    fullTitle: 'Custom Website Development',
    description: 'Bespoke UI/UX design, sub-second latency, and production React/Next.js code engineered to establish your market authority and convert visitors into enterprise clients.',
    videoSrc: '/homehero2.mp4',
    videoAlt: 'Custom Website Development Video Demo',
    pillText: 'React 19 & Next.js 15 Full-Stack',
    builderData: {
      siteName: 'Webnovas Studio',
      navLinks: ['Solutions', 'Architecture', 'Contact'],
      headlineTop: 'Custom UI/UX',
      headlineBottom: 'development',
      byline: 'by Webnovas Studio',
      specTitle: 'Manual Custom Website Build',
      specText: 'Handcrafted responsive layout, custom typography, bespoke animations, and clean production code.',
      specBtn: 'Build Custom Website',
      images: [
        {
          src: websiteCmsImg,
          alt: 'Custom CMS & Dashboard Architecture',
          badge: 'React 19 • 100 Speed',
          tag: 'PRODUCTION'
        },
        {
          src: radiateModelImg,
          alt: 'Creative Digital Studio Portfolio',
          badge: 'Next.js 15 • Full-Stack',
          tag: 'BESPOKE'
        }
      ]
    },
    checklist: [
      { bold: 'Bespoke UI/UX design', normal: '& production React/Next.js code' },
      { bold: 'Sub-second page speeds', normal: '& enterprise SEO architecture' },
      { bold: 'Full-stack cloud scalability', normal: '& integrated AI automation' },
      { bold: 'Zero technical debt', normal: 'with 100% full IP source code transfer' }
    ],
    techCarousel: {
      items: [
        {
          name: 'Bespoke Design Systems',
          desc: 'Atomic UI components & typography',
          icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
              <line x1="8" y1="21" x2="16" y2="21"></line>
              <line x1="12" y1="17" x2="12" y2="21"></line>
            </svg>
          )
        },
        {
          name: 'Sub-Second Edge Speeds',
          desc: 'Lighthouse 100 & zero layout shift',
          icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
            </svg>
          )
        },
        {
          name: 'Enterprise Technical SEO',
          desc: 'Structured JSON-LD & XML sitemaps',
          icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          )
        },
        {
          name: 'Automated CI/CD & Cloud',
          desc: 'GitHub Actions & instant preview deploys',
          icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
            </svg>
          )
        },
        {
          name: 'Full-Stack React 19',
          desc: 'Next.js 15 & React 19 architecture',
          icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M9 16.5V7.5L16.5 16.5V7.5"></path>
            </svg>
          )
        },
        {
          name: 'Autonomous AI Workflows',
          desc: '24/7 lead capture & CRM sync',
          icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
            </svg>
          )
        }
      ]
    },
    features: [
      {
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
            <line x1="8" y1="21" x2="16" y2="21"></line>
            <line x1="12" y1="17" x2="12" y2="21"></line>
          </svg>
        ),
        title: 'Bespoke Design Systems',
        desc: 'Custom-tailored atomic UI components, fluid typography, and clean micro-interactions that elevate your brand beyond generic templates.'
      },
      {
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
          </svg>
        ),
        title: 'Sub-Second Edge Speeds',
        desc: 'Lighthouse 100 optimization, zero-CLS layout stability, and global edge caching for instantaneous page transitions.'
      },
      {
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        ),
        title: 'Enterprise Technical SEO',
        desc: 'Structured JSON-LD schema, automated XML sitemaps, OpenGraph cards, and semantic HTML5 to rank on Google and AI search engines.'
      },
      {
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
          </svg>
        ),
        title: 'Automated CI/CD & Cloud Hosting',
        desc: 'Zero-downtime deployment pipelines with GitHub Actions, automated preview builds, and enterprise SSL security.'
      }
    ],
    steps: [
      {
        num: '01',
        title: 'Discovery & Wireframing',
        desc: 'We map out your business goals, user journey funnels, and wireframe prototypes to establish the perfect architecture.'
      },
      {
        num: '02',
        title: 'Component Engineering',
        desc: 'Crafting high-fidelity UI design systems, custom animations, and responsive layouts tailored for mobile, tablet, and desktop.'
      },
      {
        num: '03',
        title: 'Launch & Global CDN',
        desc: 'Rigorous performance auditing, security penetration checks, domain configuration, and instant worldwide deployment.'
      }
    ],
    faqs: [
      {
        q: 'How long does a custom website development project take?',
        a: 'Typical custom projects launch within 1 to 3 weeks depending on scope, including interactive prototyping, production coding, and SEO setup.'
      },
      {
        q: 'Will I own the complete source code and assets?',
        a: 'Yes, 100%. Upon completion, full intellectual property rights, GitHub repositories, and design assets are transferred directly to you with zero lock-in.'
      },
      {
        q: 'Can you integrate custom AI chatbots and booking workflows?',
        a: 'Absolutely. We specialize in embedding 24/7 autonomous AI assistants, CRM lead sync, Calendly/Stripe booking funnels, and dynamic portals.'
      },
      {
        q: 'Do you provide post-launch maintenance and support?',
        a: 'Yes, every build includes a 30-day bug-free warranty, automated uptime monitoring, and SLA maintenance options for long-term peace of mind.'
      }
    ]
  },
  'ecommerce-stores': {
    id: 'ecommerce-stores',
    eyebrow: 'HEADLESS COMMERCE & STOREFRONT STUDIO',
    title: 'E-Commerce',
    highlightTitle: 'Online Stores',
    fullTitle: 'E-Commerce Online Stores',
    description: 'High-converting headless storefronts with frictionless one-click checkout, multi-currency localization, and autonomous inventory synchronization engineered to scale global sales.',
    videoSrc: '/homeher3.mp4',
    videoAlt: 'E-Commerce Store & Checkout Video Demo',
    pillText: 'Stripe & Next.js Headless Commerce',
    builderData: {
      siteName: 'Aura Luxe Store',
      navLinks: ['Shop', 'Collections', 'Cart (2)'],
      headlineTop: 'Modern luxury',
      headlineBottom: 'online store',
      byline: 'by Aura Luxe Paris',
      specTitle: 'Custom Storefront Build',
      specText: 'Headless Shopify & Stripe architecture, 1-click checkout funnels, and real-time inventory sync.',
      specBtn: 'Build Online Store',
      images: [
        {
          src: sunglassesImg,
          alt: 'Luxury Designer Sunglasses',
          badge: '$120.00 • In Stock',
          tag: 'BESTSELLER'
        },
        {
          src: fashionModelImg,
          alt: 'High-Fashion Summer Editorial',
          badge: 'Summer Drop 2026',
          tag: 'NEW ARRIVAL'
        }
      ]
    },
    checklist: [
      { bold: 'High-converting storefronts', normal: 'with instant sub-second page loads' },
      { bold: '1-click checkout funnels', normal: '& secure multi-currency Stripe payments' },
      { bold: 'Autonomous AI merchandising', normal: '& real-time stock sync' },
      { bold: '100% PCI-DSS compliant', normal: 'with automated SSL & fraud detection' }
    ],
    techCarousel: {
      sectionTitleTop: 'High-converting commerce.',
      sectionTitleBottom: 'Engineered to scale global sales.',
      items: [
        {
          name: 'Headless Storefront Speed',
          desc: 'Decoupled frontend architecture delivers instantaneous product browsing & zero layout shifts',
          icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
          )
        },
        {
          name: '1-Click Checkout Funnels',
          desc: 'Native Apple Pay, Google Pay, credit cards & 130+ localized international currency transactions',
          icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
              <line x1="1" y1="10" x2="23" y2="10"></line>
            </svg>
          )
        },
        {
          name: 'Autonomous AI Merchandising',
          desc: 'Personalized upsell engines, intelligent product recommendations & automated smart search suggestions',
          icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
            </svg>
          )
        },
        {
          name: 'Real-Time Inventory & Orders',
          desc: 'Multi-warehouse inventory routing, automated tax calculations, shipping receipts & live tracking',
          icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
              <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
              <line x1="12" y1="22.08" x2="12" y2="12"></line>
            </svg>
          )
        },
        {
          name: 'Shopify & Headless APIs',
          desc: 'Decoupled Storefront API architecture with custom high-converting funnels & Stripe checkout',
          icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18.8 6.5l-2.4-.6c-.2-.6-.6-1.5-1.2-2.1-.9-.9-2-1.3-3.1-1.3h-.3c-1.4.1-2.7.9-3.4 2.2L6 5.3C5.5 5.5 5.2 6 5.1 6.5L3.2 20.3c-.1.7.4 1.3 1.1 1.4.1 0 .2 0 .3 0h14.8c.7 0 1.3-.5 1.4-1.2L22 6.8c.1-.5-.1-1-.5-1.2l-2.7-.9v1.8zm-6.7-2.3c.7 0 1.4.3 1.9.8.4.5.7 1.1.9 1.7L9.7 5.4c.5-1 1.4-1.2 2.4-1.2z" />
            </svg>
          )
        },
        {
          name: 'Level-1 PCI-DSS Security',
          desc: '3D Secure 2.0 fraud defense, automated SSL, Level-1 PCI compliance & end-to-end tokenization',
          icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              <polyline points="9 12 11 14 15 10"></polyline>
            </svg>
          )
        }
      ]
    },
    features: [
      {
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
        ),
        title: 'Headless Storefront Speed',
        desc: 'Decoupled frontend architecture delivers instantaneous product browsing, lightning-fast search filters, and zero layout shifts.'
      },
      {
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
            <line x1="1" y1="10" x2="23" y2="10"></line>
          </svg>
        ),
        title: 'Frictionless Checkout',
        desc: 'Native Apple Pay, Google Pay, credit cards, and localized international currencies to slash cart abandonment and boost conversions.'
      },
      {
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
          </svg>
        ),
        title: 'Autonomous AI Merchandising',
        desc: 'Personalized upsell engines, intelligent product recommendations, and automated smart search suggestions tailored to shoppers.'
      },
      {
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
            <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
            <line x1="12" y1="22.08" x2="12" y2="12"></line>
          </svg>
        ),
        title: 'Real-Time Inventory & Orders',
        desc: 'Multi-warehouse inventory routing, automated tax calculations, automated shipping receipts, and live order tracking.'
      }
    ],
    steps: [
      {
        num: '01',
        title: 'Catalog & Payment Strategy',
        desc: 'Structuring your SKUs, collections, currency localization, and selecting optimal payment gateway providers.'
      },
      {
        num: '02',
        title: 'Storefront UI & Cart Funnel',
        desc: 'Engineering high-converting product pages, slide-out mini carts, and friction-free mobile checkout flows.'
      },
      {
        num: '03',
        title: 'Security Testing & Launch',
        desc: 'Live webhook testing, PCI-DSS compliance validation, automated receipt systems, and production go-live.'
      }
    ],
    faqs: [
      {
        q: 'Which e-commerce backend do you integrate with?',
        a: 'We build headless storefronts using Next.js Commerce with Shopify Storefront API, Stripe, Medusa, or custom PostgreSQL/Node.js backends.'
      },
      {
        q: 'How are online payments and checkout security handled?',
        a: 'We integrate Stripe Elements, Apple Pay, and Google Pay with Level-1 PCI-DSS compliance, 3D Secure 2.0 fraud prevention, and end-to-end SSL.'
      },
      {
        q: 'Can I manage products, inventory, and orders easily?',
        a: 'Yes, you receive an intuitive admin dashboard with real-time stock updates, order notifications, customer profiles, and analytics.'
      },
      {
        q: 'Can the store support international multi-currency pricing?',
        a: 'Yes, our stores automatically detect the visitor’s location and display local pricing in 130+ currencies with automated exchange rate conversion.'
      }
    ]
  }
};

export default function ServiceDetail({ serviceKey }) {
  const { id } = useParams();
  const currentKey = serviceKey || id || 'custom-website-development';
  const service = HOSTINGER_SERVICES[currentKey] || HOSTINGER_SERVICES['custom-website-development'];

  const [mediaMode, setMediaMode] = useState('showcase'); // 'showcase' | 'video'
  const carouselRef = useRef(null);

  const handleScrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -280, behavior: 'smooth' });
    }
  };

  const handleScrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 280, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `${service.title} • Hostinger Business Website Style | Webnovas Studio`;
  }, [currentKey, service.title]);

  return (
    <div className="h-service-page-wrapper">
      {/* ── BREADCRUMB HEADER (Hostinger Clean Style) ── */}
      <div className="h-service-breadcrumb-bar">
        <div className="h-service-container">
          <div className="h-service-breadcrumbs">
            <Link to="/ai-builder" className="h-breadcrumb-link">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
              <span>Our Process</span>
            </Link>
            <span className="h-breadcrumb-sep">/</span>
            <span className="h-breadcrumb-current">{service.title}</span>
          </div>
        </div>
      </div>

      {/* ── HERO SECTION (Exact 1:1 Hostinger Business Website Header) ── */}
      <section className="h-business-hero">
        <div className="h-service-container">
          <div className="h-business-hero-layout">

            {/* LEFT COLUMN: Clean Typography & Features */}
            <div className="h-business-hero-left">
              <div className="h-business-eyebrow">
                <span>{service.eyebrow}</span>
              </div>

              <h1 className="h-business-hero-title">
                {service.title} <span className="h-business-purple-text">{service.highlightTitle}</span>
              </h1>

              <div className="h-business-checklist">
                {service.checklist.map((item, idx) => (
                  <div key={idx} className="h-business-check-item">
                    <span className="h-business-arrow-badge">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    </span>
                    <span className="h-business-check-text">
                      <strong>{item.bold}</strong> {item.normal}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA Action Wrap */}
              <div className="h-business-cta-wrap">
                <a
                  href={`mailto:buildwithsanthosh.s.dev@gmail.com?subject=Project%20Inquiry:%20${encodeURIComponent(service.title)}`}
                  className="h-business-primary-btn"
                >
                  <span>Start Building</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </a>

                <Link to="/offer" className="h-business-secondary-btn">
                  <span>View Pricing &amp; Plans</span>
                </Link>
              </div>

              {/* Guarantee & Trust Badges */}
              <div className="h-business-trust-row">
                <div className="h-business-guarantee-pill">
                  <span className="h-guarantee-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00b377" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path d="M9 12l2 2 4-4" />
                    </svg>
                  </span>
                  <span><strong>100% Code Quality</strong> &amp; Delivery Guarantee</span>
                </div>

                <div className="h-business-security-pill">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                  <span>Enterprise SSL Security</span>
                </div>
              </div>

              {/* Rating Proof Link */}
              <Link to="/trust" className="h-business-rating-link">
                <div className="h-business-stars">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <span key={s} className="h-business-star">★</span>
                  ))}
                  <span className="h-business-rating-score">5.0 / 5.0</span>
                </div>
                <div className="h-business-rating-label">
                  Rated <strong>Exceptional</strong> by Global Clients (100+ Projects) &rarr;
                </div>
              </Link>
            </div>

            {/* RIGHT COLUMN: Official Hostinger Website Builder Live Interface Mockup */}
            <div className="h-business-hero-right">
              <div className="h-builder-stage-wrapper">
                {/* Electric Lime Top Accent */}
                <div className="h-lime-top-accent"></div>
                {/* Electric Lime Bottom Accent */}
                <div className="h-lime-bottom-accent"></div>

                {/* Main Website Builder Card Window */}
                <div className="h-builder-window">
                  {/* Builder Header Bar */}
                  <div className="h-builder-header-bar">
                    <div className="h-builder-left-controls">
                      <div className="h-builder-project-dropdown">
                        <span>Website builder</span>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                      </div>
                    </div>

                    <div className="h-builder-right-controls">
                      <div className="h-builder-device-toggle">
                        <button type="button" className="h-device-btn active" title="Desktop view">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2">
                            <rect x="2" y="3" width="20" height="14" rx="2"></rect>
                            <line x1="8" y1="21" x2="16" y2="21"></line>
                            <line x1="12" y1="17" x2="12" y2="21"></line>
                          </svg>
                        </button>
                        <button type="button" className="h-device-btn" title="Mobile view">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2.2">
                            <rect x="5" y="2" width="14" height="20" rx="2"></rect>
                            <line x1="12" y1="18" x2="12.01" y2="18"></line>
                          </svg>
                        </button>
                      </div>

                      <div className="h-builder-history-actions">
                        <button type="button" className="h-hist-btn" title="Undo">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2.2">
                            <path d="M3 7v6h6"></path>
                            <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"></path>
                          </svg>
                        </button>
                        <button type="button" className="h-hist-btn" title="Redo">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2.2">
                            <path d="M21 7v6h-6"></path>
                            <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7"></path>
                          </svg>
                        </button>
                      </div>

                      <div className="h-builder-nav-sep"></div>

                      {/* Dynamic Media Mode Toggle: HD Showcase vs Live Video */}
                      <div className="h-builder-mode-switcher">
                        <button
                          type="button"
                          className={`h-mode-btn ${mediaMode === 'showcase' ? 'active' : ''}`}
                          onClick={() => setMediaMode('showcase')}
                          title="View HD relative images showcase"
                        >
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                            <rect x="3" y="3" width="18" height="18" rx="2"></rect>
                            <circle cx="8.5" cy="8.5" r="1.5"></circle>
                            <polyline points="21 15 16 10 5 21"></polyline>
                          </svg>
                          <span>HD Showcase</span>
                        </button>
                        <button
                          type="button"
                          className={`h-mode-btn ${mediaMode === 'video' ? 'active' : ''}`}
                          onClick={() => setMediaMode('video')}
                          title="Watch live demo video"
                        >
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                            <polygon points="5 3 19 12 5 21 5 3"></polygon>
                          </svg>
                          <span>Live Video</span>
                        </button>
                      </div>

                      <div className="h-builder-nav-sep"></div>

                      <button type="button" className="h-builder-text-action">Save</button>
                      <button type="button" className="h-builder-text-action">Preview</button>
                    </div>
                  </div>

                  {/* Builder Editor Workspace (Sidebar + Canvas) */}
                  <div className="h-builder-workspace">
                    {/* Left Vertical Tools Sidebar */}
                    <div className="h-builder-left-sidebar">
                      <div className="h-sidebar-tools-top">
                        <button type="button" className="h-tool-icon-btn" title="Add elements">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="12" y1="8" x2="12" y2="16"></line>
                            <line x1="8" y1="12" x2="16" y2="12"></line>
                          </svg>
                        </button>

                        <button type="button" className="h-tool-icon-btn" title="Layers">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                            <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                            <polyline points="2 17 12 22 22 17"></polyline>
                            <polyline points="2 12 12 17 22 12"></polyline>
                          </svg>
                        </button>

                        <button type="button" className="h-tool-icon-btn" title="Styles & Palette">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
                          </svg>
                        </button>

                        <button type="button" className="h-tool-icon-btn active" title="Custom Code & Components">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="16 18 22 12 16 6"></polyline>
                            <polyline points="8 6 2 12 8 18"></polyline>
                          </svg>
                        </button>

                        <button type="button" className="h-tool-icon-btn" title="More">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <circle cx="5" cy="12" r="1"></circle>
                            <circle cx="12" cy="12" r="1"></circle>
                            <circle cx="19" cy="12" r="1"></circle>
                          </svg>
                        </button>
                      </div>

                      <div className="h-sidebar-tools-bottom">
                        <button type="button" className="h-tool-icon-btn" title="Feedback & Help">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
                            <line x1="9" y1="9" x2="9.01" y2="9"></line>
                            <line x1="15" y1="9" x2="15.01" y2="9"></line>
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* Editor Canvas Area */}
                    <div className="h-builder-canvas">
                      {/* Website Navbar inside Canvas - 100% Service Relative */}
                      <div className="h-canvas-site-nav">
                        <span className="h-canvas-brand-name">{service.builderData.siteName}</span>
                        <div className="h-canvas-nav-links">
                          {service.builderData.navLinks.map((link, lIdx) => (
                            <span key={lIdx}>{link}</span>
                          ))}
                        </div>
                      </div>

                      {/* Active Element Selection Box with Floating Toolbar */}
                      <div className="h-canvas-selected-block">
                        {/* Floating Action Pill Bar */}
                        <div className="h-floating-text-toolbar">
                          <button type="button" className="h-tb-btn text">Edit text</button>
                          <span className="h-tb-sep"></span>
                          <button type="button" className="h-tb-btn ai">
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.5">
                              <polyline points="16 18 22 12 16 6"></polyline>
                              <polyline points="8 6 2 12 8 18"></polyline>
                            </svg>
                            <span>Custom CSS</span>
                          </button>
                          <span className="h-tb-sep"></span>
                          <button type="button" className="h-tb-icon-btn" title="Duplicate">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                              <rect x="9" y="9" width="13" height="13" rx="2"></rect>
                              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                            </svg>
                          </button>
                          <button type="button" className="h-tb-icon-btn" title="Visibility">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                              <circle cx="12" cy="12" r="3"></circle>
                            </svg>
                          </button>
                          <button type="button" className="h-tb-icon-btn" title="Delete">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                              <polyline points="3 6 5 6 21 6"></polyline>
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                          </button>
                        </div>

                        {/* Blue Selection Box with Drag Handles - 100% Service Relative */}
                        <div className="h-blue-bounding-box">
                          <span className="h-bound-handle left"></span>
                          <span className="h-bound-handle right"></span>

                          <h2 className="h-bound-headline">
                            {service.builderData.headlineTop} <br />
                            {service.builderData.headlineBottom}
                          </h2>
                        </div>
                        <span className="h-bound-byline">{service.builderData.byline}</span>
                      </div>

                      {/* Media Display Area: Live Video vs HD Relative Image Showcase */}
                      {mediaMode === 'video' ? (
                        <div className="h-canvas-video-wrapper">
                          <video
                            key={service.videoSrc}
                            src={service.videoSrc}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="h-canvas-media-video"
                          />
                          <div className="h-video-live-badge">
                            <span className="h-live-dot"></span>
                            <span>Live Video Demo</span>
                          </div>
                        </div>
                      ) : (
                        <div className="h-canvas-stacked-photos">
                          {service.builderData.images.map((item, idx) => (
                            <div key={idx} className={`h-photo-item ${idx === 0 ? 'top' : 'bottom'}`}>
                              <img
                                src={item.src}
                                alt={item.alt}
                                className="h-canvas-img"
                              />
                              <div className="h-ecom-badge-tag">
                                <span className="h-tag-pill">{item.tag}</span>
                                <span className="h-tag-info">{item.badge}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Floating Manual Customizer Box (Bottom-Right Overlap - 100% Relative) */}
                  <div className="h-builder-ai-prompt-box">
                    <h4 className="h-prompt-box-title">{service.builderData.specTitle}</h4>
                    <div className="h-prompt-input-mock">
                      <p>{service.builderData.specText}</p>
                      <span className="h-textarea-corner-handle"></span>
                    </div>
                    <button type="button" className="h-prompt-generate-btn">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                      <span>{service.builderData.specBtn}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── LEADING AI & TECH STACK CAROUSEL (Hostinger Official Dark Slider Format - Image 2) ── */}
      <section className="h-business-models-section">
        <div className="h-service-container">
          <div className="h-models-header-row">
            <h2 className="h-models-section-title">Key Features</h2>
            <div className="h-models-nav-arrows">
              <button
                type="button"
                className="h-models-arrow-btn"
                onClick={handleScrollLeft}
                aria-label="Previous technologies"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
              </button>
              <button
                type="button"
                className="h-models-arrow-btn"
                onClick={handleScrollRight}
                aria-label="Next technologies"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </button>
            </div>
          </div>

          <div className="h-models-carousel-track" ref={carouselRef}>
            {(service.techCarousel?.items || []).map((item, idx) => (
              <div key={idx} className="h-models-card">
                <div className="h-models-icon-wrapper">
                  {item.icon}
                </div>
                <h3 className="h-models-card-title">{item.name}</h3>
                <p className="h-models-card-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── UK & INTERNATIONAL PRICING PACKAGES (Hostinger 3-Card Format) ── */}
      <UKPricingPlansSection initialCategory={currentKey} />

    </div>
  );
}
