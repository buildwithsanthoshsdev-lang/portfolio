import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  FaShieldAlt,
  FaRedoAlt,
  FaHeadset,
  FaArrowRight,
  FaTimes,
  FaGlobe,
  FaShoppingBag,
  FaDatabase,
  FaMobileAlt,
  FaCloud,
  FaRobot,
  FaBolt,
  FaServer
} from 'react-icons/fa';
import { saveEnquiry } from '../services/enquiryDb';
import EmailVerificationBadge from '../components/EmailVerificationBadge';
import { isEmailVerified } from '../utils/emailVerification';
import '../styles/Offer.css';

const CATEGORIES = [
  { id: 'websites', label: 'Websites', icon: FaGlobe },
  { id: 'ecommerce', label: 'E-Commerce', icon: FaShoppingBag },
  { id: 'crm', label: 'CRM', icon: FaDatabase },
  { id: 'app', label: 'App', icon: FaMobileAlt },
  { id: 'saas', label: 'SaaS', icon: FaCloud },
  { id: 'ai', label: 'AI Agents', icon: FaRobot },
  { id: 'automation', label: 'Automation', icon: FaBolt },
  { id: 'cloud', label: 'Cloud & Security', icon: FaServer }
];

const PLANS_BY_CATEGORY = {
  websites: [
    {
      id: 'web-starter',
      name: 'Starter',
      iconType: 'atom',
      discountBadge: 'Save 50%',
      isFeatured: false,
      desc: '5-page professional website. Ideal for startups, portfolios, and local businesses establishing an online presence.',
      priceGBP: { old: '£299', current: '£149', period: '/fixed' },
      priceUSD: { old: '$379', current: '$189', period: '/fixed' },
      priceINR: { old: '₹29,999', current: '₹14,999', period: '/fixed' },
      btnText: 'Get Started',
      deliveryNote: 'Fast delivery in 3–5 days • 1–2 revisions included.',
      features: [
        { text: '5-page professional website', disabled: false },
        { text: 'Mobile and desktop responsive design', disabled: false },
        { text: 'Hero, About, Services & Contact sections', disabled: false },
        { text: 'Contact / enquiry form', disabled: false },
        { text: 'WhatsApp CTA integration', disabled: false },
        { text: 'Social media links', disabled: false },
        { text: 'Basic SEO setup', disabled: false },
        { text: 'SSL & security setup', disabled: false },
        { text: 'Website deployment', disabled: false },
        { text: '1–2 revisions included', disabled: false },
        { text: 'Multi-page navigation (up to 5 pages)', disabled: true },
        { text: 'Booking & payment gateways', disabled: true }
      ],
      groupTitle: 'BUILD WITH:',
      buildItems: [
        { text: 'React 19 & Next.js 15' },
        { text: 'Tailwind CSS & Clean Micro-Interactions' }
      ],
      whyThisPlan: null,
      waMessage: 'Hi Santhosh, I want to get started with the Starter Website plan (£149). Let’s discuss my project!'
    },
    {
      id: 'web-business',
      name: 'Business',
      iconType: 'next',
      discountBadge: 'Special offer • Recommended',
      isFeatured: true,
      desc: 'Up to 10 custom pages, responsive design, Google Analytics & speed optimisation. The recommended choice for growing businesses.',
      priceGBP: { old: '£799', current: '£399', period: '/fixed' },
      priceUSD: { old: '$999', current: '$499', period: '/fixed' },
      priceINR: { old: '₹59,999', current: '₹29,999', period: '/fixed' },
      btnText: 'Get Started',
      deliveryNote: 'Fast delivery in 7–10 days • Up to 3 revisions included.',
      features: [
        { text: 'Interactive Google Maps', disabled: false },
        { text: 'Fast loading & image optimisation', disabled: false },
        { text: 'SEO-friendly structure & meta tags', disabled: false },
        { text: 'Social media & branding integration', disabled: false },
        { text: 'Google Analytics & Search Console setup', disabled: false },
        { text: 'SSL security certificate', disabled: false },
        { text: 'Domain & hosting connection', disabled: false },
        { text: 'Up to 3 revisions included', disabled: false }
      ],
      groupTitle: 'BUILD WITH:',
      buildItems: [
        { text: 'Vite, React 19 & Framer Motion' },
        { text: 'Automated Analytics & Lead Conversion Webhooks' }
      ],
      whyThisPlan: {
        title: 'Why this plan?',
        text: 'Most chosen by established businesses needing stronger search rankings, custom lead funnels, and modern polish.'
      },
      waMessage: 'Hi Santhosh, I want to choose the Business Website plan (£399). Let’s review scope and kickoff!'
    },
    {
      id: 'web-professional',
      name: 'Professional',
      iconType: 'layers',
      discountBadge: 'Enterprise',
      isFeatured: false,
      desc: '6+ pages with fully custom UI/UX, advanced animations, booking funnels, and payment gateway integration.',
      priceGBP: { old: '£1,299+', current: '£699', period: '+' },
      priceUSD: { old: '$1,699+', current: '$899', period: '+' },
      priceINR: { old: '₹99,999+', current: '₹59,999', period: '+' },
      btnText: 'Request a Quote',
      deliveryNote: 'Custom roadmap • Additional revisions as agreed.',
      features: [
        { text: '6+ pages with tailored architecture', disabled: false },
        { text: 'Fully custom, bespoke UI/UX design', disabled: false },
        { text: 'Advanced 60fps animations & micro-interactions', disabled: false },
        { text: 'Booking / appointment scheduling system', disabled: false },
        { text: 'Payment gateway integration (Stripe/PayPal)', disabled: false },
        { text: 'Advanced interactive enquiry forms', disabled: false },
        { text: 'Deep technical SEO & Schema structured data', disabled: false },
        { text: 'Analytics, event tracking & conversion funnels', disabled: false },
        { text: 'Sub-second performance tuning (Lighthouse 100)', disabled: false },
        { text: 'Security hardening & automated daily backups', disabled: false },
        { text: 'Zero-downtime CI/CD deployment', disabled: false },
        { text: 'Priority support & direct developer communication', disabled: false },
        { text: 'Additional revisions as agreed', disabled: false }
      ],
      groupTitle: 'BUILD WITH:',
      buildItems: [
        { text: 'Full-Stack Next.js 15, Node.js & PostgreSQL' },
        { text: 'Frontier AI integration (OpenAI / Claude)' }
      ],
      whyThisPlan: null,
      waMessage: 'Hi Santhosh, I want to request a quote for the Professional Website plan (£699+). Here are my requirements:'
    }
  ],
  ecommerce: [
    {
      id: 'ecom-starter',
      name: 'Starter Store',
      iconType: 'bag',
      discountBadge: 'Save 35%',
      isFeatured: false,
      desc: 'Up to 20 products, frictionless shopping cart, and secure payment gateway integration to start selling online immediately.',
      priceGBP: { old: '£799', current: '£499', period: '/fixed' },
      priceUSD: { old: '$999', current: '$649', period: '/fixed' },
      priceINR: { old: '₹59,999', current: '₹39,999', period: '/fixed' },
      btnText: 'Start Your Store',
      deliveryNote: 'Delivery in 7–10 days • Full code & inventory transfer.',
      features: [
        { text: 'Up to 20 products fully uploaded', disabled: false, bold: true },
        { text: 'Conversion-optimised product pages', disabled: false },
        { text: 'Product category organization', disabled: false },
        { text: 'Slide-out shopping cart & checkout', disabled: false },
        { text: 'Stripe & PayPal payment gateway setup', disabled: false },
        { text: 'Mobile and tablet responsive layout', disabled: false },
        { text: 'Basic e-commerce technical SEO', disabled: false },
        { text: 'Automated customer order confirmation', disabled: false },
        { text: 'SSL & checkout encryption setup', disabled: false },
        { text: 'Live store deployment & testing', disabled: false },
        { text: 'Discount codes & coupons engine', disabled: true },
        { text: 'Customer account portal', disabled: true }
      ],
      groupTitle: 'BUILD WITH:',
      buildItems: [
        { text: 'Next.js Commerce & Stripe Checkout' }
      ],
      whyThisPlan: null,
      waMessage: 'Hi Santhosh, I want to start my online store with the Starter Store plan (£499). Let’s begin!'
    },
    {
      id: 'ecom-business',
      name: 'Business Store',
      iconType: 'store',
      discountBadge: 'Special offer • Recommended',
      isFeatured: true,
      desc: 'Up to 50 products, coupons, customer accounts, shipping automation, and basic inventory tracking for serious retailers.',
      priceGBP: { old: '£1,499', current: '£799', period: '/fixed' },
      priceUSD: { old: '$1,899', current: '$999', period: '/fixed' },
      priceINR: { old: '₹1,19,999', current: '₹69,999', period: '/fixed' },
      btnText: 'Start Your Store',
      deliveryNote: 'Delivery in 10–14 days • 3 Revisions included.',
      features: [
        { text: 'Up to 50 products included', disabled: false, bold: true },
        { text: 'Everything in Starter Store included', disabled: false, bold: true },
        { text: 'Real-time instant product search', disabled: false },
        { text: 'Multi-tiered product categories & filters', disabled: false },
        { text: 'Coupons, discounts & promotional engine', disabled: false },
        { text: 'Automated shipping calculations setup', disabled: false },
        { text: 'Customer accounts & order history portal', disabled: false },
        { text: 'Basic inventory management & stock alerts', disabled: false },
        { text: 'E-commerce analytics & revenue reporting', disabled: false },
        { text: 'Advanced SEO & Rich Snippets schema', disabled: false },
        { text: 'Mobile and tablet responsive layout', disabled: false },
        { text: 'PCI-DSS compliant SSL security setup', disabled: false },
        { text: 'Production store deployment & domain sync', disabled: false }
      ],
      groupTitle: 'BUILD WITH:',
      buildItems: [
        { text: 'Shopify Storefront API or Medusa Headless' },
        { text: 'Stripe 1-Click Apple Pay & Google Pay' }
      ],
      whyThisPlan: {
        title: 'Why this plan?',
        text: 'The top choice for retail businesses needing a reliable, self-managed store with customer accounts and automated discount codes.'
      },
      waMessage: 'Hi Santhosh, I want to choose the Business Store plan (£799). Let’s get started!'
    },
    {
      id: 'ecom-professional',
      name: 'Professional Store',
      iconType: 'globe',
      discountBadge: 'Enterprise Scale',
      isFeatured: false,
      desc: '100+ products, custom UI/UX, advanced filtering, multi-currency, shipping APIs & email automation.',
      priceGBP: { old: '£2,499+', current: '£1,299', period: '+' },
      priceUSD: { old: '$3,199+', current: '$1,699', period: '+' },
      priceINR: { old: '₹1,99,999+', current: '₹1,19,999', period: '+' },
      btnText: 'Request a Quote',
      deliveryNote: 'Custom sprint schedule • Priority developer support.',
      features: [
        { text: '100+ products with bulk import', disabled: false, bold: true },
        { text: 'Bespoke, custom UI/UX storefront', disabled: false },
        { text: 'Advanced faceted product filtering & live search', disabled: false },
        { text: 'Multi-currency & global payment integration', disabled: false },
        { text: 'Shipping courier API integration (Royal Mail/DHL)', disabled: false },
        { text: 'Multi-warehouse inventory management', disabled: false },
        { text: 'Advanced customer portal with saved cards', disabled: false },
        { text: 'Email automation (abandoned cart, receipts)', disabled: false },
        { text: 'Comprehensive analytics & cohort reporting', disabled: false },
        { text: 'Sub-second edge caching & speed tuning', disabled: false },
        { text: 'Enterprise technical SEO architecture', disabled: false },
        { text: 'Custom features tailored to your operations', disabled: false },
        { text: 'Zero-downtime deployment & monitoring', disabled: false },
        { text: 'Priority support with dedicated Slack/WhatsApp SLA', disabled: false }
      ],
      groupTitle: 'BUILD WITH:',
      buildItems: [
        { text: 'Headless Next.js, GraphQL & PostgreSQL' }
      ],
      whyThisPlan: null,
      waMessage: 'Hi Santhosh, I want to request a quote for the Professional Store plan (£1,299+). Let’s talk!'
    }
  ],
  crm: [
    {
      id: 'crm-lite',
      name: 'Workflow CRM Lite',
      discountBadge: '50% off',
      isFeatured: false,
      desc: 'Lightweight customized customer pipeline & contact tracker built specifically for agile service and consulting teams.',
      priceGBP: { old: '£950', current: '£479', period: '/mo' },
      priceUSD: { old: '$1,199', current: '$599', period: '/mo' },
      priceINR: { old: '₹49,999', current: '₹24,999', period: '/mo' },
      deliveryNote: 'Fixed-price milestone escrow • Guaranteed 14-day production delivery.',
      btnText: 'Get Started',
      features: [
        { text: 'Interactive Drag-and-Drop Deal Kanban Board', disabled: false },
        { text: 'Centralized Customer & Company Activity Logs', disabled: false },
        { text: 'Custom Sales Pipeline Stages & Status Tags', disabled: false },
        { text: 'Automated WhatsApp & Email Instant Notifications', disabled: false },
        { text: 'PostgreSQL Database with Row-Level Security (RLS)', disabled: false },
        { text: '14-Day Delivery with Full Source Code Handover', disabled: false }
      ],
      groupTitle: 'CRM Core Stack:',
      buildItems: [
        'Next.js 15 Dashboard & Tailwind CSS',
        'PostgreSQL Database & Prisma ORM',
        'WhatsApp Cloud API & Twilio Integration'
      ],
      whyThisPlan: null,
      waMessage: 'Hi Santhosh, I want to choose the Workflow CRM Lite Plan (£479/mo). Let’s organize our sales pipeline!'
    },
    {
      id: 'crm-custom',
      name: 'Custom Business CRM',
      discountBadge: 'Special offer • 48% off',
      isFeatured: true,
      desc: 'End-to-end custom operational CRM with granular RBAC permissions, invoicing pipelines, and webhook orchestrations.',
      priceGBP: { old: '£1,999', current: '£999', period: '/mo' },
      priceUSD: { old: '$2,499', current: '$1,299', period: '/mo' },
      priceINR: { old: '₹99,999', current: '₹49,999', period: '/mo' },
      deliveryNote: 'Most popular for mid-size businesses • 30-day comprehensive SLA warranty.',
      btnText: 'Get Started',
      features: [
        { text: 'Role-Based RBAC Access (Admin, Sales, Support)', disabled: false, bold: true },
        { text: 'Automated Invoicing & Stripe/Razorpay Payment Sync', disabled: false },
        { text: 'Webhook Integrations for Zapier, Slack & Make', disabled: false },
        { text: 'Advanced Analytics Dashboard & Revenue Forecasting', disabled: false },
        { text: 'Custom Data Export & Automated Nightly DB Backups', disabled: false },
        { text: 'Priority 24/7 Dedicated Senior Architect Access', disabled: false }
      ],
      groupTitle: 'Enterprise CRM Stack:',
      buildItems: [
        'Next.js 15, TypeScript & Node.js Engine',
        'PostgreSQL with Redis Caching Layer',
        'Stripe / Razorpay Webhooks & Queue System'
      ],
      whyThisPlan: {
        title: 'Why this plan?',
        text: 'Replaces expensive recurring per-seat SaaS licenses with custom software owned 100% by your company with zero user fees.'
      },
      waMessage: 'Hi Santhosh, I want to choose the Custom Business CRM Plan (£999/mo). Let’s review our workflow needs!'
    },
    {
      id: 'crm-enterprise',
      name: 'Enterprise Omnichannel CRM',
      discountBadge: 'Enterprise Scale',
      isFeatured: false,
      desc: 'High-volume multi-channel CRM with AI lead scoring, omni-channel inbox sync, and deep legacy database pipelines.',
      priceGBP: { old: '£3,199+', current: '£1,749', period: '+' },
      priceUSD: { old: '$3,999+', current: '$2,199', period: '+' },
      priceINR: { old: '₹1,59,999+', current: '₹89,999', period: '+' },
      deliveryNote: 'Milestone escrow contract • Complete architectural documentation & NDA.',
      btnText: 'Request a Quote',
      features: [
        { text: 'AI-Powered Lead Scoring & Conversation Summaries', disabled: false, bold: true },
        { text: 'Unified Inbox (Email, WhatsApp, SMS & Live Chat)', disabled: false },
        { text: 'Custom REST & GraphQL APIs with Zod Schemas', disabled: false },
        { text: 'Multi-Tenant Database Isolation & Audit Logs', disabled: false },
        { text: 'Enterprise Single Sign-On (SSO / SAML / Okta)', disabled: false },
        { text: 'Full Intellectual Property Handover & Warranty', disabled: false }
      ],
      groupTitle: 'Omnichannel Cloud Stack:',
      buildItems: [
        'Next.js 15, Express Microservices & Python AI',
        'PostgreSQL / pgvector / Redis Cluster',
        'Docker Containers & Cloudflare Zero Trust'
      ],
      whyThisPlan: null,
      waMessage: 'Hi Santhosh, I want to choose the Enterprise Omnichannel CRM Plan (£1,749+). Can we schedule discovery?'
    }
  ],
  app: [
    {
      id: 'app-mvp',
      name: 'MVP Web Application',
      discountBadge: '50% off',
      isFeatured: false,
      desc: 'Rapid production web app MVP built to validate your product with real paying users and secure early-stage investment.',
      priceGBP: { old: '£1,429', current: '£719', period: '/mo' },
      priceUSD: { old: '$1,799', current: '$899', period: '/mo' },
      priceINR: { old: '₹69,999', current: '₹34,999', period: '/mo' },
      deliveryNote: 'Fixed-price escrow milestone • Guaranteed 14-day production delivery.',
      btnText: 'Get Started',
      features: [
        { text: 'Full-Stack Next.js 15 Server Actions Architecture', disabled: false },
        { text: 'Multi-Provider Auth (Google, GitHub, Magic Link)', disabled: false },
        { text: 'Relational Database Design with Migrations & Seeders', disabled: false },
        { text: 'Responsive Dashboard with ChartJS / Recharts Visuals', disabled: false },
        { text: 'Automated CI/CD Pipeline & Zero-Downtime Deploy', disabled: false },
        { text: '14-Day Delivery Guarantee with Full Source Code Handover', disabled: false }
      ],
      groupTitle: 'Full-Stack MVP Stack:',
      buildItems: [
        'Next.js 15, React 19 & TypeScript 5.5',
        'Supabase / PostgreSQL & Prisma ORM',
        'Vercel Pro & Tailwind UI Engine'
      ],
      whyThisPlan: null,
      waMessage: 'Hi Santhosh, I want to choose the MVP Web Application Plan (£719/mo). Let’s launch our product!'
    },
    {
      id: 'app-crossplatform',
      name: 'Cross-Platform Mobile & Web',
      discountBadge: 'Special offer • Recommended',
      isFeatured: true,
      desc: 'Single unified codebase powering native iOS, Android, and Web applications with synchronized state and shared APIs.',
      priceGBP: { old: '£2,599', current: '£1,349', period: '/mo' },
      priceUSD: { old: '$3,299', current: '$1,699', period: '/mo' },
      priceINR: { old: '₹1,29,999', current: '₹64,999', period: '/mo' },
      deliveryNote: 'Most popular for multi-device startups • 30-day SLA warranty.',
      btnText: 'Get Started',
      features: [
        { text: 'Native iOS & Android Apps via React Native / Expo', disabled: false, bold: true },
        { text: 'Unified Next.js Web Application & Shared Backend', disabled: false },
        { text: 'Device Hardware Access (Camera, Biometrics, Push)', disabled: false },
        { text: 'Offline Data Synchronization with SQLite Storage', disabled: false },
        { text: 'App Store & Google Play Submission Preparation', disabled: false },
        { text: 'Priority 24/7 Dedicated Senior Architect Access', disabled: false }
      ],
      groupTitle: 'Cross-Platform Stack:',
      buildItems: [
        'React Native, Expo SDK 52 & Tamagui UI',
        'Next.js 15 Backend & Node.js Microservices',
        'Firebase Cloud Messaging & PostgreSQL'
      ],
      whyThisPlan: {
        title: 'Why this plan?',
        text: 'Cuts development timeline and infrastructure overhead by over 50% by maintaining one bulletproof codebase across web, iOS, and Android.'
      },
      waMessage: 'Hi Santhosh, I want to choose the Cross-Platform Mobile & Web Plan (£1,349/mo). Let’s discuss app features!'
    },
    {
      id: 'app-enterprise',
      name: 'Full-Stack Enterprise App',
      discountBadge: 'Enterprise Scale',
      isFeatured: false,
      desc: 'High-throughput resilient application engineered for millions of concurrent requests and stringent security audits.',
      priceGBP: { old: '£3,599+', current: '£1,999', period: '+' },
      priceUSD: { old: '$4,999+', current: '$2,799', period: '+' },
      priceINR: { old: '₹1,89,999+', current: '₹99,999', period: '+' },
      deliveryNote: 'Guaranteed sprint escrow • Full mutual NDA & IP assignment.',
      btnText: 'Request a Quote',
      features: [
        { text: 'Microservices & Modular Domain-Driven Architecture', disabled: false, bold: true },
        { text: 'High-Speed Redis Caching & BullMQ Async Job Workers', disabled: false },
        { text: 'Comprehensive Unit, Integration & E2E Test Coverage', disabled: false },
        { text: 'SOC2 & GDPR Compliant Data Encryption at Rest', disabled: false },
        { text: 'Multi-Region Cloud Deployment with Auto-Scaling', disabled: false },
        { text: '30-Day Post-Launch Bug Warranty & Full IP Handover', disabled: false }
      ],
      groupTitle: 'Enterprise Scalable Stack:',
      buildItems: [
        'Next.js 15, Go / Node.js Microservices',
        'PostgreSQL Distributed Cluster & Redis',
        'AWS ECS / Kubernetes / Cloudflare CDN'
      ],
      whyThisPlan: null,
      waMessage: 'Hi Santhosh, I want to choose the Full-Stack Enterprise App Plan (£1,999+). Let’s review infrastructure!'
    }
  ],
  saas: [
    {
      id: 'saas-micro',
      name: 'Micro-SaaS Quickstart',
      discountBadge: '50% off',
      isFeatured: false,
      desc: 'Complete subscription SaaS foundation with recurring billing, customer portals, and auth configured out of the box.',
      priceGBP: { old: '£1,269', current: '£639', period: '/mo' },
      priceUSD: { old: '$1,999', current: '$999', period: '/mo' },
      priceINR: { old: '₹79,999', current: '₹39,999', period: '/mo' },
      deliveryNote: 'Fixed-price escrow milestone • Guaranteed 14-day production delivery.',
      btnText: 'Get Started',
      features: [
        { text: 'Stripe Customer Portal & Automated Recurring Subscriptions', disabled: false },
        { text: 'Tiered Pricing Gateways & Dynamic Feature Flagging', disabled: false },
        { text: 'User Authentication, Passwordless & Magic Link Flow', disabled: false },
        { text: 'Admin Backoffice with Churn, MRR & User Analytics', disabled: false },
        { text: 'Automated Transactional Emails (Resend/Postmark)', disabled: false },
        { text: '14-Day Production Turnaround & Full Code Ownership', disabled: false }
      ],
      groupTitle: 'Micro-SaaS Stack:',
      buildItems: [
        'Next.js 15 App Router & TypeScript 5.5',
        'Stripe Billing & Customer Portal Webhooks',
        'PostgreSQL Database & Prisma ORM'
      ],
      whyThisPlan: null,
      waMessage: 'Hi Santhosh, I want to choose the Micro-SaaS Quickstart Plan (£639/mo). Let’s build my SaaS!'
    },
    {
      id: 'saas-multitenant',
      name: 'Production Multi-Tenant SaaS',
      discountBadge: 'Special offer • Recommended',
      isFeatured: true,
      desc: 'Scalable multi-tenant B2B SaaS platform with isolated tenant databases, custom subdomains, and seat billing.',
      priceGBP: { old: '£2,399', current: '£1,199', period: '/mo' },
      priceUSD: { old: '$3,699', current: '$1,899', period: '/mo' },
      priceINR: { old: '₹1,49,999', current: '₹74,999', period: '/mo' },
      deliveryNote: 'Most popular for B2B ventures • 30-day comprehensive SLA warranty.',
      btnText: 'Get Started',
      features: [
        { text: 'Isolated Multi-Tenant Architecture (Row-Level Security)', disabled: false, bold: true },
        { text: 'Dynamic Wildcard Subdomains (tenant.yourdomain.com)', disabled: false },
        { text: 'Organization Workspaces, Team Seats & Role Invites', disabled: false },
        { text: 'Per-Seat & Usage-Based Metered Billing Engine', disabled: false },
        { text: 'REST API Keys with Rate Limiting for Developers', disabled: false },
        { text: 'Priority 24/7 Dedicated Senior Architect Access', disabled: false }
      ],
      groupTitle: 'Multi-Tenant SaaS Stack:',
      buildItems: [
        'Next.js 15, TypeScript & Node.js Engine',
        'PostgreSQL with Row-Level Security (RLS)',
        'Stripe Metered Billing & Upstash Redis Limiter'
      ],
      whyThisPlan: {
        title: 'Why this plan?',
        text: 'Production-ready architecture designed to scale seamlessly from your first ten customers to ten thousand enterprise accounts.'
      },
      waMessage: 'Hi Santhosh, I want to choose the Production Multi-Tenant SaaS Plan (£1,199/mo). Can we review architecture?'
    },
    {
      id: 'saas-ai',
      name: 'AI-Powered SaaS Architecture',
      discountBadge: 'Enterprise Scale',
      isFeatured: false,
      desc: 'Next-generation SaaS engine incorporating custom LLMs, RAG knowledge vectors, streaming UI, and async queues.',
      priceGBP: { old: '£4,799+', current: '£2,599', period: '+' },
      priceUSD: { old: '$5,999+', current: '$3,299', period: '+' },
      priceINR: { old: '₹2,39,999+', current: '₹1,29,999', period: '+' },
      deliveryNote: 'Guaranteed milestone escrow • Full mutual NDA & IP transfer.',
      btnText: 'Request a Quote',
      features: [
        { text: 'Custom LLM Orchestration (OpenAI, Anthropic, Local)', disabled: false, bold: true },
        { text: 'Vector Database RAG Retrieval (pgvector / Pinecone)', disabled: false },
        { text: 'Real-Time Streaming Markdown & Component Visualizer', disabled: false },
        { text: 'Asynchronous Task Workers & Background Job Pipelines', disabled: false },
        { text: 'Token Consumption Metering & Granular Credit Quotas', disabled: false },
        { text: '30-Day Post-Launch Bug Warranty & Full IP Handover', disabled: false }
      ],
      groupTitle: 'AI Cloud Platform Stack:',
      buildItems: [
        'Next.js 15, Python FastAPI & LangChain SDK',
        'PostgreSQL with pgvector & Redis Queue',
        'Stripe Metered AI Token Usage Webhooks'
      ],
      whyThisPlan: null,
      waMessage: 'Hi Santhosh, I want to choose the AI-Powered SaaS Architecture Plan (£2,599+). Let’s schedule discovery!'
    }
  ],
  ai: [
    {
      id: 'ai-copilot-starter',
      name: 'AI Support Copilot',
      iconType: 'ai',
      discountBadge: 'Save 40%',
      isFeatured: false,
      desc: 'Custom AI chat agent trained on your website, docs, and FAQs with instant lead capture and human handoff.',
      priceGBP: { old: '£599', current: '£349', period: '/fixed' },
      priceUSD: { old: '$749', current: '$449', period: '/fixed' },
      priceINR: { old: '₹49,999', current: '₹29,999', period: '/fixed' },
      btnText: 'Get Started',
      deliveryNote: 'Fast delivery in 5–7 days • Custom prompt tuning included.',
      features: [
        { text: '24/7 AI Customer & Lead Qualification Agent', disabled: false, bold: true },
        { text: 'Custom Knowledge Base Indexing (PDF, Docs, URLs)', disabled: false },
        { text: 'Real-Time Streaming Chat Widget', disabled: false },
        { text: 'Instant WhatsApp & Email Lead Forwarding', disabled: false },
        { text: 'Multi-Language Auto-Detection & Reply', disabled: false },
        { text: 'Rate Limiting & Token Cost Guardrails', disabled: false }
      ],
      groupTitle: 'BUILD WITH:',
      buildItems: [
        { text: 'OpenAI GPT-4o / Claude & Streaming Edge API' },
        { text: 'PostgreSQL pgvector Knowledge Store' }
      ],
      whyThisPlan: null,
      waMessage: 'Hi Santhosh, I want to get started with the AI Support Copilot plan (£349). Let’s discuss!'
    },
    {
      id: 'ai-rag-agent',
      name: 'Autonomous RAG & Tools',
      iconType: 'analytics',
      discountBadge: 'Special offer • Recommended',
      isFeatured: true,
      desc: 'Multi-step autonomous AI agent with tool calling, live database/CRM queries, booking actions, and citation grounding.',
      priceGBP: { old: '£1,399', current: '£799', period: '/fixed' },
      priceUSD: { old: '$1,799', current: '$999', period: '/fixed' },
      priceINR: { old: '₹1,09,999', current: '₹59,999', period: '/fixed' },
      btnText: 'Get Started',
      deliveryNote: 'Delivery in 7–10 days • 30-day accuracy & tuning support.',
      features: [
        { text: 'Autonomous Tool-Calling & Function Execution', disabled: false, bold: true },
        { text: 'Hybrid Vector + Keyword RAG (pgvector / Pinecone)', disabled: false },
        { text: 'Live CRM, Calendar & Order Status Lookups', disabled: false },
        { text: 'Hallucination Guardrails & Source Citations', disabled: false },
        { text: 'Admin Evaluation & Conversation Analytics', disabled: false },
        { text: 'Priority 24/7 Senior AI Engineer Support', disabled: false }
      ],
      groupTitle: 'BUILD WITH:',
      buildItems: [
        { text: 'LangGraph Workflows, OpenAI & Anthropic Claude' },
        { text: 'FastAPI / Node.js & pgvector / Pinecone' }
      ],
      whyThisPlan: {
        title: 'Why this plan?',
        text: 'Automates complex customer workflows, bookings, and internal knowledge retrieval with verified, grounded answers.'
      },
      waMessage: 'Hi Santhosh, I want to choose the Autonomous RAG & Tools AI plan (£799). Let’s review scope!'
    },
    {
      id: 'ai-enterprise-agents',
      name: 'Enterprise Multi-Agent',
      iconType: 'layers',
      discountBadge: 'Enterprise Scale',
      isFeatured: false,
      desc: 'Private multi-agent orchestration with voice/WhatsApp channels, custom model routing, and SOC2-ready audit logs.',
      priceGBP: { old: '£2,999+', current: '£1,699', period: '+' },
      priceUSD: { old: '$3,799+', current: '$2,199', period: '+' },
      priceINR: { old: '₹1,99,999+', current: '₹1,19,999', period: '+' },
      btnText: 'Request a Quote',
      deliveryNote: 'Custom sprint roadmap • Full NDA & IP ownership.',
      features: [
        { text: 'Multi-Agent Swarm & Supervisor Orchestration', disabled: false, bold: true },
        { text: 'Omnichannel (Web, WhatsApp, Voice & Slack)', disabled: false },
        { text: 'Private VPC / Local LLM & Model Fallback Routing', disabled: false },
        { text: 'Per-Tenant Token Metering & Role Permissions', disabled: false },
        { text: 'Full Audit Trail & PII Redaction Pipeline', disabled: false },
        { text: 'Dedicated SLA & Complete Source Handover', disabled: false }
      ],
      groupTitle: 'BUILD WITH:',
      buildItems: [
        { text: 'LangGraph, Python FastAPI & Redis Queue' },
        { text: 'Cloudflare Zero Trust & PostgreSQL Cluster' }
      ],
      whyThisPlan: null,
      waMessage: 'Hi Santhosh, I want a quote for the Enterprise Multi-Agent AI plan (£1,699+). Let’s talk!'
    }
  ],
  automation: [
    {
      id: 'auto-lead-sync',
      name: 'Lead & WhatsApp Sync',
      iconType: 'ai',
      discountBadge: 'Save 45%',
      isFeatured: false,
      desc: 'Instant webhook pipelines connecting your website forms, WhatsApp, Gmail, and Google Sheets or Notion with zero manual work.',
      priceGBP: { old: '£499', current: '£279', period: '/fixed' },
      priceUSD: { old: '$649', current: '$349', period: '/fixed' },
      priceINR: { old: '₹39,999', current: '₹21,999', period: '/fixed' },
      btnText: 'Get Started',
      deliveryNote: 'Live in 3–5 days • Zero recurring Zapier bloat.',
      features: [
        { text: 'Instant Website Lead to WhatsApp & Email Alerts', disabled: false, bold: true },
        { text: 'Automated CRM / Google Sheets / Notion Sync', disabled: false },
        { text: 'Smart Lead Deduplication & Spam Filtering', disabled: false },
        { text: 'Auto-Responder Confirmation Sequence', disabled: false },
        { text: 'Error Retry & Dead-Letter Alerting', disabled: false },
        { text: 'Full Workflow Documentation & Handover', disabled: false }
      ],
      groupTitle: 'BUILD WITH:',
      buildItems: [
        { text: 'n8n Self-Hosted / Custom Node.js Webhooks' },
        { text: 'WhatsApp Cloud API & Resend / Nodemailer' }
      ],
      whyThisPlan: null,
      waMessage: 'Hi Santhosh, I want the Lead & WhatsApp Sync Automation plan (£279). Let’s automate!'
    },
    {
      id: 'auto-growth-engine',
      name: 'Growth & Conversion Suite',
      iconType: 'analytics',
      discountBadge: 'Special offer • Recommended',
      isFeatured: true,
      desc: 'End-to-end n8n & server-side tracking automation: Meta CAPI, GA4, automated follow-ups, invoicing, and Slack reporting.',
      priceGBP: { old: '£899', current: '£449', period: '/fixed' },
      priceUSD: { old: '$1,149', current: '$579', period: '/fixed' },
      priceINR: { old: '₹69,999', current: '₹34,999', period: '/fixed' },
      btnText: 'Get Started',
      deliveryNote: 'Fast 5–7 day setup • Boosts ad ROAS & speed-to-lead.',
      features: [
        { text: 'GA4 + Meta Pixel & Server-Side Conversions API', disabled: false, bold: true },
        { text: 'Multi-Step Email & WhatsApp Follow-Up Drips', disabled: false },
        { text: 'Stripe / Razorpay Payment to Invoice Automation', disabled: false },
        { text: 'Daily Executive KPI Digest to Slack / WhatsApp', disabled: false },
        { text: 'Custom Webhook Bridge for Any REST API', disabled: false },
        { text: 'Priority 24/7 Monitoring & Reliability Tuning', disabled: false }
      ],
      groupTitle: 'BUILD WITH:',
      buildItems: [
        { text: 'n8n Workflows, Meta CAPI & GA4 Server Tagging' },
        { text: 'BullMQ Workers & PostgreSQL Event Store' }
      ],
      whyThisPlan: {
        title: 'Why this plan?',
        text: 'Eliminates manual data entry and lost leads while giving your marketing campaigns accurate server-side conversion tracking.'
      },
      waMessage: 'Hi Santhosh, I want the Growth & Conversion Suite Automation plan (£449). Let’s get started!'
    },
    {
      id: 'auto-enterprise-ops',
      name: 'Enterprise Ops Pipeline',
      iconType: 'layers',
      discountBadge: 'Enterprise Scale',
      isFeatured: false,
      desc: 'High-volume asynchronous job queues, ERP/CRM bi-directional sync, scheduled ETL pipelines, and custom API integrations.',
      priceGBP: { old: '£1,999+', current: '£1,099', period: '+' },
      priceUSD: { old: '$2,599+', current: '$1,399', period: '+' },
      priceINR: { old: '₹1,49,999+', current: '₹79,999', period: '+' },
      btnText: 'Request a Quote',
      deliveryNote: 'Milestone escrow • Full observability & SLA warranty.',
      features: [
        { text: 'Bi-Directional ERP, CRM & Billing Sync', disabled: false, bold: true },
        { text: 'High-Throughput Redis / BullMQ Job Queues', disabled: false },
        { text: 'Automated PDF / Report Generation & Dispatch', disabled: false },
        { text: 'Idempotent Webhooks & Cryptographic Signing', disabled: false },
        { text: 'Real-Time Failure Telemetry & Auto-Recovery', disabled: false },
        { text: 'Full Source Code & Architecture Runbook', disabled: false }
      ],
      groupTitle: 'BUILD WITH:',
      buildItems: [
        { text: 'Node.js / Python Workers, Redis & n8n Cluster' },
        { text: 'PostgreSQL & Custom REST / GraphQL Bridges' }
      ],
      whyThisPlan: null,
      waMessage: 'Hi Santhosh, I want a quote for the Enterprise Ops Pipeline Automation plan (£1,099+). Let’s talk!'
    }
  ],
  cloud: [
    {
      id: 'cloud-speed-ssl',
      name: 'Edge CDN & Speed Boost',
      iconType: 'shield',
      discountBadge: 'Save 40%',
      isFeatured: false,
      desc: 'Cloudflare Edge CDN, DNS hardening, Core Web Vitals optimization, and SSL setup for sub-second global loading.',
      priceGBP: { old: '£449', current: '£269', period: '/fixed' },
      priceUSD: { old: '$579', current: '$339', period: '/fixed' },
      priceINR: { old: '₹34,999', current: '₹19,999', period: '/fixed' },
      btnText: 'Get Started',
      deliveryNote: 'Delivered in 2–4 days • Zero downtime DNS cutover.',
      features: [
        { text: 'Global Edge CDN & Smart Asset Caching', disabled: false, bold: true },
        { text: 'Lighthouse 95+ Performance & Bundle Tuning', disabled: false },
        { text: 'Strict SSL/TLS, HSTS & DNSSEC Hardening', disabled: false },
        { text: 'Image WebP/AVIF & Critical CSS Optimization', disabled: false },
        { text: 'Automated Uptime & SSL Expiry Monitoring', disabled: false },
        { text: 'Full Configuration Handover', disabled: false }
      ],
      groupTitle: 'BUILD WITH:',
      buildItems: [
        { text: 'Cloudflare Edge, Vercel / Netlify & Vite' },
        { text: 'Core Web Vitals & HTTP/3 Optimization' }
      ],
      whyThisPlan: null,
      waMessage: 'Hi Santhosh, I want the Edge CDN & Speed Boost plan (£269). Let’s optimize my site!'
    },
    {
      id: 'cloud-zero-downtime',
      name: 'Zero-Downtime Cloud Shield',
      iconType: 'analytics',
      discountBadge: 'Special offer • Recommended',
      isFeatured: true,
      desc: 'Production cloud security, WAF/DDoS mitigation, automated daily DB backups, Docker CI/CD, and 99.99% uptime alerting.',
      priceGBP: { old: '£699', current: '£399', period: '/fixed' },
      priceUSD: { old: '$899', current: '$499', period: '/fixed' },
      priceINR: { old: '₹54,999', current: '₹29,999', period: '/fixed' },
      btnText: 'Get Started',
      deliveryNote: 'Zero-downtime migration • Full DevOps runbook included.',
      features: [
        { text: 'Enterprise WAF, Bot Mitigation & DDoS Shield', disabled: false, bold: true },
        { text: 'Automated Encrypted Daily Database Backups', disabled: false },
        { text: 'GitHub Actions CI/CD & Instant Rollbacks', disabled: false },
        { text: 'Docker Containerization & Staging Environments', disabled: false },
        { text: '24/7 Uptime Alerts & Error Telemetry (Sentry)', disabled: false },
        { text: 'Priority Senior DevOps Support', disabled: false }
      ],
      groupTitle: 'BUILD WITH:',
      buildItems: [
        { text: 'Cloudflare Zero Trust, Docker & GitHub Actions' },
        { text: 'AWS / Vercel Pro & Automated Health Checks' }
      ],
      whyThisPlan: {
        title: 'Why this plan?',
        text: 'Protects your revenue and customer data with automated backups, instant rollbacks, and enterprise edge security.'
      },
      waMessage: 'Hi Santhosh, I want the Zero-Downtime Cloud Shield plan (£399). Let’s secure our stack!'
    },
    {
      id: 'cloud-enterprise-infra',
      name: 'Multi-Region Cloud Infra',
      iconType: 'globe',
      discountBadge: 'Enterprise Scale',
      isFeatured: false,
      desc: 'Auto-scaling Kubernetes/ECS clusters, Terraform IaC, multi-region database replicas, and full compliance hardening.',
      priceGBP: { old: '£2,499+', current: '£1,399', period: '+' },
      priceUSD: { old: '$3,199+', current: '$1,799', period: '+' },
      priceINR: { old: '₹1,79,999+', current: '₹99,999', period: '+' },
      btnText: 'Request a Quote',
      deliveryNote: 'Custom sprint schedule • Full IaC repo & NDA.',
      features: [
        { text: 'Auto-Scaling AWS ECS / Kubernetes Clusters', disabled: false, bold: true },
        { text: 'Infrastructure as Code (Terraform / Pulumi)', disabled: false },
        { text: 'Multi-Region Read Replicas & Failover Routing', disabled: false },
        { text: 'Secrets Management & VPC Network Isolation', disabled: false },
        { text: 'Centralized Logs, Metrics & Pager Alerts', disabled: false },
        { text: '30-Day Post-Launch SLA & Full IP Handover', disabled: false }
      ],
      groupTitle: 'BUILD WITH:',
      buildItems: [
        { text: 'AWS ECS/EKS, Terraform & Docker' },
        { text: 'PostgreSQL HA, Redis & Cloudflare Load Balancer' }
      ],
      whyThisPlan: null,
      waMessage: 'Hi Santhosh, I want a quote for the Multi-Region Cloud Infra plan (£1,399+). Let’s discuss!'
    }
  ]
};

