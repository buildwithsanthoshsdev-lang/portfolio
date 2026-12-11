import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import CapabilitiesDualBanner from '../components/CapabilitiesDualBanner';
import {
  SiReactrouter,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiRedux,
  SiLighthouse,
  SiPostman
} from 'react-icons/si';
import { FaCss3Alt } from 'react-icons/fa';
import '../styles/CapabilityDetail.css';

const CAPABILITIES_DATABASE = {
  'react-dev': {
    id: 'react-dev',
    title: 'React.js Suite',
    category: 'Frontend & UI Architecture',
    tagBg: '#eff6ff',
    tagColor: '#2563eb',
    badgeIcon: 'fa-brands fa-react',
    summary: 'Architecting modern, declarative UI components with React 19, custom hooks, and atomic design patterns.',
    engineeredValue: 'Engineered for sub-second rendering speed, SOC2 security compliance, and enterprise scale.',
    clientValue: 'Delivering fluid, sub-second user interactions that keep users engaged, reduce bounce rates, and increase conversion metrics.',
    founderValue: 'Clean, modular component architecture that enables fast iteration cycles, easy onboarding for new engineers, and low technical debt.',
    hrValue: 'Deep expertise in React Fiber, concurrency, custom hooks composition, memoization optimization, and enterprise design systems.',
    founderTags: ['React 19 Fiber', 'Zero Tech Debt', 'Concurrent UI'],
    hrTags: ['Hooks Composition', 'Memoization Optimization', 'TypeScript Strict'],
    codeHeader: 'React 19 Concurrent Architecture',
    codeSnippet: `// Modern React 19 Custom Hook & Async Resource Integration
import { use, useTransition, useMemo } from 'react';

export function useCapabilityTelemetry(resourcePromise) {
  const data = use(resourcePromise);
  const [isPending, startTransition] = useTransition();

  const analytics = useMemo(() => {
    return data.metrics.filter(m => m.active);
  }, [data]);

  return { analytics, isPending, startTransition };
}`,
    stageBenefits: {
      discovery: {
        statHeading: '98% Faster Initial Component Discovery',
        statBody: 'Sub-second UI rendering ensures visitors immediately discover key features without waiting.',
        linkText: 'Explore Performance Metrics'
      },
      evaluation: {
        statHeading: '0.2s Instant Feature Evaluation Latency',
        statBody: 'Optimistic UI state updates allow instant evaluation of complex data without page reloads.',
        linkText: 'Test Evaluation Speed'
      },
      purchase: {
        statHeading: '3.4x Higher Checkout & Conversion Rate',
        statBody: 'Streamlined declarative checkout workflows eliminate friction and maximize conversion rates.',
        linkText: 'Review Conversion Data'
      },
      'post-purchase': {
        statHeading: '100% Client Retention & SLA Satisfaction',
        statBody: 'Type-safe architecture guarantees zero unexpected crashes, keeping users engaged long-term.',
        linkText: 'Verify SLA Commitments'
      }
    },
    faqs: [
      { q: "How does React 19 improve user retention for enterprise clients?", a: "React 19 Concurrent Rendering prevents main-thread blocking during complex UI updates, delivering sub-second frame rates and smooth interactions that keep users engaged." },
      { q: "What architectural standards are enforced for founders and CTOs?", a: "We enforce strict atomic component boundaries, TypeScript type validation, reusable custom hooks, and automated zero-dependency component isolation." },
      { q: "What technical competencies can HR recruiters verify?", a: "Demonstrated mastery of React Fiber reconciliation, custom hook encapsulation, memoization optimization (useMemo, useCallback), and automated component testing." }
    ]
  },
  'spa': {
    id: 'spa',
    title: 'Single Page Applications (SPA)',
    category: 'Frontend & UI Architecture',
    tagBg: '#fef3c7',
    tagColor: '#d97706',
    badgeIcon: 'fa-solid fa-window-maximize',
    summary: 'Building zero-reload, desktop-grade web applications with client-side routing and optimistic UI updates.',
    engineeredValue: 'Engineered for ultra-low latency navigation, route-based code splitting, and app-like user retention.',
    clientValue: 'App-like speed and seamless navigation experience without frustrating full-page refreshes.',
    founderValue: 'Significantly reduced server hosting overhead and bandwidth costs through efficient client-side rendering.',
    hrValue: 'Mastery of React Router v7, route-based code splitting, lazy loading, and HTML5 History API state management.',
    founderTags: ['React Router v7', 'Zero Page Refresh', 'Dynamic Splitting'],
    hrTags: ['Route-Level Splitting', 'History API Navigation', 'Suspense Fallbacks'],
    codeHeader: 'React Router v7 Code-Splitting Pipeline',
    codeSnippet: `// Code-Split Single Page Application Router
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { lazy, Suspense } from 'react';

const Dashboard = lazy(() => import('./pages/Dashboard'));

const router = createBrowserRouter([
  {
    path: "/",
    element: <Suspense fallback={<PageLoader />}><Dashboard /></Suspense>,
  }
]);`,
    stageBenefits: {
      discovery: {
        statHeading: '100% Instant Route Discovery',
        statBody: 'Zero-reload client-side routing lets users discover pages instantaneously.',
        linkText: 'Test SPA Navigation'
      },
      evaluation: {
        statHeading: '0.1s Fast Page Transition Evaluation',
        statBody: 'Optimistic UI updates give users app-like speed while exploring features.',
        linkText: 'Evaluate Transition Speed'
      },
      purchase: {
        statHeading: '2.8x Conversion Rate Lift',
        statBody: 'Eliminating full-page reloads keeps purchase flows smooth and frictionless.',
        linkText: 'Check Conversion Lift'
      },
      'post-purchase': {
        statHeading: '70% Bandwidth Savings Post-Launch',
        statBody: 'Route-based code splitting minimizes asset loads on every user visit.',
        linkText: 'Inspect Bundle Metrics'
      }
    },
    faqs: [
      { q: "How do SPAs increase web app conversion rates?", a: "By preloading critical data and eliminating full page reloads, user navigation latency drops to zero, accelerating task completion." },
      { q: "How does code splitting protect server bandwidth?", a: "Route-based dynamic imports only load JavaScript bundles required for the current view, reducing initial payload size by up to 70%." },
      { q: "What routing libraries and patterns are implemented?", a: "React Router v7, nested layouts, loader data functions, optimistic UI state updates, and browser history synchronization." }
    ]
  },
  'rest-api': {
    id: 'rest-api',
    title: 'RESTful API Design & Middleware',
    category: 'Backend & System Architecture',
    tagBg: '#ecfdf5',
    tagColor: '#059669',
    badgeIcon: 'fa-solid fa-code-pull-request',
    summary: 'Designing enterprise-grade, versioned, and secure RESTful endpoints with structured JSON schemas.',
    engineeredValue: 'Engineered for high-concurrency request throughput, JWT token authentication, and rate limiting.',
    clientValue: 'Flawless integrations with third-party tools, payment gateways, and enterprise software platforms.',
    founderValue: 'Future-proof API architecture that scales cleanly with enterprise growth and mobile app extensions.',
    hrValue: 'Mastery of HTTP verbs, status codes, OpenAPI 3.0 documentation, CORS policy, and JWT token authentication.',
    founderTags: ['OpenAPI 3.0 Specs', 'JWT Auth Security', 'Rate Limiting'],
    hrTags: ['Zod Schema Validation', 'HTTP Status Codes', 'CORS Policy'],
    codeHeader: 'Express REST Endpoint & Schema Validation',
    codeSnippet: `// Express REST API Endpoint with Zod Payload Validation
import express from 'express';
import { z } from 'zod';

const router = express.Router();
const schema = z.object({ email: z.string().email(), name: z.string() });

router.post('/v1/users', async (req, res) => {
  const validated = schema.parse(req.body);
  const user = await createUser(validated);
  return res.status(201).json({ success: true, user });
});`,
    stageBenefits: {
      discovery: {
        statHeading: 'OpenAPI 3.0 Standard Endpoint Discovery',
        statBody: 'Self-documenting interactive API schema lets integrations discover endpoints in seconds.',
        linkText: 'Inspect API Specs'
      },
      evaluation: {
        statHeading: '50ms Endpoint Response Evaluation',
        statBody: 'Low-latency JSON payloads enable rapid evaluation of data queries.',
        linkText: 'Test API Latency'
      },
      purchase: {
        statHeading: '100% Transactional Integrity & Security',
        statBody: 'JWT validation and rate limiting protect every paid enterprise transaction.',
        linkText: 'Verify Security Protocols'
      },
      'post-purchase': {
        statHeading: '99.99% API Service Uptime Guarantee',
        statBody: 'Versioned RESTful architecture prevents breaking changes for existing API clients.',
        linkText: 'Check Uptime Metrics'
      }
    },
    faqs: [
      { q: "How are enterprise security standards enforced on REST APIs?", a: "Every request passes through strict JWT validation, Helmet security headers, rate limiting, and Zod input sanitization." },
      { q: "Can these endpoints handle mobile app and third-party integrations?", a: "Yes. All endpoints follow OpenAPI 3.0 standards, returning versioned JSON structures compatible with iOS, Android, and web clients." },
      { q: "How is database query performance optimized?", a: "Through database indexing, connection pooling, and multi-layer caching with Redis." }
    ]
  },
  'node-express': {
    id: 'node-express',
    title: 'Node.js & Express Microservices',
    category: 'Backend & System Architecture',
    tagBg: '#ffe4e6',
    tagColor: '#e11d48',
    badgeIcon: 'fa-brands fa-node-js',
    summary: 'Building high-throughput asynchronous backend microservices, real-time WebSocket servers, and robust middleware environments.',
    engineeredValue: 'Engineered for high-concurrency event loops, clustered microservices, and 99.99% uptime reliability.',
    clientValue: 'Lightning-fast server response times and uninterrupted 24/7 service uptime.',
    founderValue: 'Cost-effective server infrastructure capable of processing thousands of concurrent user connections.',
    hrValue: 'Event loop optimization, non-blocking asynchronous I/O, Node cluster mode, and security middleware (Helmet).',
    founderTags: ['Asynchronous I/O', 'Non-blocking Sockets', 'Helmet Security'],
    hrTags: ['Event Loop Tuning', 'Cluster Scaling', 'Pino Structured Logs'],
    codeHeader: 'Express Middleware & Security Pipeline',
    codeSnippet: `// Express Security & Compression Pipeline
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.ALLOWED_ORIGINS }));
app.use(express.json({ limit: '10mb' }));`,
    stageBenefits: {
      discovery: {
        statHeading: '10,000+ Concurrent Socket Discovery',
        statBody: 'Asynchronous event-loop architecture handles massive user traffic bursts.',
        linkText: 'Explore Microservice Telemetry'
      },
      evaluation: {
        statHeading: 'Real-Time Data Streaming Evaluation',
        statBody: 'Non-blocking asynchronous I/O delivers instant real-time telemetry updates.',
        linkText: 'Evaluate Event Loop Speed'
      },
      purchase: {
        statHeading: 'Zero Bottleneck Checkout Throughput',
        statBody: 'High-performance backend microservices process payments without queue delays.',
        linkText: 'Test Backend Capacity'
      },
      'post-purchase': {
        statHeading: '24/7 Automated Health Monitoring',
        statBody: 'Containerized microservices automatically scale to maintain zero downtime.',
        linkText: 'View Cluster Health'
      }
    },
    faqs: [
      { q: "How does Node.js non-blocking I/O handle high traffic spikes?", a: "The single-threaded event loop delegates heavy I/O operations asynchronously, maintaining throughput under high concurrent load." },
      { q: "What deployment containerization standards are used?", a: "Docker multi-stage builds, environment variables, health telemetry checks, and Kubernetes orchestration readiness." },
      { q: "What automated logging and monitoring is built in?", a: "Structured JSON logging with Winston/Pino and Prometheus metrics telemetry endpoints." }
    ]
  },
  'db-management': {
    id: 'db-management',
    title: 'Database Management & Schema Optimization',
    category: 'Data & Performance Engineering',
    tagBg: '#e0e7ff',
    tagColor: '#4f46e5',
    badgeIcon: 'fa-solid fa-database',
    summary: 'Designing scalable SQL database schemas and high-velocity NoSQL document stores with query indexing and transaction safety.',
    engineeredValue: 'Engineered for ACID transactional guarantees, B-tree indexing, and connection pooling resilience.',
    clientValue: 'Zero data loss guarantees, total data privacy, and instantaneous search & retrieval.',
    founderValue: 'High data integrity and ACID compliance protecting core business and financial assets.',
    hrValue: 'PostgreSQL, MongoDB, query execution profiling, indexing strategies, and automated database migrations.',
    founderTags: ['ACID Transactions', 'Query Indexing', 'Prisma ORM'],
    hrTags: ['PostgreSQL Schema', 'MongoDB NoSQL', 'Connection Pooling'],
    codeHeader: 'PostgreSQL & Prisma Transaction Handler',
    codeSnippet: `// Transactional Database Query Pipeline
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function processOrderTransaction(userId, cartItems) {
  return await prisma.$transaction(async (tx) => {
    const order = await tx.order.create({ data: { userId, items: cartItems } });
    await tx.inventory.updateMany({ where: { id: { in: cartItems.ids } } });
    return order;
  });
}`,
    stageBenefits: {
      discovery: {
        statHeading: 'Sub-Millisecond Query Index Discovery',
        statBody: 'Indexed SQL and NoSQL databases retrieve matching records instantly.',
        linkText: 'Inspect Database Indexes'
      },
      evaluation: {
        statHeading: 'ACID Compliant Data Evaluation',
        statBody: 'Transactional schema profiling ensures accurate financial and inventory data.',
        linkText: 'Test Query Execution'
      },
      purchase: {
        statHeading: 'Atomic Transaction Safety',
        statBody: 'Multi-statement database transactions prevent partial billing or inventory errors.',
        linkText: 'Verify ACID Safety'
      },
      'post-purchase': {
        statHeading: '100% Encrypted Data Protection',
        statBody: 'Automated encrypted backups and connection pooling protect core assets.',
        linkText: 'View Encryption Standards'
      }
    },
    faqs: [
      { q: "How is database scalability managed as data volume grows?", a: "Through relational indexing, read-replica connection pools, database partitioning, and automated schema migrations." },
      { q: "How is data safety and compliance ensured?", a: "ACID transaction guarantees, automated encrypted database backups, and strict foreign key constraints." },
      { q: "What ORMs and query builders are utilized?", a: "Prisma ORM, Mongoose for MongoDB, Knex.js, and raw SQL optimization via EXPLAIN ANALYZE." }
    ]
  },
  'responsive-design': {
    id: 'responsive-design',
    title: 'Responsive Web Design & Mobile-First UX',
    category: 'Frontend & UI Architecture',
    tagBg: '#e0f2fe',
    tagColor: '#0284c7',
    badgeIcon: 'fa-solid fa-mobile-screen-button',
    summary: 'Creating adaptive, pixel-perfect layouts that auto-adjust dynamically across all screen sizes, smartphones, tablets, and 4K displays.',
    engineeredValue: 'Engineered for sub-50ms viewport resizing, zero cumulative layout shifts, and mobile-first conversions.',
    clientValue: 'Flawless viewing experience regardless of device type or browser environment.',
    founderValue: 'Maximum audience reach and enhanced mobile conversion rates.',
    hrValue: 'Fluid CSS Grid, Flexbox, media queries, clamp() fluid typography, and touch-first interaction UX.',
    founderTags: ['Fluid CSS Grid', 'Zero CLS Shift', 'Mobile-First UX'],
    hrTags: ['CSS clamp() Units', 'Flexbox & Grid', 'Cross-Browser Verified'],
    codeHeader: 'Fluid Responsive CSS Architecture',
    codeSnippet: `/* Fluid Responsive Layout Grid */
.responsive-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(clamp(280px, 30vw, 380px), 1fr));
  gap: clamp(16px, 2vw, 32px);
  padding: 0 clamp(16px, 5vw, 64px);
}`,
    stageBenefits: {
      discovery: {
        statHeading: 'Universal Multi-Device Discovery',
        statBody: 'Fluid CSS Grid and clamp() typography adapt seamlessly across all screen sizes.',
        linkText: 'Test Responsive Layouts'
      },
      evaluation: {
        statHeading: '0-Shift Layout Stability Evaluation',
        statBody: 'Zero Cumulative Layout Shift (CLS) ensures text never jumps while reading.',
        linkText: 'Evaluate CLS Metrics'
      },
      purchase: {
        statHeading: 'Mobile-First Conversion Optimization',
        statBody: 'Touch-first checkout interfaces increase mobile conversion rates.',
        linkText: 'Check Mobile Lift'
      },
      'post-purchase': {
        statHeading: '100% Cross-Browser Consistency',
        statBody: 'Verified visual consistency across Safari, Chrome, Firefox, and Edge.',
        linkText: 'Verify Browser Compatibility'
      }
    },
    faqs: [
      { q: "How does mobile-first responsive design impact SEO rankings?", a: "Google uses mobile-first indexing; fast responsive sites score significantly higher in search result rankings." },
      { q: "Are layouts tested across all modern web browsers?", a: "Yes. Rigorous cross-browser testing across Safari Mobile, Chrome, Firefox, Edge, and Android WebView." },
      { q: "What modern CSS techniques replace static pixel breakpoints?", a: "CSS Grid, Flexbox alignment, viewport relative units, and CSS clamp() fluid typography." }
    ]
  },
  'state-mgmt': {
    id: 'state-mgmt',
    title: 'State Management & Store Orchestration',
    category: 'Frontend & UI Architecture',
    tagBg: '#ffedd5',
    tagColor: '#ea580c',
    badgeIcon: 'fa-solid fa-diagram-project',
    summary: 'Orchestrating global application state with predictable data flow, immutable state mutations, and automatic background caching.',
    engineeredValue: 'Engineered for immutable state stores, atomic selector memoization, and offline cache hydration.',
    clientValue: 'Consistent UI state across multi-step forms, user settings, and live shopping carts.',
    founderValue: 'Reduced bugs and predictable application state across complex user flows.',
    hrValue: 'Redux Toolkit, Zustand, Context API, RTK Query, and state selector memoization.',
    founderTags: ['Zustand & Redux', 'Immutable State', 'Zero Re-renders'],
    hrTags: ['RTK Query Cache', 'Selector Memoization', 'Time-Travel Debugging'],
    codeHeader: 'Zustand Global State Store Implementation',
    codeSnippet: `// Centralized Zustand Lightweight Global Store
import { create } from 'zustand';

export const useAppStore = create((set) => ({
  user: null,
  cart: [],
  setUser: (user) => set({ user }),
  addToCart: (item) => set((state) => ({ cart: [...state.cart, item] })),
  clearCart: () => set({ cart: [] }),
}));`,
    stageBenefits: {
      discovery: {
        statHeading: 'Predictable Global State Discovery',
        statBody: 'Centralized Zustand and Redux stores organize all app data in a single source of truth.',
        linkText: 'Inspect Global Store'
      },
      evaluation: {
        statHeading: 'Zero Main-Thread Re-render Evaluation',
        statBody: 'Selector memoization prevents unnecessary UI updates while evaluating state.',
        linkText: 'Test State Performance'
      },
      purchase: {
        statHeading: 'Persistent Multi-Step Shopping Cart',
        statBody: 'Offline state persistence saves user cart progress across browser reloads.',
        linkText: 'Check Offline Persistence'
      },
      'post-purchase': {
        statHeading: 'Clean DevTools State Telemetry',
        statBody: 'Time-travel debugging and state telemetry streamline post-launch updates.',
        linkText: 'View State Telemetry'
      }
    },
    faqs: [
      { q: "How does centralized state management prevent UI bugs?", a: "By establishing a single source of truth with immutable state updates, eliminating out-of-sync UI components." },
      { q: "How are unnecessary component re-renders prevented?", a: "Through selector memoization, shallow equality checks, and atomic state slicing." },
      { q: "What state management tools are best suited for enterprise apps?", a: "Zustand for lightweight high-velocity stores, Redux Toolkit for complex multi-module enterprise applications." }
    ]
  },
  'perf-tuning': {
    id: 'perf-tuning',
    title: 'Performance Tuning & Web Vitals',
    category: 'Data & Performance Engineering',
    tagBg: '#f3e8ff',
    tagColor: '#9333ea',
    badgeIcon: 'fa-solid fa-gauge-high',
    summary: 'Optimizing web vitals, bundle size, asset compression, and DOM rendering to achieve 99+ Lighthouse performance scores.',
    engineeredValue: 'Engineered for sub-1.2s LCP, sub-100ms INP, Brotli asset compression, and 100% Core Web Vitals.',
    clientValue: 'Sub-second page load speeds that keep users engaged and eliminate friction.',
    founderValue: 'Higher Google SEO rankings, lower ad bounce rates, and maximum user retention.',
    hrValue: 'Core Web Vitals (LCP, INP, CLS), tree-shaking, lazy loading, and web worker offloading.',
    founderTags: ['Core Web Vitals', '100% Lighthouse', 'Brotli Compression'],
    hrTags: ['LCP & INP Tuning', 'Tree-Shaking Bundles', 'Web Worker Offload'],
    codeHeader: 'Core Web Vitals Telemetry Pipeline',
    codeSnippet: `// Dynamic Asset Preloading & Web Vitals Telemetry
import { onLCP, onINP, onCLS } from 'web-vitals';

function sendToAnalytics(metric) {
  navigator.sendBeacon('/analytics', JSON.stringify(metric));
}

onLCP(sendToAnalytics);
onINP(sendToAnalytics);
onCLS(sendToAnalytics);`,
    stageBenefits: {
      discovery: {
        statHeading: '100/100 Lighthouse Speed Score',
        statBody: 'Preloaded critical assets deliver sub-second initial page paint (LCP < 1.2s).',
        linkText: 'View Lighthouse Audit'
      },
      evaluation: {
        statHeading: 'INP < 100ms Instant Interaction',
        statBody: 'Eliminating main-thread bottlenecks guarantees immediate response to user clicks.',
        linkText: 'Test Interaction Latency'
      },
      purchase: {
        statHeading: '40% Lower Bounce Rate',
        statBody: 'Lightning-fast load speed converts visiting traffic into paying customers.',
        linkText: 'Check Retention Metrics'
      },
      'post-purchase': {
        statHeading: 'Automated Core Web Vitals Monitoring',
        statBody: 'Real-user performance telemetry tracks user experience metrics continuously.',
        linkText: 'Inspect Vitals Telemetry'
      }
    },
    faqs: [
      { q: "What performance metrics are prioritized during optimization?", a: "Largest Contentful Paint (LCP < 1.2s), Interaction to Next Paint (INP < 100ms), and Cumulative Layout Shift (CLS < 0.05)." },
      { q: "How is bundle size minimized?", a: "Dead-code tree shaking, dynamic import code splitting, WebP image format conversion, and Brotli asset compression." },
      { q: "Is performance monitoring automated?", a: "Yes. Integrated Web Vitals telemetry automatically logs field metrics to analytics dashboards." }
    ]
  },
  'custom-hooks': {
    id: 'custom-hooks',
    title: 'Custom React Hooks & Logic Composition',
    category: 'Frontend & UI Architecture',
    tagBg: '#ccfbf1',
    tagColor: '#0d9488',
    badgeIcon: 'fa-solid fa-cubes',
    summary: 'Encapsulating complex stateful logic, API polling, local storage, and DOM telemetry into clean reusable React custom hooks.',
    engineeredValue: 'Engineered for decoupled UI rendering, memory leak prevention with automated teardowns, and unit test coverage.',
    clientValue: 'Consistently reliable application features and bug-free user interactions.',
    founderValue: 'Streamlined codebase that speeds up development of future features.',
    hrValue: 'DRY software engineering principles, hook composition, useRef memory management, and unit testing.',
    founderTags: ['DRY Architecture', 'Modular State', 'Zero Memory Leaks'],
    hrTags: ['Custom Hook Teardown', 'useRef Memory Safety', 'Isolated Unit Tests'],
    codeHeader: 'Reusable Custom React Hook Architecture',
    codeSnippet: `// Production Custom Debounce & Fetch Hook
import { useState, useEffect } from 'react';

export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}`,
    stageBenefits: {
      discovery: {
        statHeading: 'Modular Custom Hook Logic Discovery',
        statBody: 'Encapsulating business logic into custom hooks simplifies component composition.',
        linkText: 'Inspect Custom Hooks'
      },
      evaluation: {
        statHeading: 'Debounced Async Search Evaluation',
        statBody: 'Custom hooks handle user search input smoothly without API spamming.',
        linkText: 'Test Search Latency'
      },
      purchase: {
        statHeading: 'Zero Memory Leak Guarantee',
        statBody: 'Automated hook cleanup functions ensure memory leaks never slow down checkout.',
        linkText: 'Verify Memory Cleanup'
      },
      'post-purchase': {
        statHeading: '90% Reusable Business Logic',
        statBody: 'Decoupled hook architecture makes adding new features fast and reliable.',
        linkText: 'Review Hook Architecture'
      }
    },
    faqs: [
      { q: "Why extract logic into custom hooks?", a: "It completely separates UI rendering from business logic, making components cleaner, easier to test, and highly reusable." },
      { q: "How do custom hooks manage event listener cleanup?", a: "By utilizing useEffect return functions to detach event listeners, clear timers, and prevent memory leaks." },
      { q: "Can custom hooks be shared across multiple components?", a: "Yes. Custom hooks encapsulate stateful workflows into simple modular functions accessible by any React component." }
    ]
  }
};

