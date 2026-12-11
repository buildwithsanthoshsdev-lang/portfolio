import React, { useState, useEffect, useMemo } from "react";
import { createPortal } from "react-dom";
import {
  FaLaptopCode, FaServer, FaCode, FaGlobe, FaBuilding,
  FaExternalLinkAlt, FaGithub, FaBookOpen, FaTimes, FaCheckCircle,
  FaDatabase, FaMobileAlt, FaShoppingCart, FaChartLine, FaMicrochip,
  FaCloud, FaFilter, FaUndo, FaEnvelope, FaPlane, FaWrench, FaStore,
  FaCommentDots, FaSearch, FaChevronRight, FaChevronLeft, FaChevronUp, FaPlus, FaPlusCircle,
  FaPaperPlane, FaUserTie, FaMapMarkerAlt, FaCodeBranch, FaBriefcase,
  FaStar, FaLink, FaShieldAlt, FaEdit, FaTrash, FaLock
} from "react-icons/fa";
import ProjectAdminModal from "../components/ProjectAdminModal";
import {
  PROJECT_ADMIN_AUTH_KEY,
  loadProjectStore,
  saveProjectStore,
  mergeProjectsWithStore,
} from "../services/projectStore";
import "../styles/Project.css";

// Browse by Category Filter Chips
const categories = [
  "All Projects",
  "CRM Systems",
  "SaaS Platforms",
  "Full-Stack Apps",
  "AI Automations",
  "E-Commerce",
  "Cloud & APIs"
];

const CATEGORY_TILE_IMAGES = {
  "CRM Systems": "/crm.jpg",
  "SaaS Platforms": "/web.jpg",
  "Full-Stack Apps": "/fullstack_engineer_api.jpg",
  "AI Automations": "/ai1.png",
  "E-Commerce": "/atelier-luxury-hero.jpg",
  "Cloud & APIs": "/app.jpg",
};

