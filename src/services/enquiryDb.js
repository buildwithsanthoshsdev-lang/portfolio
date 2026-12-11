// Client Enquiry Database Service
// Centralized PostgreSQL via Supabase with LocalStorage & IndexedDB resilient offline sync.

import { supabase, isSupabaseConfigured } from './supabaseClient';

const DB_NAME = 'portfolio_client_enquiries_db';
const DB_VERSION = 1;
const STORE_NAME = 'enquiries';
const LOCAL_STORAGE_KEY = 'portfolio_client_enquiries_store_v1';

// Open / initialize IndexedDB (Preserved for offline resilience & fallback)
function openIndexedDb() {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      resolve(null);
      return;
    }
    try {
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
          store.createIndex('createdAt', 'createdAt', { unique: false });
          store.createIndex('status', 'status', { unique: false });
          store.createIndex('email', 'email', { unique: false });
        }
      };

      request.onsuccess = (e) => resolve(e.target.result);
      request.onerror = () => resolve(null);
    } catch (err) {
      resolve(null);
    }
  });
}

// Read from LocalStorage fallback
function getLocalFallback() {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

// Write to LocalStorage fallback
function setLocalFallback(data) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn('LocalStorage save error:', e);
  }
}

// Generate human-friendly reference ID (e.g., ENQ-748920)
function generateEnquiryId() {
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `ENQ-${rand}`;
}