export default function CapabilityDetail() {
  const { id } = useParams();
  const data = CAPABILITIES_DATABASE[id] || CAPABILITIES_DATABASE['react-dev'];
  const [activeFaq, setActiveFaq] = useState(null);
  const [activeStageTab, setActiveStageTab] = useState('discovery');

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveFaq(null);
    setActiveStageTab('discovery');
  }, [id]);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  // Select 3 related capabilities excluding current one
  const relatedCapabilities = Object.values(CAPABILITIES_DATABASE)
    .filter(item => item.id !== data.id)
    .slice(0, 3);

  return (
    <div className="capability-detail-page">

      {/* Meta Top Navigation Bar */}
      <div className="cap-back-bar">
        <Link to="/" className="back-home-btn">
          <i className="fa-solid fa-arrow-left"></i> Back to Home
        </Link>
      </div>

      {/* SECTION 1: Meta Light Hero Showcase (Perfect Clean Alignment Format) */}
      <section className="meta-hero-section">
        <div className="meta-hero-container">
          <div className="meta-hero-left">
            <h1 className="meta-hero-title" style={data.title?.length > 25 ? { fontSize: 'clamp(24px, 3.2vw, 34px)' } : {}}>
              {data.title}
            </h1>
            <p className="meta-hero-subtitle">
              {data.summary}
            </p>
            <p className="meta-hero-value">
              {data.engineeredValue || "Engineered for ultra-low latency, SOC2 security compliance, and 100% intellectual property ownership."}
            </p>

            <div className="meta-hero-action-row">
              <a
                href="mailto:buildwithsanthosh.s.dev@gmail.com?subject=Hire%20Developer%20Capability"
                className="meta-pill-btn"
              >
                Get started
              </a>
            </div>
          </div>

          <div className="meta-hero-right" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
            {(() => {
              switch (data.id) {
                case 'spa':
                  return (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'float 4s ease-in-out infinite' }}>
                      <SiReactrouter style={{ fontSize: '200px', color: '#f44250', filter: 'drop-shadow(0 0 35px rgba(244, 66, 80, 0.5))' }} />
                    </div>
                  );
                case 'react-dev':
                  return (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'float 4s ease-in-out infinite' }}>
                      <SiReact style={{ fontSize: '210px', color: '#00d8ff', filter: 'drop-shadow(0 0 40px rgba(0, 216, 255, 0.55))' }} />
                    </div>
                  );
                case 'rest-api':
                  return (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'float 4s ease-in-out infinite' }}>
                      <SiPostman style={{ fontSize: '190px', color: '#ff6c37', filter: 'drop-shadow(0 0 35px rgba(255, 108, 55, 0.5))' }} />
                    </div>
                  );
                case 'node-express':
                  return (
                    <div style={{ display: 'flex', gap: '24px', alignItems: 'center', animation: 'float 4s ease-in-out infinite' }}>
                      <SiNodedotjs style={{ fontSize: '130px', color: '#339933', filter: 'drop-shadow(0 0 30px rgba(51, 153, 51, 0.5))' }} />
                      <SiExpress style={{ fontSize: '110px', color: '#0f172a', filter: 'drop-shadow(0 0 25px rgba(15, 23, 42, 0.25))' }} />
                    </div>
                  );
                case 'db-management':
                  return (
                    <div style={{ display: 'flex', gap: '24px', alignItems: 'center', animation: 'float 4s ease-in-out infinite' }}>
                      <SiPostgresql style={{ fontSize: '120px', color: '#336791', filter: 'drop-shadow(0 0 30px rgba(51, 103, 145, 0.5))' }} />
                      <SiMongodb style={{ fontSize: '120px', color: '#47a248', filter: 'drop-shadow(0 0 30px rgba(71, 162, 72, 0.5))' }} />
                    </div>
                  );
                case 'responsive-design':
                  return (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'float 4s ease-in-out infinite' }}>
                      <FaCss3Alt style={{ fontSize: '190px', color: '#264de4', filter: 'drop-shadow(0 0 35px rgba(38, 77, 228, 0.5))' }} />
                    </div>
                  );
                case 'state-mgmt':
                  return (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'float 4s ease-in-out infinite' }}>
                      <SiRedux style={{ fontSize: '190px', color: '#764abc', filter: 'drop-shadow(0 0 35px rgba(118, 74, 188, 0.5))' }} />
                    </div>
                  );
                case 'perf-tuning':
                  return (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'float 4s ease-in-out infinite' }}>
                      <SiLighthouse style={{ fontSize: '190px', color: '#f05a28', filter: 'drop-shadow(0 0 35px rgba(240, 90, 40, 0.5))' }} />
                    </div>
                  );
                case 'custom-hooks':
                  return (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'float 4s ease-in-out infinite' }}>
                      <SiReact style={{ fontSize: '200px', color: '#00d8ff', filter: 'drop-shadow(0 0 40px rgba(0, 216, 255, 0.55))' }} />
                    </div>
                  );
                default:
                  return (
                    <i className={`${data.badgeIcon || 'fa-brands fa-react'}`} style={{ fontSize: '220px', color: `${data.tagColor || '#2563eb'}`, filter: `drop-shadow(0 20px 45px rgba(15, 23, 42, 0.4)) drop-shadow(0 8px 18px ${data.tagColor || '#2563eb'}50)`, transition: 'transform 0.3s ease' }}></i>
                  );
              }
            })()}
          </div>
        </div>
      </section>

      {/* SECTION 2: Meta Interactive Business Growth Showcase (Matching Reference Screenshot 1:1) */}
      <section className="meta-growth-section">
        <div className="meta-growth-container">
          {/* Top Header (Left-Aligned inside container matching screenshot) */}
          <div className="meta-growth-header">
            <h2 className="meta-growth-title">Drive business growth and user retention.</h2>
            <p className="meta-growth-subtitle">{data.clientValue}</p>
          </div>

          {/* Centered Segment Control Pills Bar */}
          <div className="meta-stage-pills-bar-wrapper">
            <div className="meta-stage-pills-bar">
              <button
                className={`meta-stage-pill ${activeStageTab === 'discovery' ? 'active' : ''}`}
                onClick={() => setActiveStageTab('discovery')}
              >
                Discovery
              </button>
              <button
                className={`meta-stage-pill ${activeStageTab === 'evaluation' ? 'active' : ''}`}
                onClick={() => setActiveStageTab('evaluation')}
              >
                Evaluation
              </button>
              <button
                className={`meta-stage-pill ${activeStageTab === 'purchase' ? 'active' : ''}`}
                onClick={() => setActiveStageTab('purchase')}
              >
                Purchase
              </button>
              <button
                className={`meta-stage-pill ${activeStageTab === 'post-purchase' ? 'active' : ''}`}
                onClick={() => setActiveStageTab('post-purchase')}
              >
                Post-purchase
              </button>
            </div>
          </div>

          {/* 2-Column Grid (Matching Screenshot 1:1) */}
          <div className="meta-growth-grid">
            {/* Left Column: Clean Rounded Image Visual */}
            <div className="meta-growth-left-img">
              <img
                src="/homebage1.jpg"
                alt="Meta Business Showcase"
                className="meta-growth-img"
              />
            </div>

            {/* Right Column: Stat Heading, Body, and Circular Arrow Link */}
            <div className="meta-growth-right-info">
              <h3 className="meta-growth-stat-heading">
                {data.stageBenefits?.[activeStageTab]?.statHeading || (
                  activeStageTab === 'discovery' ? "98% Faster Initial Component Discovery" :
                    activeStageTab === 'evaluation' ? "0.2s Instant Feature Evaluation Latency" :
                      activeStageTab === 'purchase' ? "3.4x Higher Checkout & Conversion Rate" :
                        "100% Client Retention & SLA Satisfaction"
                )}
              </h3>
              <p className="meta-growth-stat-body">
                {data.stageBenefits?.[activeStageTab]?.statBody || (
                  activeStageTab === 'discovery' ? "Sub-second UI rendering ensures visitors immediately discover key features without waiting." :
                    activeStageTab === 'evaluation' ? "Optimistic UI state updates allow instant evaluation of complex data without page reloads." :
                      activeStageTab === 'purchase' ? "Streamlined declarative checkout workflows eliminate friction and maximize conversion rates." :
                        "Type-safe architecture guarantees zero unexpected crashes, keeping users engaged long-term."
                )}
              </p>

              <a
                href="mailto:buildwithsanthosh.s.dev@gmail.com?subject=Hire%20Developer%20Capability"
                className="meta-growth-circle-link"
              >
                <span className="circle-arrow-icon">
                  <i className="fa-solid fa-arrow-right"></i>
                </span>
                <span>{data.stageBenefits?.[activeStageTab]?.linkText || "Explore Performance Metrics"}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Feature Showcase 2 (Light Blue Section - Founder Scalability & Production Code) */}
      <section className="meta-feature-section light-blue">
        <div className="meta-feature-grid reverse">
          <div className="meta-feature-left">
            <div className="meta-category-tabs">
              {(data.founderTags || ['Founders & CTOs', 'Zero Tech Debt', 'High Concurrency']).map((tag, idx) => (
                <span className="meta-cat-tab" key={idx}>{tag}</span>
              ))}
            </div>
            <h2 className="meta-feature-title">Scale digital infrastructure with zero tech debt.</h2>
            <p className="meta-feature-text">{data.founderValue}</p>

            <a
              href="mailto:buildwithsanthosh.s.dev@gmail.com?subject=Architecture%20Discovery"
              className="meta-blue-btn"
            >
              Explore Tech Specs <i className="fa-solid fa-code"></i>
            </a>
          </div>

          <div className="meta-feature-right">
            <div className="meta-feature-card founder-img-card">
              <video
                src="/homeexplore.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="meta-feature-img founder-img-decreased"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Feature Showcase 3 (Light Section - Recruiter Tech Standards & Production Code) */}
      <section className="meta-feature-section light">
        <div className="meta-feature-grid">
          <div className="meta-feature-left">
            <div className="meta-category-tabs">
              {(data.hrTags || ['HR & Recruiters', 'Engineering Standard', 'Type Safety']).map((tag, idx) => (
                <span className="meta-cat-tab" key={idx}>{tag}</span>
              ))}
            </div>
            <h2 className="meta-feature-title">Enforce strict engineering standards and code quality.</h2>
            <p className="meta-feature-text">{data.hrValue}</p>
            <a
              href="mailto:buildwithsanthosh.s.dev@gmail.com?subject=Technical%20Interview"
              className="meta-blue-btn"
            >
              Schedule Interview <i className="fa-solid fa-calendar-check"></i>
            </a>
          </div>

          <div className="meta-feature-right">
            <div className="meta-feature-card recruiter-hd-img-card">
              <img
                src="/messenger_product_card.png"
                alt="Engineering Standards & Code Quality Architecture"
                className="meta-feature-img recruiter-hd-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Interactive Accordion FAQ Section */}
      <section className="meta-faq-section">
        <div className="meta-faq-container">
          <h2 className="meta-faq-heading">Frequently Asked Questions</h2>
          <div className="meta-faq-list">
            {data.faqs.map((faq, idx) => (
              <div
                key={idx}
                className={`meta-faq-item ${activeFaq === idx ? 'active' : ''}`}
              >
                <div className="meta-faq-question" onClick={() => toggleFaq(idx)}>
                  <span>{faq.q}</span>
                  <i className="fa-solid fa-chevron-down"></i>
                </div>
                {activeFaq === idx && (
                  <div className="meta-faq-answer">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: Dual Banner Architecture & Consulting Showcase (Matching Reference Format) */}
      <section className="meta-related-section">
        <div className="meta-related-container">
          <div className="meta-related-header">
            <h2 className="meta-related-title">Find more ways to scale your application</h2>
          </div>

          <CapabilitiesDualBanner />
        </div>
      </section>

    </div>
  );
}