const renderPlanIcon = (iconType) => {
  if (iconType === 'atom') {
    return (
      <span className="hpp-plan-icon-badge hpp-icon-atom" title="React / Modern Frontend">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#0ea5e9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="2.2" fill="#0ea5e9" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      </span>
    );
  }
  if (iconType === 'next') {
    return (
      <span className="hpp-plan-icon-badge hpp-icon-next" title="Next.js Fullstack">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
          <rect width="24" height="24" rx="6" fill="#673de6" />
          <path d="M7 17V7h2.2l5.8 7.6V7h2v10h-2.2L9 9.4V17H7z" fill="#ffffff" />
        </svg>
      </span>
    );
  }
  if (iconType === 'layers') {
    return (
      <span className="hpp-plan-icon-badge hpp-icon-layers" title="Enterprise Architecture">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      </span>
    );
  }
  if (iconType === 'bag') {
    return (
      <span className="hpp-plan-icon-badge hpp-icon-bag" title="E-Commerce Storefront">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      </span>
    );
  }
  if (iconType === 'store') {
    return (
      <span className="hpp-plan-icon-badge hpp-icon-store" title="Business E-Commerce">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
          <rect width="24" height="24" rx="6" fill="#673de6" />
          <path d="M5 9l1.5-4h11l1.5 4M4 9h16v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9z" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 13a3 3 0 0 0 6 0" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </span>
    );
  }
  if (iconType === 'globe') {
    return (
      <span className="hpp-plan-icon-badge hpp-icon-globe" title="Global Scale">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      </span>
    );
  }
  if (iconType === 'ai') {
    return (
      <span className="hpp-plan-icon-badge hpp-icon-ai" title="AI Agents & Automation">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
          <circle cx="12" cy="12" r="3.5" fill="#2563eb" fillOpacity="0.16"/>
        </svg>
      </span>
    );
  }
  if (iconType === 'analytics') {
    return (
      <span className="hpp-plan-icon-badge hpp-icon-analytics" title="Growth & Engineering Suite">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
          <rect width="24" height="24" rx="6" fill="#673de6"/>
          <path d="M6 16l4-4 3 3 5-6" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <polyline points="14 9 18 9 18 13" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </span>
    );
  }
  if (iconType === 'shield') {
    return (
      <span className="hpp-plan-icon-badge hpp-icon-shield" title="Cloud & Security Shield">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#0f766e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          <polyline points="9 12 11 14 15 10"/>
        </svg>
      </span>
    );
  }
  return null;
};