// Format date nicely
function formatDate(date) {
  const d = new Date(date);
  return d.toLocaleString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

// Human-friendly maps for deliverables & features
export const ACCESS_FORMAT_MAP = {
  source_code: 'Source Code',
  live_deploy: 'Cloud Deploy',
  admin_panel: 'Admin Panel',
  ai_chatbot: 'AI Agent',
  payments: 'Stripe Pay',
  auth_security: 'Auth & OAuth',
  figma_assets: 'Figma UI',
  warranty: '30-Day SLA',
  nda_ip: 'Mutual NDA & 100% IP',
  sla_support: 'Dedicated SLA Support',
  doc_api: 'Architecture & API Docs',
  docker_cicd: 'Docker & CI/CD Pipelines',
};

export const FEATURE_ADDON_MAP = {
  ai_chatbot: 'AI Agent',
  payments: 'Stripe Pay',
  admin_panel: 'Admin Panel',
  auth_security: 'Auth & OAuth',
  seo_speed: '99+ Speed Optimization',
  multi_lang: 'Multi-Language Global CDN',
};

// Normalize channel name into standard display format
export function normalizeContactChannel(m) {
  if (!m) return 'Website Form';
  const low = String(m).toLowerCase();
  if (low.includes('form') || low.includes('portal') || low.includes('website') || low.includes('ping') || low.includes('bink')) return 'Website Form';
  if (low.includes('whats')) return 'WhatsApp';
  if (low.includes('gmail') || low.includes('mail')) return 'Gmail';
  if (low.includes('insta')) return 'Instagram';
  if (low.includes('call')) return 'Direct Call';
  if (low.includes('meet')) return 'Video Meet';
  return 'Website Form';
}

// Map camelCase application record to Supabase snake_case schema
function mapToSupabase(r) {
  const countryStr =
    typeof r.country === 'object' && r.country !== null
      ? `${r.country.name || 'India'} (${r.country.dial || '+91'})`
      : String(r.countryFormatted || r.country || 'India (+91)');

  const channel = normalizeContactChannel(r.preferredMethod || r.channel);

  // Scope with embedded query summary for Supabase tables
  const scopeWithQuery = r.formattedQuery
    ? `${r.projectScope || 'Client project enquiry.'}\n\n[DATABASE QUERY SUMMARY]:\n${r.formattedQuery}`
    : r.projectScope;

  return {
    id: r.id,
    created_at: r.createdAt,
    formatted_date: r.formattedDate,
    client_name: r.clientName,
    email: r.email,
    phone: r.phone,
    full_phone: r.fullPhone,
    country: countryStr,
    city: r.city,
    service: r.service,
    budget: r.budget,
    timeline: r.timeline,
    preferred_method: channel,
    access_deliverables: Array.isArray(r.accessDeliverables) ? r.accessDeliverables : [],
    features: Array.isArray(r.features) ? r.features : [],
    project_scope: scopeWithQuery,
    nda_requested: Boolean(r.ndaRequested),
    status: r.status,
    priority: r.priority,
    admin_notes: r.adminNotes || '',
    source: r.source || `Website Ping / Enquiry Portal (${channel})`,
  };
}

// Map Supabase snake_case schema row back to application camelCase record
function mapFromSupabase(row) {
  const channel = normalizeContactChannel(row.preferred_method);

  let countryObj = { code: 'IN', name: 'India', dial: '+91', currency: '₹ INR' };
  let countryFormatted = 'India (+91)';

  if (typeof row.country === 'object' && row.country !== null) {
    countryObj = row.country;
    countryFormatted = `${row.country.name || 'India'} (${row.country.dial || '+91'})`;
  } else if (typeof row.country === 'string' && row.country.trim()) {
    countryFormatted = row.country;
    countryObj = { code: 'GLOBAL', name: row.country, dial: '+', currency: '$ USD' };
  }

  // Map legacy technical IDs to readable names if needed
  const accessDeliverables = Array.isArray(row.access_deliverables)
    ? row.access_deliverables.map((item) => ACCESS_FORMAT_MAP[item] || item)
    : [];

  const features = Array.isArray(row.features)
    ? row.features.map((item) => FEATURE_ADDON_MAP[item] || item)
    : [];

  return {
    id: row.id,
    createdAt: row.created_at,
    formattedDate: row.formatted_date || (row.created_at ? formatDate(row.created_at) : ''),
    clientName: row.client_name,
    email: row.email,
    phone: row.phone,
    fullPhone: row.full_phone || row.phone,
    country: countryObj,
    countryFormatted,
    city: row.city || 'Worldwide',
    service: row.service,
    budget: row.budget,
    timeline: row.timeline,
    preferredMethod: channel,
    channel,
    accessDeliverables,
    features,
    attachedFile: row.attached_file || row.attachedFile || '',
    projectScope: row.project_scope || '',
    formattedQuery: row.formatted_query || row.project_scope || '',
    ndaRequested: Boolean(row.nda_requested),
    status: row.status || 'New',
    priority: row.priority || 'Normal',
    adminNotes: row.admin_notes || '',
    source: row.source || `Website Ping / Enquiry Portal (${channel})`,
    updatedAt: row.updated_at,
  };
}

/**
 * Save a new client enquiry into Supabase (with resilient local backup)
 */
export async function saveEnquiry(formData) {
  const now = new Date();
  const id = generateEnquiryId();

  // 1. Resolve human-readable channel (WhatsApp, Gmail, Direct Call, Video Meet)
  const channel = normalizeContactChannel(formData.channel || formData.preferredMethod || formData.method);

  // 2. Resolve country
  const countryObj = formData.country || { code: 'IN', name: 'India', dial: '+91', currency: '₹ INR' };
  const countryFormatted =
    typeof countryObj === 'object' && countryObj !== null
      ? `${countryObj.name || 'India'} (${countryObj.dial || '+91'})`
      : String(countryObj || formData.countryFormatted || 'India (+91)');

  // 3. Resolve readable deliverables (convert IDs if passed as IDs)
  const rawAccess = formData.selectedAccess || formData.accessDeliverables || [];
  const readableDeliverables = rawAccess.map((item) => {
    if (typeof item === 'string' && ACCESS_FORMAT_MAP[item]) {
      return ACCESS_FORMAT_MAP[item];
    }
    return item;
  });

  // 4. Resolve readable features (convert IDs if passed as IDs)
  const rawFeatures = formData.selectedFeatures || formData.features || [];
  const readableFeatures = rawFeatures.map((item) => {
    if (typeof item === 'string' && FEATURE_ADDON_MAP[item]) {
      return FEATURE_ADDON_MAP[item];
    }
    return item;
  });

  const clientName = formData.name?.trim() || formData.clientName?.trim() || 'Anonymous Client';
  const email = formData.email?.trim() || '';

  // Clean and sanitize phone to guarantee no duplicate country codes (e.g. "+91 +91..." -> "+91 ...")
  const sanitizePhone = (val) => {
    if (!val) return '';
    let str = String(val).trim();
    // Deduplicate repetitive country code tokens like "+91 +91" or "+91+91"
    str = str.replace(/(\+\d{1,4})\s*\1/g, '$1');
    str = str.replace(/(\+\d{1,4})\s*\+(\d{1,4})/g, '$1 $2');
    return str.trim();
  };

  const phone = sanitizePhone(formData.phone?.trim() || '');
  const fullPhone = sanitizePhone(formData.fullPhone || phone || 'Not provided');
  const city = formData.city?.trim() || 'Worldwide';
  const service = formData.service || 'Full-Stack Web App';
  const projectScope = formData.budget || formData.projectScope || 'Professional Production Build';
  const launchTimeline = formData.timeline || 'Flexible Timeline';
  const attachedFile = formData.fileName || formData.attachedFile || formData.attachment || '';
  const notes =
    formData.notes?.trim() || formData.projectScopeNotes?.trim() || (typeof formData.projectScope === 'string' ? formData.projectScope.trim() : '') || 'Direct architectural proposal requested.';
  const ndaRequested = Boolean(formData.saveNda ?? formData.ndaRequested);
  const emailVerified = Boolean(formData.emailVerified);

  // 5. Build structured formatted query payload (Full Modern Option Format)
  const defaultFormattedQuery = [
    `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
    `📌 CLIENT PROJECT ENQUIRY [${id}]`,
    `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
    `👤 Client Name: ${clientName}`,
    `🌍 Location: ${city ? `${city}, ` : ''}${countryFormatted}`,
    `📧 Email Address: ${email || 'Not provided'}${emailVerified ? ' [✓ VERIFIED AUTHENTICATED]' : ''}`,
    `📱 Contact Phone: ${fullPhone}`,
    `💼 Primary Service: ${service}`,
    `🏗 Project Scope: ${projectScope}`,
    `🚀 Launch Timeline: ${launchTimeline}`,
    `⚡ Deliverables & Requirements:`,
    readableDeliverables.length > 0
      ? readableDeliverables.map((d) => `   • ${d}`).join('\n')
      : '   • Standard Scope Deliverables',
    attachedFile ? `📎 Attached File / Specs: ${attachedFile}` : null,
    `📝 Project Vision & Notes:`,
    `   ${notes}`,
    `🔒 Mutual NDA & IP Transfer: ${ndaRequested ? 'YES (100% IP Ownership Confirmed)' : 'Standard Terms'}`,
    `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
  ].filter(Boolean).join('\n');

  const formattedQuery = formData.formattedQuery || defaultFormattedQuery;

  const record = {
    id,
    createdAt: now.toISOString(),
    formattedDate: formatDate(now),
    clientName,
    email,
    emailVerified,
    phone,
    fullPhone,
    country: countryObj,
    countryFormatted,
    city,
    service,
    budget: formData.budget || projectScope,
    timeline: launchTimeline,
    preferredMethod: channel,
    channel,
    accessDeliverables: readableDeliverables,
    features: readableFeatures.length > 0 ? readableFeatures : readableDeliverables,
    attachedFile,
    projectScope: formData.projectScope || notes,
    formattedQuery,
    ndaRequested,
    status: formData.status || 'New',
    priority: formData.priority || (launchTimeline?.includes('Urgent') ? 'Urgent' : 'Normal'),
    adminNotes: formData.adminNotes || '',
    source: formData.source || `Website Enquiry Portal (${channel})`,
  };

  // 1. Save to Central Supabase PostgreSQL Database if configured
  let savedToSupabase = false;
  if (supabase && isSupabaseConfigured()) {
    try {
      const payload = mapToSupabase(record);
      const { error } = await supabase.from('enquiries').insert([payload]);
      if (error) {
        console.warn('Supabase insert warning (saved locally as fallback):', error.message);
      } else {
        savedToSupabase = true;
      }
    } catch (err) {
      console.warn('Supabase network error (saved locally as fallback):', err);
    }
  }

  // 2. Always persist locally for offline resilience & immediate cache reactivity
  const localList = getLocalFallback();
  const updatedList = [record, ...localList.filter((item) => item.id !== id)];
  setLocalFallback(updatedList);

  try {
    const db = await openIndexedDb();
    if (db) {
      await new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        store.put(record);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      });
    }
  } catch (err) {
    console.warn('IndexedDB write error:', err);
  }

  // 3. Dispatch broadcast event for live UI reactivity
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('enquiry-database-updated', {
        detail: { action: 'create', record, savedToSupabase },
      })
    );
  }

  return { ...record, savedToSupabase };
}

/**
 * Get all client enquiries, newest first (from Supabase, or local fallback)
 */
export async function getAllEnquiries() {
  // 1. Fetch from Supabase if configured
  if (supabase && isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from('enquiries')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && Array.isArray(data)) {
        const mapped = data.map(mapFromSupabase);
        // Refresh local cache with latest cloud data
        setLocalFallback(mapped);
        return mapped;
      } else if (error) {
        console.warn('Supabase query notice (falling back to local cache):', error.message);
      }
    } catch (err) {
      console.warn('Failed to query Supabase (using local cache):', err);
    }
  }

  // 2. Fallback to IndexedDB / LocalStorage if Supabase unavailable or in offline mode
  let list = [];
  try {
    const db = await openIndexedDb();
    if (db) {
      list = await new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => resolve([]);
      });
    }
  } catch (err) {
    list = [];
  }

  if (!list || list.length === 0) {
    list = getLocalFallback();
  }

  return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

/**
 * Update an enquiry's status or notes in Supabase and local cache
 */
export async function updateEnquiryStatus(id, newStatus, adminNotes = null) {
  // 1. Update in Supabase
  if (supabase && isSupabaseConfigured()) {
    try {
      const updates = {
        status: newStatus,
        updated_at: new Date().toISOString(),
      };
      if (adminNotes !== null) updates.admin_notes = adminNotes;

      const { error } = await supabase.from('enquiries').update(updates).eq('id', id);
      if (error) {
        console.warn('Supabase update warning:', error.message);
      }
    } catch (err) {
      console.warn('Supabase update error:', err);
    }
  }

  // 2. Update local fallback cache
  const localList = getLocalFallback();
  const updatedList = localList.map((item) => {
    if (item.id === id) {
      return {
        ...item,
        status: newStatus || item.status,
        adminNotes: adminNotes !== null ? adminNotes : item.adminNotes,
        updatedAt: new Date().toISOString(),
      };
    }
    return item;
  });
  setLocalFallback(updatedList);

  try {
    const db = await openIndexedDb();
    if (db) {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(id);
      req.onsuccess = () => {
        const item = req.result;
        if (item) {
          item.status = newStatus || item.status;
          if (adminNotes !== null) item.adminNotes = adminNotes;
          item.updatedAt = new Date().toISOString();
          store.put(item);
        }
      };
    }
  } catch (err) {
    console.warn('IndexedDB update error:', err);
  }

  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('enquiry-database-updated', {
        detail: { action: 'update', id, status: newStatus },
      })
    );
  }

  return true;
}

/**
 * Delete an enquiry by ID from Supabase and local cache
 */
export async function deleteEnquiry(id) {
  // 1. Delete from Supabase
  if (supabase && isSupabaseConfigured()) {
    try {
      const { error } = await supabase.from('enquiries').delete().eq('id', id);
      if (error) {
        console.warn('Supabase delete warning:', error.message);
      }
    } catch (err) {
      console.warn('Supabase delete error:', err);
    }
  }

  // 2. Delete from local cache
  const localList = getLocalFallback();
  const filtered = localList.filter((item) => item.id !== id);
  setLocalFallback(filtered);

  try {
    const db = await openIndexedDb();
    if (db) {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.delete(id);
    }
  } catch (err) {
    console.warn('IndexedDB delete error:', err);
  }

  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('enquiry-database-updated', {
        detail: { action: 'delete', id },
      })
    );
  }

  return true;
}

/**
 * Clear all enquiries from database
 */
export async function clearAllEnquiries() {
  if (supabase && isSupabaseConfigured()) {
    try {
      const { error } = await supabase.from('enquiries').delete().neq('id', '');
      if (error) {
        console.warn('Supabase clear warning:', error.message);
      }
    } catch (err) {
      console.warn('Supabase clear error:', err);
    }
  }

  setLocalFallback([]);
  try {
    const db = await openIndexedDb();
    if (db) {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.clear();
    }
  } catch (err) {
    console.warn('IndexedDB clear error:', err);
  }

  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('enquiry-database-updated', {
        detail: { action: 'clear' },
      })
    );
  }
}

/**
 * Export enquiries to CSV file for Excel / Sheets
 */
export async function exportEnquiriesToCsv() {
  const enquiries = await getAllEnquiries();
  if (!enquiries || enquiries.length === 0) {
    alert('No client enquiries found to export.');
    return;
  }

  const headers = [
    'Enquiry ID',
    'Date & Time',
    'Client Name',
    'Email Address',
    'Contact Phone',
    'Country',
    'City',
    'Service Requested',
    'Project Scope / Tier',
    'Target Launch Date',
    'Attached File',
    'Deliverables Requested',
    'Project Scope / Notes',
    'Formatted Query Payload',
    'NDA Confirmed',
    'Status',
    'Admin Notes',
  ];

  const escapeCsv = (val) => {
    if (val === undefined || val === null) return '""';
    const str = String(val).replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = enquiries.map((enq) => {
    return [
      escapeCsv(enq.id),
      escapeCsv(enq.formattedDate || enq.createdAt),
      escapeCsv(enq.clientName),
      escapeCsv(enq.email),
      escapeCsv(enq.fullPhone || enq.phone),
      escapeCsv(enq.countryFormatted || enq.country?.name || 'India (+91)'),
      escapeCsv(enq.city),
      escapeCsv(enq.service),
      escapeCsv(enq.budget),
      escapeCsv(enq.timeline),
      escapeCsv(enq.attachedFile || enq.fileName || 'None'),
      escapeCsv(Array.isArray(enq.accessDeliverables) ? enq.accessDeliverables.join('; ') : ''),
      escapeCsv(enq.projectScope),
      escapeCsv(enq.formattedQuery || ''),
      escapeCsv(enq.ndaRequested ? 'YES' : 'NO'),
      escapeCsv(enq.status),
      escapeCsv(enq.adminNotes || ''),
    ].join(',');
  });

  const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `client_enquiries_database_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Export enquiries to JSON backup
 */
export async function exportEnquiriesToJson() {
  const enquiries = await getAllEnquiries();
  const jsonContent = JSON.stringify(enquiries, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `client_enquiries_database_backup_${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Seed realistic sample client enquiries for initial demonstration
 */
export async function seedSampleEnquiriesIfEmpty() {
  const current = await getAllEnquiries();
  if (current && current.length > 0) return current;

  const samples = [
    {
      name: 'Alexander Wright',
      email: 'alex.wright@fintechcore.co.uk',
      phone: '+44 7911 123456',
      fullPhone: '+44 7911 123456',
      country: { code: 'GB', name: 'United Kingdom', dial: '+44', currency: '£ GBP' },
      city: 'London',
      service: 'Full-Stack Web App',
      budget: 'Enterprise Scale ($999+ / £699+ / ₹69,999+)',
      timeline: 'Urgent Sprint (48–72 Hours)',
      method: 'whatsapp',
      selectedAccess: ['source_code', 'live_deploy', 'nda_ip', 'sla_support'],
      selectedFeatures: ['ai_chatbot', 'admin_panel', 'auth_security'],
      notes: 'Need an ultra-fast trading telemetry dashboard with live WebSocket charts and Stripe corporate billing.',
      saveNda: true,
    },
    {
      name: 'Priya Sharma',
      email: 'priya.sharma@growthventures.in',
      phone: '+91 98200 45678',
      fullPhone: '+91 98200 45678',
      country: { code: 'IN', name: 'India', dial: '+91', currency: '₹ INR' },
      city: 'Bengaluru',
      service: 'AI Agent & Autonomous Assistant (LangGraph / OpenAI)',
      budget: 'Business Pro ($499 / £349 / ₹34,999)',
      timeline: 'Standard Launch (1–2 Weeks)',
      method: 'gmail',
      selectedAccess: ['source_code', 'live_deploy', 'warranty', 'figma_assets'],
      selectedFeatures: ['ai_chatbot', 'admin_panel', 'seo_speed'],
      notes: 'Looking to automate client onboarding via WhatsApp AI agents connected to PostgreSQL customer records.',
      saveNda: true,
    },
    {
      name: 'Marcus Vance',
      email: 'marcus@vancemedia.com',
      phone: '+1 415 555 0199',
      fullPhone: '+1 415 555 0199',
      country: { code: 'US', name: 'United States', dial: '+1', currency: '$ USD' },
      city: 'San Francisco, CA',
      service: 'High-Converting E-Commerce & Shopify Platform',
      budget: 'Enterprise Scale ($999+ / £699+ / ₹69,999+)',
      timeline: 'Full Product Scope (3–4 Weeks)',
      method: 'insta',
      selectedAccess: ['source_code', 'live_deploy', 'nda_ip', 'docker_cicd', 'doc_api'],
      selectedFeatures: ['payments', 'admin_panel', 'multi_lang', 'seo_speed'],
      notes: 'Full headless storefront build with sub-50ms international checkout and automated warehouse routing.',
      saveNda: true,
    },
  ];

  for (const s of samples) {
    await saveEnquiry(s);
  }

  return await getAllEnquiries();
}
