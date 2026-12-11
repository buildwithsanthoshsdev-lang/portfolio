import React, { lazy } from 'react';

// Loader definitions for code-splitting routes
export const pageLoaders = {
  // Home is already loaded statically with App
  About: () => import('../pages/About'),
  Project: () => import('../pages/Project'),
  Certificate: () => import('../pages/Certificate'),
  Marketing: () => import('../pages/Marketing'),
  Solutions: () => import('../pages/Solutions'),
  CapabilityDetail: () => import('../pages/CapabilityDetail'),
  AIBuilder: () => import('../pages/AIBuilder'),
  Trust: () => import('../pages/Trust'),
  Offer: () => import('../pages/Offer'),
  ServiceDetail: () => import('../pages/ServiceDetail'),
  FullStackWebApps: () => import('../pages/FullStackWebApps'),
  ReactNextUI: () => import('../pages/ReactNextUI'),
  TypeScriptJavaScript: () => import('../pages/TypeScriptJavaScript'),
  NodeExpressAPIs: () => import('../pages/NodeExpressAPIs'),
  MongoDBPostgreSQL: () => import('../pages/MongoDBPostgreSQL'),
  RestGraphQLArchitectures: () => import('../pages/RestGraphQLArchitectures'),
  MicroservicesAuth: () => import('../pages/MicroservicesAuth'),
  AutonomousAIAssistant: () => import('../pages/AutonomousAIAssistant'),
  LangGraphWorkflows: () => import('../pages/LangGraphWorkflows'),
  EnterpriseRAGRetrieval: () => import('../pages/EnterpriseRAGRetrieval'),
  OpenAIAnthropicClaude: () => import('../pages/OpenAIAnthropicClaude'),
  WhatsAppEmailAutomation: () => import('../pages/WhatsAppEmailAutomation'),
  VectorSearchPinecone: () => import('../pages/VectorSearchPinecone'),
  InteractiveModelSandbox: () => import('../pages/InteractiveModelSandbox'),
  CustomWebDevelopment: () => import('../pages/CustomWebDevelopment'),
  HighConvertingECommerce: () => import('../pages/HighConvertingECommerce'),
  CloudInfrastructure: () => import('../pages/CloudInfrastructure'),
  DockerCICD: () => import('../pages/DockerCICD'),
  EdgeCDNCustomDNS: () => import('../pages/EdgeCDNCustomDNS'),
  LighthouseSpeedAudits: () => import('../pages/LighthouseSpeedAudits'),
  ZeroDowntimeMigration: () => import('../pages/ZeroDowntimeMigration'),
  MetaCertifiedFullStack: () => import('../pages/MetaCertifiedFullStack'),
  GoogleCloudDataEngineer: () => import('../pages/GoogleCloudDataEngineer'),
  IBMEnterpriseSoftware: () => import('../pages/IBMEnterpriseSoftware'),
  DeepLearningAIAgenticSystems: () => import('../pages/DeepLearningAIAgenticSystems'),
  HireMeWorkWithMe: () => import('../pages/HireMeWorkWithMe'),
  SpecialDeals: () => import('../pages/SpecialDeals'),
  PrivacyPolicy: () => import('../pages/PrivacyPolicy'),
  EmailVerificationPage: () => import('../pages/EmailVerificationPage')
};

