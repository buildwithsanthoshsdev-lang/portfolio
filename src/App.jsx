import React, { useState, useEffect, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import EnquiryAdminModal from './components/EnquiryAdminModal';
import UltraFastSpeedSuite from './components/UltraFastSpeedSuite';
import CookieConsentBanner from './components/CookieConsentBanner';
import MobileOnboardingIntro from './components/MobileOnboardingIntro';
import Home from './pages/Home';
import { createLazyRoute } from './utils/routePrefetch';
import './styles/global.css';

// Code-split pages with instant preloading on hover & idle
const About = createLazyRoute('About');
const Project = createLazyRoute('Project');
const Certificate = createLazyRoute('Certificate');
const Marketing = createLazyRoute('Marketing');
const Solutions = createLazyRoute('Solutions');
const CapabilityDetail = createLazyRoute('CapabilityDetail');
const AIBuilder = createLazyRoute('AIBuilder');
const Trust = createLazyRoute('Trust');
const Offer = createLazyRoute('Offer');
const ServiceDetail = createLazyRoute('ServiceDetail');
const FullStackWebApps = createLazyRoute('FullStackWebApps');
const ReactNextUI = createLazyRoute('ReactNextUI');
const TypeScriptJavaScript = createLazyRoute('TypeScriptJavaScript');
const NodeExpressAPIs = createLazyRoute('NodeExpressAPIs');
const MongoDBPostgreSQL = createLazyRoute('MongoDBPostgreSQL');
const RestGraphQLArchitectures = createLazyRoute('RestGraphQLArchitectures');
const MicroservicesAuth = createLazyRoute('MicroservicesAuth');
const AutonomousAIAssistant = createLazyRoute('AutonomousAIAssistant');
const LangGraphWorkflows = createLazyRoute('LangGraphWorkflows');
const EnterpriseRAGRetrieval = createLazyRoute('EnterpriseRAGRetrieval');
const OpenAIAnthropicClaude = createLazyRoute('OpenAIAnthropicClaude');
const WhatsAppEmailAutomation = createLazyRoute('WhatsAppEmailAutomation');
const VectorSearchPinecone = createLazyRoute('VectorSearchPinecone');
const InteractiveModelSandbox = createLazyRoute('InteractiveModelSandbox');
const CustomWebDevelopment = createLazyRoute('CustomWebDevelopment');
const HighConvertingECommerce = createLazyRoute('HighConvertingECommerce');
const CloudInfrastructure = createLazyRoute('CloudInfrastructure');
const DockerCICD = createLazyRoute('DockerCICD');
const EdgeCDNCustomDNS = createLazyRoute('EdgeCDNCustomDNS');
const LighthouseSpeedAudits = createLazyRoute('LighthouseSpeedAudits');
const ZeroDowntimeMigration = createLazyRoute('ZeroDowntimeMigration');
const MetaCertifiedFullStack = createLazyRoute('MetaCertifiedFullStack');
const GoogleCloudDataEngineer = createLazyRoute('GoogleCloudDataEngineer');
const IBMEnterpriseSoftware = createLazyRoute('IBMEnterpriseSoftware');
const DeepLearningAIAgenticSystems = createLazyRoute('DeepLearningAIAgenticSystems');
const HireMeWorkWithMe = createLazyRoute('HireMeWorkWithMe');
const SpecialDeals = createLazyRoute('SpecialDeals');
const PrivacyPolicy = createLazyRoute('PrivacyPolicy');
const EmailVerificationPage = createLazyRoute('EmailVerificationPage');

function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();
  const isStandalonePolicy =
    (location.pathname === '/privacy-policy' ||
      location.pathname === '/privacy' ||
      location.pathname === '/cookies') &&
    new URLSearchParams(location.search).get('standalone') === '1';

  const [adminOpen, setAdminOpen] = useState(() => {
    return window.location.pathname === '/admin' || window.location.pathname === '/database';
  });

  useEffect(() => {
    if (location.pathname === '/admin' || location.pathname === '/database') {
      setAdminOpen(true);
    }
  }, [location.pathname]);

  const handleCloseAdmin = () => {
    setAdminOpen(false);
    if (location.pathname === '/admin' || location.pathname === '/database') {
      navigate('/', { replace: true });
    }
    try {
      if (window.location.pathname === '/admin' || window.location.pathname === '/database') {
        window.history.replaceState(null, '', '/');
      }
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    const handleOpenAdmin = () => setAdminOpen(true);
    window.addEventListener('open-enquiry-admin', handleOpenAdmin);

    // Keyboard shortcut for site owner: Alt + A or Ctrl + Alt + E
    const handleKey = (e) => {
      if ((e.altKey && (e.key === 'a' || e.key === 'A')) || (e.ctrlKey && e.altKey && (e.key === 'e' || e.key === 'E'))) {
        setAdminOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKey);

    if (typeof window !== 'undefined') {
      window.openEnquiryAdmin = () => setAdminOpen(true);
    }

    return () => {
      window.removeEventListener('open-enquiry-admin', handleOpenAdmin);
      window.removeEventListener('keydown', handleKey);
    };
  }, []);

  useEffect(() => {
    // 0-second instant display - all elements immediately active with 0 delay on route mount
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => el.classList.add('active'));

    // Automatically re-apply selected language translation on client-side route transitions
    if (typeof window !== 'undefined' && typeof window.reapplyTranslationOnRouteChange === 'function') {
      window.reapplyTranslationOnRouteChange();
    }
  }, [location.pathname]);

  if (isStandalonePolicy) {
    return (
      <>
        <ScrollToTop />
        <main className="page-transition-wrapper">
          <Suspense fallback={<div className="ultra-page-loader-placeholder" />}>
            <PrivacyPolicy />
          </Suspense>
        </main>
      </>
    );
  }

  return (
    <>
      <ScrollToTop />
      <UltraFastSpeedSuite />
      <MobileOnboardingIntro />
      <Navbar />
      <main className="page-transition-wrapper">
        <Suspense fallback={<div className="ultra-page-loader-placeholder" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/admin" element={<Home />} />
            <Route path="/database" element={<Home />} />
            <Route path="/deals" element={<SpecialDeals />} />
            <Route path="/deal" element={<SpecialDeals />} />
            <Route path="/special-deals" element={<SpecialDeals />} />
            <Route path="/special-deal" element={<SpecialDeals />} />
            <Route path="/special-day" element={<SpecialDeals />} />
            <Route path="/specialday" element={<SpecialDeals />} />
            <Route path="/engineering-deals" element={<SpecialDeals />} />
            <Route path="/explore-engineering-deals" element={<SpecialDeals />} />
            <Route path="/about" element={<About />} />
            <Route path="/project" element={<Project />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/certificate" element={<Certificate />} />
            <Route path="/marketing" element={<Marketing />} />
            <Route path="/ai-builder" element={<AIBuilder />} />
            <Route path="/ai" element={<AIBuilder />} />
            <Route path="/trust" element={<Trust />} />
            <Route path="/client-trust" element={<Trust />} />
            <Route path="/offer" element={<Offer />} />
            <Route path="/contact" element={<Offer />} />
            <Route path="/capability/:id" element={<CapabilityDetail />} />
            <Route path="/services/:id" element={<ServiceDetail />} />
            <Route path="/custom-web-development" element={<CustomWebDevelopment />} />
            <Route path="/custom-website-development" element={<CustomWebDevelopment />} />
            <Route path="/custom-development" element={<CustomWebDevelopment />} />
            <Route path="/ecommerce-stores" element={<HighConvertingECommerce />} />
            <Route path="/high-converting-ecommerce" element={<HighConvertingECommerce />} />
            <Route path="/ecommerce" element={<HighConvertingECommerce />} />
            <Route path="/aws-vercel-netlify-cloud" element={<CloudInfrastructure />} />
            <Route path="/cloud-infrastructure" element={<CloudInfrastructure />} />
            <Route path="/cloud" element={<CloudInfrastructure />} />
            <Route path="/docker-cicd-pipelines" element={<DockerCICD />} />
            <Route path="/docker-and-cicd-pipelines" element={<DockerCICD />} />
            <Route path="/cicd" element={<DockerCICD />} />
            <Route path="/docker" element={<DockerCICD />} />
            <Route path="/edge-cdn-custom-dns" element={<EdgeCDNCustomDNS />} />
            <Route path="/edge-cdn-and-custom-dns" element={<EdgeCDNCustomDNS />} />
            <Route path="/edge-cdn" element={<EdgeCDNCustomDNS />} />
            <Route path="/custom-dns" element={<EdgeCDNCustomDNS />} />
            <Route path="/lighthouse-speed-audits" element={<LighthouseSpeedAudits />} />
            <Route path="/lighthouse-99-speed-audits" element={<LighthouseSpeedAudits />} />
            <Route path="/lighthouse" element={<LighthouseSpeedAudits />} />
            <Route path="/speed-audits" element={<LighthouseSpeedAudits />} />
            <Route path="/zero-downtime-sla-migration" element={<ZeroDowntimeMigration />} />
            <Route path="/zero-downtime-migration" element={<ZeroDowntimeMigration />} />
            <Route path="/sla-migration" element={<ZeroDowntimeMigration />} />
            <Route path="/zero-downtime" element={<ZeroDowntimeMigration />} />
            <Route path="/full-stack-web-apps" element={<FullStackWebApps />} />
            <Route path="/fullstack-web-apps" element={<FullStackWebApps />} />
            <Route path="/full-stack" element={<FullStackWebApps />} />
            <Route path="/react-nextjs-ui" element={<ReactNextUI />} />
            <Route path="/react-19-nextjs-15-ui" element={<ReactNextUI />} />
            <Route path="/typescript-javascript" element={<TypeScriptJavaScript />} />
            <Route path="/typescript-and-javascript" element={<TypeScriptJavaScript />} />
            <Route path="/nodejs-express-apis" element={<NodeExpressAPIs />} />
            <Route path="/node-express-apis" element={<NodeExpressAPIs />} />
            <Route path="/nodejs-and-express-apis" element={<NodeExpressAPIs />} />
            <Route path="/mongodb-postgresql" element={<MongoDBPostgreSQL />} />
            <Route path="/mongodb-and-postgresql" element={<MongoDBPostgreSQL />} />
            <Route path="/rest-graphql-architectures" element={<RestGraphQLArchitectures />} />
            <Route path="/rest-and-graphql-architectures" element={<RestGraphQLArchitectures />} />
            <Route path="/microservices-auth" element={<MicroservicesAuth />} />
            <Route path="/microservices-and-auth" element={<MicroservicesAuth />} />
            <Route path="/microservices" element={<MicroservicesAuth />} />
            <Route path="/autonomous-ai-assistant" element={<AutonomousAIAssistant />} />
            <Route path="/agentic-systems" element={<AutonomousAIAssistant />} />
            <Route path="/ai-agents" element={<AutonomousAIAssistant />} />
            <Route path="/langgraph-agent-workflows" element={<LangGraphWorkflows />} />
            <Route path="/langgraph" element={<LangGraphWorkflows />} />
            <Route path="/enterprise-rag-retrieval" element={<EnterpriseRAGRetrieval />} />
            <Route path="/rag" element={<EnterpriseRAGRetrieval />} />
            <Route path="/vector-search" element={<EnterpriseRAGRetrieval />} />
            <Route path="/openai-anthropic-claude" element={<OpenAIAnthropicClaude />} />
            <Route path="/openai-and-anthropic-claude" element={<OpenAIAnthropicClaude />} />
            <Route path="/models" element={<OpenAIAnthropicClaude />} />
            <Route path="/whatsapp-email-automation" element={<WhatsAppEmailAutomation />} />
            <Route path="/whatsapp-and-email-automation" element={<WhatsAppEmailAutomation />} />
            <Route path="/automation" element={<WhatsAppEmailAutomation />} />
            <Route path="/vector-search-pinecone" element={<VectorSearchPinecone />} />
            <Route path="/vector-search-and-pinecone" element={<VectorSearchPinecone />} />
            <Route path="/pinecone" element={<VectorSearchPinecone />} />
            <Route path="/interactive-model-sandbox" element={<InteractiveModelSandbox />} />
            <Route path="/model-sandbox" element={<InteractiveModelSandbox />} />
            <Route path="/sandbox" element={<InteractiveModelSandbox />} />
            <Route path="/meta-certified-fullstack" element={<MetaCertifiedFullStack />} />
            <Route path="/meta-certified-full-stack" element={<MetaCertifiedFullStack />} />
            <Route path="/meta-certified" element={<MetaCertifiedFullStack />} />
            <Route path="/google-cloud-data-engineer" element={<GoogleCloudDataEngineer />} />
            <Route path="/google-cloud-engineer" element={<GoogleCloudDataEngineer />} />
            <Route path="/gcp-data-engineer" element={<GoogleCloudDataEngineer />} />
            <Route path="/ibm-enterprise-software" element={<IBMEnterpriseSoftware />} />
            <Route path="/ibm-enterprise" element={<IBMEnterpriseSoftware />} />
            <Route path="/ibm-software" element={<IBMEnterpriseSoftware />} />
            <Route path="/ibm" element={<IBMEnterpriseSoftware />} />
            <Route path="/deeplearning-ai-agentic-systems" element={<DeepLearningAIAgenticSystems />} />
            <Route path="/deeplearning-agentic-systems" element={<DeepLearningAIAgenticSystems />} />
            <Route path="/deeplearning-ai" element={<DeepLearningAIAgenticSystems />} />
            <Route path="/deeplearning" element={<DeepLearningAIAgenticSystems />} />
            <Route path="/hire-me-work-with-me" element={<HireMeWorkWithMe />} />
            <Route path="/hire-me" element={<HireMeWorkWithMe />} />
            <Route path="/work-with-me" element={<HireMeWorkWithMe />} />
            <Route path="/hire" element={<HireMeWorkWithMe />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/cookies" element={<PrivacyPolicy />} />
            <Route path="/verify-email" element={<EmailVerificationPage />} />
            <Route path="/email-verification" element={<EmailVerificationPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      {/* Global Cookie Consent Banner & Preferences Manager */}
      <CookieConsentBanner />
      {/* Client Enquiry Database Console (Overlay modal) */}
      <EnquiryAdminModal
        isOpen={adminOpen}
        onClose={handleCloseAdmin}
      />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