export default function Offer() {
  const [activeCategory, setActiveCategory] = useState('websites');
  const [currency, setCurrency] = useState('USD');

  useEffect(() => {
    const handleCurrencySync = (e) => {
      if (e.detail && ['GBP', 'USD', 'INR'].includes(e.detail)) {
        setCurrency(e.detail);
      }
    };
    window.addEventListener('portfolio-currency-change', handleCurrencySync);
    return () => window.removeEventListener('portfolio-currency-change', handleCurrencySync);
  }, []);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Lock background scrolling and handle Escape key dismissal when modal is open
  useEffect(() => {
    if (modalOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
          setModalOpen(false);
          setSubmitted(false);
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = originalOverflow;
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [modalOpen]);

  const activePlans = PLANS_BY_CATEGORY[activeCategory] || PLANS_BY_CATEGORY.websites;

  const handleOpenPlan = (plan) => {
    setSelectedPlan(plan);
    setFormData({ name: '', email: '', phone: '', message: '' });
    setSubmitted(false);
    setModalOpen(true);
  };

  const getPlanPriceObj = (plan) => {
    if (!plan) return { old: '', current: '', period: '' };
    if (currency === 'GBP') return plan.priceGBP || plan.priceUSD || { old: '', current: '', period: '' };
    if (currency === 'USD') return plan.priceUSD || { old: '', current: '', period: '' };
    return plan.priceINR || { old: '', current: '', period: '' };
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    if (isSubmitting) return;

    setIsSubmitting(true);
    const planName = selectedPlan ? selectedPlan.name : 'Custom Plan';
    const priceObj = getPlanPriceObj(selectedPlan);
    const price = priceObj.current ? `${priceObj.current}${priceObj.period ? ' ' + priceObj.period : ''}` : 'Fixed Quote';

    const deliverables = (selectedPlan?.features || []).map((f) =>
      typeof f === 'string' ? f : f.text
    );

    // Save directly to centralized Supabase / LocalStorage / IndexedDB database
    try {
      await saveEnquiry({
        name: formData.name.trim(),
        email: formData.email.trim(),
        emailVerified: isEmailVerified(formData.email.trim()),
        phone: formData.phone.trim(),
        fullPhone: formData.phone.trim() || 'Not provided',
        service: `[${activeCategory.toUpperCase()}] ${planName} Plan`,
        budget: `${price} (${currency})`,
        timeline: selectedPlan?.deliveryNote || selectedPlan?.renewalNote || 'Standard Launch',
        method: 'Website Offer Form',
        selectedAccess: deliverables,
        selectedFeatures: deliverables,
        notes: formData.message.trim() || `Client reserved ${planName} (${price}) on Plans & Offers Page.`,
        saveNda: true,
      });
    } catch (saveErr) {
      console.warn('Database save warning:', saveErr);
    } finally {
      setIsSubmitting(false);
    }

    setSubmitted(true);
  };

  return (
    <div className="offer-page-wrapper">
      <div className="offer-container">

        {/* ── 1. HOSTINGER PLANS & OFFERS HERO (IMAGE EXACT MATCH) ── */}
        <div className="hpp-header-center">
          <h1 className="hpp-title">
            <span className="hpp-title-black">Plans &amp;</span>{' '}
            <span className="google-multicolor-offers">
              <span className="g-blue">o</span>
              <span className="g-red">f</span>
              <span className="g-yellow">f</span>
              <span className="g-blue">e</span>
              <span className="g-green">r</span>
              <span className="g-red">s</span>
            </span>
          </h1>

          {/* Trust Row - Horizontal Swipeable Pill Wrapper */}
          <div className="hpp-trust-scroll-wrapper">
            <div className="hpp-trust-row">
              <div className="hpp-trust-item">
                <FaShieldAlt />
                <span>100% code &amp; IP ownership</span>
              </div>
              <div className="hpp-trust-item">
                <FaHeadset />
                <span>24/7 direct senior support</span>
              </div>
              <div className="hpp-trust-item">
                <FaRedoAlt />
                <span>Cancel or pause anytime</span>
              </div>
            </div>
          </div>

          {/* Category Tabs Strip: Websites, E-Commerce, CRM, App, SaaS */}
          <div className="hpp-category-strip">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`hpp-cat-pill ${isActive ? 'active' : ''}`}
                >
                  <Icon className="hpp-cat-icon" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── 2. CONTROLS STRIP (CURRENCY TOGGLE: USD default, GBP, INR) ── */}
        <div className="hpp-controls-strip">
          <div className="hpp-currency-toggle">
            <button
              onClick={() => setCurrency('USD')}
              className={`hpp-curr-btn ${currency === 'USD' ? 'active' : ''}`}
            >
              USD ($)
            </button>
            <button
              onClick={() => setCurrency('GBP')}
              className={`hpp-curr-btn ${currency === 'GBP' ? 'active' : ''}`}
            >
              GBP (£)
            </button>
            <button
              onClick={() => setCurrency('INR')}
              className={`hpp-curr-btn ${currency === 'INR' ? 'active' : ''}`}
            >
              INR (₹)
            </button>
          </div>
        </div>

        {/* ── 3. 3-CARD PRICING GRID (EXACT SCREENSHOT 1 & 2 REPLICA) ── */}
        <div className="hpp-cards-grid">
          {activePlans.map((plan) => {
            const price = getPlanPriceObj(plan);

            return (
              <div
                key={plan.id}
                className={`hpp-card ${plan.isFeatured ? 'hpp-card-featured' : 'hpp-card-white'}`}
              >
                <div className="hpp-card-top">
                  <div className="hpp-card-header-row">
                    <div className="hpp-title-with-icon">
                      {renderPlanIcon(plan.iconType)}
                      <h3 className="hpp-plan-name">{plan.name}</h3>
                    </div>
                    <span className={`hpp-discount-badge ${plan.isFeatured ? 'hpp-badge-featured' : ''}`}>
                      {plan.discountBadge}
                    </span>
                  </div>

                  <p className="hpp-plan-desc">{plan.desc}</p>

                  <div className="hpp-price-box">
                    {price.old && <span className="hpp-old-price">{price.old}</span>}
                    <div className="hpp-main-price-row">
                      <span className="hpp-price-val">{price.current}</span>
                      {price.period && <span className="hpp-price-period">{price.period}</span>}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenPlan(plan)}
                    className={`hpp-plan-btn ${plan.isFeatured ? 'hpp-btn-solid' : 'hpp-btn-outline'}`}
                  >
                    <span>{plan.btnText || 'Get Started'}</span>
                    <span className="hpp-btn-arrow">&rarr;</span>
                  </button>

                  {(plan.deliveryNote || plan.renewalNote) && (
                    <p className="hpp-delivery-note">
                      {plan.deliveryNote || plan.renewalNote}
                    </p>
                  )}
                </div>

                <div className={`hpp-divider ${plan.isFeatured ? 'hpp-divider-dark' : ''}`} />

                <div className="hpp-features-body">
                  <ul className="hpp-features-list">
                    {plan.features.map((feat, idx) => {
                      const featText = typeof feat === 'string' ? feat : feat.text;
                      const isDisabled = typeof feat === 'object' && feat.disabled;
                      const isBold = typeof feat === 'object' && feat.bold;

                      return (
                        <li key={idx} className={`hpp-feature-item ${isDisabled ? 'hpp-feat-disabled' : 'hpp-feat-enabled'}`}>
                          <span className={`hpp-check-circle ${plan.isFeatured ? 'hpp-circle-purple' : isDisabled ? 'hpp-circle-dash' : 'hpp-circle-green'}`}>
                            {isDisabled ? '—' : '✓'}
                          </span>
                          <span className={`hpp-feature-text ${isBold ? 'hpp-feat-bold' : ''}`}>
                            {featText}
                          </span>
                        </li>
                      );
                    })}
                  </ul>

                  {plan.buildItems && plan.buildItems.length > 0 && (
                    <div className="hpp-build-with-container">
                      <div className={`hpp-divider-dashed ${plan.isFeatured ? 'hpp-divider-dashed-dark' : ''}`} />
                      <h4 className={`hpp-group-title ${plan.isFeatured ? 'hpp-title-dark' : ''}`}>
                        {plan.groupTitle || 'BUILD WITH:'}
                      </h4>
                      <ul className="hpp-features-list hpp-build-list">
                        {plan.buildItems.map((item, i) => {
                          const itemText = typeof item === 'string' ? item : item.text;
                          return (
                            <li key={i} className="hpp-feature-item hpp-feat-enabled">
                              <span className={`hpp-build-bullet-icon ${plan.isFeatured ? 'hpp-bullet-purple' : ''}`}>
                                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                  <circle cx="12" cy="12" r="9" />
                                  <circle cx="12" cy="12" r="3" fill="currentColor" />
                                </svg>
                              </span>
                              <span className="hpp-build-text">{itemText}</span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}

                  {plan.whyThisPlan && (
                    <div className="hpp-why-box">
                      <span className="hpp-why-title">{plan.whyThisPlan.title}</span>
                      <p className="hpp-why-text">{plan.whyThisPlan.text}</p>
                    </div>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* ── 4. QUICK INQUIRY MODAL (CHOOSE PLAN) ── */}
      {modalOpen && typeof document !== 'undefined' && createPortal(
        <div
          className="hpp-modal-overlay"
          onClick={() => {
            setModalOpen(false);
            setSubmitted(false);
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="hppModalTitle"
        >
          {submitted ? (
            /* ── DEDICATED MONEY & DOLLAR ($) ANIMATION SUCCESS POPUP ── */
            <div className="hpp-modal-card hpp-success-popup-card" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="hpp-modal-close"
                onClick={() => {
                  setModalOpen(false);
                  setSubmitted(false);
                }}
                aria-label="Close modal dialog"
              >
                <FaTimes />
              </button>

              {/* ── CENTRAL 3D DOLLAR COIN & MONEY ANIMATION STAGE ── */}
              <div className="hpp-money-animation-stage">
                {/* Floating Dollar Bills, Flying Cash, Gold Coins, Money Bags & Sparkles */}
                <span className="hpp-money-particle hpp-m-bill-1" aria-hidden="true">💵</span>
                <span className="hpp-money-particle hpp-m-flying-1" aria-hidden="true">💸</span>
                <span className="hpp-money-particle hpp-m-coin-1" aria-hidden="true">🪙</span>
                <span className="hpp-money-particle hpp-m-dollar-1" aria-hidden="true">$</span>
                <span className="hpp-money-particle hpp-m-bag-1" aria-hidden="true">💰</span>
                <span className="hpp-money-particle hpp-m-sparkle-1" aria-hidden="true">✨</span>
                <span className="hpp-money-particle hpp-m-bill-2" aria-hidden="true">💵</span>
                <span className="hpp-money-particle hpp-m-coin-2" aria-hidden="true">🪙</span>
                <span className="hpp-money-particle hpp-m-dollar-2" aria-hidden="true">$</span>
                <span className="hpp-money-particle hpp-m-sparkle-2" aria-hidden="true">✨</span>

                {/* 3D Golden Dollar Coin Medallion with Sweeping Shine & Verified Tick */}
                <div className="hpp-gold-dollar-coin">
                  <div className="hpp-coin-rim">
                    <span className="hpp-coin-dollar-sign">$</span>
                  </div>
                  <div className="hpp-coin-shine-sweep" />
                  <div className="hpp-coin-verified-tick">✓</div>
                </div>
              </div>

              {/* Special Offer Status Pill */}
              <span className="hpp-money-offer-tag">💰 Special Offer Deal Locked In</span>

              <h2 className="hpp-success-popup-title">Submitted Successfully!</h2>
              <p className="hpp-success-popup-subtitle">
                Your discounted rate &amp; project scope have been confirmed.
              </p>

              <button
                type="button"
                className="hpp-success-done-btn"
                onClick={() => {
                  setModalOpen(false);
                  setSubmitted(false);
                }}
              >
                Done
              </button>
            </div>
          ) : (
            <div className="hpp-modal-card" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="hpp-modal-close"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal dialog"
              >
                <FaTimes />
              </button>

              <h3 id="hppModalTitle" className="hpp-modal-title">Get Started with Your Plan</h3>
              <p className="hpp-modal-sub">
                Lock in your discounted rate and schedule an architectural discovery session within 2 hours.
              </p>

              {selectedPlan && (
                <div className="hpp-modal-summary-box">
                  <div className="hpp-summary-left">
                    <div className="hpp-summary-plan">{selectedPlan.name}</div>
                    {selectedPlan.discountBadge && (
                      <span className="hpp-summary-badge">{selectedPlan.discountBadge}</span>
                    )}
                  </div>
                  <div className="hpp-summary-price">
                    {(() => {
                      const p = getPlanPriceObj(selectedPlan);
                      return `${p.current}${p.period ? ' ' + p.period : ''}`;
                    })()}
                  </div>
                </div>
              )}

              <form onSubmit={handleFormSubmit} className="hpp-modal-form">
                <div className="hpp-form-group">
                  <label className="hpp-form-label">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Chen"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="hpp-form-input"
                    autoFocus
                  />
                </div>

                <div className="hpp-form-group">
                  <label className="hpp-form-label">Work / Corporate Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="hpp-form-input"
                  />
                  <EmailVerificationBadge
                    email={formData.email}
                    onEmailChange={(newVal) => setFormData({ ...formData, email: newVal })}
                    onVerified={() => { }}
                  />
                </div>

                <div className="hpp-form-group">
                  <label className="hpp-form-label">WhatsApp or Direct Phone (Optional)</label>
                  <input
                    type="tel"
                    placeholder="+1 555-0199 or +91 98765-43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="hpp-form-input"
                  />
                </div>

                <div className="hpp-form-group">
                  <label className="hpp-form-label">Technical Scope &amp; Target Deliverables</label>
                  <textarea
                    rows="3"
                    placeholder="Specify what you need built, redesigned, or key features..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="hpp-form-textarea"
                  />
                </div>

                <div className="hpp-modal-actions">
                  <button type="submit" className="hpp-modal-submit-btn" disabled={isSubmitting}>
                    <span>{isSubmitting ? 'Locking in Plan...' : 'Lock In Plan & Proceed →'}</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>,
        document.body
      )}

    </div>
  );
}
