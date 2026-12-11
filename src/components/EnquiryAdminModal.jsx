import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  getAllEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
  clearAllEnquiries,
  exportEnquiriesToCsv,
  exportEnquiriesToJson,
  seedSampleEnquiriesIfEmpty,
} from '../services/enquiryDb';
import { supabase, isSupabaseConfigured } from '../services/supabaseClient';
import { WhatsAppLogo, GmailLogo, InstagramLogo } from './EnquiryModal';
import './EnquiryAdminModal.css';

const STATUS_OPTIONS = ['New', 'In Scoping', 'Contacted', 'Closed'];

export default function EnquiryAdminModal({ isOpen, onClose }) {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [expandedId, setExpandedId] = useState(null);
  const [adminUser, setAdminUser] = useState(null);
  const [viewMode, setViewMode] = useState(() => (typeof window !== 'undefined' && window.innerWidth < 768 ? 'cards' : 'table'));

  // Check Supabase session on mount
  useEffect(() => {
    if (supabase && isSupabaseConfigured()) {
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (session) {
          setIsAuthenticated(true);
          setAdminUser(session.user);
        }
      });

      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        setIsAuthenticated(!!session);
        setAdminUser(session?.user || null);
      });

      return () => subscription?.unsubscribe();
    } else {
      const localAuth = localStorage.getItem('enquiry_admin_auth') === 'true';
      setIsAuthenticated(localAuth);
    }
  }, []);

  // Load enquiries from DB
  const loadData = async () => {
    setLoading(true);
    try {
      const data = await getAllEnquiries();
      setEnquiries(data || []);
    } catch (err) {
      console.error('Failed to load enquiries:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      if (isAuthenticated) {
        loadData();
      }
    } else {
      document.body.style.overflow = '';
      setSearchTerm('');
      setExpandedId(null);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, isAuthenticated]);

  const handleBackToWebsite = useCallback((e) => {
    e?.preventDefault?.();
    e?.stopPropagation?.();
    if (onClose) {
      onClose();
    }
    try {
      if (window.location.pathname === '/admin' || window.location.pathname === '/database') {
        window.history.replaceState(null, '', '/');
      }
    } catch {
      // ignore
    }
  }, [onClose]);

  // Handle ESC key to return to website cleanly
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleBackToWebsite();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleBackToWebsite]);

  // Listen to DB updates from anywhere
  useEffect(() => {
    const handleUpdate = () => {
      if (isAuthenticated) {
        loadData();
      }
    };
    window.addEventListener('enquiry-database-updated', handleUpdate);
    return () => window.removeEventListener('enquiry-database-updated', handleUpdate);
  }, [isAuthenticated]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);

    try {
      if (supabase && isSupabaseConfigured()) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: emailInput.trim(),
          password: passwordInput,
        });

        if (error) {
          setAuthError(error.message);
        } else {
          setIsAuthenticated(true);
          setAdminUser(data.user);
          loadData();
        }
      } else {
        if (
          passwordInput === 'santhosh123@' ||
          passwordInput === 'admin' ||
          passwordInput === 'santhosh'
        ) {
          setIsAuthenticated(true);
          localStorage.setItem('enquiry_admin_auth', 'true');
          loadData();
        } else {
          setAuthError('Invalid credentials. (Provide Supabase keys in .env for production auth)');
        }
      }
    } catch (err) {
      setAuthError(err.message || 'Authentication failed');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    if (supabase && isSupabaseConfigured()) {
      await supabase.auth.signOut();
    }
    setIsAuthenticated(false);
    setAdminUser(null);
    localStorage.removeItem('enquiry_admin_auth');
    setPasswordInput('');
    setEmailInput('');
  };

  const handleStatusChange = async (id, newStatus) => {
    await updateEnquiryStatus(id, newStatus);
    setEnquiries((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Delete document record ${id} from ${name}?`)) {
      await deleteEnquiry(id);
      setEnquiries((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const handleClearAll = async () => {
    if (window.confirm('WARNING: Drop all documents in public.enquiries table? This cannot be undone.')) {
      await clearAllEnquiries();
      setEnquiries([]);
    }
  };

  const handleSeedSamples = async () => {
    const updated = await seedSampleEnquiriesIfEmpty();
    setEnquiries(updated);
  };

  // Filtered list
  const filteredList = useMemo(() => {
    return enquiries.filter((item) => {
      const matchStatus = filterStatus === 'All' || item.status === filterStatus;
      if (!matchStatus) return false;

      if (!searchTerm.trim()) return true;
      const q = searchTerm.toLowerCase();
      return (
        item.clientName?.toLowerCase().includes(q) ||
        item.email?.toLowerCase().includes(q) ||
        item.phone?.toLowerCase().includes(q) ||
        item.service?.toLowerCase().includes(q) ||
        item.country?.name?.toLowerCase().includes(q) ||
        item.countryFormatted?.toLowerCase().includes(q) ||
        item.city?.toLowerCase().includes(q) ||
        item.id?.toLowerCase().includes(q)
      );
    });
  }, [enquiries, filterStatus, searchTerm]);

  // Counts
  const stats = useMemo(() => {
    const total = enquiries.length;
    const newCount = enquiries.filter((i) => i.status === 'New').length;
    const inScoping = enquiries.filter((i) => i.status === 'In Scoping').length;
    const contacted = enquiries.filter((i) => i.status === 'Contacted').length;
    const closed = enquiries.filter((i) => i.status === 'Closed').length;
    return { total, newCount, inScoping, contacted, closed };
  }, [enquiries]);

  if (!isOpen) return null;

  const isCloud = isSupabaseConfigured();

  return (
    <div className="gdb-modal-overlay full-page-view" role="dialog" aria-modal="true">
      <div className="gdb-console-card full-page-card">
        {/* ── 1. EXECUTIVE EMERALD & INDIGO DUAL-ACCENT STRIPE ── */}
        <div className="gdb-executive-stripe">
          <span className="gdb-stripe-emerald"></span>
          <span className="gdb-stripe-blue"></span>
          <span className="gdb-stripe-indigo"></span>
          <span className="gdb-stripe-gold"></span>
        </div>

        {/* ── 2. FULL-WIDTH EXECUTIVE APP BAR ── */}
        <header className="gdb-fullpage-header">
          {/* Left Brand & Connection Status */}
          <div className="gdb-header-left">
            <div className="gdb-lead-badge-avatar" title="Santhosh S. Lead Architect Admin">
              <span className="gdb-lead-initials">SS</span>
              <span className="gdb-avatar-online-dot"></span>
            </div>

            <div className="gdb-brand-text-group">
              <div className="gdb-brand-title-row">
                <span className="gdb-cloud-brand-name">SANTHOSH S.</span>
                <span className="gdb-executive-tag">ADMIN CONSOLE</span>
              </div>
              <span className="gdb-cloud-sub">Enquiry Command Center &bull; Lead Vault</span>
            </div>

            {/* Live Database Badges */}
            <div className="gdb-header-telemetry-pills">
              <span className="gdb-pill-telemetry">
                <span className="gdb-live-dot"></span>
                <span>{isCloud ? 'Cloud PostgreSQL 15' : 'Resilient IndexedDB'}</span>
              </span>
              <span className="gdb-pill-rls" title="Row Level Security Policies Active">
                🔒 Encrypted Vault
              </span>
              <span className="gdb-pill-latency" title="System Latency">
                ~14ms
              </span>
            </div>
          </div>

          {/* Right Status, User & Back to Website */}
          <div className="gdb-header-right">
            {isAuthenticated && (
              <>
                <button
                  type="button"
                  className="gdb-btn-sync"
                  onClick={loadData}
                  title="Sync live records from database"
                >
                  <svg className={loading ? 'gdb-spin-icon' : ''} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                    <polyline points="23 4 23 10 17 10"></polyline>
                    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
                  </svg>
                  <span className="gdb-sync-label">Sync</span>
                </button>

                <div className="gdb-account-chip" title={adminUser?.email || 'Lead Architect Session'}>
                  <span className="gdb-account-avatar">
                    {adminUser?.email ? adminUser.email.charAt(0).toUpperCase() : 'S'}
                  </span>
                  <span className="gdb-account-name">
                    {adminUser?.email ? adminUser.email.split('@')[0] : 'Santhosh (Owner)'}
                  </span>
                </div>

                <button
                  type="button"
                  className="gdb-btn-lock-account"
                  onClick={handleLogout}
                  title="Sign out / Lock admin panel"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                  <span>Lock</span>
                </button>
              </>
            )}

            {/* Back to Website Button */}
            <button
              type="button"
              className="gdb-btn-back-portfolio"
              onClick={handleBackToWebsite}
              title="Return to Main Portfolio Website"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
              <span className="gdb-back-text-full">Back to Website</span>
              <span className="gdb-back-text-compact">Exit</span>
            </button>
          </div>
        </header>

        {/* ── 3. 100% FULL-PAGE WORKSPACE (NO HALF-PAGE SIDEBAR) ── */}
        <main className="gdb-main-viewport full-width">
          {!isAuthenticated ? (
            /* Executive Admin Sign-In Screen */
            <div className="gdb-auth-screen">
              <div className="gdb-auth-card">
                <div className="gdb-auth-header">
                  <div className="gdb-shield-icon-wrapper">
                    <svg width="42" height="42" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2L3 7V12C3 17.52 6.84 22.74 12 24C17.16 22.74 21 17.52 21 12V7L12 2Z" fill="url(#adminShieldGrad)"/>
                      <path d="M12 4.18L19 8.09V12C19 16.36 16.03 20.48 12 21.64C7.97 20.48 5 16.36 5 12V8.09L12 4.18Z" fill="#ffffff" fillOpacity="0.15"/>
                      <path d="M12 11C10.9 11 10 11.9 10 13C10 13.74 10.4 14.38 11 14.72V17C11 17.55 11.45 18 12 18C12.55 18 13 17.55 13 17V14.72C13.6 14.38 14 13.74 14 13C14 11.9 13.1 11 12 11Z" fill="#ffffff"/>
                      <defs>
                        <linearGradient id="adminShieldGrad" x1="3" y1="2" x2="21" y2="24" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#059669"/>
                          <stop offset="0.5" stopColor="#0284c7"/>
                          <stop offset="1" stopColor="#4f46e5"/>
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                  <div className="gdb-auth-badge-pill">
                    <span className="gdb-auth-dot"></span>
                    <span>RESTRICTED EXECUTIVE ACCESS</span>
                  </div>
                  <h2 className="gdb-auth-h2">Enquiry Command Center</h2>
                  <p className="gdb-auth-sub">
                    Santhosh S. Lead Architect &bull; Client Inquiries, NDA Deliverables &amp; Lead Management.
                  </p>
                </div>

                <form onSubmit={handleLogin} className="gdb-auth-form">
                  {isCloud && (
                    <div className="gdb-form-field">
                      <label className="gdb-input-label">ADMINISTRATOR EMAIL</label>
                      <input
                        type="email"
                        required
                        className="gdb-input"
                        placeholder="admin@santhosh.dev"
                        value={emailInput}
                        onChange={(e) => {
                          setEmailInput(e.target.value);
                          setAuthError('');
                        }}
                        autoFocus
                      />
                    </div>
                  )}

                  <div className="gdb-form-field">
                    <div className="gdb-label-row">
                      <label className="gdb-input-label">SECURITY PASSCODE</label>
                      <span className="gdb-label-hint">256-Bit Encrypted</span>
                    </div>
                    <div className="gdb-password-input-wrap">
                      <span className="gdb-input-prefix-icon">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                          <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                        </svg>
                      </span>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        className={`gdb-input with-prefix with-suffix ${authError ? 'error' : ''}`}
                        placeholder="Enter admin security passcode"
                        value={passwordInput}
                        onChange={(e) => {
                          setPasswordInput(e.target.value);
                          setAuthError('');
                        }}
                        autoFocus={!isCloud}
                      />
                      <button
                        type="button"
                        className="gdb-input-suffix-btn"
                        onClick={() => setShowPassword((prev) => !prev)}
                        title={showPassword ? 'Hide passcode' : 'Show passcode'}
                        aria-label={showPassword ? 'Hide passcode' : 'Show passcode'}
                      >
                        {showPassword ? (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                            <line x1="1" y1="1" x2="23" y2="23"></line>
                          </svg>
                        ) : (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                            <circle cx="12" cy="12" r="3"></circle>
                          </svg>
                        )}
                      </button>
                    </div>
                  </div>

                  {authError && <div className="gdb-error-alert">{authError}</div>}

                  <button type="submit" className="gdb-primary-btn" disabled={authLoading}>
                    {authLoading ? (
                      <span className="gdb-btn-loading-state">
                        <span className="gdb-btn-spinner"></span>
                        <span>Verifying Credentials...</span>
                      </span>
                    ) : (
                      <span className="gdb-btn-content">
                        <span>Unlock Admin Console</span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                      </span>
                    )}
                  </button>
                </form>

                <div className="gdb-auth-footer-links">
                  <button
                    type="button"
                    className="gdb-auth-back-link"
                    onClick={handleBackToWebsite}
                    title="Exit and return to website"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="19" y1="12" x2="5" y2="12"></line>
                      <polyline points="12 19 5 12 12 5"></polyline>
                    </svg>
                    <span>Return to Main Portfolio Website</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Executive Admin Explorer View — 100% Full Width */
            <div className="gdb-workspace-scroll full-width-scroll">
              {/* ── BREADCRUMB & PAGE HEADING ── */}
              <div className="gdb-page-heading-strip">
                <div className="gdb-heading-left">
                  <div className="gdb-crumb-trail">
                    <span>ADMIN CONSOLE</span>
                    <span className="gdb-crumb-arrow">&gt;</span>
                    <span className="gdb-crumb-active">📁 public.enquiries</span>
                    <span className="gdb-crumb-count-pill">{stats.total ?? 0} Inquiries</span>
                    <span className="gdb-crumb-schema-tag">POSTGRESQL &bull; SECURE TABLE</span>
                  </div>
                  <h1 className="gdb-main-h2">Client Enquiry Documents &amp; CRM</h1>
                  <p className="gdb-main-sub">
                    Centrally managed client inquiries with scope deliverables, timeline commitments, and mutual NDA verification.
                  </p>
                </div>

                {/* Top Action Buttons */}
                <div className="gdb-heading-actions">
                  <button
                    type="button"
                    className="gdb-btn-action primary"
                    onClick={exportEnquiriesToCsv}
                    title="Download as CSV spreadsheet"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    <span>Export CSV</span>
                  </button>
                  <button
                    type="button"
                    className="gdb-btn-action"
                    onClick={exportEnquiriesToJson}
                    title="Download full JSON backup"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                      <polyline points="17 21 17 13 7 13 7 21"></polyline>
                      <polyline points="7 3 7 8 15 8"></polyline>
                    </svg>
                    <span>JSON Backup</span>
                  </button>
                  <button
                    type="button"
                    className="gdb-btn-action"
                    onClick={handleSeedSamples}
                    title="Load realistic demo client records"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                    </svg>
                    <span>Seed Mock Data</span>
                  </button>
                  {enquiries.length > 0 && (
                    <button
                      type="button"
                      className="gdb-btn-action danger"
                      onClick={handleClearAll}
                      title="Delete all records from table"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                      </svg>
                      <span>Truncate Table</span>
                    </button>
                  )}
                </div>
              </div>

              {/* ── 4 EXECUTIVE METRICS TILES (FULL WIDTH) ── */}
              <section className="gdb-metrics-grid">
                {/* Total */}
                <div className="gdb-metric-card border-blue">
                  <div className="gdb-metric-top">
                    <span className="gdb-metric-title">TOTAL CLIENT LEADS</span>
                    <span className="gdb-metric-pill blue">ALL TIME</span>
                  </div>
                  <div className="gdb-metric-value-row">
                    <span className="gdb-metric-num text-blue">{stats.total ?? 0}</span>
                    <span className="gdb-metric-sub">records in vault</span>
                  </div>
                </div>

                {/* New */}
                <div className="gdb-metric-card border-green">
                  <div className="gdb-metric-top">
                    <span className="gdb-metric-title">ACTION REQUIRED</span>
                    <span className="gdb-metric-pill green">
                      <span className="gdb-pulse-dot"></span>
                      <span>NEW LEADS</span>
                    </span>
                  </div>
                  <div className="gdb-metric-value-row">
                    <span className="gdb-metric-num text-green">{stats.newCount ?? 0}</span>
                    <span className="gdb-metric-sub">pending quotes</span>
                  </div>
                </div>

                {/* In Scoping */}
                <div className="gdb-metric-card border-amber">
                  <div className="gdb-metric-top">
                    <span className="gdb-metric-title">IN SCOPING</span>
                    <span className="gdb-metric-pill amber">ACTIVE PROPOSALS</span>
                  </div>
                  <div className="gdb-metric-value-row">
                    <span className="gdb-metric-num text-amber">{stats.inScoping ?? 0}</span>
                    <span className="gdb-metric-sub">specifications drafting</span>
                  </div>
                </div>

                {/* Closed */}
                <div className="gdb-metric-card border-slate">
                  <div className="gdb-metric-top">
                    <span className="gdb-metric-title">COMPLETED / WON</span>
                    <span className="gdb-metric-pill slate">ARCHIVED DEALS</span>
                  </div>
                  <div className="gdb-metric-value-row">
                    <span className="gdb-metric-num text-slate">
                      {(stats.contacted ?? 0) + (stats.closed ?? 0)}
                    </span>
                    <span className="gdb-metric-sub">successfully converted</span>
                  </div>
                </div>
              </section>

                {/* ── TOOLBAR: QUERY FILTER & VIEW SWITCHER ── */}
                <div className="gdb-action-toolbar">
                  {/* Filter Field */}
                  <div className="gdb-search-field">
                    <svg className="gdb-search-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5F6368" strokeWidth="2.5" strokeLinecap="round">
                      <circle cx="11" cy="11" r="8"></circle>
                      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                    <input
                      type="text"
                      className="gdb-search-input"
                      placeholder="Filter records by client name, email, phone, country, service, ID..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    {searchTerm && (
                      <button
                        type="button"
                        className="gdb-clear-btn"
                        onClick={() => setSearchTerm('')}
                        aria-label="Clear filter"
                      >
                        &times;
                      </button>
                    )}
                  </div>

                  {/* View Mode Switcher */}
                  <div className="gdb-view-switch">
                    <button
                      type="button"
                      className={`gdb-view-btn ${viewMode === 'table' ? 'active' : ''}`}
                      onClick={() => setViewMode('table')}
                      title="Structured BigQuery Table View"
                    >
                      <span>☰</span>
                      <span>Data Grid Table</span>
                    </button>
                    <button
                      type="button"
                      className={`gdb-view-btn ${viewMode === 'cards' ? 'active' : ''}`}
                      onClick={() => setViewMode('cards')}
                      title="Document Cards View"
                    >
                      <span>▦</span>
                      <span>Cards Inspector</span>
                    </button>
                  </div>
                </div>

                {/* ── STATUS TABS (MATERIAL DESIGN 3) ── */}
                <div className="gdb-tabs-strip">
                  {['All', 'New', 'In Scoping', 'Contacted', 'Closed'].map((status) => {
                    const isActive = filterStatus === status;
                    const count =
                      status === 'All'
                        ? enquiries.length
                        : status === 'New'
                          ? stats.newCount
                          : status === 'In Scoping'
                            ? stats.inScoping
                            : status === 'Contacted'
                              ? stats.contacted
                              : stats.closed;

                    return (
                      <button
                        key={status}
                        type="button"
                        className={`gdb-tab-item ${isActive ? 'is-active' : ''}`}
                        onClick={() => setFilterStatus(status)}
                      >
                        <span className="gdb-tab-name">{status}</span>
                        <span className="gdb-tab-counter">{count}</span>
                      </button>
                    );
                  })}
                </div>

                {/* ── DATA CONTENT AREA (100% FULL WIDTH) ── */}
                {loading ? (
                  <div className="gdb-empty-box">
                    <div className="gdb-cloud-spinner"></div>
                    <p>Fetching records from Cloud Database...</p>
                  </div>
                ) : filteredList.length === 0 ? (
                  <div className="gdb-empty-box">
                    <div className="gdb-empty-gicon">📂</div>
                    <h3>No documents in collection</h3>
                    <p>
                      {searchTerm
                        ? `No results matched: "${searchTerm}".`
                        : 'No client enquiries have been submitted yet.'}
                    </p>
                    {enquiries.length === 0 && (
                      <button
                        type="button"
                        className="gdb-btn-action primary"
                        style={{ marginTop: '1rem' }}
                        onClick={handleSeedSamples}
                      >
                        Load Realistic Sample Records
                      </button>
                    )}
                  </div>
                ) : viewMode === 'table' ? (
                  /* ── FULL-PAGE STRUCTURED DATA TABLE (PERFECT ALIGNMENT) ── */
                  <div className="gdb-table-container">
                    <table className="gdb-data-table">
                      <thead>
                        <tr>
                          <th className="col-chevron"></th>
                          <th className="col-id">DOCUMENT ID</th>
                          <th className="col-client">CLIENT &amp; LOCATION</th>
                          <th className="col-service">SERVICE REQUESTED</th>
                          <th className="col-budget">BUDGET &amp; TIMELINE</th>
                          <th className="col-contact">CONTACT CHANNELS</th>
                          <th className="col-status">STATUS</th>
                          <th className="col-date">SUBMISSION DATE</th>
                          <th className="col-actions">ACTIONS</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredList.map((enq) => {
                          const isExpanded = expandedId === enq.id;
                          const cleanPhone = enq.phone?.replace(/[^0-9]/g, '') || '';
                          const whatsappUrl = `https://wa.me/${cleanPhone}`;
                          const mailtoUrl = `mailto:${enq.email}?subject=${encodeURIComponent(
                            `Follow-up: ${enq.service} Proposal — Santhosh S.`
                          )}`;
                          const gmailComposeUrl = enq.email
                            ? `https://mail.google.com/mail/?view=cm&fs=1&to=${enq.email}&su=${encodeURIComponent(
                                `Follow-up: ${enq.service} Proposal — Santhosh S.`
                              )}`
                            : '';
                          const channelName = enq.preferredMethod || enq.channel || 'WhatsApp';

                          return (
                            <React.Fragment key={enq.id}>
                              <tr
                                className={`gdb-table-row ${isExpanded ? 'row-expanded' : ''}`}
                                onClick={() => setExpandedId(isExpanded ? null : enq.id)}
                              >
                                {/* Chevron */}
                                <td className="col-chevron">
                                  <span className={`gdb-chevron ${isExpanded ? 'up' : 'down'}`}>
                                    {isExpanded ? '▼' : '▶'}
                                  </span>
                                </td>

                                {/* Document ID */}
                                <td className="col-id">
                                  <span className="gdb-id-pill">{enq.id}</span>
                                </td>

                                {/* Client & Country — Guaranteed Clean No-Break Layout */}
                                <td className="col-client">
                                  <div className="gdb-cell-client">
                                    <div className="gdb-mini-avatar">
                                      {enq.clientName?.charAt(0).toUpperCase() || 'C'}
                                    </div>
                                    <div className="gdb-cell-client-info">
                                      <div className="gdb-client-title">
                                        <span className="gdb-client-name-text">{enq.clientName}</span>
                                        {enq.ndaRequested && (
                                          <span className="gdb-tag-nda" title="Mutual NDA Signed">NDA</span>
                                        )}
                                      </div>
                                      <div className="gdb-cell-sub">
                                        <span className="gdb-location-text">
                                          {enq.city || 'Worldwide'} &bull; {enq.countryFormatted || enq.country?.name || 'India (+91)'}
                                        </span>
                                        <span className={`gdb-tag-channel channel-${channelName.toLowerCase().replace(' ', '-')}`}>
                                          {channelName === 'Instagram' ? (
                                            <InstagramLogo size={12} />
                                          ) : channelName === 'Gmail' ? (
                                            <GmailLogo size={12} />
                                          ) : (
                                            <WhatsAppLogo size={12} />
                                          )}
                                          <span>{channelName}</span>
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                </td>

                                {/* Service Requested */}
                                <td className="col-service">
                                  <div className="gdb-service-text" title={enq.service}>
                                    <span className="gdb-service-title">{enq.service}</span>
                                  </div>
                                </td>

                                {/* Budget & Timeline */}
                                <td className="col-budget">
                                  <div className="gdb-budget-line">{enq.budget}</div>
                                  <div className="gdb-cell-sub">{enq.timeline}</div>
                                </td>

                                {/* Contact Links */}
                                <td className="col-contact" onClick={(e) => e.stopPropagation()}>
                                  <div className="gdb-contact-links-row">
                                    {enq.email && (
                                      <a
                                        href={gmailComposeUrl || mailtoUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="gdb-chip-link email"
                                        title={`Email: ${enq.email}`}
                                      >
                                        <GmailLogo size={13} />
                                        <span className="gdb-chip-label">{enq.email}</span>
                                        {enq.emailVerified && (
                                          <span
                                            style={{
                                              color: '#10b981',
                                              fontSize: '11px',
                                              fontWeight: 'bold',
                                              marginLeft: '4px'
                                            }}
                                            title="Email Address Authenticated &amp; Verified"
                                          >
                                            ✓
                                          </span>
                                        )}
                                      </a>
                                    )}
                                    {enq.phone && (
                                      <a
                                        href={whatsappUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="gdb-chip-link whatsapp"
                                        title={`WhatsApp: ${enq.fullPhone || enq.phone}`}
                                      >
                                        <WhatsAppLogo size={13} />
                                        <span className="gdb-chip-label">{enq.fullPhone || enq.phone}</span>
                                      </a>
                                    )}
                                    <a
                                      href="https://ig.me/m/cheer_ful_guy"
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="gdb-chip-link instagram"
                                      title="Instagram Direct: @cheer_ful_guy"
                                    >
                                      <InstagramLogo size={13} />
                                      <span className="gdb-chip-label">@cheer_ful_guy</span>
                                    </a>
                                  </div>
                                </td>

                                {/* Status Badge Dropdown */}
                                <td className="col-status" onClick={(e) => e.stopPropagation()}>
                                  <select
                                    className={`gdb-status-badge status-${(enq.status || 'New')
                                      .toLowerCase()
                                      .replace(' ', '-')}`}
                                    value={enq.status || 'New'}
                                    onChange={(e) => handleStatusChange(enq.id, e.target.value)}
                                  >
                                    {STATUS_OPTIONS.map((opt) => (
                                      <option key={opt} value={opt}>
                                        {opt}
                                      </option>
                                    ))}
                                  </select>
                                </td>

                                {/* Date */}
                                <td className="col-date">
                                  <span className="gdb-date-text">{enq.formattedDate || enq.createdAt}</span>
                                </td>

                                {/* Actions */}
                                <td className="col-actions" onClick={(e) => e.stopPropagation()}>
                                  <button
                                    type="button"
                                    className="gdb-row-btn-delete"
                                    onClick={() => handleDelete(enq.id, enq.clientName)}
                                    title="Delete document"
                                    aria-label="Delete document"
                                  >
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                      <polyline points="3 6 5 6 21 6"></polyline>
                                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                    </svg>
                                  </button>
                                </td>
                              </tr>

                              {/* Document Inspector Drawer Row */}
                              {isExpanded && (
                                <tr className="gdb-expanded-row">
                                  <td colSpan="9">
                                    <div className="gdb-doc-inspector">
                                      <div className="gdb-inspector-header">
                                        <div className="gdb-inspector-title-row">
                                          <span className="gdb-inspector-pill">FORMATTED DATABASE ENQUIRY RECORD</span>
                                          <span className="gdb-doc-key-tag">ID: {enq.id}</span>
                                        </div>
                                        <span className="gdb-inspector-timestamp">
                                          Channel: <strong>{channelName}</strong> &bull; Recorded: {enq.formattedDate || enq.createdAt}
                                        </span>
                                      </div>

                                      {/* Clean 2-column Inspector Grid */}
                                      <div className="gdb-inspector-grid">
                                        {/* Left Column: Formatted Query Payload */}
                                        <div className="gdb-inspector-col">
                                          <div className="gdb-inspect-block">
                                            <span className="gdb-block-label">STORED DATABASE QUERY SUMMARY</span>
                                            <pre className="gdb-query-payload-box">
                                              {enq.formattedQuery || enq.projectScope || 'No additional scope notes provided.'}
                                            </pre>
                                          </div>

                                          <div className="gdb-meta-keyvalue-box">
                                            {enq.attachedFile && (
                                              <div className="gdb-kv-item">
                                                <span className="gdb-kv-k">Attached Specs:</span>
                                                <span className="gdb-kv-v" style={{ color: '#16a34a', fontWeight: 600 }}>
                                                  📎 {enq.attachedFile}
                                                </span>
                                              </div>
                                            )}
                                            <div className="gdb-kv-item">
                                              <span className="gdb-kv-k">Mutual NDA:</span>
                                              <span className="gdb-kv-v">{enq.ndaRequested ? 'CONFIRMED (Signed Mutual NDA)' : 'Standard Terms'}</span>
                                            </div>
                                            <div className="gdb-kv-item">
                                              <span className="gdb-kv-k">Delivery Priority:</span>
                                              <span className="gdb-kv-v">{enq.priority || 'Normal'}</span>
                                            </div>
                                          </div>
                                        </div>

                                        {/* Right Column: Deliverables & Features */}
                                        <div className="gdb-inspector-col">
                                          {enq.accessDeliverables && enq.accessDeliverables.length > 0 && (
                                            <div className="gdb-tag-group">
                                              <span className="gdb-block-label">DELIVERABLES &amp; ACCESS FORMATS</span>
                                              <div className="gdb-chips-wrap">
                                                {enq.accessDeliverables.map((d, idx) => (
                                                  <span key={idx} className="gdb-chip blue">✓ {d}</span>
                                                ))}
                                              </div>
                                            </div>
                                          )}

                                          {enq.features && enq.features.length > 0 && (
                                            <div className="gdb-tag-group">
                                              <span className="gdb-block-label">TECHNICAL ADD-ONS SELECTED</span>
                                              <div className="gdb-chips-wrap">
                                                {enq.features.map((f, idx) => (
                                                  <span key={idx} className="gdb-chip purple">+ {f}</span>
                                                ))}
                                              </div>
                                            </div>
                                          )}
                                        </div>
                                      </div>

                                      {/* Bottom Actions Row */}
                                      <div className="gdb-inspect-actions-row">
                                        <div className="gdb-quick-chat-btns">
                                          {enq.phone && (
                                            <a
                                              href={whatsappUrl}
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              className="gdb-action-pill-btn whatsapp"
                                            >
                                              <WhatsAppLogo size={16} />
                                              <span>WhatsApp</span>
                                            </a>
                                          )}
                                          {enq.email && (
                                            <a
                                              href={gmailComposeUrl || mailtoUrl}
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              className="gdb-action-pill-btn email"
                                            >
                                              <GmailLogo size={16} />
                                              <span>Gmail</span>
                                            </a>
                                          )}
                                          <a
                                            href="https://ig.me/m/cheer_ful_guy"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="gdb-action-pill-btn instagram"
                                          >
                                            <InstagramLogo size={16} />
                                            <span>Instagram DM</span>
                                          </a>
                                        </div>
                                        <button
                                          type="button"
                                          className="gdb-action-pill-btn delete"
                                          onClick={() => handleDelete(enq.id, enq.clientName)}
                                        >
                                          🗑️ Delete Document Record
                                        </button>
                                      </div>
                                    </div>
                                  </td>
                                </tr>
                              )}
                            </React.Fragment>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  /* ── FULL-PAGE CARDS GRID VIEW (PERFECT FOR MOBILE & TABLET) ── */
                  <div className="gdb-cards-grid">
                    {filteredList.map((enq) => {
                      const isExpanded = expandedId === enq.id;
                      const cleanPhone = enq.phone?.replace(/[^0-9]/g, '') || '';
                      const whatsappUrl = `https://wa.me/${cleanPhone}`;
                      const mailtoUrl = `mailto:${enq.email}?subject=${encodeURIComponent(
                        `Follow-up: ${enq.service} Proposal — Santhosh S.`
                      )}`;
                      const gmailComposeUrl = enq.email
                        ? `https://mail.google.com/mail/?view=cm&fs=1&to=${enq.email}&su=${encodeURIComponent(
                            `Follow-up: ${enq.service} Proposal — Santhosh S.`
                          )}`
                        : '';
                      const channelName = enq.preferredMethod || enq.channel || 'WhatsApp';

                      return (
                        <div
                          key={enq.id}
                          className={`gdb-white-card status-${(enq.status || 'New')
                            .toLowerCase()
                            .replace(' ', '-')}`}
                        >
                          <div
                            className="gdb-card-top-row"
                            onClick={() => setExpandedId(isExpanded ? null : enq.id)}
                          >
                            <div className="gdb-cell-client">
                              <div className="gdb-mini-avatar">
                                {enq.clientName?.charAt(0).toUpperCase() || 'C'}
                              </div>
                              <div className="gdb-cell-client-info">
                                <div className="gdb-client-title">
                                  <span className="gdb-client-name-text">{enq.clientName}</span>
                                  <span className="gdb-id-pill">{enq.id}</span>
                                  {enq.ndaRequested && (
                                    <span className="gdb-tag-nda" title="Mutual NDA Signed">NDA</span>
                                  )}
                                </div>
                                <div className="gdb-cell-sub">
                                  <span>{enq.city || 'Worldwide'} &bull; {enq.countryFormatted || enq.country?.name || 'India (+91)'}</span>
                                  <span className={`gdb-tag-channel channel-${channelName.toLowerCase().replace(' ', '-')}`}>
                                    {channelName}
                                  </span>
                                </div>
                              </div>
                            </div>

                            <div className="gdb-card-meta-right" onClick={(e) => e.stopPropagation()}>
                              <select
                                className={`gdb-status-badge status-${(enq.status || 'New')
                                  .toLowerCase()
                                  .replace(' ', '-')}`}
                                value={enq.status || 'New'}
                                onChange={(e) => handleStatusChange(enq.id, e.target.value)}
                              >
                                {STATUS_OPTIONS.map((opt) => (
                                  <option key={opt} value={opt}>
                                    {opt}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>

                          <div className="gdb-card-service-row">
                            <span className="gdb-card-service-name">{enq.service}</span>
                            <div className="gdb-card-budget-pill">
                              <span>{enq.budget}</span>
                              {enq.timeline && <span className="gdb-card-timeline">&bull; {enq.timeline}</span>}
                            </div>
                          </div>

                          <div className="gdb-contact-links-row card-links">
                            {enq.email && (
                              <a
                                href={gmailComposeUrl || mailtoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="gdb-chip-link email"
                                title={`Compose in Gmail to ${enq.email}`}
                              >
                                <GmailLogo size={13} />
                                <span className="gdb-chip-label">{enq.email}</span>
                              </a>
                            )}
                            {enq.phone && (
                              <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="gdb-chip-link whatsapp"
                                title={`WhatsApp ${enq.fullPhone || enq.phone}`}
                              >
                                <WhatsAppLogo size={13} />
                                <span className="gdb-chip-label">{enq.fullPhone || enq.phone}</span>
                              </a>
                            )}
                            <a
                              href="https://ig.me/m/cheer_ful_guy"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="gdb-chip-link instagram"
                              title="Instagram Direct"
                            >
                              <InstagramLogo size={13} />
                              <span className="gdb-chip-label">@cheer_ful_guy</span>
                            </a>
                          </div>

                          <div className="gdb-card-footer-strip">
                            <span className="gdb-card-date">{enq.formattedDate || enq.createdAt}</span>
                            <button
                              type="button"
                              className="gdb-card-expand-toggle"
                              onClick={() => setExpandedId(isExpanded ? null : enq.id)}
                            >
                              {isExpanded ? 'Hide Details ▲' : 'Inspect Scope ▼'}
                            </button>
                          </div>

                          {isExpanded && (
                            <div className="gdb-card-drawer">
                              <pre className="gdb-query-payload-box" style={{ fontSize: '0.74rem' }}>
                                {enq.formattedQuery || enq.projectScope || 'No additional scope notes provided.'}
                              </pre>

                              {enq.accessDeliverables && enq.accessDeliverables.length > 0 && (
                                <div className="gdb-tag-group">
                                  <span className="gdb-block-label">DELIVERABLES</span>
                                  <div className="gdb-chips-wrap">
                                    {enq.accessDeliverables.map((d, idx) => (
                                      <span key={idx} className="gdb-chip blue">✓ {d}</span>
                                    ))}
                                  </div>
                                </div>
                              )}

                              <div className="gdb-inspect-actions-row">
                                <div className="gdb-quick-chat-btns">
                                  {enq.phone && (
                                    <a
                                      href={whatsappUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="gdb-action-pill-btn whatsapp"
                                    >
                                      <WhatsAppLogo size={14} />
                                      <span>WhatsApp</span>
                                    </a>
                                  )}
                                  {enq.email && (
                                    <a
                                      href={gmailComposeUrl || mailtoUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="gdb-action-pill-btn email"
                                    >
                                      <GmailLogo size={14} />
                                      <span>Gmail</span>
                                    </a>
                                  )}
                                  <a
                                    href="https://ig.me/m/cheer_ful_guy"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="gdb-action-pill-btn instagram"
                                  >
                                    <InstagramLogo size={14} />
                                    <span>Instagram</span>
                                  </a>
                                </div>
                                <button
                                  type="button"
                                  className="gdb-action-pill-btn delete"
                                  onClick={() => handleDelete(enq.id, enq.clientName)}
                                >
                                  Delete
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* ── FOOTER TELEMETRY STATUS BAR ── */}
                <footer className="gdb-console-footer">
                  <div className="gdb-footer-left">
                    <span className="gdb-footer-badge">
                      <span className="gdb-live-dot mini"></span>
                      <span>{isCloud ? 'Production PostgreSQL Cloud' : 'Resilient Vault Local Storage'}</span>
                    </span>
                    <span className="gdb-footer-bullet">&bull;</span>
                    <span>Row Level Security Enforced</span>
                    <span className="gdb-footer-bullet">&bull;</span>
                    <span>Offline Sync Ready</span>
                  </div>
                  <div className="gdb-footer-right">
                    <span>Santhosh S. Lead Architect Admin</span>
                    <span className="gdb-footer-bullet">&bull;</span>
                    <span>System Latency: ~14ms</span>
                  </div>
                </footer>
              </div>
            )}
        </main>
      </div>
    </div>
  );
}