// Route path to component mapping
export const pathToComponent = {
  '/': 'Home',
  '/admin': 'Home',
  '/database': 'Home',
  '/about': 'About',
  '/project': 'Project',
  '/certificate': 'Certificate',
  '/marketing': 'Marketing',
  '/solutions': 'Solutions',
  '/ai-builder': 'AIBuilder',
  '/ai': 'AIBuilder',
  '/trust': 'Trust',
  '/client-trust': 'Trust',
  '/offer': 'Offer',
  '/contact': 'Offer',
  '/deals': 'SpecialDeals',
  '/deal': 'SpecialDeals',
  '/special-deals': 'SpecialDeals',
  '/special-deal': 'SpecialDeals',
  '/special-day': 'SpecialDeals',
  '/specialday': 'SpecialDeals',
  '/engineering-deals': 'SpecialDeals',
  '/explore-engineering-deals': 'SpecialDeals',
  '/custom-web-development': 'CustomWebDevelopment',
  '/custom-website-development': 'CustomWebDevelopment',
  '/custom-development': 'CustomWebDevelopment',
  '/ecommerce-stores': 'HighConvertingECommerce',
  '/high-converting-ecommerce': 'HighConvertingECommerce',
  '/ecommerce': 'HighConvertingECommerce',
  '/aws-vercel-netlify-cloud': 'CloudInfrastructure',
  '/cloud-infrastructure': 'CloudInfrastructure',
  '/cloud': 'CloudInfrastructure',
  '/docker-cicd-pipelines': 'DockerCICD',
  '/docker-and-cicd-pipelines': 'DockerCICD',
  '/cicd': 'DockerCICD',
  '/docker': 'DockerCICD',
  '/edge-cdn-custom-dns': 'EdgeCDNCustomDNS',
  '/edge-cdn-and-custom-dns': 'EdgeCDNCustomDNS',
  '/edge-cdn': 'EdgeCDNCustomDNS',
  '/custom-dns': 'EdgeCDNCustomDNS',
  '/lighthouse-speed-audits': 'LighthouseSpeedAudits',
  '/lighthouse-99-speed-audits': 'LighthouseSpeedAudits',
  '/lighthouse': 'LighthouseSpeedAudits',
  '/speed-audits': 'LighthouseSpeedAudits',
  '/zero-downtime-sla-migration': 'ZeroDowntimeMigration',
  '/zero-downtime-migration': 'ZeroDowntimeMigration',
  '/sla-migration': 'ZeroDowntimeMigration',
  '/zero-downtime': 'ZeroDowntimeMigration',
  '/full-stack-web-apps': 'FullStackWebApps',
  '/fullstack-web-apps': 'FullStackWebApps',
  '/full-stack': 'FullStackWebApps',
  '/react-nextjs-ui': 'ReactNextUI',
  '/react-19-nextjs-15-ui': 'ReactNextUI',
  '/typescript-javascript': 'TypeScriptJavaScript',
  '/typescript-and-javascript': 'TypeScriptJavaScript',
  '/nodejs-express-apis': 'NodeExpressAPIs',
  '/node-express-apis': 'NodeExpressAPIs',
  '/nodejs-and-express-apis': 'NodeExpressAPIs',
  '/mongodb-postgresql': 'MongoDBPostgreSQL',
  '/mongodb-and-postgresql': 'MongoDBPostgreSQL',
  '/rest-graphql-architectures': 'RestGraphQLArchitectures',
  '/rest-and-graphql-architectures': 'RestGraphQLArchitectures',
  '/microservices-auth': 'MicroservicesAuth',
  '/microservices-and-auth': 'MicroservicesAuth',
  '/microservices': 'MicroservicesAuth',
  '/autonomous-ai-assistant': 'AutonomousAIAssistant',
  '/agentic-systems': 'AutonomousAIAssistant',
  '/ai-agents': 'AutonomousAIAssistant',
  '/langgraph-agent-workflows': 'LangGraphWorkflows',
  '/langgraph': 'LangGraphWorkflows',
  '/enterprise-rag-retrieval': 'EnterpriseRAGRetrieval',
  '/rag': 'EnterpriseRAGRetrieval',
  '/vector-search': 'EnterpriseRAGRetrieval',
  '/openai-anthropic-claude': 'OpenAIAnthropicClaude',
  '/openai-and-anthropic-claude': 'OpenAIAnthropicClaude',
  '/models': 'OpenAIAnthropicClaude',
  '/whatsapp-email-automation': 'WhatsAppEmailAutomation',
  '/whatsapp-and-email-automation': 'WhatsAppEmailAutomation',
  '/automation': 'WhatsAppEmailAutomation',
  '/vector-search-pinecone': 'VectorSearchPinecone',
  '/vector-search-and-pinecone': 'VectorSearchPinecone',
  '/pinecone': 'VectorSearchPinecone',
  '/interactive-model-sandbox': 'InteractiveModelSandbox',
  '/model-sandbox': 'InteractiveModelSandbox',
  '/sandbox': 'InteractiveModelSandbox',
  '/meta-certified-fullstack': 'MetaCertifiedFullStack',
  '/meta-certified-full-stack': 'MetaCertifiedFullStack',
  '/meta-certified': 'MetaCertifiedFullStack',
  '/google-cloud-data-engineer': 'GoogleCloudDataEngineer',
  '/google-cloud-engineer': 'GoogleCloudDataEngineer',
  '/gcp-data-engineer': 'GoogleCloudDataEngineer',
  '/ibm-enterprise-software': 'IBMEnterpriseSoftware',
  '/ibm-enterprise': 'IBMEnterpriseSoftware',
  '/ibm-software': 'IBMEnterpriseSoftware',
  '/ibm': 'IBMEnterpriseSoftware',
  '/deeplearning-ai-agentic-systems': 'DeepLearningAIAgenticSystems',
  '/deeplearning-agentic-systems': 'DeepLearningAIAgenticSystems',
  '/deeplearning-ai': 'DeepLearningAIAgenticSystems',
  '/deeplearning': 'DeepLearningAIAgenticSystems',
  '/hire-me-work-with-me': 'HireMeWorkWithMe',
  '/hire-me': 'HireMeWorkWithMe',
  '/work-with-me': 'HireMeWorkWithMe',
  '/hire': 'HireMeWorkWithMe',
  '/privacy-policy': 'PrivacyPolicy',
  '/privacy': 'PrivacyPolicy',
  '/cookies': 'PrivacyPolicy',
  '/verify-email': 'EmailVerificationPage',
  '/email-verification': 'EmailVerificationPage'
};