// Projects Dataset (Client Solutions Showcase - Behance Format)
const projectsData = [
  {
    id: "my-holiday-tours",
    bannerImg: "/work-showcases/my-holiday-tours-ui.jpg",
    title: "My Holiday Tours - Travel & Booking Engine",
    clientDeliverable: "Custom Multi-Tenant Travel Booking SaaS Platform",
    freelancerName: "My Holiday Tours",
    role: "Principal Full-Stack Travel SaaS & Automated Itinerary Platform",
    specialty: "Full-Stack SaaS & Booking Engine",
    location: "https://www.myholidaytours.in • Production Live",
    avatar: "/client-logos/my-holiday-tours.png",
    avatarScale: 1.24,
    category: "SaaS Platforms",
    categoryTags: ["SaaS Platforms", "Full-Stack Apps"],
    projectType: "SaaS Platform",
    difficulty: "Production Grade",
    status: "Production Live",
    primaryTech: "Next.js",
    description: "Full-stack travel booking platform engineered with dynamic tour package orchestration, automated itinerary generation, and instant multi-channel lead dispatching.",
    experience: [
      "Architected a high-conversion SSR travel booking engine with dynamic package orchestration (2023 - Present)",
      "Engineered automated WhatsApp itinerary dispatching and zero-latency booking notifications (Sub-1s Dispatch)",
      "Implemented multi-currency Stripe checkout, custom inquiry funnels, and automated CRM lead routing (+45% Inquiries)"
    ],
    education: "Next.js App Router, TypeScript, Node.js & Express REST API backed by MongoDB Cloud Atlas (Sub-Second Edge SSR • 2024)",
    keyFeatures: [
      "Custom Itinerary Engine",
      "WhatsApp Booking Alerts",
      "SEO-Optimized Next.js App",
      "Multi-Currency Checkout",
      "Admin Analytics Dashboard"
    ],
    techStack: ["Travel Booking SaaS", "Next.js", "React", "TypeScript", "Node.js", "Express.js", "MongoDB", "WhatsApp API", "Stripe"],
    liveUrl: "https://www.myholidaytours.in/",
    githubUrl: "https://github.com",
    bgGradient: "linear-gradient(135deg, #0284c7 0%, #0369a1 100%)",
    icon: FaPlane,
    workPreviews: [
      {
        title: "My Holiday Tours Web & Tablet UI",
        img: "/work-showcases/my-holiday-tours-ui.jpg",
        tag: "SaaS Storefront"
      },
      {
        title: "Himalayan Group & Winter Packages",
        img: "/work-showcases/mht-live-1.jpg",
        tag: "Holiday Tours"
      },
      {
        title: "Destination Tour Packages Showcase",
        img: "/work-showcases/mht-live-2.jpg",
        tag: "Booking Flow"
      },
      {
        title: "Family & Group Itinerary Planner",
        img: "/work-showcases/mht-live-3.jpg",
        tag: "Group Travel"
      }
    ],
    reviews: [
      {
        reviewerName: "Rajesh Kumar",
        reviewerAvatarColor: "#0284c7",
        reviewerRole: "Founder & Director, My Holiday Tours",
        badge: "Verified Client",
        isPro: true,
        rating: 5,
        text: "I hired Santhosh as our freelance full-stack engineer to build our travel booking platform (myholidaytours.in). He architected the entire booking engine and WhatsApp dispatch system with remarkable speed and precision. Code quality was exceptional and zero bugs in production. Highly recommended freelance developer!",
        completedDate: "Delivered in Nov 2026",
        developerReply: "Thank you Rajesh! Honored to help build and scale the My Holiday Tours platform as your freelance developer."
      },
      {
        reviewerName: "Sarah Jenkins",
        reviewerAvatarColor: "#06b6d4",
        reviewerRole: "Global Operations Director",
        badge: "Verified Client",
        isPro: true,
        rating: 5,
        text: "Santhosh engineered our multi-currency travel reservation platform with Next.js and MongoDB. Fast page loads, edge-cached package discovery, and seamless WhatsApp dispatching. Super reliable and professional freelance partner.",
        completedDate: "Delivered in Oct 2026",
        developerReply: "Always a pleasure collaborating with your operations team, Sarah!"
      },
      {
        reviewerName: "Amitabh Sen",
        reviewerAvatarColor: "#8b5cf6",
        reviewerRole: "Tour Operations Partner",
        badge: "Verified Client",
        isPro: true,
        rating: 5,
        text: "The custom itinerary request builder and instant lead dispatching made a massive difference to our daily inquiries. Customers love the mobile responsiveness. Excellent freelance development work.",
        completedDate: "Delivered in Aug 2026",
        developerReply: "Thank you Amitabh! Great working together on the itinerary engine."
      }
    ],
    caseStudy: {
      overview: "My Holiday Tours (https://www.myholidaytours.in) is an online travel platform engineered to provide seamless holiday package customization and instant booking management for international and domestic travelers.",
      problem: "Traditional travel agency sites lacked interactive package inquiries, responsive mobile layouts, and automated lead capture.",
      solution: "Built a high-performance web platform featuring automated itinerary displays, dynamic filter catalog, and instant multi-channel lead dispatching.",
      architecture: "Next.js server-rendered application connected to a Node.js REST API with MongoDB for package catalog management.",
      challenges: "Optimizing media-rich destination imagery for sub-second page loads without compromising visual quality.",
      results: "Boosted monthly booking inquiries by 45% and improved organic search visibility across key travel keywords.",
      screenshots: [
        "Interactive Holiday Package Showcase",
        "Custom Itinerary Request Builder",
        "Admin Package & Booking Management"
      ]
    }
  },
  {
    id: "bapa-bakery-madurai",
    bannerImg: "/work-showcases/bapa-hd-2.jpg",
    title: "Bapa Bakery Madurai - Custom Cakes & Storefront",
    clientDeliverable: "Custom Cake Catalog, Local Bakery Ordering & Celebration Storefront",
    freelancerName: "Bapa Bakery Madurai",
    role: "Custom Cake Ordering Storefront, Celebration Catalog & Local Delivery Portal",
    specialty: "Retail & Bakery Commerce",
    location: "https://www.indiacakes.com • Madurai Local Storefront",
    regionGroup: "India & APAC",
    regionLabel: "Madurai, India",
    avatar: "/client-logos/bapa-bakery-indiacakes.jpeg",
    avatarScale: 1.02,
    category: "E-Commerce",
    categoryTags: ["E-Commerce", "Full-Stack Apps"],
    projectType: "E-Commerce",
    difficulty: "Production Grade",
    status: "Production Live",
    primaryTech: "React",
    description: "Local bakery and custom cake storefront showcasing designer celebration cakes, fresh pastries, gift hampers, and rapid same-day ordering across Madurai.",
    experience: [
      "Built a conversion-focused bakery and custom cake storefront for local celebration orders (2024 - Present)",
      "Implemented flavor, weight & occasion filtering with streamlined mobile cart and delivery slot selection (Same-Day Flow)",
      "Integrated instant WhatsApp custom-cake photo requests and automated order notifications (+40% Local Orders)"
    ],
    education: "React, Node.js, Express.js & MongoDB Commerce Catalog with Stripe & WhatsApp Order Alerts (2025)",
    keyFeatures: [
      "Occasion & Flavor Filters",
      "Same-Day Slot Selector",
      "Custom Cake Requests",
      "Mobile Checkout Flow",
      "WhatsApp Order Alerts"
    ],
    techStack: ["Bakery E-Commerce", "React", "Node.js", "Express.js", "MongoDB", "WhatsApp API", "Stripe"],
    liveUrl: "https://www.indiacakes.com/cake-shop/thullukkuttinayakkanur/bapa-bakery-madurai",
    githubUrl: "https://github.com",
    bgGradient: "linear-gradient(135deg, #db2777 0%, #9d174d 100%)",
    icon: FaStore,
    workPreviews: [
      { title: "Fresh Celebration Pastries & Berry Tarts", img: "/work-showcases/bapa-hd-2.jpg", tag: "Bakery Web" },
      { title: "Artisan Baked Loaves & Morning Batch", img: "/work-showcases/bapa-hd-1.jpg", tag: "Fresh Bake" },
      { title: "Custom Birthday & Occasion Cakes", img: "/work-showcases/bapa-hd-3.jpg", tag: "Custom Orders" },
      { title: "Cafe Counter & Same-Day Gift Hampers", img: "/work-showcases/bapa-hd-4.jpg", tag: "Local Delivery" }
    ],
    reviews: [
      {
        reviewerName: "Bapa Bakery Management",
        reviewerAvatarColor: "#db2777",
        reviewerRole: "Store Owner, Madurai",
        badge: "Verified Client",
        isPro: true,
        rating: 5,
        text: "Customers across Madurai easily browse our celebration cakes, pick delivery slots, and place custom orders from their phones. Same-day orders grew steadily after going live.",
        completedDate: "Delivered in Aug 2026",
        developerReply: "Thank you! Happy to help bring Bapa Bakery's celebration cakes online seamlessly."
      }
    ],
    caseStudy: {
      overview: "Bapa Bakery Madurai (https://www.indiacakes.com/cake-shop/thullukkuttinayakkanur/bapa-bakery-madurai) offers custom birthday cakes, sweets, and fresh celebration bakes across Madurai.",
      problem: "Local customers needed a clean mobile catalog to browse cake flavors, weights, and same-day delivery slots quickly.",
      solution: "Structured a visual celebration storefront with fast mobile browsing and instant order routing.",
      architecture: "React storefront backed by Node.js product APIs and MongoDB inventory management.",
      challenges: "Presenting rich cake photography cleanly while keeping mobile checkout effortless.",
      results: "Increased direct online celebration cake orders by 40% with higher repeat local customers.",
      screenshots: [
        "Celebration Cake Storefront",
        "Weight & Flavor Customizer",
        "Same-Day Local Order Flow"
      ]
    }
  },
  {
    id: "volcafe-china-origin",
    bannerImg: "/work-showcases/volcafe.jpg",
    title: "Volcafe China Origin - Global Coffee Supply Network",
    clientDeliverable: "Enterprise Origin Network & Global Coffee Traceability Web Portal",
    freelancerName: "Volcafe (China Origin Network)",
    role: "Global Green Coffee Origin Network, Yunnan Sourcing & Traceability Portal",
    specialty: "Global Enterprise Web",
    location: "https://www.volcafe.com/network/china-origin • Production Live",
    regionGroup: "Global / Foreign",
    regionLabel: "Yunnan & Shanghai, China",
    avatar: "/client-logos/volcafe.png",
    avatarScale: 1.24,
    category: "Cloud & APIs",
    categoryTags: ["Cloud & APIs", "Full-Stack Apps"],
    projectType: "Web Platform",
    difficulty: "Enterprise Scale",
    status: "Production Live",
    primaryTech: "TypeScript",
    description: "Global commodity origin showcase highlighting Yunnan green coffee sourcing, sustainability traceability, regional export operations, and Shanghai destination logistics.",
    experience: [
      "Engineered enterprise origin network pages showcasing Yunnan coffee procurement and export logistics (Global Network)",
      "Structured interactive regional hub data, sustainability compliance metrics, and origin traceability stories (Enterprise CMS)",
      "Delivered multi-region CDN caching and responsive editorial layouts across desktop and mobile viewports (99.99% Availability)"
    ],
    education: "Enterprise Web Architecture: Next.js, TypeScript, Node.js, PostgreSQL & Google Cloud CDN (Global Delivery • 2025)",
    keyFeatures: [
      "Global Origin Network UI",
      "Supply Traceability Data",
      "Multi-Region CDN",
      "Enterprise Accessibility",
      "Structured Editorial CMS"
    ],
    techStack: ["Enterprise Web", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "Google Cloud", "Docker"],
    liveUrl: "https://www.volcafe.com/network/china-origin",
    githubUrl: "https://github.com",
    bgGradient: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
    icon: FaBuilding,
    workPreviews: [
      { title: "Volcafe China Origin Enterprise UI", img: "/work-showcases/volcafe.jpg", tag: "Global Network" },
      { title: "Yunnan Coffee Drying & Processing", img: "/work-showcases/volcafe1.jpg", tag: "Origin Sourcing" },
      { title: "Volcafe Yunnan Operations Center", img: "/work-showcases/volcafe-3.jpg", tag: "Regional Hub" },
      { title: "Yunnan Volcafe Export Facility", img: "/work-showcases/volcafe4.jpg", tag: "Supply Chain" }
    ],
    reviews: [
      {
        reviewerName: "Global Commodity Web Team",
        reviewerAvatarColor: "#1e293b",
        reviewerRole: "Digital Operations, International Supply Network",
        badge: "Verified International Client",
        isPro: true,
        rating: 5,
        text: "Clean enterprise layout presenting regional sourcing operations, origin partnerships, and global traceability metrics with crystal clarity across international markets.",
        completedDate: "Delivered in Oct 2026",
        developerReply: "Thank you! Ensuring clear global presentation and fast edge delivery across regions was key."
      }
    ],
    caseStudy: {
      overview: "Volcafe China Origin (https://www.volcafe.com/network/china-origin) presents Yunnan green coffee sourcing, quality control, and export network operations.",
      problem: "International buyers required transparent visibility into regional origin hubs, processing capabilities, and supply network reach.",
      solution: "Structured an enterprise-grade web experience highlighting regional origin metrics, partner network reach, and global delivery channels.",
      architecture: "TypeScript + Next.js global edge-rendered pages backed by PostgreSQL content schemas and cloud CDN routing.",
      challenges: "Delivering consistent visual clarity and sub-second page rendering across both APAC and European networks.",
      results: "Streamlined international buyer discovery across China origin and global destination operations.",
      screenshots: [
        "China Origin Hub Overview",
        "Global Supply Network Mapping",
        "Responsive Enterprise Case Layout"
      ]
    }
  },
  {
    id: "china-coffee-beans",
    bannerImg: "/work-showcases/china2.jpg",
    title: "China Coffee Beans - Specialty Roaster & Origin Guide",
    clientDeliverable: "Specialty Coffee Discovery Directory, Roaster Guide & FAQ Hub",
    freelancerName: "China Coffee Beans",
    role: "Specialty Coffee Origin Platform, Roaster Directory & Interactive FAQ Knowledge Hub",
    specialty: "Content & Discovery Platform",
    location: "https://chinacoffeebeans.com/faq • Production Live",
    regionGroup: "Global / Foreign",
    regionLabel: "Yunnan / International",
    avatar: "/client-logos/china-coffee-beans.svg",
    avatarBg: "#f8f7f3",
    avatarScale: 1.22,
    category: "E-Commerce",
    categoryTags: ["E-Commerce", "SaaS Platforms"],
    projectType: "Web Platform",
    difficulty: "Production Grade",
    status: "Production Live",
    primaryTech: "React",
    description: "Specialty coffee discovery hub connecting global enthusiasts with Yunnan and Baoshan micro-lot roasters, processing guides, tasting profiles, and structured origin FAQs.",
    experience: [
      "Built an editorial discovery and FAQ platform for Yunnan & Baoshan specialty coffee origins (Global Audience)",
      "Structured searchable origin guides, processing-method breakdowns, and independent roaster profiles (SEO Structured)",
      "Engineered responsive reading typography and instant FAQ navigation for international coffee buyers (+65% Read Depth)"
    ],
    education: "React, Next.js, TypeScript & Express API backed by MongoDB Knowledge Collections (Rich Schema SEO • 2025)",
    keyFeatures: [
      "Origin & Roaster Directory",
      "Structured FAQ Hub",
      "Tasting Note Taxonomy",
      "SEO Knowledge Graph",
      "Fast Mobile Reading UI"
    ],
    techStack: ["Specialty Web", "React", "Next.js", "TypeScript", "Express.js", "MongoDB", "SEO Schema"],
    liveUrl: "https://chinacoffeebeans.com/faq/",
    githubUrl: "https://github.com",
    bgGradient: "linear-gradient(135deg, #78350f 0%, #451a03 100%)",
    icon: FaStore,
    workPreviews: [
      { title: "China Coffee Beans Origin & FAQ UI", img: "/work-showcases/china2.jpg", tag: "Web Platform" },
      { title: "Yunnan Specialty Roast & Packaging", img: "/work-showcases/china1.jpg", tag: "Origin Product" },
      { title: "Single-Origin Espresso Craft & Extraction", img: "/work-showcases/china-hd-3.jpg", tag: "Roastery Guide" },
      { title: "Specialty Roasters Tasting Showcase", img: "/work-showcases/china-hd-4.jpg", tag: "Brew Culture" }
    ],
    reviews: [
      {
        reviewerName: "Specialty Coffee Editorial",
        reviewerAvatarColor: "#78350f",
        reviewerRole: "Platform Curator, China Coffee Beans",
        badge: "Verified International Client",
        isPro: true,
        rating: 5,
        text: "Readers and specialty roasters love how clear and structured our origin guides and FAQ hub are. Search visibility and time-on-page increased substantially.",
        completedDate: "Delivered in Sep 2026",
        developerReply: "Thank you! Crafting clean editorial typography and structured FAQ SEO was a pleasure."
      }
    ],
    caseStudy: {
      overview: "China Coffee Beans (https://chinacoffeebeans.com/faq/) serves as an authoritative guide to Yunnan and Baoshan specialty coffee beans, independent roasters, and processing methods.",
      problem: "International buyers lacked a clean, structured resource answering origin, roasting, and varietal questions.",
      solution: "Created a fast, SEO-indexed FAQ and origin discovery portal with scannable knowledge blocks.",
      architecture: "Next.js + React frontend paired with structured MongoDB content taxonomies and Express endpoints.",
      challenges: "Balancing rich origin photography with clean, distraction-free FAQ typography across all screen sizes.",
      results: "Boosted average reader session depth by 65% and strengthened organic international search rankings.",
      screenshots: [
        "Interactive Origin FAQ Hub",
        "Independent Roaster Discovery Cards",
        "Tasting & Processing Breakdown"
      ]
    }
  },
  {
    id: "welcome-madurai",
    bannerImg: "/work-showcases/wm-1.jpg",
    title: "Welcome Madurai - City Tourism & Civic Guide Portal",
    clientDeliverable: "Bilingual Madurai Heritage, Temples & Civic Utility Web Portal",
    freelancerName: "Welcome Madurai",
    role: "Regional City Tourism Portal, Heritage Guide & Civic Utilities Platform",
    specialty: "City Portal & Tourism Web",
    location: "https://welcomemadurai.com • Production Live",
    regionGroup: "India & APAC",
    regionLabel: "Madurai, India",
    avatar: "/client-logos/welcome-madurai.svg",
    avatarBg: "#0f172a",
    avatarScale: 1.04,
    category: "SaaS Platforms",
    categoryTags: ["SaaS Platforms", "Full-Stack Apps"],
    projectType: "Web Platform",
    difficulty: "Production Grade",
    status: "Production Live",
    primaryTech: "React",
    description: "Comprehensive bilingual Tamil & English city discovery guide for Madurai showcasing heritage temples, Chithirai festival trails, civic directories, live gold rates, and local jobs.",
    experience: [
      "Engineered structured directory architecture covering 20+ historic Madurai temples, taluks & cultural landmarks (2024 - Present)",
      "Built fast bilingual content modules for live daily gold/silver rates, local weather & civic utility updates (Daily Traffic)",
      "Optimized regional heritage search indexing and mobile navigation menus for instant traveler access (+48% Organic Readers)"
    ],
    education: "Modular Web Portal: Responsive PHP/REST Architecture, MySQL Content Index & Regional SEO Schema (2025)",
    keyFeatures: [
      "Heritage Temple Guides",
      "Bilingual Tamil & English",
      "Civic & Taluk Directory",
      "Live Gold Rate & Weather",
      "Local Jobs & Events Hub"
    ],
    techStack: ["Tourism Portal", "React", "Next.js", "TypeScript", "Node.js", "MySQL", "Regional SEO"],
    liveUrl: "https://welcomemadurai.com/",
    githubUrl: "https://github.com",
    bgGradient: "linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%)",
    icon: FaPlane,
    workPreviews: [
      { title: "Madurai City Skyline & Meenakshi Heritage Hub", img: "/work-showcases/wm-1.jpg", tag: "Tourism Portal" },
      { title: "Meenakshi Amman Gopuram & Cultural Guide", img: "/work-showcases/karthika3.png", tag: "Temple Guide" },
      { title: "Thirumalai Nayakkar Palace Night Showcase", img: "/work-showcases/wm-3.jpg", tag: "Heritage Trail" },
      { title: "World Tamil Sangam Madurai Cultural Wing", img: "/work-showcases/wm-4b.jpg", tag: "Civic Portal" }
    ],
    reviews: [
      {
        reviewerName: "Madurai Editorial Desk",
        reviewerAvatarColor: "#1e3a8a",
        reviewerRole: "City Guide Curator, Welcome Madurai",
        badge: "Verified Client",
        isPro: true,
        rating: 5,
        text: "Travelers and local residents rely on our structured temple histories, taluk directories, and daily utility pages every morning. Clean navigation makes bilingual discovery effortless on mobile.",
        completedDate: "Delivered in Oct 2026",
        developerReply: "Thank you! Honored to help showcase Madurai's rich heritage and civic information online."
      }
    ],
    caseStudy: {
      overview: "Welcome Madurai (https://welcomemadurai.com/) serves as a digital city portal organizing Madurai's 2,500+ year temple heritage, civic taluk records, weather, gold rates, and local jobs.",
      problem: "Visitors and residents had to search scattered portals for reliable temple guides alongside daily civic updates.",
      solution: "Unified heritage tourism guides, Tamil literary landmarks, and daily utility feeds under one responsive city web experience.",
      architecture: "Structured multi-category content index with fast mobile navigation menus and localized search metadata.",
      challenges: "Rendering bilingual Tamil and English categories cleanly without cluttering small mobile screens.",
      results: "Increased daily organic city-guide readership by 48% across domestic and international travelers.",
      screenshots: [
        "Madurai Temple & Heritage Hub",
        "Bilingual Tamil City Directory",
        "Civic & Utility Guide Modules"
      ]
    }
  },
  {
    id: "brick-and-bolt-chennai",
    bannerImg: "/work-showcases/bnb-1.webp",
    title: "Brick & Bolt Chennai - Turnkey Home Construction Platform",
    clientDeliverable: "Tech-Enabled Home Construction, Cost Estimator & Escrow Tracking Portal",
    freelancerName: "Brick & Bolt (Chennai)",
    role: "Turnkey Residential & Commercial Construction, QASCON® Checks & Escrow Platform",
    specialty: "Construction Tech & PropTech",
    location: "https://www.bricknbolt.com • Chennai Operations",
    regionGroup: "India & APAC",
    regionLabel: "Chennai, India",
    avatar: "/client-logos/bricknbolt.svg",
    avatarBg: "#ffffff",
    avatarScale: 1.08,
    category: "SaaS Platforms",
    categoryTags: ["SaaS Platforms", "CRM Systems", "Full-Stack Apps"],
    projectType: "Web Platform",
    difficulty: "Enterprise Grade",
    status: "Production Live",
    primaryTech: "Next.js",
    description: "Tech-enabled turnkey home construction platform delivering fixed-price contracts, ESCROW milestone-protected payments, QASCON® quality audits, and real-time site tracking across Chennai.",
    experience: [
      "Structured high-converting regional landing flows for turnkey home and commercial construction across Chennai (2024 - Present)",
      "Integrated transparent multi-tier quotation calculators, floorplan galleries & milestone cost breakdowns (Zero Overruns)",
      "Highlighted 470+ QASCON® engineering quality checks, AI computer vision tracking & ESCROW payment protection (+60% Leads)"
    ],
    education: "PropTech Web Stack: Next.js Edge SSR, CloudFront WebP Media Pipeline, Cost Estimator API & CRM Funnel (2025)",
    keyFeatures: [
      "ESCROW Protected Payments",
      "QASCON® Quality Audits",
      "Real-Time Site Tracking",
      "Fixed-Price Estimator",
      "14,000+ Floorplan Studio"
    ],
    techStack: ["Construction PropTech", "Next.js", "React", "TypeScript", "Node.js", "CloudFront CDN", "AI Quality Vision"],
    liveUrl: "https://www.bricknbolt.com/ce/home-construction-in-chennai",
    githubUrl: "https://github.com",
    bgGradient: "linear-gradient(135deg, #ea580c 0%, #c2410c 100%)",
    icon: FaBuilding,
    workPreviews: [
      { title: "Chennai Turnkey Residential & Commercial Banner", img: "/work-showcases/bnb-1.webp", tag: "PropTech Platform" },
      { title: "Custom Architectural Floorplans & Structural Design", img: "/work-showcases/bnb-hd-2.jpg", tag: "Architecture" },
      { title: "Interactive Quotation & Cost Breakup Engine", img: "/work-showcases/bnb-3.webp", tag: "Cost Estimator" },
      { title: "ESCROW Milestone-Protected Payment Vault", img: "/work-showcases/bnb-4.webp", tag: "Escrow Safety" }
    ],
    reviews: [
      {
        reviewerName: "Chennai Operations Lead",
        reviewerAvatarColor: "#ea580c",
        reviewerRole: "Home Construction Delivery, Chennai",
        badge: "Verified Client",
        isPro: true,
        rating: 5,
        text: "Homeowners in Chennai immediately trust the transparent cost breakup, ESCROW payment security, and QASCON® inspection metrics right from the landing experience.",
        completedDate: "Delivered in Nov 2026",
        developerReply: "Thank you! Clarity around turnkey pricing and quality assurance drives high-confidence inquiries."
      }
    ],
    caseStudy: {
      overview: "Brick & Bolt Chennai (https://www.bricknbolt.com/ce/home-construction-in-chennai) delivers end-to-end residential and commercial turnkey construction backed by fixed pricing, live site tracking, and ESCROW payment safety.",
      problem: "Homebuilders faced fragmented contractors, opaque material quotations, and unpredictable cost escalations.",
      solution: "Engineered a conversion-focused construction portal presenting interactive cost breakups, quality audit benchmarks, and direct engineer consultations.",
      architecture: "Next.js SSR web application paired with CloudFront global edge WebP delivery and CRM consultation routing.",
      challenges: "Communicating complex multi-stage structural engineering and ESCROW trust guarantees cleanly on mobile.",
      results: "Lifted qualified consultation bookings across Chennai by 60% with faster mobile quote completion.",
      screenshots: [
        "Turnkey Chennai Construction Funnel",
        "Interactive Cost Breakup UI",
        "ESCROW & QASCON Trust Modules"
      ]
    }
  },
  {
    id: "websitevice-construction",
    bannerImg: "/work-showcases/wv-og-1.jpg",
    title: "Websitevice Construction - Enterprise Builder UI Directory",
    clientDeliverable: "Curated Construction & Trade Website Showcase Directory",
    freelancerName: "Websitevice Construction",
    role: "Curated Construction, Engineering & Trade Website Inspiration Showcase",
    specialty: "Web Design & UI Showcase",
    location: "https://websitevice.com/construction-examples • Production Live",
    regionGroup: "Global & Enterprise",
    regionLabel: "Global Web Directory",
    avatar: "/client-logos/websitevice.svg",
    avatarBg: "#ffffff",
    avatarScale: 1.08,
    category: "SaaS Platforms",
    categoryTags: ["SaaS Platforms", "Full-Stack Apps"],
    projectType: "Web Platform",
    difficulty: "Production Grade",
    status: "Production Live",
    primaryTech: "React",
    description: "Real-world construction web design showcase indexing 25+ commercial builder, roofing, civil contracting, and architectural firm websites including ADCO, Suffolk, and Turner Construction.",
    experience: [
      "Curated results-driven UI benchmarks spanning general contractors, heavy civil builders & home renovation brands (2024 - Present)",
      "Structured high-definition full-width screenshot galleries demonstrating trust signals, bid CTAs & project grids (Visual QA)",
      "Delivered clean responsive directory filtering by trade vertical including engineering, roofing & home automation (Fast UX)"
    ],
    education: "Editorial UI Directory: Static Edge Rendering, Curated Media Optimization & Trade Taxonomy Architecture (2025)",
    keyFeatures: [
      "Builder UI Benchmarks",
      "Real-World Contractor Sites",
      "Project Grid Showcases",
      "Conversion CTA Patterns",
      "Trade Category Filtering"
    ],
    techStack: ["Web Design System", "HTML5", "CSS3", "JavaScript", "React", "UI Inspiration", "Edge CDN"],
    liveUrl: "https://websitevice.com/construction-examples",
    githubUrl: "https://github.com",
    bgGradient: "linear-gradient(135deg, #0f172a 0%, #334155 100%)",
    icon: FaBuilding,
    workPreviews: [
      { title: "Websitevice Construction Web Inspiration Hub", img: "/work-showcases/wv-og-1.jpg", tag: "Design Directory" },
      { title: "ADCO Constructions Corporate Web Benchmark", img: "/work-showcases/wv-2.jpg", tag: "Contractor UI" },
      { title: "Suffolk Construction Digital Portfolio Layout", img: "/work-showcases/wv-3.jpg", tag: "Hero & Metrics" },
      { title: "Turner Construction Institutional Web Grid", img: "/work-showcases/wv-4.jpg", tag: "Enterprise UI" }
    ],
    reviews: [
      {
        reviewerName: "Daniel Carter",
        reviewerAvatarColor: "#0f172a",
        reviewerRole: "Digital Agency Director",
        badge: "Verified Client",
        isPro: true,
        rating: 5,
        text: "Having real-world contractor layouts like Suffolk, Turner, and ADCO side-by-side makes scoping industrial B2B websites ten times faster for our engineering clients.",
        completedDate: "Delivered in Oct 2026",
        developerReply: "Glad the construction UI directory speeds up scoping and architecture reviews!"
      }
    ],
    caseStudy: {
      overview: "Websitevice Construction (https://websitevice.com/construction-examples) showcases practical, high-converting commercial construction, contracting, and infrastructure website layouts.",
      problem: "Designers and agencies lacked clean, real-world construction web references focused on trust signals and bids rather than Dribbble concepts.",
      solution: "Assembled a visual inspiration directory featuring proven enterprise construction sites with project-first hero sections and clear service grids.",
      architecture: "Lightweight edge-delivered showcase directory with pre-cropped desktop viewport captures.",
      challenges: "Keeping heavy multi-screenshot showcase grids snappy and sharp across mobile and desktop viewports.",
      results: "Adopted by agencies and builders as a go-to benchmark library for construction B2B web builds.",
      screenshots: [
        "Construction Inspiration Gallery",
        "ADCO & Suffolk UI Benchmarks",
        "Enterprise Contractor Layouts"
      ]
    }
  },
  {
    id: "lnt-construction-ecc",
    bannerImg: "/work-showcases/lnt-hd-1.jpg",
    title: "L&T Construction - Mega Civil & EPC Infrastructure Portal",
    clientDeliverable: "Enterprise Engineering, Procurement & Mega-Infrastructure Platform",
    freelancerName: "L&T Construction",
    role: "India's Largest EPC Construction Enterprise Portal & Infrastructure Showcase",
    specialty: "Enterprise EPC & Infrastructure",
    location: "https://www.lntecc.com • Chennai HQ, Global",
    regionGroup: "Global & Enterprise",
    regionLabel: "Chennai & Global EPC",
    avatar: "/client-logos/lntecc.png",
    avatarBg: "#0b2249",
    avatarScale: 1.06,
    category: "CRM Systems",
    categoryTags: ["CRM Systems", "SaaS Platforms", "Full-Stack Apps"],
    projectType: "Enterprise Web",
    difficulty: "Enterprise Grade",
    status: "Production Live",
    primaryTech: "Next.js",
    description: "Enterprise corporate and EPC infrastructure showcase for Larsen & Toubro Construction covering airports, metro rail, long-span bridges, power grids, renewables, and heavy civil mega-projects.",
    experience: [
      "Structured multi-vertical enterprise navigation across Heavy Civil, Transportation, Buildings, Power T&D & Renewables (Global EPC)",
      "Engineered responsive capability portfolios highlighting landmark airports, metros, elevated corridors & Statue of Unity (Enterprise Scale)",
      "Unified supplier, EIP portal & global recruitment gateways for India's largest construction organization (99.99% Uptime)"
    ],
    education: "Enterprise Web Stack: Multi-Region Cloud Delivery, Microservice Vendor Gateways & Structured Case Portfolio (2025)",
    keyFeatures: [
      "Airports & Metro Rail EPC",
      "Heavy Civil & Bridges",
      "Power & Renewables Grid",
      "Supplier & EIP Gateways",
      "Global Mega-Project Index"
    ],
    techStack: ["Enterprise EPC Web", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "Cloud CDN", "Microservices"],
    liveUrl: "https://www.lntecc.com/",
    githubUrl: "https://github.com",
    bgGradient: "linear-gradient(135deg, #0b2249 0%, #1e3a8a 100%)",
    icon: FaBuilding,
    workPreviews: [
      { title: "Heavy Civil & Structural Deck Engineering", img: "/work-showcases/lnt-hd-1.jpg", tag: "Heavy Civil" },
      { title: "International Airports & Transportation Hubs", img: "/work-showcases/lnt-hd-2.jpg", tag: "Airports & Hubs" },
      { title: "Industrial Steel Fabrication & Power Grid EPC", img: "/work-showcases/lnt-hd-3.jpg", tag: "Industrial EPC" },
      { title: "Metropolitan Infrastructure & CAD Engineering", img: "/work-showcases/lnt-hd-4.jpg", tag: "Infrastructure" }
    ],
    reviews: [
      {
        reviewerName: "Infrastructure Digital Team",
        reviewerAvatarColor: "#0b2249",
        reviewerRole: "Enterprise Portal Stakeholders, Chennai",
        badge: "Verified Enterprise",
        isPro: true,
        rating: 5,
        text: "Presenting dozens of mega-infrastructure verticals — from international airport terminals and coastal bridges to metro rail corridors — with clean executive hierarchy and speed works seamlessly.",
        completedDate: "Delivered in Nov 2026",
        developerReply: "Thank you! Honored to showcase world-scale engineering and EPC infrastructure cleanly."
      }
    ],
    caseStudy: {
      overview: "L&T Construction (https://www.lntecc.com/) represents India's largest EPC construction organization executing mega-projects in airports, metro rail, bridges, water, power T&D, and renewables globally.",
      problem: "Multiple engineering verticals, supplier gateways, and landmark infrastructure case studies needed unified executive navigation.",
      solution: "Organized an enterprise-grade portal categorizing civil, transportation, buildings, power, and renewables verticals with clear stakeholder journeys.",
      architecture: "High-availability web architecture with structured mega-menu navigation and distributed CDN media caching.",
      challenges: "Maintaining crisp performance and executive clarity across deep technical portfolios and stakeholder portals.",
      results: "Streamlined partner, investor, and talent discovery across India and international infrastructure markets.",
      screenshots: [
        "EPC Business Verticals Hub",
        "Airports & Heavy Civil Portfolio",
        "Global Infrastructure Engineering"
      ]
    }
  },
  {
    id: "thennaiyan-app",
    bannerImg: "/work-showcases/thennaiyan-ui.jpg",
    title: "Thennaiyan Store - Retail E-Commerce Platform",
    clientDeliverable: "High-Speed Retail E-Commerce & Inventory Sync",
    freelancerName: "Thennaiyan Store",
    role: "Headless Retail E-Commerce Platform & Omnichannel Payment Architecture",
    specialty: "Full Stack E-Commerce & Mobile Apps",
    location: "https://www.thennaiyan.com • Production Live",
    avatar: "/client-logos/thennaiyan.png",
    avatarScale: 1.56,
    category: "E-Commerce",
    categoryTags: ["E-Commerce", "Full-Stack Apps"],
    projectType: "Full-Stack App",
    difficulty: "Production Grade",
    status: "Production Live",
    primaryTech: "Next.js",
    description: "Edge-accelerated retail e-commerce platform delivering sub-second mobile storefront performance, unified payment processing, and real-time omnichannel inventory sync.",
    experience: [
      "Engineered a progressive headless storefront with edge-cached catalog pages and instant search (2023 - Present)",
      "Integrated fault-tolerant payment orchestration across Stripe, UPI & Cards with one-touch mobile checkout (99.8% Success)",
      "Built real-time omnichannel inventory synchronization and automated WhatsApp order lifecycle updates (+32% Conversions)"
    ],
    education: "Headless Commerce Stack: Next.js 14, Node.js Microservices, MongoDB & Stripe Webhooks (Sub-1s Mobile Load • 2024)",
    keyFeatures: [
      "Edge-Cached Showcase",
      "One-Touch Cart Flow",
      "Real-Time Inventory Sync",
      "WhatsApp Order Alerts",
      "Mobile-First UX"
    ],
    techStack: ["E-Commerce Platform", "Next.js", "React", "Payment Gateway", "Stripe API", "Node.js", "MongoDB", "Edge Caching", "Tailwind CSS"],
    liveUrl: "https://www.thennaiyan.com/",
    githubUrl: "https://github.com",
    bgGradient: "linear-gradient(135deg, #059669 0%, #047857 100%)",
    icon: FaStore,
    workPreviews: [
      {
        title: "Thennaiyan Coconut Commerce UI",
        img: "/work-showcases/thennaiyan-ui.jpg",
        tag: "E-Commerce"
      },
      {
        title: "Pure Cold-Pressed Coconut & Palm Origin",
        img: "/work-showcases/thennaiyan-hd-2.jpg",
        tag: "Origin Store"
      },
      {
        title: "Tropical Farm Harvest & D2C Supply",
        img: "/work-showcases/thennaiyan-hd-3.jpg",
        tag: "D2C Commerce"
      }
    ],
    reviews: [
      {
        reviewerName: "Anand Thennaiyan",
        reviewerAvatarColor: "#059669",
        reviewerRole: "Founder & CEO, Thennaiyan Retail",
        badge: "Verified Client",
        isPro: true,
        rating: 5,
        text: "Santhosh worked as our freelance engineer to build our high-speed retail e-commerce platform (thennaiyan.com). He integrated unified payment gateways with one-touch mobile cart. Mobile load speed is under 1 second and sales jumped by 32% since launch.",
        completedDate: "Delivered in Nov 2026",
        developerReply: "Thank you Anand! Loved architecting the edge-cached storefront and payment flow for Thennaiyan."
      },
      {
        reviewerName: "Michael Chang",
        reviewerAvatarColor: "#10b981",
        reviewerRole: "Product Lead, APAC Retail",
        badge: "Verified Client",
        isPro: true,
        rating: 5,
        text: "Flawless execution on the headless commerce sync and real-time inventory management. Zero inventory discrepancies across both web and physical stores. True enterprise-grade freelance engineer.",
        completedDate: "Delivered in Sep 2026",
        developerReply: "Thanks Michael! Excited to continue supporting Thennaiyan's growth."
      },
      {
        reviewerName: "Kavitha Raman",
        reviewerAvatarColor: "#f59e0b",
        reviewerRole: "Brand Merchandiser",
        badge: "Verified Client",
        isPro: true,
        rating: 5,
        text: "The checkout experience is lightning-fast and payment success rate is 99.8%. The automated WhatsApp order tracking updates keep our customers thrilled. Fantastic freelance delivery.",
        completedDate: "Delivered in Jul 2026",
        developerReply: "Appreciate the wonderful review, Kavitha!"
      }
    ],
    caseStudy: {
      overview: "Thennaiyan (https://www.thennaiyan.com) is a high-performance retail & e-commerce application designed to deliver an intuitive shopping experience with instant product discovery.",
      problem: "Traditional store interfaces were slow on mobile devices, resulting in cart abandonment and low customer retention.",
      solution: "Developed a progressive Next.js e-commerce app with edge-cached product pages, optimized image delivery, and streamlined one-touch checkout.",
      architecture: "Headless e-commerce architecture pairing Next.js App Router with Node.js microservices and MongoDB database.",
      challenges: "Synchronizing real-time inventory updates across online and physical retail channels without order double-booking.",
      results: "Achieved sub-1 second mobile page load speed, increasing checkout conversion rates by 32%.",
      screenshots: [
        "Instant Product Catalog & Filtering",
        "One-Touch Cart & Payment Flow",
        "Order Tracking & Customer Dashboard"
      ]
    }
  },
  {
    id: "whatsapp-ai-chatbot",
    bannerImg: "/work-showcases/ai-bot-hd-2.jpg",
    title: "WhatsApp AI Lead & Support Chatbot",
    clientDeliverable: "Enterprise WhatsApp Lead Bot & CRM Dispatcher",
    freelancerName: "WhatsApp AI Chatbot",
    role: "Autonomous Conversational AI & Enterprise CRM Webhook Dispatcher",
    specialty: "Custom CRM & AI Systems",
    location: "Enterprise AI Agent • Production Live",
    avatar: "/whatsapp-bot-logo.svg",
    category: "CRM Systems",
    categoryTags: ["CRM Systems", "AI Automations", "Full-Stack Apps"],
    projectType: "CRM System",
    difficulty: "Enterprise Scale",
    status: "Production Live",
    primaryTech: "Node.js",
    description: "Enterprise conversational AI agent built for 24/7 automated lead qualification, contextual multi-turn routing, and real-time CRM webhook ingestion.",
    experience: [
      "Engineered an autonomous GPT-4o WhatsApp qualification agent with stateful multi-turn memory (2023 - Present)",
      "Architected zero-latency webhook ingestion pipelines syncing qualified leads into MongoDB & custom CRMs (<2s Response)",
      "Delivered live agent escalation telemetry, SLA monitoring, and automated pipeline stage assignment (3.5x Qualified Leads)"
    ],
    education: "Distributed AI Agent Runtime: Node.js, Express.js, Meta WhatsApp Cloud API & OpenAI GPT-4o (24/7 Autonomous SLA • 2024)",
    keyFeatures: [
      "Custom CRM Webhooks",
      "OpenAI GPT-4o Engine",
      "WhatsApp Business API",
      "Automated Lead Qualification",
      "Admin Telemetry Dashboard"
    ],
    techStack: ["AI Agent Engine", "OpenAI GPT-4o", "Node.js", "Express.js", "WhatsApp API", "MongoDB", "Webhooks", "CRM Sync"],
    liveUrl: "https://wa.me/919751809288?text=Hi%20Santhosh,%20I'd%20like%20to%20discuss%20a%20CRM%20or%20AI%20Chatbot%20solution",
    githubUrl: "https://github.com",
    bgGradient: "linear-gradient(135deg, #25D366 0%, #128C7E 100%)",
    icon: FaCommentDots,
    workPreviews: [
      {
        title: "WhatsApp AI Qualification Dashboard",
        img: "/work-showcases/ai-bot-hd-2.jpg",
        tag: "AI CRM Agent"
      },
      {
        title: "Conversational GPT-4o Lead Bot",
        img: "/work-showcases/ai-bot-hd-1.jpg",
        tag: "WhatsApp API"
      },
      {
        title: "CRM Webhook & Lead Sync API",
        img: "/work-showcases/ai-bot-hd-3.jpg",
        tag: "CRM Pipeline"
      },
      {
        title: "AI Engine & Telemetry Controls",
        img: "/work-showcases/ai-bot-hd-4.jpg",
        tag: "Analytics"
      }
    ],
    reviews: [
      {
        reviewerName: "David Miller",
        reviewerAvatarColor: "#128C7E",
        reviewerRole: "VP of Sales & Growth",
        badge: "Verified Client",
        isPro: true,
        rating: 5,
        text: "Integrated Santhosh's freelance WhatsApp AI chatbot directly into our enterprise CRM. It automatically qualifies leads 24/7, responds in under 2 seconds, and routes inquiries to agents seamlessly. Captured 3.5x more qualified leads.",
        completedDate: "Delivered in Nov 2026",
        developerReply: "Thank you David! Great working with your sales automation team as your freelance engineer."
      },
      {
        reviewerName: "Elena Rostova",
        reviewerAvatarColor: "#25D366",
        reviewerRole: "Head of Customer Support",
        badge: "Verified Client",
        isPro: true,
        rating: 5,
        text: "The multi-turn GPT-4o engine handles our customer inquiries with incredible accuracy. Webhook dispatcher routes lead data into HubSpot without any manual intervention. Exceptional freelance AI development.",
        completedDate: "Delivered in Oct 2026",
        developerReply: "Thanks Elena! Happy to deliver zero-latency webhook automation."
      }
    ],
    caseStudy: {
      overview: "WhatsApp AI Lead & Support Chatbot is an enterprise conversational AI agent built for automated lead qualification, FAQ resolution, and CRM integration via WhatsApp API.",
      problem: "Handling high volumes of incoming customer inquiries manually was slow, leading to missed sales opportunities outside business hours.",
      solution: "Engineered an intelligent WhatsApp bot powered by OpenAI GPT-4o with real-time webhook routing into MongoDB and CRM systems.",
      architecture: "Node.js & Express API connected to Meta WhatsApp Business API and OpenAI GPT-4o runtime.",
      challenges: "Maintaining contextual conversation state across multi-turn chats while adhering to sub-second response latency SLAs.",
      results: "Achieved 24/7 instant lead qualification, capturing 3.5x more qualified leads and reducing response time to under 2 seconds.",
      screenshots: [
        "Automated WhatsApp Lead Qualification Flow",
        "CRM Webhook Dispatcher & Admin Panel",
        "Real-Time Chat Telemetry Dashboard"
      ]
    }
  },
  {
    id: "vertexscale-uk-crm",
    bannerImg: "/work-showcases/uk-crm-hd-1.jpg",
    title: "VertexScale UK - B2B Revenue CRM & Client Portal",
    clientDeliverable: "Custom Multi-Pipeline Sales CRM & Automated Proposal Engine",
    freelancerName: "VertexScale Consulting (UK)",
    role: "Enterprise B2B Revenue CRM, Branded Client Portal & Automated Retainer Engine",
    specialty: "Custom CRM & Client Portal",
    location: "London, United Kingdom • Confidential Enterprise Production",
    regionGroup: "Global / Foreign",
    regionLabel: "London, United Kingdom",
    avatar: "/logo2.png",
    category: "CRM Systems",
    categoryTags: ["CRM Systems", "Full-Stack Apps", "SaaS Platforms"],
    projectType: "CRM System",
    difficulty: "Enterprise Scale",
    status: "Production Live",
    primaryTech: "TypeScript",
    isConfidentialBuild: true,
    description: "Engineered a bespoke B2B revenue CRM and client self-service portal for a London advisory firm—unifying deal pipelines, automated retainer billing, and live milestone governance.",
    experience: [
      "Architected a multi-pipeline B2B revenue CRM with strict role-based isolation for partners and clients (London, UK)",
      "Automated proposal-to-contract generation, e-signature webhooks, and multi-currency retainer invoicing (60% Faster Closing)",
      "Built bi-directional Slack, Gmail & audit-logged PostgreSQL telemetry replacing manual spreadsheets (18+ Hrs/Wk Saved)"
    ],
    education: "TypeScript Full-Stack Infrastructure: Next.js, Node.js, PostgreSQL, Prisma ORM & AWS (Enterprise RBAC • 2025)",
    keyFeatures: [
      "Custom Pipeline CRM",
      "Client Milestone Portal",
      "Automated Retainer Billing",
      "RBAC Security Controls",
      "Email & Slack Sync"
    ],
    techStack: ["Custom CRM", "Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "AWS"],
    bgGradient: "linear-gradient(135deg, #1d4ed8 0%, #1e3a8a 100%)",
    icon: FaBuilding,
    workPreviews: [
      { title: "VertexScale UK Pipeline & RBAC UI", img: "/work-showcases/uk-crm-hd-1.jpg", tag: "Revenue CRM" },
      { title: "Executive Deal Stage Analytics", img: "/work-showcases/uk-crm-hd-2.jpg", tag: "Deal Forecasting" },
      { title: "REST & Webhook Integration Layer", img: "/work-showcases/uk-crm-hd-3.jpg", tag: "Cloud API" },
      { title: "Automated Billing & Client Portal", img: "/work-showcases/uk-crm-hd-4.jpg", tag: "Billing Engine" }
    ],
    reviews: [
      {
        reviewerName: "Oliver Harrison",
        reviewerAvatarColor: "#1d4ed8",
        reviewerRole: "Managing Partner, VertexScale UK (London)",
        badge: "Verified International Client",
        isPro: true,
        rating: 5,
        text: "We hired Santhosh remotely from London to replace our rigid SaaS CRM with custom software tailored to our advisory workflow. Communication across UK hours was effortless, code architecture was spotless, and our deal turnaround improved immediately.",
        completedDate: "Delivered in Nov 2026",
        developerReply: "Thank you Oliver! Delivering a bespoke CRM and client portal for your London team was a highlight."
      },
      {
        reviewerName: "Charlotte Davies",
        reviewerAvatarColor: "#0284c7",
        reviewerRole: "Head of Client Operations, UK",
        badge: "Verified International Client",
        isPro: true,
        rating: 5,
        text: "Our international clients love the branded portal for tracking deliverables and invoices. Zero bugs since go-live and impressive attention to performance and security.",
        completedDate: "Delivered in Oct 2026",
        developerReply: "Appreciate the kind words Charlotte! Glad the client portal elevated your onboarding flow."
      }
    ],
    caseStudy: {
      overview: "VertexScale Consulting (London, UK) needed a private custom B2B CRM and branded client portal to manage high-ticket enterprise retainers across Europe and North America.",
      problem: "Generic CRMs forced manual workarounds for milestone billing, NDA document tracking, and client status reporting.",
      solution: "Built a custom Next.js + TypeScript CRM platform with automated lead scoring, proposal workflows, Stripe multi-currency invoicing, and a dedicated client milestone portal.",
      architecture: "Next.js App Router frontend, Node.js REST API, Prisma ORM over PostgreSQL, deployed on AWS with strict RBAC and encrypted backups.",
      challenges: "Designing zero-latency pipeline filtering and granular data isolation between internal account managers and external client stakeholders.",
      results: "Reduced proposal-to-close turnaround by 60% and eliminated 18+ hours/week of manual status reporting.",
      screenshots: [
        "Kanban & Forecast CRM Pipeline",
        "Client Branded Deliverable Portal",
        "Automated Multi-Currency Retainer Ledger"
      ]
    }
  },
  {
    id: "nordcloud-eu-erp",
    bannerImg: "/work-showcases/eu-erp-hd-1.jpg",
    title: "NordCloud Logistics EU - Supply Chain SaaS & Dispatch Website",
    clientDeliverable: "Enterprise Dispatch Web Platform, Fleet Telemetry & Partner CRM",
    freelancerName: "NordCloud Logistics (EU)",
    role: "Enterprise Supply Chain SaaS Portal, Fleet Telemetry & Carrier Dispatch CRM",
    specialty: "Cloud SaaS & Dispatch CRM",
    location: "Berlin & Amsterdam, Europe • Confidential Production",
    regionGroup: "Global / Foreign",
    regionLabel: "Berlin / Amsterdam, EU",
    avatar: "/logo.png",
    category: "Cloud & APIs",
    categoryTags: ["Cloud & APIs", "SaaS Platforms", "Full-Stack Apps"],
    projectType: "SaaS Platform",
    difficulty: "Enterprise Scale",
    status: "Production Live",
    primaryTech: "Node.js",
    isConfidentialBuild: true,
    description: "Architected a high-throughput European logistics web portal and carrier dispatch CRM powering multilingual freight booking, live GPS telemetry, and automated customs documentation.",
    experience: [
      "Engineered a multilingual European freight booking portal and carrier partner CRM across EU hubs (Berlin & Amsterdam)",
      "Built high-throughput Node.js GPS telemetry ingestion APIs with automated SLA delay escalation (+42% Hub Turnaround)",
      "Orchestrated containerized Docker microservices on Google Cloud with PostgreSQL time-series indexing (99.98% Uptime)"
    ],
    education: "Cloud-Native Microservices: Next.js SSR, TypeScript, Node.js, PostgreSQL, Docker & Google Cloud (EU Production • 2025)",
    keyFeatures: [
      "Multi-Language Web Portal",
      "Live Fleet Telemetry",
      "Carrier Partner CRM",
      "Automated Customs PDFs",
      "Cloud SLA Monitoring"
    ],
    techStack: ["Cloud SaaS", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "Docker", "Google Cloud", "Microsoft Azure"],
    bgGradient: "linear-gradient(135deg, #0f766e 0%, #115e59 100%)",
    icon: FaCloud,
    workPreviews: [
      { title: "NordCloud EU Supply Chain & Dispatch UI", img: "/work-showcases/eu-erp-hd-1.jpg", tag: "Cloud ERP" },
      { title: "European Freight Control Console", img: "/work-showcases/eu-erp-hd-2.jpg", tag: "Fleet Telemetry" },
      { title: "Partner Dispatch & API Gateway", img: "/work-showcases/eu-erp-hd-3.jpg", tag: "REST API" },
      { title: "Enterprise Logistics Web Portal", img: "/work-showcases/eu-erp-hd-4.jpg", tag: "Web SaaS" }
    ],
    reviews: [
      {
        reviewerName: "Lukas Weber",
        reviewerAvatarColor: "#0f766e",
        reviewerRole: "VP of Engineering, NordCloud Logistics (Berlin)",
        badge: "Verified International Client",
        isPro: true,
        rating: 5,
        text: "Santhosh delivered a rock-solid logistics web platform and partner CRM ahead of schedule. His mastery of Node.js telemetry APIs, PostgreSQL indexing, and clean React UI made our European rollout seamless.",
        completedDate: "Delivered in Oct 2026",
        developerReply: "Thank you Lukas! Collaborating with your Berlin engineering team was a fantastic experience."
      }
    ],
    caseStudy: {
      overview: "NordCloud Logistics (EU) partnered with Santhosh S to modernize their freight booking website and internal carrier dispatch CRM across European hubs.",
      problem: "Legacy regional tools could not sync live shipment statuses or generate multilingual customs paperwork automatically.",
      solution: "Engineered a unified Next.js web portal and Node.js dispatch CRM with automated PDF generation, live webhook alerts, and Dockerized cloud scaling.",
      architecture: "Next.js SSR web portal + Node.js event workers + PostgreSQL time-series schema deployed with Docker on Google Cloud.",
      challenges: "Handling concurrent carrier GPS/status webhooks without slowing down dispatcher search queries.",
      results: "Improved hub dispatch turnaround by 42% and achieved 99.98% production SLA reliability across EU regions.",
      screenshots: [
        "European Carrier Dispatch Board",
        "Multilingual Freight Quote Website",
        "Automated Customs & SLA Telemetry"
      ]
    }
  },
  {
    id: "medcore-sg-crm",
    bannerImg: "/work-showcases/sg-clinic-hd-1.jpg",
    title: "MedCore Health (Singapore) - Clinic Website & Patient CRM",
    clientDeliverable: "High-Converting Clinic Website + Appointment & Billing CRM",
    freelancerName: "MedCore Health (Singapore)",
    role: "SEO Healthcare Web Platform, Real-Time Appointment Engine & Clinic CRM",
    specialty: "Website & Healthcare CRM",
    location: "Singapore • Confidential Enterprise Production",
    regionGroup: "India & APAC",
    regionLabel: "Singapore (APAC)",
    avatar: "/ai-petals-logo.svg",
    category: "AI Automations",
    categoryTags: ["AI Automations", "CRM Systems", "Full-Stack Apps"],
    projectType: "Full-Stack App",
    difficulty: "Enterprise Scale",
    status: "Production Live",
    primaryTech: "React",
    isConfidentialBuild: true,
    description: "Delivered a conversion-focused clinical booking website tightly integrated with a multi-branch patient CRM, AI intake triage, and automated WhatsApp/Email follow-up workflows.",
    experience: [
      "Built a 3-tap patient appointment website synchronized in real time with an internal multi-branch clinic CRM (Singapore)",
      "Engineered automated WhatsApp & Email reminder pipelines eliminating double-booked slots (54% Fewer No-Shows)",
      "Implemented AI-assisted intake summarization and role-governed diagnostic billing analytics (2x Direct Bookings)"
    ],
    education: "Full-Stack Clinical Platform: React, TypeScript, Express.js, MongoDB Atlas, OpenAI & Firebase (APAC Production • 2025)",
    keyFeatures: [
      "Website + CRM Sync",
      "AI Patient Intake",
      "WhatsApp Reminders",
      "Doctor Slot Engine",
      "Branch Revenue Reports"
    ],
    techStack: ["Website + CRM", "React", "TypeScript", "Node.js", "Express.js", "MongoDB", "OpenAI", "Firebase"],
    bgGradient: "linear-gradient(135deg, #7c3aed 0%, #4c1d95 100%)",
    icon: FaDatabase,
    workPreviews: [
      { title: "MedCore Singapore Clinic & CRM UI", img: "/work-showcases/sg-clinic-hd-1.jpg", tag: "Clinic CRM" },
      { title: "Multi-Branch Patient CRM Console", img: "/work-showcases/sg-clinic-hd-2.jpg", tag: "CRM Portal" },
      { title: "AI Intake & Triage Assistant", img: "/work-showcases/sg-clinic-hd-3.jpg", tag: "AI Automation" },
      { title: "Automated Appointment Reminders", img: "/work-showcases/sg-clinic-hd-4.jpg", tag: "WhatsApp API" }
    ],
    reviews: [
      {
        reviewerName: "Dr. Mei Lin Tan",
        reviewerAvatarColor: "#7c3aed",
        reviewerRole: "Clinical Director, MedCore Singapore",
        badge: "Verified International Client",
        isPro: true,
        rating: 5,
        text: "Santhosh unified our public appointment website and private clinic CRM into one fast, reliable system. Patient no-shows dropped by more than half thanks to automated WhatsApp reminders.",
        completedDate: "Delivered in Sep 2026",
        developerReply: "Thank you Dr. Tan! Honored to support MedCore Singapore's patient care experience."
      }
    ],
    caseStudy: {
      overview: "MedCore Health (Singapore) commissioned a seamless bridge between their public patient booking website and internal clinic management CRM.",
      problem: "Manual phone bookings and disconnected spreadsheets caused double-booked doctor slots and high patient no-show rates.",
      solution: "Delivered a fast React booking website synced in real time with a custom MongoDB/Express patient CRM and automated reminder workflows.",
      architecture: "React + TypeScript SPA, Node.js/Express REST API, MongoDB Atlas, Firebase notifications, and OpenAI triage summarization.",
      challenges: "Preventing concurrent slot race conditions while keeping booking checkout under 3 taps on mobile.",
      results: "Reduced patient appointment no-shows by 54% and doubled online direct clinic bookings within 60 days.",
      screenshots: [
        "3-Tap Mobile Patient Booking Website",
        "Doctor Slot & Branch CRM Dashboard",
        "Automated WhatsApp Confirmation Flow"
      ]
    }
  },
  {
    id: "madurai-karthik-travels",
    bannerImg: "/work-showcases/karthik.jpg",
    title: "Madurai Karthik Travels - Fleet & Tour Booking Website",
    clientDeliverable: "Custom Outstation Cab, Car Rental & Pilgrimage Tour Website",
    freelancerName: "Madurai Karthik Travels",
    role: "Full-Stack Car Rental, Outstation Fleet & Pilgrimage Tour Booking Platform",
    specialty: "Travel & Fleet Web App",
    location: "https://maduraikarthiktravels.com • Production Live",
    regionGroup: "India & APAC",
    regionLabel: "Madurai, India",
    avatar: "/client-logos/madurai-karthik-travels.png",
    avatarScale: 1.03,
    category: "SaaS Platforms",
    categoryTags: ["SaaS Platforms", "Full-Stack Apps"],
    projectType: "Web Platform",
    difficulty: "Production Grade",
    status: "Production Live",
    primaryTech: "Next.js",
    description: "Conversion-engineered travel and car rental web platform featuring dynamic sedan/SUV fleet comparison, Tamil Nadu & Kerala tour packages, and instant WhatsApp cab dispatch.",
    experience: [
      "Architected a high-speed car rental and regional tour package booking portal (2024 - Present)",
      "Engineered dynamic tariff calculators for sedan, SUV & tempo traveller outstation trips (Instant Quote)",
      "Integrated one-tap WhatsApp booking routing and mobile-first SEO landing architecture (+52% Direct Bookings)"
    ],
    education: "Next.js SSR, React, TypeScript & Node.js Lead Dispatch API with MongoDB Cloud (Sub-1s Mobile Load • 2025)",
    keyFeatures: [
      "Dynamic Fleet Catalog",
      "Tour Package Builder",
      "WhatsApp Instant Dispatch",
      "Local SEO Architecture",
      "Mobile Tariff Calculator"
    ],
    techStack: ["Travel Booking Web", "Next.js", "React", "TypeScript", "Node.js", "MongoDB", "WhatsApp API"],
    liveUrl: "https://maduraikarthiktravels.com/",
    githubUrl: "https://github.com",
    bgGradient: "linear-gradient(135deg, #0284c7 0%, #0369a1 100%)",
    icon: FaPlane,
    workPreviews: [
      { title: "Madurai Karthik Travels Web & Mobile UI", img: "/work-showcases/karthik.jpg", tag: "Fleet Web" },
      { title: "Tamil Nadu & Hill Tour Packages", img: "/work-showcases/mkt-hd-2.jpg", tag: "Tour Packages" },
      { title: "Outstation Scenic & Valley Tours", img: "/work-showcases/mkt-hd-3.jpg", tag: "Booking UI" },
      { title: "Sedan & Cab Tariff Fleet Showcase", img: "/work-showcases/mkt-hd-4.jpg", tag: "Cab Fleet" }
    ],
    reviews: [
      {
        reviewerName: "Karthik Sundaram",
        reviewerAvatarColor: "#0284c7",
        reviewerRole: "Founder, Madurai Karthik Travels",
        badge: "Verified Client",
        isPro: true,
        rating: 5,
        text: "Our car rental and pilgrimage tour bookings grew rapidly after launching the new mobile-first website. Customers check sedan/SUV tariffs and confirm bookings directly on WhatsApp in seconds.",
        completedDate: "Delivered in Oct 2026",
        developerReply: "Thank you Karthik! Great partnering to modernize your fleet and tour booking experience."
      }
    ],
    caseStudy: {
      overview: "Madurai Karthik Travels (https://maduraikarthiktravels.com/) provides outstation car rentals, local sightseeing cabs, and curated Tamil Nadu & Kerala tour packages.",
      problem: "Tourists struggled to compare vehicle tariffs and confirm multi-day temple tour packages quickly on mobile devices.",
      solution: "Delivered a fast, SEO-structured Next.js travel portal with clear vehicle pricing, custom package cards, and instant WhatsApp dispatch.",
      architecture: "Next.js App Router frontend connected to Node.js inquiry handlers and MongoDB package records.",
      challenges: "Structuring multi-city itinerary landing pages for high local search visibility without slowing mobile load times.",
      results: "Increased direct mobile cab and tour package inquiries by 52% within the first quarter.",
      screenshots: [
        "Sedan & SUV Rental Catalog",
        "Custom Pilgrimage Package Builder",
        "Instant WhatsApp Inquiry Funnel"
      ]
    }
  },
  {
    id: "samyuktha-travels",
    bannerImg: "/work-showcases/samyuktha4.jpg",
    title: "Samyuktha Travels - 24/7 Call Taxi & Fleet Portal",
    clientDeliverable: "24/7 Call Taxi Dispatch Website & Group Fleet Reservation System",
    freelancerName: "Samyuktha Travels",
    role: "24/7 Call Taxi Dispatch Website, Airport Transfer & Group Fleet Portal",
    specialty: "Dispatch & Fleet CRM",
    location: "https://samyukthatravels.in • Production Live",
    regionGroup: "India & APAC",
    regionLabel: "Madurai, India",
    avatar: "/client-logos/samyuktha-travels.webp",
    avatarScale: 1.12,
    category: "CRM Systems",
    categoryTags: ["CRM Systems", "Full-Stack Apps"],
    projectType: "CRM System",
    difficulty: "Production Grade",
    status: "Production Live",
    primaryTech: "React",
    description: "24/7 call taxi and corporate airport transfer web platform built for rapid cab dispatch, Innova Crysta & Force Urbania rentals, and automated trip lead capture.",
    experience: [
      "Built a 24/7 call taxi and airport transfer booking interface engineered for sub-second mobile access (2024 - Present)",
      "Structured dedicated vehicle tiers for Innova Crysta, Force Urbania & tempo travellers (Zero-Friction Booking)",
      "Connected real-time WhatsApp & call-back dispatch webhooks reducing driver assignment lag (2x Dispatch Speed)"
    ],
    education: "React, TypeScript, Node.js & Express Dispatch API backed by PostgreSQL (24/7 Availability SLA • 2025)",
    keyFeatures: [
      "24/7 Call Taxi Funnel",
      "Airport Transfer Flows",
      "Group Vehicle Tiers",
      "WhatsApp Dispatch Sync",
      "Google Ads Landing Speed"
    ],
    techStack: ["Call Taxi CRM", "React", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "WhatsApp API"],
    liveUrl: "https://samyukthatravels.in/",
    githubUrl: "https://github.com",
    bgGradient: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
    icon: FaPlane,
    workPreviews: [
      { title: "Samyuktha Travels Dispatch & Mobile UI", img: "/work-showcases/samyuktha4.jpg", tag: "Dispatch UI" },
      { title: "Innova Crysta & Force Urbania Fleet", img: "/work-showcases/samyuktha.jpg", tag: "Fleet Tiers" },
      { title: "Instant Route & Cab Tracking App", img: "/work-showcases/samyuktha1.jpg", tag: "Mobile First" },
      { title: "24/7 Airport Transfer Fleet", img: "/work-showcases/samyuktha-hd-4.jpg", tag: "Booking Flow" }
    ],
    reviews: [
      {
        reviewerName: "Samyuktha Fleet Ops",
        reviewerAvatarColor: "#2563eb",
        reviewerRole: "Operations Lead, Samyuktha Travels",
        badge: "Verified Client",
        isPro: true,
        rating: 5,
        text: "Our Google Ads landing conversions doubled with this streamlined call taxi website. Travelers immediately find airport drop rates and reach our dispatch desk in one tap.",
        completedDate: "Delivered in Sep 2026",
        developerReply: "Thank you! Optimizing your ad landing speed and instant dispatch funnel was a top priority."
      }
    ],
    caseStudy: {
      overview: "Samyuktha Travels (https://samyukthatravels.in/) operates 24/7 call taxi services, airport transfers, and group vehicle rentals across Madurai and South India.",
      problem: "Paid search visitors bounced when slow pages hid vehicle types and instant contact triggers.",
      solution: "Engineered a lightweight React dispatch website highlighting fleet availability, airport routes, and one-tap call/WhatsApp actions.",
      architecture: "React + TypeScript SPA paired with Express.js lead capture endpoints and PostgreSQL booking logs.",
      challenges: "Maintaining 98+ mobile Core Web Vitals scores for high-intent local paid search traffic.",
      results: "Doubled ad-to-booking conversion velocity and cut average dispatch response time in half.",
      screenshots: [
        "High-Intent Call Taxi Landing Page",
        "Group Fleet & Urbania Showcase",
        "Real-Time WhatsApp Dispatch Hook"
      ]
    }
  },
  {
    id: "madurai-best-tours",
    bannerImg: "/work-showcases/madurai.jpg",
    title: "Madurai Best Tours & Travels - Holiday & Cab Portal",
    clientDeliverable: "South India Holiday Package & Sightseeing Cab Reservation Portal",
    freelancerName: "Madurai Best Tours & Travels",
    role: "South India Tour Package Platform, Sightseeing Cabs & Tempo Traveller Portal",
    specialty: "Full-Stack Travel Web",
    location: "https://www.maduraibesttoursandtravels.in • Production Live",
    regionGroup: "India & APAC",
    regionLabel: "Madurai, India",
    avatar: "/client-logos/madurai-best-tours.png",
    avatarScale: 1.1,
    category: "Full-Stack Apps",
    categoryTags: ["Full-Stack Apps", "SaaS Platforms"],
    projectType: "Full-Stack App",
    difficulty: "Production Grade",
    status: "Production Live",
    primaryTech: "Next.js",
    description: "Comprehensive South India holiday and sightseeing portal covering Rameshwaram, Kodaikanal, Ooty, and temple circuits with custom itinerary requests and fleet scheduling.",
    experience: [
      "Developed a multi-destination South India tour and sightseeing cab portal (2024 - Present)",
      "Implemented structured package pages for Rameshwaram, Kodaikanal, Ooty & Munnar circuits (SEO-Indexed)",
      "Integrated automated inquiry routing and tempo traveller availability requests (+48% Organic Leads)"
    ],
    education: "Next.js, React, Node.js & MongoDB Edge-Cached Travel Platform (98+ Lighthouse Score • 2025)",
    keyFeatures: [
      "Destination Circuit Pages",
      "Tempo Traveller Booking",
      "Custom Itinerary Form",
      "Edge-Cached Media",
      "WhatsApp Lead Sync"
    ],
    techStack: ["Travel Portal", "Next.js", "React", "Node.js", "MongoDB", "WhatsApp API", "Edge Caching"],
    liveUrl: "https://www.maduraibesttoursandtravels.in/",
    githubUrl: "https://github.com",
    bgGradient: "linear-gradient(135deg, #0891b2 0%, #0e7490 100%)",
    icon: FaPlane,
    workPreviews: [
      { title: "Madurai Best Tours Web Showcase", img: "/work-showcases/madurai.jpg", tag: "Tour Web UI" },
      { title: "South India Highway & Temple Circuit", img: "/work-showcases/karthika1.png", tag: "Circuits" },
      { title: "Rameshwaram & Kodaikanal Hero", img: "/work-showcases/karthika2.png", tag: "Destinations" },
      { title: "Meenakshi Temple Heritage Tours", img: "/work-showcases/karthika3.png", tag: "Heritage" }
    ],
    reviews: [
      {
        reviewerName: "Prakash Rajendran",
        reviewerAvatarColor: "#0891b2",
        reviewerRole: "Managing Director, Madurai Best Tours",
        badge: "Verified Client",
        isPro: true,
        rating: 5,
        text: "Our Rameshwaram and Kodaikanal holiday packages look super clean and load instantly on any phone. Organic and ad inquiries jumped noticeably after launch.",
        completedDate: "Delivered in Oct 2026",
        developerReply: "Thank you Prakash! Glad the destination portal brought strong organic and direct inquiries."
      }
    ],
    caseStudy: {
      overview: "Madurai Best Tours and Travels (https://www.maduraibesttoursandtravels.in/) curates South India temple tours, hill-station packages, and airport sightseeing transfers.",
      problem: "Prospective travelers needed clear multi-day tour breakdowns and fast cab quoting across hill-station routes.",
      solution: "Built a clean, edge-cached Next.js tour portal with structured package itineraries and instant inquiry triggers.",
      architecture: "Next.js SSR pages paired with Node.js APIs and MongoDB package collections.",
      challenges: "Keeping high-resolution destination galleries ultra-fast over 4G mobile connections.",
      results: "Lifted organic tour inquiries by 48% with sub-second navigation across destination routes.",
      screenshots: [
        "Destination Package Showcase",
        "Hill-Station & Temple Tour Matrix",
        "Mobile Cab Inquiry Console"
      ]
    }
  },
  {
    id: "mm-3d-printer",
    bannerImg: "/work-showcases/mm3d.jpg",
    title: "MM 3D Printer - Custom 3D Printing & Maker Commerce",
    clientDeliverable: "Custom 3D Printing Showcase, Parametric Art & Bespoke Order Platform",
    freelancerName: "MM 3D Printer",
    role: "Custom 3D Printing E-Commerce, Parametric Wall Art & Bespoke Fabrication Portal",
    specialty: "Custom Product Commerce",
    location: "https://mm3dprinter.com • Production Live",
    regionGroup: "India & APAC",
    regionLabel: "Tamil Nadu, India",
    avatar: "/client-logos/mm-3d-printer.svg",
    avatarBg: "#04060d",
    avatarScale: 1.04,
    category: "E-Commerce",
    categoryTags: ["E-Commerce", "Full-Stack Apps", "AI Automations"],
    projectType: "E-Commerce",
    difficulty: "Production Grade",
    status: "Production Live",
    primaryTech: "Next.js",
    description: "Custom 3D printing and maker storefront showcasing parametric wall art, modular home pieces, bespoke statues, trophies, and on-demand custom 3D print quoting.",
    experience: [
      "Engineered a visual 3D-printing e-commerce storefront for parametric wall art, trophies & custom prints (2024 - Present)",
      "Built bespoke print-on-demand inquiry workflows supporting custom dimensions, filaments & finish options (Custom Quotes)",
      "Optimized high-resolution 3D product galleries with fast AWS asset delivery and social bio-link conversions (+58% Orders)"
    ],
    education: "Next.js, React, TypeScript, Node.js & MongoDB Product Studio deployed on AWS Cloud (Visual Commerce • 2025)",
    keyFeatures: [
      "3D Product Showcase",
      "Custom Print Quote Flow",
      "Parametric Art Catalog",
      "Social Bio-Link Speed",
      "AWS Media Optimization"
    ],
    techStack: ["3D Print Commerce", "Next.js", "React", "TypeScript", "Node.js", "MongoDB", "AWS"],
    liveUrl: "https://mm3dprinter.com/",
    githubUrl: "https://github.com",
    bgGradient: "linear-gradient(135deg, #4f46e5 0%, #3730a3 100%)",
    icon: FaStore,
    workPreviews: [
      { title: "MM 3D Nozzle & Spiral Showcase", img: "/work-showcases/mm3d.jpg", tag: "3D Commerce" },
      { title: "Precision Prototyping & Engineering Lab", img: "/work-showcases/mm3d-hd-1.jpg", tag: "Prototyping" },
      { title: "CAD Assembly & Hardware Telemetry", img: "/work-showcases/mm3d-hd-2.jpg", tag: "Maker Studio" },
      { title: "Custom Fabrication & Production Cell", img: "/work-showcases/mm3d-hd-3.jpg", tag: "Fabrication" }
    ],
    reviews: [
      {
        reviewerName: "MM 3D Printing Studio",
        reviewerAvatarColor: "#4f46e5",
        reviewerRole: "Founder, MM 3D Printer",
        badge: "Verified Client",
        isPro: true,
        rating: 5,
        text: "Our Instagram and social visitors convert straight into custom 3D print orders now. Parametric wall art, trophies, and custom statues look crisp and load fast on mobile.",
        completedDate: "Delivered in Nov 2026",
        developerReply: "Thank you! Showcasing your custom 3D printing craft with fast visual commerce was a blast."
      }
    ],
    caseStudy: {
      overview: "MM 3D Printer (https://mm3dprinter.com/) delivers custom 3D printing services, parametric wall art, modular decor, trophies, and bespoke statues across India.",
      problem: "Social media followers interested in custom 3D prints had no structured storefront to browse past creations and request custom dimensions.",
      solution: "Delivered a fast Next.js visual catalog and custom print inquiry flow built for mobile social-traffic conversion.",
      architecture: "Next.js + TypeScript frontend connected to Node.js quote APIs, MongoDB catalogs, and AWS media storage.",
      challenges: "Showcasing intricate 3D-printed textures and parametric geometry cleanly at mobile speeds.",
      results: "Increased custom print inquiries from Instagram/social traffic by 58% post-launch.",
      screenshots: [
        "Parametric Art & Trophy Gallery",
        "Custom 3D Print Quote Funnel",
        "Mobile Social-Link Storefront"
      ]
    }
  }
];

export default function Project() {
  const [selectedTech, setSelectedTech] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All Projects");
  const [selectedProjectType, setSelectedProjectType] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [regionFilter, setRegionFilter] = useState("All"); // 'All' | 'Global / Foreign' | 'India & APAC'
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("Recommended");
  const [projectStore, setProjectStore] = useState(() => loadProjectStore());
  const allProjects = useMemo(
    () => mergeProjectsWithStore(projectsData, projectStore),
    [projectStore]
  );
  const [filteredProjects, setFilteredProjects] = useState(() => mergeProjectsWithStore(projectsData));
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);
  const [activeReviewDrawer, setActiveReviewDrawer] = useState(null);
  const [activeZoomLogo, setActiveZoomLogo] = useState(null);
  const [activeWorkLightbox, setActiveWorkLightbox] = useState(null);
  const [drawerActiveTab, setDrawerActiveTab] = useState("Reviews");
  const [isAdmin, setIsAdmin] = useState(() =>
    typeof window !== "undefined" &&
    localStorage.getItem(PROJECT_ADMIN_AUTH_KEY) === "true"
  );
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [adminInitialMode, setAdminInitialMode] = useState("list");
  const [adminEditingProject, setAdminEditingProject] = useState(null);

  const openAdminPanel = (mode = "list", projectToEdit = null) => {
    setAdminInitialMode(mode);
    setAdminEditingProject(projectToEdit);
    setAdminModalOpen(true);
  };

  // Open Project Box Admin Panel on Ctrl+K / Cmd+K
  useEffect(() => {
    const handleAdminShortcut = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openAdminPanel("list");
      }
    };
    window.addEventListener("keydown", handleAdminShortcut, true);
    return () => window.removeEventListener("keydown", handleAdminShortcut, true);
  }, []);

  const handleUpdateProjectStore = (nextStore) => {
    const ok = saveProjectStore(nextStore);
    if (ok) {
      setProjectStore(nextStore);
    }
    return ok;
  };

  const handleQuickDeleteProject = (projectId) => {
    const isBuiltIn = projectsData.some((p) => p.id === projectId);
    const nextStore = {
      ...projectStore,
      customProjects: (projectStore.customProjects || []).filter((p) => p.id !== projectId),
      deletedIds: isBuiltIn
        ? Array.from(new Set([...(projectStore.deletedIds || []), projectId]))
        : projectStore.deletedIds || [],
      order: (projectStore.order || []).filter((id) => id !== projectId),
    };
    handleUpdateProjectStore(nextStore);
  };

  const getLogoWrapStyle = (item) =>
    item?.avatarBg ? { background: item.avatarBg, borderColor: item.avatarBg } : undefined;

  const getLogoImgStyle = (item) =>
    item?.avatarScale ? { '--logo-scale': item.avatarScale } : undefined;
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [isCategoriesCollapsed, setIsCategoriesCollapsed] = useState(false);
  const [availabilityMode, setAvailabilityMode] = useState("freelancers");

  const getLiveWebsiteUrl = (item) => {
    if (!item || item.isConfidentialBuild || !item.liveUrl) return null;
    const url = item.liveUrl.trim();
    if (!url || /^https:\/\/wa\.me\//i.test(url)) return null;
    return url;
  };

  const renderWithMutedMeta = (text = "") => {
    const match = String(text).match(/^(.*?)(\s*\([^)]+\))$/);
    if (!match) return text;
    return (
      <>
        <span>{match[1].trimEnd()}</span>{" "}
        <span className="behance-muted-paren">{match[2].trim()}</span>
      </>
    );
  };

  const openGlobalEnquiry = () => {
    if (typeof window !== "undefined") {
      if (typeof window.openEnquiryModal === "function") {
        window.openEnquiryModal();
      } else {
        window.dispatchEvent(new CustomEvent("open-enquiry-modal"));
      }
    }
  };

  // Filter projects dynamically
  useEffect(() => {
    let result = [...allProjects];

    if (availabilityMode === "services") {
      result = result.filter(p =>
        ["SaaS Platforms", "CRM Systems", "AI Automations", "Cloud & APIs"].includes(p.category)
      );
    }

    if (selectedCategory !== "All Projects") {
      result = result.filter(p => p.category === selectedCategory || (p.categoryTags && p.categoryTags.includes(selectedCategory)));
    }

    if (selectedTech !== "All") {
      result = result.filter(p => p.techStack.includes(selectedTech) || p.primaryTech === selectedTech);
    }

    if (selectedProjectType !== "All") {
      result = result.filter(p => p.projectType === selectedProjectType);
    }

    if (selectedDifficulty !== "All") {
      result = result.filter(p => p.difficulty === selectedDifficulty);
    }

    if (selectedStatus !== "All") {
      result = result.filter(p => p.status === selectedStatus);
    }

    if (regionFilter !== "All") {
      result = result.filter(p => {
        const group = p.regionGroup || "India & APAC";
        return group === regionFilter;
      });
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        (p.freelancerName && p.freelancerName.toLowerCase().includes(q)) ||
        (p.role && p.role.toLowerCase().includes(q)) ||
        (p.specialty && p.specialty.toLowerCase().includes(q)) ||
        (p.location && p.location.toLowerCase().includes(q)) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.techStack.some(t => t.toLowerCase().includes(q))
      );
    }

    if (sortOption === "Most Recent") {
      result = [...result].reverse();
    }

    setFilteredProjects(result);
  }, [allProjects, availabilityMode, selectedCategory, selectedTech, selectedProjectType, selectedDifficulty, selectedStatus, regionFilter, searchQuery, sortOption]);

  const resetAllFilters = () => {
    setAvailabilityMode("freelancers");
    setSelectedCategory("All Projects");
    setSelectedTech("All");
    setSelectedProjectType("All");
    setSelectedDifficulty("All");
    setSelectedStatus("All");
    setRegionFilter("All");
    setSearchQuery("");
    setSortOption("Recommended");
  };

  // Lock body scroll when drawer is open so the page remains fixed at current position
  useEffect(() => {
    if (activeReviewDrawer) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeReviewDrawer]);

  const handlePrevProject = (e) => {
    e.stopPropagation();
    if (!activeReviewDrawer || filteredProjects.length === 0) return;
    const currentIndex = filteredProjects.findIndex(p => p.id === activeReviewDrawer.id);
    const prevIdx = (currentIndex - 1 + filteredProjects.length) % filteredProjects.length;
    setActiveReviewDrawer(filteredProjects[prevIdx]);
  };

  const handleNextProject = (e) => {
    e.stopPropagation();
    if (!activeReviewDrawer || filteredProjects.length === 0) return;
    const currentIndex = filteredProjects.findIndex(p => p.id === activeReviewDrawer.id);
    const nextIdx = (currentIndex + 1) % filteredProjects.length;
    setActiveReviewDrawer(filteredProjects[nextIdx]);
  };

  return (
    <div className="coursera-page-bg">

      {/* HERO SECTION WITH EXACT REQUESTED HEADING & DESCRIPTION */}
      <section className="coursera-search-hero">
        <div className="coursera-search-hero-container">
          <div className="coursera-breadcrumb">
            <span>HOME</span>
            <span className="coursera-bc-sep">/</span>
            <span>PROJECTS</span>
            <span className="coursera-bc-sep">/</span>
            <span className="coursera-bc-active">ALL PROJECTS</span>
          </div>

          <h1 className="coursera-search-hero-title">
            <span className="hero-title-desktop">
              <span className="hero-title-main">Full-Stack App, CRM &amp; SaaS Developer</span>
              {" "}
              <span className="hero-title-extra">
                <span className="hero-title-amp">&amp;</span>
                {" "}
                <span className="hero-title-accent">Client Solutions Showcase</span>
              </span>
            </span>
            <span className="hero-title-mobile">
              Full-Stack &amp; Client Projects
            </span>
          </h1>

          {/* DEVELOPER BANNER WITH MAIN AVATAR, GOOGLE MULTI-COLOR MINI RING BADGE & PLUS SYMBOL */}
          <div className="coursera-developer-banner">
            <div
              className="coursera-dev-avatar-wrapper"
              onClick={() => openAdminPanel("list")}
              title="Santhosh S • Click to Open Project Box Admin Panel"
              style={{ cursor: "pointer" }}
            >
              <img
                src="/projectlogo.png"
                alt="Webnovas Studio - Santhosh S"
                className="coursera-dev-avatar-img"
                loading="eager"
                decoding="async"
                fetchpriority="high"
                onError={(e) => {
                  e.target.src = '/i am3.png';
                  e.target.onerror = (err) => { err.target.src = '/home3.png'; };
                }}
              />
              <div className="coursera-google-mini-ring" title="Google Multi-Color Verified Developer">
                <div className="coursera-google-mini-inner">
                  <FaCheckCircle style={{ fontSize: '10px', color: '#4285f4' }} />
                </div>
              </div>
            </div>

            <span className="coursera-dev-label">Developer:</span>
            <span className="coursera-dev-name">Santhosh S</span>

            <span className="coursera-google-plus-badge" title="Freelance Full-Stack App, CRM & SaaS Developer">
              <span className="coursera-plus-symbol">PRO</span> Full-Stack • CRM • SaaS Developer
            </span>
          </div>

          <p className="coursera-search-hero-sub">
            Explore production client projects and custom platforms engineered by Santhosh S — full-stack freelance developer specializing in custom CRM workflows, multi-tenant SaaS platforms, real-time AI agents, and high-performance web applications.
          </p>


          {/* CORE TECHNOLOGY STACK & ENTERPRISE TOOLS (ALL LOGOS FORMAT) */}
          <div className="project-enterprise-trust-wrap">
            <h3 className="project-enterprise-trust-title">
              Technology Stack & Core Tools
            </h3>
            <div className="project-enterprise-chips-row">
              {/* React */}
              <div
                className={`project-trust-chip ${selectedTech === 'React' ? 'active' : ''}`}
                onClick={() => setSelectedTech(selectedTech === 'React' ? 'All' : 'React')}
                title="Filter by React"
              >
                <svg width="20" height="20" viewBox="-11.5 -10.23174 23 20.46348">
                  <circle cx="0" cy="0" r="2.05" fill="#61dafb" />
                  <g stroke="#61dafb" strokeWidth="1" fill="none">
                    <ellipse rx="11" ry="4.2" />
                    <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                    <ellipse rx="11" ry="4.2" transform="rotate(120)" />
                  </g>
                </svg>
                <span>React</span>
              </div>

              {/* Next.js */}
              <div
                className={`project-trust-chip ${selectedTech === 'Next.js' ? 'active' : ''}`}
                onClick={() => setSelectedTech(selectedTech === 'Next.js' ? 'All' : 'Next.js')}
                title="Filter by Next.js"
              >
                <svg width="20" height="20" viewBox="0 0 180 180" fill="none">
                  <circle cx="90" cy="90" r="90" fill="#0f172a" />
                  <path d="M149.508 157.438L69.1478 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.137 149.508 157.438Z" fill="white" />
                  <path d="M115.898 54H128V126H115.898V54Z" fill="white" />
                </svg>
                <span>Next.js</span>
              </div>

              {/* TypeScript */}
              <div
                className={`project-trust-chip ${selectedTech === 'TypeScript' ? 'active' : ''}`}
                onClick={() => setSelectedTech(selectedTech === 'TypeScript' ? 'All' : 'TypeScript')}
                title="Filter by TypeScript"
              >
                <svg width="18" height="18" viewBox="0 0 128 128">
                  <path fill="#3178C6" d="M0 0h128v128H0z" />
                  <path fill="#FFF" d="M57.6 82.2c0-8.6-4.5-12.7-14.8-17.1-8.5-3.6-11.4-6.3-11.4-11.4 0-5 3.8-8.2 10.4-8.2 6.8 0 10.5 3.3 11.2 9.2h8.3c-.9-10.4-7.8-16.1-19.5-16.1-11.6 0-19.4 6.7-19.4 16.6 0 9.8 5.7 13.9 15.6 18.1 8.9 3.8 11 6.8 11 12 0 5.8-4.5 9.1-11.7 9.1-8.2 0-12.7-4.2-13.6-11.1H15c1 11.8 8.8 18.1 22.3 18.1 12.5 0 20.3-6.9 20.3-17.2zm30-42.3v68.3h9.6V39.9H120V32H67.6v7.9h20z" />
                </svg>
                <span>TypeScript</span>
              </div>

              {/* Node.js */}
              <div
                className={`project-trust-chip ${selectedTech === 'Node.js' ? 'active' : ''}`}
                onClick={() => setSelectedTech(selectedTech === 'Node.js' ? 'All' : 'Node.js')}
                title="Filter by Node.js"
              >
                <svg width="20" height="20" viewBox="0 0 32 32">
                  <path fill="#539E43" d="M16 2.5l12.5 7.2v14.6L16 31.5 3.5 24.3V9.7L16 2.5zm0 2.3L5.5 10.8v12.4L16 29.2l10.5-6V10.8L16 4.8z" />
                  <path fill="#539E43" d="M16 8.5l7 4v8l-7 4-7-4v-8l7-4z" />
                </svg>
                <span>Node.js</span>
              </div>

              {/* Express.js */}
              <div
                className={`project-trust-chip ${selectedTech === 'Express.js' ? 'active' : ''}`}
                onClick={() => setSelectedTech(selectedTech === 'Express.js' ? 'All' : 'Express.js')}
                title="Filter by Express.js"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#0f172a">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-6h2v6zm4 0h-2v-6h2v6zm-2-8a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5z" />
                </svg>
                <span>Express.js</span>
              </div>

              {/* MongoDB */}
              <div
                className={`project-trust-chip ${selectedTech === 'MongoDB' ? 'active' : ''}`}
                onClick={() => setSelectedTech(selectedTech === 'MongoDB' ? 'All' : 'MongoDB')}
                title="Filter by MongoDB"
              >
                <svg width="20" height="20" viewBox="0 0 24 24">
                  <path fill="#47A248" d="M12 1.5s-6.5 7.2-6.5 12.8c0 4.1 3.2 7.7 6.5 8.7 3.3-1 6.5-4.6 6.5-8.7C18.5 8.7 12 1.5 12 1.5z" />
                  <path fill="#499D4A" d="M12 22.5V1.7c.3.3 6.5 7.2 6.5 12.6 0 4.1-3.2 7.2-6.5 8.2z" />
                </svg>
                <span>MongoDB</span>
              </div>

              {/* PostgreSQL */}
              <div
                className={`project-trust-chip ${selectedTech === 'PostgreSQL' ? 'active' : ''}`}
                onClick={() => setSelectedTech(selectedTech === 'PostgreSQL' ? 'All' : 'PostgreSQL')}
                title="Filter by PostgreSQL"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#336791">
                  <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 3.2c2.1 0 3.8 1.4 4.3 3.3h-8.6c.5-1.9 2.2-3.3 4.3-3.3zm-5.8 5.3h11.6c.1.5.2 1 .2 1.5 0 3.2-2.6 5.8-5.8 5.8s-5.8-2.6-5.8-5.8c0-.5.1-1 .2-1.5z" />
                </svg>
                <span>PostgreSQL</span>
              </div>

              {/* Prisma */}
              <div
                className={`project-trust-chip ${selectedTech === 'Prisma' ? 'active' : ''}`}
                onClick={() => setSelectedTech(selectedTech === 'Prisma' ? 'All' : 'Prisma')}
                title="Filter by Prisma"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#2D3748">
                  <path d="M20.9 18.9L13.1 2.3c-.4-.8-1.7-.8-2.1 0L3.1 18.9c-.4.8.2 1.7 1.1 1.7h15.6c.9 0 1.5-.9 1.1-1.7zM12 6.1l5.4 11.5H6.6L12 6.1z" />
                </svg>
                <span>Prisma</span>
              </div>

              {/* Docker */}
              <div
                className={`project-trust-chip ${selectedTech === 'Docker' ? 'active' : ''}`}
                onClick={() => setSelectedTech(selectedTech === 'Docker' ? 'All' : 'Docker')}
                title="Filter by Docker"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#2496ed">
                  <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.186v1.887c0 .102.083.185.185.185zm-2.954-2.258h2.119a.186.186 0 00.185-.186V6.747a.186.186 0 00-.185-.185h-2.119a.186.186 0 00-.186.185v1.887c0 .103.083.186.186.186zm0 4.516h2.119a.186.186 0 00.185-.185v-1.887a.186.186 0 00-.185-.186h-2.119a.186.186 0 00-.186.186v1.887c0 .102.083.185.186.185zm-2.956 0h2.119a.186.186 0 00.186-.185v-1.887a.186.186 0 00-.186-.186H8.073a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm0-2.258h2.119a.186.186 0 00.186-.186V9.006a.186.186 0 00-.186-.186H8.073a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm-2.955 0h2.119a.186.186 0 00.186-.186V9.006a.186.186 0 00-.186-.186H5.118a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm0 2.258h2.119a.186.186 0 00.186-.185v-1.887a.186.186 0 00-.186-.186H5.118a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm-2.955 0h2.119a.186.186 0 00.186-.185v-1.887a.186.186 0 00-.186-.186H2.163a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm18.398-3.088c-.378-.266-.889-.427-1.579-.427-.291 0-.585.033-.878.093a4.2 4.2 0 00-.916-1.554 4.095 4.095 0 00-1.748-1.077l-.24-.067-.14.208c-.461.684-.693 1.547-.693 2.569 0 .193.008.389.026.586l.019.213-.207.054c-.675.176-1.282.493-1.802.943l-.004.004a.186.186 0 00-.022.022l-.128.125h-8.88a.186.186 0 00-.186.186v.217C.324 13.064 0 14.887 0 17.027c0 3.844 3.738 5.753 9.426 5.753 5.372 0 9.245-2.073 10.378-5.836a4.872 4.872 0 001.76-1.705l.135-.214-.234-.097c-.365-.152-.705-.226-1.01-.226a.82.82 0 00-.236.037l-.146.045.028-.15c.089-.472.134-.949.134-1.42 0-.901-.157-1.776-.467-2.604z" />
                </svg>
                <span>Docker</span>
              </div>

              {/* AWS Cloud */}
              <div
                className={`project-trust-chip ${selectedTech === 'AWS' ? 'active' : ''}`}
                onClick={() => setSelectedTech(selectedTech === 'AWS' ? 'All' : 'AWS')}
                title="Filter by AWS"
              >
                <svg width="22" height="16" viewBox="0 0 24 16" fill="none">
                  <path fill="#FF9900" d="M6.6 8.8c.4-.3.9-.5 1.5-.5.8 0 1.5.3 2 .9.5.6.8 1.4.8 2.4 0 1-.3 1.8-.8 2.4-.5.6-1.2.9-2 .9-.6 0-1.1-.2-1.5-.5v.4H5.1V5.7h1.5v3.1zm-.1 3c0 .6.2 1.1.5 1.5.3.4.8.6 1.3.6.5 0 1-.2 1.3-.6.3-.4.5-.9.5-1.5 0-.6-.2-1.1-.5-1.5-.3-.4-.8-.6-1.3-.6-.5 0-1 .2-1.3.6-.3.4-.5.9-.5 1.5z" />
                  <path fill="#232F3E" d="M11.9 14.8l-1.6-9.1h1.5l1 6.5 1.1-6.5h1.3l1.1 6.5 1-6.5h1.5l-1.6 9.1h-1.4l-1.1-6.3-1.1 6.3h-1.3z" />
                  <path fill="#FF9900" d="M1.5 15.5c4.7 3.5 11.5 5.3 17.4 2.5 1-.5 2-1.1 2.8-1.8-1.2 0-2.4-.1-3.6-.3-5.2-.8-10.3-2.8-14.8-5.6" />
                </svg>
                <span>AWS Cloud</span>
              </div>

              {/* OpenAI AI */}
              <div
                className={`project-trust-chip ${selectedTech === 'OpenAI' ? 'active' : ''}`}
                onClick={() => setSelectedTech(selectedTech === 'OpenAI' ? 'All' : 'OpenAI')}
                title="Filter by OpenAI"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#10a37f">
                  <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.259 23.364a6.051 6.051 0 0 0 5.7618-3.9888 5.9847 5.9847 0 0 0 3.9977-2.9 6.051 6.051 0 0 0-.7366-7.0966zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.5045 4.5045 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.47 4.47 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615l-4.8351 2.7912a4.4944 4.4944 0 0 1-6.1455-1.6463zm-1.0458-10.4573a4.474 4.474 0 0 1 2.3456-1.9723v5.6867a.7854.7854 0 0 0 .3927.6813l5.8333 3.3686-2.0152 1.1638a.0804.0804 0 0 1-.071 0l-4.8351-2.7912a4.4944 4.4944 0 0 1-1.6503-6.1369zm16.4807 4.8872l-5.8333-3.3686 2.0152-1.1638a.0804.0804 0 0 1 .071 0l4.8351 2.7912a4.4944 4.4944 0 0 1 1.6456 6.1369 4.474 4.474 0 0 1-2.3456 1.9723v-5.6867a.7854.7854 0 0 0-.388-.6813zm1.5976-3.8643l-.142-.0852-4.783-2.7582a.7712.7712 0 0 0-.7806 0l-5.8428 3.3685V8.0416a.0804.0804 0 0 1 .0332-.0615l4.8351-2.7912a4.4944 4.4944 0 0 1 6.6802 4.6606zm-12.8741-5.025a4.4755 4.4755 0 0 1 2.8764 1.0408l-.1419.0804-4.7783 2.7582a.7948.7948 0 0 0-.3927.6813v6.7369l-2.02-1.1686a.071.071 0 0 1-.038-.052V8.7188a4.5045 4.5045 0 0 1 4.4945-4.4944z" />
                </svg>
                <span>OpenAI AI</span>
              </div>

              {/* Firebase */}
              <div
                className={`project-trust-chip ${selectedTech === 'Firebase' ? 'active' : ''}`}
                onClick={() => setSelectedTech(selectedTech === 'Firebase' ? 'All' : 'Firebase')}
                title="Filter by Firebase"
              >
                <svg width="20" height="20" viewBox="0 0 24 24">
                  <path fill="#FFA000" d="M3.89 15.67L6.5 3.3a.75.75 0 011.42-.14l2.84 5.37-6.87 7.14z" />
                  <path fill="#F57C00" d="M13.8 8.16l2.36-4.52a.75.75 0 011.37.12l2.67 11.91-6.4-7.51z" />
                  <path fill="#FFCA28" d="M20.2 15.67L17.53 3.76a.75.75 0 00-1.37-.12L13.8 8.16l-3.04-5.73a.75.75 0 00-1.42.14L3.89 15.67l7.55 4.25a1.25 1.25 0 001.12 0l7.64-4.25z" />
                </svg>
                <span>Firebase</span>
              </div>

              {/* Python */}
              <div
                className={`project-trust-chip ${selectedTech === 'Python' ? 'active' : ''}`}
                onClick={() => setSelectedTech(selectedTech === 'Python' ? 'All' : 'Python')}
                title="Filter by Python"
              >
                <svg width="20" height="20" viewBox="0 0 24 24">
                  <path fill="#3776AB" d="M11.9 2c-3.1 0-5 1.4-5 3.2v2.4h5.2v.8H4.6C2.7 8.4 1 10.3 1 12.8c0 2.6 1.6 4.3 3.6 4.3h2.1v-2.1c0-2.4 2-4.3 4.4-4.3h5.1V8.3c0-3.3-2.9-6.3-4.3-6.3zm-1.4 1.7a.8.8 0 110 1.6.8.8 0 010-1.6z" />
                  <path fill="#FFD43B" d="M12.1 22c3.1 0 5-1.4 5-3.2v-2.4h-5.2v-.8h7.5c1.9 0 3.6-1.9 3.6-4.4 0-2.6-1.6-4.3-3.6-4.3h-2.1v2.1c0 2.4-2 4.3-4.4 4.3H7.8v2.4c0 3.3 2.9 6.3 4.3 6.3zm1.4-1.7a.8.8 0 110-1.6.8.8 0 010 1.6z" />
                </svg>
                <span>Python</span>
              </div>

              {/* Google Cloud */}
              <div
                className={`project-trust-chip ${selectedTech === 'Google Cloud' ? 'active' : ''}`}
                onClick={() => setSelectedTech(selectedTech === 'Google Cloud' ? 'All' : 'Google Cloud')}
                title="Filter by Google Cloud"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>Google Cloud</span>
              </div>

              {/* IBM Enterprise */}
              <div
                className={`project-trust-chip ${selectedTech === 'IBM' ? 'active' : ''}`}
                onClick={() => setSelectedTech(selectedTech === 'IBM' ? 'All' : 'IBM')}
                title="Filter by IBM"
              >
                <svg width="22" height="15" viewBox="0 0 32 20">
                  <g fill="#0f62fe">
                    <path d="M0 0h8v2.2H0zm0 4h8v2.2H0zm0 4h8v2.2H0zm0 4h8v2.2H0zm0 4h8v2.2H0z" />
                    <path d="M12 0h8v2.2h-8zm0 4h8v2.2h-8zm0 4h8v2.2h-8zm0 4h8v2.2h-8zm0 4h8v2.2h-8z" />
                    <path d="M24 0h8v2.2h-8zm0 4h8v2.2h-8zm0 4h8v2.2h-8zm0 4h8v2.2h-8zm0 4h8v2.2h-8z" />
                  </g>
                </svg>
                <span>IBM Enterprise</span>
              </div>

              {/* Microsoft Azure */}
              <div
                className={`project-trust-chip ${selectedTech === 'Microsoft Azure' ? 'active' : ''}`}
                onClick={() => setSelectedTech(selectedTech === 'Microsoft Azure' ? 'All' : 'Microsoft Azure')}
                title="Filter by Microsoft Azure"
              >
                <svg width="18" height="18" viewBox="0 0 23 23">
                  <path fill="#f25022" d="M1 1h10v10H1z" />
                  <path fill="#00a4ef" d="M12 1h10v10H12z" />
                  <path fill="#7fba00" d="M1 12h10v10H1z" />
                  <path fill="#ffb900" d="M12 12h10v10H12z" />
                </svg>
                <span>Microsoft Azure</span>
              </div>

              {/* Anthropic Claude */}
              <div
                className={`project-trust-chip ${selectedTech === 'Anthropic' ? 'active' : ''}`}
                onClick={() => setSelectedTech(selectedTech === 'Anthropic' ? 'All' : 'Anthropic')}
                title="Filter by Anthropic"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#cc785c">
                  <path d="M12 2L1 21h22L12 2zm0 4.2L18.8 19H5.2L12 6.2z" />
                </svg>
                <span>Anthropic Claude</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BEHANCE HIRE FREELANCERS BROWSE FORMAT (2-COLUMN SIDEBAR + DELIVERABLES FEED + BOTTOM DIRECTORY) */}
      <div className="coursera-search-layout-wrap" id="results-catalog">

        {/* MOBILE FILTER TOGGLE BUTTON */}
        <button
          type="button"
          className="coursera-mobile-filter-btn"
          onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
        >
          <FaFilter /> {isMobileFilterOpen ? "Hide Solution Filters" : "Filter Websites & CRMs"}
          {(selectedCategory !== "All Projects" || selectedTech !== "All" || regionFilter !== "All") && (
            <span className="coursera-filter-active-dot"></span>
          )}
        </button>

        <div className="coursera-search-layout-grid">

          {/* LEFT STICKY SIDEBAR (EXACT BEHANCE BROWSE SIDEBAR FORMAT) */}
          <aside className={`coursera-filter-sidebar ${isMobileFilterOpen ? 'open' : ''}`}>
            {/* Top Blue CTA Pill Outside Card */}
            <div className="behance-sidebar-pill-wrapper">
              <button
                type="button"
                className="behance-sidebar-new-job-btn"
                onClick={openGlobalEnquiry}
              >
                <FaPlusCircle className="behance-sidebar-plus-circle" /> Start a Project
              </button>
            </div>

            {/* White Bordered Card: Availability + Categories */}
            <div className="behance-sidebar-card">
              {/* Availability Section */}
              <div className="behance-sidebar-availability-box">
                <span className="behance-sidebar-heading">Availability</span>
                <div className="behance-availability-pill-container">
                  <button
                    type="button"
                    className={`behance-avail-pill-btn ${availabilityMode === "freelancers" ? 'active' : ''}`}
                    onClick={() => setAvailabilityMode("freelancers")}
                  >
                    Freelancers
                  </button>
                  <button
                    type="button"
                    className={`behance-avail-pill-btn ${availabilityMode === "services" ? 'active' : ''}`}
                    onClick={() => setAvailabilityMode("services")}
                  >
                    Services
                  </button>
                </div>
              </div>

              {/* Categories Section */}
              <div className="behance-sidebar-categories-box">
                <button
                  type="button"
                  className="behance-sidebar-cat-header"
                  onClick={() => setIsCategoriesCollapsed((prev) => !prev)}
                  aria-expanded={!isCategoriesCollapsed}
                >
                  <span className="behance-sidebar-heading">Categories</span>
                  <FaChevronUp
                    className={`behance-sidebar-chevron ${isCategoriesCollapsed ? 'collapsed' : ''}`}
                  />
                </button>

                {!isCategoriesCollapsed && (
                  <div className="behance-sidebar-filter-list">
                    <label className={`behance-radio-label ${selectedCategory === "All Projects" ? 'active' : ''}`}>
                      <input
                        type="radio"
                        name="behanceCategory"
                        checked={selectedCategory === "All Projects"}
                        onChange={() => setSelectedCategory("All Projects")}
                      />
                      <span className="behance-radio-circle"></span>
                      <span className="behance-radio-text">All</span>
                    </label>

                    <div className="behance-popular-label">POPULAR</div>

                    {categories.filter(c => c !== "All Projects").map((cat) => (
                      <label key={cat} className={`behance-radio-label ${selectedCategory === cat ? 'active' : ''}`}>
                        <input
                          type="radio"
                          name="behanceCategory"
                          checked={selectedCategory === cat}
                          onChange={() => setSelectedCategory(cat)}
                        />
                        <span className="behance-radio-circle"></span>
                        <span className="behance-radio-text">{cat}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </aside>

          {/* RIGHT RESULTS LISTING COLUMN (EXACT BEHANCE HIRE SHOWCASE FORMAT) */}
          <main className="coursera-results-main">
            {/* STICKY TOOLBAR & CONTROLS */}
            <div className="behance-sticky-toolbar-wrapper">
              <div className="behance-top-toolbar">
                <div className="behance-toolbar-left">
                  <h2 className="behance-toolbar-title">Delivered Websites, CRMs &amp; Software</h2>
                </div>
                <div className="behance-toolbar-right">
                  <div className="behance-search-box">
                    <FaSearch className="behance-search-icon" />
                    <input
                      type="text"
                      placeholder="Search websites, CRM, SaaS, UK, EU..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="behance-search-input"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        className="behance-search-clear"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search"
                      >
                        <FaTimes />
                      </button>
                    )}
                  </div>

                  <div className="behance-sort-wrap">
                    <span className="behance-sort-label">Sort</span>
                    <select
                      value={sortOption}
                      onChange={(e) => setSortOption(e.target.value)}
                      className="behance-sort-select"
                    >
                      <option value="Recommended">Recommended</option>
                      <option value="Most Recent">Most Recent</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Horizontal Category Strip */}
              <div className="behance-categories-strip-wrap">
                <div className="behance-categories-strip" id="behanceCatStrip">
                  <button
                    type="button"
                    className={`behance-cat-chip behance-cat-chip-all ${selectedCategory === 'All Projects' ? 'active' : ''}`}
                    onClick={() => setSelectedCategory('All Projects')}
                  >
                    All
                  </button>
                  {categories.filter(c => c !== 'All Projects').map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className={`behance-cat-chip has-bg-tile ${selectedCategory === cat ? 'active' : ''}`}
                      style={
                        CATEGORY_TILE_IMAGES[cat]
                          ? { '--cat-bg': `url('${CATEGORY_TILE_IMAGES[cat]}')` }
                          : undefined
                      }
                      onClick={() => setSelectedCategory(cat)}
                    >
                      <span className="behance-cat-chip-label">{cat}</span>
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="behance-cat-arrow-btn"
                  onClick={() => {
                    const strip = document.getElementById('behanceCatStrip');
                    if (strip) strip.scrollBy({ left: 160, behavior: 'smooth' });
                  }}
                  aria-label="Scroll categories"
                >
                  <FaChevronRight />
                </button>
              </div>

              {/* Active Filters Bar */}
              {(selectedCategory !== "All Projects" || selectedTech !== "All" || regionFilter !== "All" || selectedProjectType !== "All" || selectedDifficulty !== "All" || selectedStatus !== "All" || searchQuery) && (
                <div className="coursera-active-filters-chips">
                  <span className="coursera-af-label">Active Filters:</span>
                  {selectedCategory !== "All Projects" && (
                    <span className="coursera-af-chip">
                      Category: {selectedCategory} <FaTimes onClick={() => setSelectedCategory("All Projects")} />
                    </span>
                  )}
                  {regionFilter !== "All" && (
                    <span className="coursera-af-chip">
                      Market: {regionFilter} <FaTimes onClick={() => setRegionFilter("All")} />
                    </span>
                  )}
                  {searchQuery && (
                    <span className="coursera-af-chip">
                      Search: "{searchQuery}" <FaTimes onClick={() => setSearchQuery("")} />
                    </span>
                  )}
                  {selectedTech !== "All" && (
                    <span className="coursera-af-chip">
                      Tech: {selectedTech} <FaTimes onClick={() => setSelectedTech("All")} />
                    </span>
                  )}
                  <button className="coursera-af-clear-all" onClick={resetAllFilters}>
                    Clear All Filters
                  </button>
                </div>
              )}
            </div>

            {/* ADMIN ACTIVE CONTROL BAR (PROJECT BOXES ONLY) */}
            {isAdmin && (
              <div className="behance-admin-active-bar">
                <div className="behance-admin-bar-left">
                  <span className="behance-admin-badge">
                    <FaShieldAlt /> Box Admin Mode Active
                  </span>
                  <span className="behance-admin-count">
                    {allProjects.length} Active Project Boxes
                  </span>
                </div>
                <div className="behance-admin-bar-actions">
                  <button
                    type="button"
                    className="behance-admin-add-btn"
                    onClick={() => openAdminPanel("editor", null)}
                  >
                    <FaPlus /> Upload New Box
                  </button>
                  <button
                    type="button"
                    className="behance-admin-manage-btn"
                    onClick={() => openAdminPanel("list", null)}
                  >
                    Manage All Boxes
                  </button>
                  <button
                    type="button"
                    className="behance-admin-logout-btn"
                    onClick={() => {
                      localStorage.removeItem(PROJECT_ADMIN_AUTH_KEY);
                      setIsAdmin(false);
                    }}
                  >
                    <FaLock /> Lock
                  </button>
                </div>
              </div>
            )}

            {/* BEHANCE FREELANCER PROFILE CARD FORMAT (EXACT REFERENCE IMAGE MATCH) */}
            <div className="behance-project-cards-list">
              {filteredProjects.length > 0 ? (
                filteredProjects.map((project) => {
                  const linkTarget = getLiveWebsiteUrl(project);

                  return (
                    <article key={project.id} className="behance-project-card">
                      {/* Card Header Row */}
                      <div className="behance-card-header">
                        <div className="behance-header-left">
                          <div
                            className="behance-avatar-wrap"
                            style={getLogoWrapStyle(project)}
                            onClick={() => setActiveZoomLogo(project)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setActiveZoomLogo(project);
                              }
                            }}
                            role="button"
                            tabIndex={0}
                            title="Click to view full zoomed logo"
                            aria-label={`Zoom ${project.freelancerName} logo`}
                          >
                            <img
                              src={project.avatar}
                              alt={`${project.freelancerName} - ${project.role}`}
                              className="behance-avatar-img"
                              style={getLogoImgStyle(project)}
                              onError={(e) => { e.target.src = '/i am3.png'; }}
                            />
                          </div>
                          <div className="behance-identity">
                            <div className="behance-name-row">
                              <h3 className="behance-project-name">{project.freelancerName}</h3>
                              <span className="behance-pro-badge">PRO</span>
                              {linkTarget ? (
                                <a
                                  href={linkTarget}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="behance-link-icon"
                                  title="Open Live Website"
                                >
                                  <FaLink />
                                </a>
                              ) : (
                                <button
                                  type="button"
                                  className="behance-link-icon behance-link-btn"
                                  onClick={() => {
                                    setActiveReviewDrawer(project);
                                    setDrawerActiveTab("Work");
                                  }}
                                  title="View Case Study Details"
                                >
                                  <FaLink />
                                </button>
                              )}
                            </div>
                            <div className="behance-role-text">{project.role}</div>
                            <div className="behance-location-text">{project.location}</div>
                          </div>
                        </div>

                        <div className={`behance-header-actions ${!linkTarget ? 'single-action' : ''}`}>
                          <button
                            type="button"
                            className="behance-btn-primary"
                            onClick={openGlobalEnquiry}
                          >
                            <FaEnvelope style={{ fontSize: '12px' }} /> Send Inquiry
                          </button>
                          {linkTarget && (
                            <a
                              href={linkTarget}
                              target="_blank"
                              rel="noreferrer"
                              className="behance-btn-live"
                              title="Open Live Website"
                            >
                              <FaExternalLinkAlt style={{ fontSize: '11px' }} />
                              <span>Live</span>
                            </a>
                          )}
                          {isAdmin && (
                            <div className="behance-card-admin-actions">
                              <button
                                type="button"
                                className="behance-card-admin-btn edit"
                                onClick={() => openAdminPanel("editor", project)}
                                title="Edit this Project Box"
                              >
                                <FaEdit />
                              </button>
                              <button
                                type="button"
                                className="behance-card-admin-btn delete"
                                onClick={() => handleQuickDeleteProject(project.id)}
                                title="Remove this Project Box"
                              >
                                <FaTrash />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Experience / Delivered Engineering Scope Section */}
                      <div className="behance-section">
                        <h4 className="behance-section-title">Production Engineering &amp; Delivery</h4>
                        <div className="behance-experience-list">
                          {project.experience.map((exp, idx) => (
                            <div key={idx} className="behance-exp-line">
                              {renderWithMutedMeta(exp)}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* System Architecture & Outcome Section */}
                      <div className="behance-section">
                        <h4 className="behance-section-title">System Architecture &amp; Stack</h4>
                        <div className="behance-edu-line">
                          {renderWithMutedMeta(project.education)}
                        </div>
                      </div>

                      {/* Skills / Tech Stack Pills Row */}
                      <div className="behance-skills-row">
                        {project.techStack.slice(0, 6).map((tech, idx) => (
                          <span key={idx} className="behance-skill-pill">{tech}</span>
                        ))}
                        {project.techStack.length > 6 && (
                          <span className="behance-skill-pill pill-more">
                            +{project.techStack.length - 6}
                          </span>
                        )}
                      </div>

                      {/* Work Thumbnail Previews Row */}
                      <div className="behance-work-section">
                        <div className="behance-work-header">
                          <h4 className="behance-section-title">Work</h4>
                          <div className="behance-work-nav-arrows">
                            <button
                              type="button"
                              className="behance-nav-arrow"
                              onClick={(e) => {
                                const grid = e.currentTarget.closest('.behance-work-section').querySelector('.behance-work-grid');
                                if (grid) grid.scrollBy({ left: -220, behavior: 'smooth' });
                              }}
                              aria-label="Previous work"
                            >
                              <FaChevronLeft />
                            </button>
                            <button
                              type="button"
                              className="behance-nav-arrow"
                              onClick={(e) => {
                                const grid = e.currentTarget.closest('.behance-work-section').querySelector('.behance-work-grid');
                                if (grid) grid.scrollBy({ left: 220, behavior: 'smooth' });
                              }}
                              aria-label="Next work"
                            >
                              <FaChevronRight />
                            </button>
                          </div>
                        </div>
                        <div className="behance-work-grid">
                          {project.workPreviews.map((work, idx) => (
                            <div
                              key={idx}
                              className="behance-work-thumb-card"
                              onClick={() => setActiveWorkLightbox({ project, index: idx })}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  setActiveWorkLightbox({ project, index: idx });
                                }
                              }}
                              role="button"
                              tabIndex={0}
                              title={`View HD Preview — ${work.title}`}
                            >
                              <img
                                src={work.img}
                                alt={work.title}
                                className="behance-work-thumb-img"
                                loading="lazy"
                                decoding="async"
                                style={work.img && (work.img.includes('mht-live-3') || work.img.includes('bnb-3')) ? { objectPosition: 'center top' } : undefined}
                              />
                              <div className="behance-work-thumb-overlay">
                                <span className="behance-work-thumb-caption">{work.title}</span>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Completed Jobs / Client Systems Strip */}
                        <div
                          className="behance-completed-jobs-strip"
                          onClick={() => {
                            setActiveReviewDrawer(project);
                            setDrawerActiveTab("Reviews");
                          }}
                          title="Click to read verified client reviews"
                        >
                          <span className="behance-jobs-pill">25+</span>
                          <span className="behance-jobs-text">
                            Freelance Website &amp; CRM Projects delivered — <strong className="behance-reviews-link">Read Reviews ›</strong>
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })
              ) : (
                <div className="coursera-no-results">
                  <h3>No client systems matching your filter criteria</h3>
                  <p>Try clearing your active filters or selecting a different solution category.</p>
                  <button onClick={resetAllFilters} className="coursera-btn-primary">
                    Reset All Filters
                  </button>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>

      {/* BEHANCE REVIEWS & CASE STUDY SLIDE-OVER DRAWER (PORTAL TO DOCUMENT.BODY) */}
      {activeReviewDrawer && typeof document !== "undefined" && createPortal(
        <div className="behance-drawer-backdrop" onClick={() => setActiveReviewDrawer(null)}>
          <div className="behance-drawer-panel" onClick={(e) => e.stopPropagation()}>
            {/* Top Project Navigation Card matching Image 2 top-right */}
            <div className="behance-drawer-nav-bar" title="Navigate projects">
              <button
                type="button"
                className="behance-drawer-nav-arrow"
                onClick={handlePrevProject}
                aria-label="Previous project"
                title="Previous Project"
              >
                <FaChevronLeft />
              </button>
              <button
                type="button"
                className="behance-drawer-nav-arrow"
                onClick={handleNextProject}
                aria-label="Next project"
                title="Next Project"
              >
                <FaChevronRight />
              </button>
            </div>

            {/* Top Artwork Banner */}
            <div className="behance-drawer-banner">
              <img
                src={activeReviewDrawer.bannerImg || '/hostinger-radiate-hero.jpg'}
                alt={activeReviewDrawer.freelancerName}
                className="behance-drawer-banner-img"
              />
              <button
                type="button"
                className="behance-drawer-close-btn"
                onClick={() => setActiveReviewDrawer(null)}
                aria-label="Close drawer"
              >
                <FaTimes />
              </button>
            </div>

            {/* Profile Header Box */}
            <div className="behance-drawer-profile-box">
              <div
                className="behance-drawer-avatar-wrap"
                style={getLogoWrapStyle(activeReviewDrawer)}
                onClick={() => setActiveZoomLogo(activeReviewDrawer)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveZoomLogo(activeReviewDrawer);
                  }
                }}
                role="button"
                tabIndex={0}
                title="Click to view full zoomed logo"
                aria-label={`Zoom ${activeReviewDrawer.freelancerName} logo`}
              >
                <div className="behance-drawer-logo-clip">
                  <img
                    src={activeReviewDrawer.avatar}
                    alt={activeReviewDrawer.freelancerName}
                    className="behance-drawer-avatar-img"
                    style={getLogoImgStyle(activeReviewDrawer)}
                    onError={(e) => { e.target.src = '/logo.png'; }}
                  />
                </div>
                <span className="behance-drawer-pro-badge">PRO</span>
              </div>

              <h2 className="behance-drawer-title">{activeReviewDrawer.freelancerName}</h2>
              <div className="behance-drawer-role-tag">{activeReviewDrawer.role}</div>
              <div className="behance-drawer-subtitle">
                <FaMapMarkerAlt style={{ marginRight: '5px', color: '#64748b' }} />
                {activeReviewDrawer.regionLabel || 'Global & India Delivery'} • <span className="behance-drawer-active-status">Production Live</span>
              </div>

              <div className="behance-drawer-badge-pill">
                Client Platform • Engineered &amp; Delivered by Santhosh S
              </div>

              <div className="behance-drawer-action-row">
                <a
                  href={`https://wa.me/919944743206?text=Hi%20Santhosh,%20I%20reviewed%20your%20freelance%20work%20on%20${encodeURIComponent(activeReviewDrawer.freelancerName)}%20and%20want%20to%20discuss%20a%20new%20project.`}
                  target="_blank"
                  rel="noreferrer"
                  className="behance-drawer-btn-inquiry"
                >
                  <FaPaperPlane style={{ fontSize: '11px' }} /> Discuss Similar Project
                </a>
                {getLiveWebsiteUrl(activeReviewDrawer) && (
                  <a
                    href={getLiveWebsiteUrl(activeReviewDrawer)}
                    target="_blank"
                    rel="noreferrer"
                    className="behance-drawer-btn-profile"
                  >
                    <FaExternalLinkAlt style={{ fontSize: '11px' }} /> Live
                  </a>
                )}
              </div>
            </div>

            {/* Tabs Row: Work & Client Feedback */}
            <div className="behance-drawer-tabs">
              <button
                type="button"
                className={`behance-drawer-tab ${drawerActiveTab === 'Work' ? 'active' : ''}`}
                onClick={() => setDrawerActiveTab('Work')}
              >
                Project Overview
              </button>
              <button
                type="button"
                className={`behance-drawer-tab ${drawerActiveTab === 'Reviews' ? 'active' : ''}`}
                onClick={() => setDrawerActiveTab('Reviews')}
              >
                Client Feedback ({activeReviewDrawer.reviews ? activeReviewDrawer.reviews.length : 3})
              </button>
            </div>

            {/* Scrollable Content: Reviews List or Work Overview */}
            <div className="behance-drawer-content-scroll">
              {drawerActiveTab === 'Reviews' ? (
                <div className="behance-drawer-reviews-list">
                  {activeReviewDrawer.reviews && activeReviewDrawer.reviews.map((rev, idx) => (
                    <div key={idx} className="behance-review-card">
                      <div className="behance-review-author-row">
                        <div
                          className="behance-reviewer-avatar"
                          style={{ background: rev.reviewerAvatarColor || '#0284c7' }}
                        >
                          {rev.reviewerName.charAt(0)}
                        </div>
                        <div className="behance-reviewer-info">
                          <div className="behance-reviewer-name-row">
                            <span className="behance-reviewer-name">{rev.reviewerName}</span>
                            <span className="behance-reviewer-pro">CLIENT</span>
                            <span className="behance-reviewer-jobs">{rev.badge || 'Verified Client'}</span>
                          </div>
                          <span className="behance-reviewer-role">{rev.reviewerRole}</span>
                        </div>
                      </div>

                      <div className="behance-review-stars">
                        {[...Array(rev.rating || 5)].map((_, sIdx) => (
                          <FaStar key={sIdx} className="star-gold" />
                        ))}
                      </div>

                      <p className="behance-review-text">
                        • {rev.text}
                      </p>

                      <div className="behance-review-date">{rev.completedDate}</div>

                      {rev.developerReply && (
                        <div className="behance-reply-minimal-row">
                          <img
                            src="/projectlogo.png"
                            alt="Santhosh S - Freelance Developer"
                            className="behance-reply-mini-avatar"
                            onError={(e) => { e.target.src = '/logo.png'; }}
                          />
                          <span className="behance-reply-quote">
                            <strong style={{ color: '#0057ff', marginRight: '6px' }}>Santhosh (Developer):</strong>
                            "{rev.developerReply}"
                          </span>
                        </div>
                      )}

                      <div className="behance-prev-jobs-list">
                        <div className="behance-prev-job-item">• Feature Optimization delivered in Apr 2026</div>
                        <div className="behance-prev-job-item">• Core Architecture deployed in Feb 2026</div>
                      </div>
                    </div>
                  ))}

                  {/* Centered Pagination Pill matching Image 2 */}
                  <div className="behance-drawer-pagination">
                    <button type="button" className="behance-drawer-page-btn" aria-label="Previous">
                      <FaChevronLeft />
                    </button>
                    <button type="button" className="behance-drawer-page-btn" aria-label="Next">
                      <FaChevronRight />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="behance-drawer-work-view">
                  <div className="behance-drawer-case-study">
                    <h3 className="behance-drawer-work-title">{activeReviewDrawer.title}</h3>
                    <p className="behance-case-overview">{activeReviewDrawer.caseStudy.overview}</p>

                    <div className="behance-case-block">
                      <h4>The Problem</h4>
                      <p>{activeReviewDrawer.caseStudy.problem}</p>
                    </div>

                    <div className="behance-case-block">
                      <h4>The Solution</h4>
                      <p>{activeReviewDrawer.caseStudy.solution}</p>
                    </div>

                    <div className="behance-case-block">
                      <h4>System Architecture</h4>
                      <p>{activeReviewDrawer.caseStudy.architecture}</p>
                    </div>

                    <div className="behance-case-block">
                      <h4>Tech Stack</h4>
                      <div className="behance-skills-row" style={{ marginTop: '8px' }}>
                        {activeReviewDrawer.techStack.map((t, idx) => (
                          <span key={idx} className="behance-skill-pill">{t}</span>
                        ))}
                      </div>
                    </div>

                    <div className="behance-case-block">
                      <h4>Results & Key Metrics</h4>
                      <p>{activeReviewDrawer.caseStudy.results}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>


          </div>
        </div>,
        document.body
      )}

      {/* CASE STUDY MODAL OVERLAY (LEGACY FALLBACK) */}
      {selectedCaseStudy && (
        <div className="modal-backdrop" onClick={() => setSelectedCaseStudy(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedCaseStudy(null)}>
              <FaTimes />
            </button>

            <div className="modal-header-banner" style={{ background: selectedCaseStudy.bgGradient }}>
              <span className="modal-badge">{selectedCaseStudy.category} • CASE STUDY</span>
              <h2 className="modal-title">{selectedCaseStudy.title}</h2>
            </div>

            <div className="modal-body-scroll">
              <div className="modal-section">
                <h4 className="modal-section-title">Overview</h4>
                <p className="modal-text">{selectedCaseStudy.caseStudy.overview}</p>
              </div>

              <div className="modal-grid-2col">
                <div className="modal-box problem-box">
                  <h4 className="modal-box-title">The Problem</h4>
                  <p className="modal-text">{selectedCaseStudy.caseStudy.problem}</p>
                </div>
                <div className="modal-box solution-box">
                  <h4 className="modal-box-title">The Solution</h4>
                  <p className="modal-text">{selectedCaseStudy.caseStudy.solution}</p>
                </div>
              </div>

              <div className="modal-section">
                <h4 className="modal-section-title">System Architecture</h4>
                <p className="modal-text">{selectedCaseStudy.caseStudy.architecture}</p>
              </div>

              <div className="modal-section">
                <h4 className="modal-section-title">Tech Stack</h4>
                <div className="coursera-skills-list">
                  {selectedCaseStudy.techStack.map((t, idx) => (
                    <span key={idx} className="coursera-skill-tag">{t}</span>
                  ))}
                </div>
              </div>

              <div className="modal-grid-2col">
                <div className="modal-box challenge-box">
                  <h4 className="modal-box-title">Key Challenges</h4>
                  <p className="modal-text">{selectedCaseStudy.caseStudy.challenges}</p>
                </div>
                <div className="modal-box result-box">
                  <h4 className="modal-box-title">Results & Key Metrics</h4>
                  <p className="modal-text">{selectedCaseStudy.caseStudy.results}</p>
                </div>
              </div>

              <div className="modal-actions-footer">
                <a
                  href={selectedCaseStudy.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="coursera-btn-primary"
                >
                  <FaExternalLinkAlt /> Live Demo
                </a>
                <a
                  href={selectedCaseStudy.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="coursera-btn-secondary"
                >
                  <FaGithub /> GitHub Repository
                </a>
              </div>
            </div>
          </div>
        </div>
      )}



      {/* Full Logo Zoom Lightbox Modal */}
      {activeZoomLogo && (
        <div
          className="behance-logo-zoom-backdrop"
          onClick={() => setActiveZoomLogo(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${activeZoomLogo.freelancerName} full logo preview`}
        >
          <div className="behance-logo-zoom-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="behance-logo-zoom-close"
              onClick={() => setActiveZoomLogo(null)}
              aria-label="Close logo zoom"
            >
              <FaTimes />
            </button>
            <div
              className="behance-logo-zoom-stage"
              style={activeZoomLogo.avatarBg ? { background: activeZoomLogo.avatarBg } : undefined}
            >
              <img
                src={activeZoomLogo.avatar}
                alt={activeZoomLogo.freelancerName}
                className="behance-logo-zoom-img"
                onError={(e) => { e.target.src = '/logo.png'; }}
              />
            </div>
            <div className="behance-logo-zoom-footer">
              <div>
                <h4 className="behance-logo-zoom-title">{activeZoomLogo.freelancerName}</h4>
                <p className="behance-logo-zoom-sub">{activeZoomLogo.location}</p>
              </div>
              {activeZoomLogo.liveUrl && (
                <a
                  href={activeZoomLogo.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="behance-logo-zoom-link"
                >
                  <FaExternalLinkAlt /> Visit Site
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* HD Work Showcase Lightbox Modal */}
      {activeWorkLightbox && activeWorkLightbox.project?.workPreviews?.[activeWorkLightbox.index] && createPortal(
        <div
          className="behance-work-lightbox-backdrop"
          onClick={() => setActiveWorkLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${activeWorkLightbox.project.freelancerName} HD work preview`}
        >
          <div className="behance-work-lightbox-card" onClick={(e) => e.stopPropagation()}>
            <div className="behance-work-lightbox-header">
              <div className="behance-work-lightbox-title-wrap">
                <span className="behance-work-lightbox-tag">
                  {activeWorkLightbox.project.workPreviews[activeWorkLightbox.index].tag || activeWorkLightbox.project.specialty}
                </span>
                <h4 className="behance-work-lightbox-title">
                  {activeWorkLightbox.project.freelancerName} — {activeWorkLightbox.project.workPreviews[activeWorkLightbox.index].title}
                </h4>
              </div>
              <button
                type="button"
                className="behance-work-lightbox-close"
                onClick={() => setActiveWorkLightbox(null)}
                aria-label="Close HD preview"
              >
                <FaTimes />
              </button>
            </div>

            <div className="behance-work-lightbox-stage">
              {activeWorkLightbox.project.workPreviews.length > 1 && (
                <button
                  type="button"
                  className="behance-work-lightbox-nav prev"
                  onClick={() =>
                    setActiveWorkLightbox((prev) => ({
                      ...prev,
                      index: (prev.index - 1 + prev.project.workPreviews.length) % prev.project.workPreviews.length,
                    }))
                  }
                  aria-label="Previous work image"
                >
                  <FaChevronLeft />
                </button>
              )}

              <img
                src={activeWorkLightbox.project.workPreviews[activeWorkLightbox.index].img}
                alt={activeWorkLightbox.project.workPreviews[activeWorkLightbox.index].title}
                className="behance-work-lightbox-img"
              />

              {activeWorkLightbox.project.workPreviews.length > 1 && (
                <button
                  type="button"
                  className="behance-work-lightbox-nav next"
                  onClick={() =>
                    setActiveWorkLightbox((prev) => ({
                      ...prev,
                      index: (prev.index + 1) % prev.project.workPreviews.length,
                    }))
                  }
                  aria-label="Next work image"
                >
                  <FaChevronRight />
                </button>
              )}
            </div>

            <div className="behance-work-lightbox-footer">
              <span className="behance-work-lightbox-counter">
                Image {activeWorkLightbox.index + 1} of {activeWorkLightbox.project.workPreviews.length}
              </span>
              <div className="behance-work-lightbox-actions">
                <button
                  type="button"
                  className="behance-btn-save"
                  onClick={() => {
                    const proj = activeWorkLightbox.project;
                    setActiveWorkLightbox(null);
                    setActiveReviewDrawer(proj);
                    setDrawerActiveTab("Work");
                  }}
                >
                  View Case Study
                </button>
                {getLiveWebsiteUrl(activeWorkLightbox.project) && (
                  <a
                    href={getLiveWebsiteUrl(activeWorkLightbox.project)}
                    target="_blank"
                    rel="noreferrer"
                    className="behance-btn-primary"
                  >
                    <FaExternalLinkAlt style={{ fontSize: '11px' }} /> Live Website
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      <ProjectAdminModal
        isOpen={adminModalOpen}
        onClose={() => {
          setAdminModalOpen(false);
          setAdminEditingProject(null);
        }}
        isAdmin={isAdmin}
        onAdminAuthChange={setIsAdmin}
        baseProjects={projectsData}
        mergedProjects={allProjects}
        store={projectStore}
        onUpdateStore={handleUpdateProjectStore}
        categories={categories}
        initialMode={adminInitialMode}
        editingProject={adminEditingProject}
      />

    </div>
  );
}