const moduleCache = new Map();
const promiseCache = new Map();

function loadComponentModule(name) {
  if (!name || !pageLoaders[name]) return Promise.resolve(null);
  if (moduleCache.has(name)) {
    return Promise.resolve(moduleCache.get(name));
  }
  if (promiseCache.has(name)) {
    return promiseCache.get(name);
  }
  const promise = pageLoaders[name]()
    .then((mod) => {
      moduleCache.set(name, mod);
      return mod;
    })
    .catch((err) => {
      promiseCache.delete(name);
      throw err;
    });
  promiseCache.set(name, promise);
  return promise;
}

/**
 * Preload a component by name into shared synchronous & browser module cache
 */
export function preloadComponent(name) {
  if (!name || !pageLoaders[name]) return;
  loadComponentModule(name).catch(() => {});
}

/**
 * Preload a route by path (e.g., '/solutions')
 */
export function preloadRoutePath(path) {
  if (!path) return;
  const clean = path.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  const comp = pathToComponent[clean];
  if (comp) {
    preloadComponent(comp);
  } else if (clean.startsWith('/capability/')) {
    preloadComponent('CapabilityDetail');
  } else if (clean.startsWith('/services/')) {
    preloadComponent('ServiceDetail');
  }
}

/**
 * Creates a preloadable route component that renders synchronously with zero
 * Suspense delay once preloaded.
 */
export function createLazyRoute(loaderName) {
  const loader = pageLoaders[loaderName];
  if (!loader) {
    throw new Error(`Loader for ${loaderName} not found`);
  }
  const LazyComp = lazy(() => loadComponentModule(loaderName));

  function FastRouteWrapper(props) {
    const cachedMod = moduleCache.get(loaderName);
    if (cachedMod && cachedMod.default) {
      const ResolvedComponent = cachedMod.default;
      return React.createElement(ResolvedComponent, props);
    }
    return React.createElement(LazyComp, props);
  }

  FastRouteWrapper.preload = () => preloadComponent(loaderName);
  return FastRouteWrapper;
}

/**
 * Preload primary & secondary routes during idle browser time for instant navigation
 */
export function scheduleIdlePrefetches() {
  if (typeof window === 'undefined') return;

  const keyRoutes = [
    'Project',
    'About',
    'Solutions',
    'SpecialDeals',
    'Offer',
    'Certificate',
    'Trust',
    'AIBuilder',
    'Marketing',
    'HireMeWorkWithMe',
    'CapabilityDetail',
    'ServiceDetail'
  ];

  const runPrefetches = () => {
    let index = 0;
    function prefetchNext() {
      if (index >= keyRoutes.length) return;
      const batchEnd = Math.min(index + 3, keyRoutes.length);
      while (index < batchEnd) {
        preloadComponent(keyRoutes[index++]);
      }
      if (index < keyRoutes.length) {
        if (typeof window.requestIdleCallback === 'function') {
          window.requestIdleCallback(prefetchNext, { timeout: 600 });
        } else {
          setTimeout(prefetchNext, 60);
        }
      }
    }
    prefetchNext();
  };

  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(runPrefetches, { timeout: 900 });
  } else {
    setTimeout(runPrefetches, 250);
  }
}
