import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  FaTimes,
  FaLock,
  FaUnlock,
  FaPlus,
  FaEdit,
  FaTrash,
  FaUpload,
  FaArrowUp,
  FaArrowDown,
  FaUndo,
  FaCheckCircle,
  FaShieldAlt,
  FaEye,
  FaEyeSlash,
  FaSearch,
  FaLink,
  FaArrowLeft,
  FaExternalLinkAlt,
} from 'react-icons/fa';
import { supabase, isSupabaseConfigured } from '../services/supabaseClient';
import {
  PROJECT_ADMIN_AUTH_KEY,
  getDefaultProjectStore,
} from '../services/projectStore';
import './ProjectAdminModal.css';

function readFileAsOptimizedDataUrl(file, maxWidth = 900, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== 'string') {
        reject(new Error('Invalid file output'));
        return;
      }
      if (file.type === 'image/svg+xml' || file.size <= 90 * 1024) {
        resolve(result);
        return;
      }
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / (img.width || maxWidth));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        const outType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        resolve(canvas.toDataURL(outType, quality));
      };
      img.onerror = () => resolve(result);
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

function createEmptyFormState(categoriesList) {
  const defaultCat = categoriesList.find((c) => c !== 'All Projects') || 'SaaS Platforms';
  return {
    id: '',
    freelancerName: '',
    role: '',
    specialty: 'Full-Stack Web & CRM',
    location: 'https:// • Production Live',
    liveUrl: '',
    isConfidentialBuild: false,
    avatar: '/logo.png',
    avatarBg: '#ffffff',
    avatarScale: 1.08,
    category: defaultCat,
    regionGroup: 'India & APAC',
    regionLabel: 'Madurai, India',
    primaryTech: 'Next.js',
    exp1: '',
    exp2: '',
    exp3: '',
    education: '',
    techStackText: 'Next.js, React, TypeScript, Node.js, MongoDB',
    description: '',
    workPreviews: [
      { title: 'Live Hero Showcase', img: '/home1.jpeg' },
      { title: 'Interactive Portal View', img: '/home2.jpeg' },
    ],
    overview: '',
    results: '',
    reviewAuthor: '',
    reviewText: '',
  };
}

function projectToFormState(project) {
  const exp = Array.isArray(project.experience) ? project.experience : [];
  const firstReview = Array.isArray(project.reviewsList) && project.reviewsList[0] ? project.reviewsList[0] : null;
  return {
    id: project.id,
    freelancerName: project.freelancerName || project.title || '',
    role: project.role || '',
    specialty: project.specialty || 'Full-Stack Web Platform',
    location: project.location || '',
    liveUrl: project.liveUrl || '',
    isConfidentialBuild: Boolean(project.isConfidentialBuild),
    avatar: project.avatar || '/logo.png',
    avatarBg: project.avatarBg || '#ffffff',
    avatarScale: typeof project.avatarScale === 'number' ? project.avatarScale : 1.08,
    category: project.category || 'SaaS Platforms',
    regionGroup: project.regionGroup || 'India & APAC',
    regionLabel: project.regionLabel || 'Global & India Delivery',
    primaryTech: project.primaryTech || 'Next.js',
    exp1: exp[0] || '',
    exp2: exp[1] || '',
    exp3: exp[2] || '',
    education: project.education || '',
    techStackText: Array.isArray(project.techStack) ? project.techStack.join(', ') : '',
    description: project.description || '',
    workPreviews: Array.isArray(project.workPreviews) && project.workPreviews.length > 0
      ? project.workPreviews.map((w) => ({ title: w.title || 'Project Preview', img: w.img }))
      : [{ title: 'Live Showcase', img: project.bannerImg || '/home1.jpeg' }],
    overview: project.caseStudy?.overview || '',
    results: project.caseStudy?.results || '',
    reviewAuthor: firstReview?.reviewerName || '',
    reviewText: firstReview?.text || '',
  };
}

export default function ProjectAdminModal({
  isOpen,
  onClose,
  isAdmin,
  onAdminAuthChange,
  baseProjects,
  mergedProjects,
  store,
  onUpdateStore,
  categories,
  initialMode = 'list',
  editingProject = null,
}) {
  const [tab, setTab] = useState(initialMode);
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [listSearch, setListSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [confirmReset, setConfirmReset] = useState(false);
  const [statusNotice, setStatusNotice] = useState('');
  const [formError, setFormError] = useState('');

  const [formState, setFormState] = useState(() => createEmptyFormState(categories));
  const [newWorkUrl, setNewWorkUrl] = useState('');
  const [newWorkTitle, setNewWorkTitle] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setFormError('');
    setStatusNotice('');
    setConfirmReset(false);
    if (editingProject) {
      setFormState(projectToFormState(editingProject));
      setTab('editor');
    } else if (initialMode === 'editor') {
      setFormState(createEmptyFormState(categories));
      setTab('editor');
    } else {
      setTab('list');
    }
  }, [isOpen, initialMode, editingProject, categories]);

  useEffect(() => {
    if (!isOpen) return undefined;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const metrics = useMemo(() => {
    const globalCount = mergedProjects.filter((p) => p.regionGroup === 'Global / Foreign').length;
    const apacCount = mergedProjects.length - globalCount;
    const customCount = (store.customProjects || []).length;
    return {
      total: mergedProjects.length,
      globalCount,
      apacCount,
      customCount,
    };
  }, [mergedProjects, store.customProjects]);

  if (!isOpen || typeof document === 'undefined') return null;

  const builtInIds = new Set(baseProjects.map((p) => p.id));

  const showNotice = (msg) => {
    setStatusNotice(msg);
    setTimeout(() => setStatusNotice(''), 3200);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const user = adminUser.trim();
      if (user === 'santhosh.dev' && adminPass === 'santhosh123@') {
        localStorage.setItem(PROJECT_ADMIN_AUTH_KEY, 'true');
        onAdminAuthChange(true);
        setAdminPass('');
        return;
      }

      if (supabase && isSupabaseConfigured() && user.includes('@')) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: user,
          password: adminPass,
        });
        if (!error && data?.user) {
          localStorage.setItem(PROJECT_ADMIN_AUTH_KEY, 'true');
          onAdminAuthChange(true);
          setAdminPass('');
          return;
        }
      }
      setAuthError('Invalid credentials. Enter username santhosh.dev and your admin password.');
    } catch {
      setAuthError('Authentication failed. Please check your credentials.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(PROJECT_ADMIN_AUTH_KEY);
    onAdminAuthChange(false);
    setAdminUser('');
    setAdminPass('');
  };

  const handleLogoFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readFileAsOptimizedDataUrl(file, 420, 0.88);
      setFormState((prev) => ({ ...prev, avatar: dataUrl }));
    } catch {
      setFormError('Could not read the uploaded logo image.');
    }
    e.target.value = '';
  };

  const handleWorkFilesUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    try {
      const uploaded = await Promise.all(
        files.map(async (f) => ({
          title: f.name.replace(/\.[^.]+$/, '') || 'Project Deliverable',
          img: await readFileAsOptimizedDataUrl(f, 840, 0.78),
        }))
      );
      setFormState((prev) => ({
        ...prev,
        workPreviews: [...prev.workPreviews, ...uploaded],
      }));
    } catch {
      setFormError('Failed to process one or more work screenshots.');
    }
    e.target.value = '';
  };

  const handleAddWorkUrl = () => {
    const url = newWorkUrl.trim();
    if (!url) return;
    setFormState((prev) => ({
      ...prev,
      workPreviews: [
        ...prev.workPreviews,
        { title: newWorkTitle.trim() || 'Project Screenshot', img: url },
      ],
    }));
    setNewWorkUrl('');
    setNewWorkTitle('');
  };

  const handleSaveProject = (e) => {
    e.preventDefault();
    setFormError('');

    const name = formState.freelancerName.trim();
    const role = formState.role.trim();
    if (!name || !role) {
      setFormError('Please enter both Client / Website Name and Role Headline.');
      return;
    }

    const techList = formState.techStackText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const highlights = [formState.exp1, formState.exp2, formState.exp3]
      .map((s) => s.trim())
      .filter(Boolean);

    const isEditingExisting = Boolean(formState.id);
    const id = formState.id || `custom-${Date.now()}`;
    const existingItem = mergedProjects.find((p) => p.id === id);

    const validPreviews = formState.workPreviews.filter((w) => w.img && w.img.trim());
    const fallbackImg = validPreviews[0]?.img || '/home1.jpeg';

    const payload = {
      ...(existingItem || {}),
      id,
      bannerImg: validPreviews[0]?.img || existingItem?.bannerImg || '/home1.jpeg',
      title: existingItem?.title || `${name} - ${formState.specialty || 'Web Platform'}`,
      clientDeliverable: existingItem?.clientDeliverable || role,
      freelancerName: name,
      role,
      specialty: formState.specialty.trim() || 'Full-Stack Platform',
      location:
        formState.location.trim() ||
        (formState.liveUrl.trim() ? `${formState.liveUrl.trim()} • Production Live` : 'Production Live'),
      regionGroup: formState.regionGroup,
      regionLabel: formState.regionLabel.trim() || formState.regionGroup,
      avatar: formState.avatar.trim() || '/logo.png',
      avatarBg: formState.avatarBg || '#ffffff',
      avatarScale: Number(formState.avatarScale) || 1.08,
      category: formState.category,
      categoryTags: existingItem?.categoryTags
        ? Array.from(new Set([formState.category, ...existingItem.categoryTags]))
        : [formState.category],
      projectType: existingItem?.projectType || 'Web Platform',
      difficulty: existingItem?.difficulty || 'Production Grade',
      status: 'Production Live',
      primaryTech: formState.primaryTech.trim() || techList[0] || 'Next.js',
      description: formState.description.trim() || role,
      experience: highlights.length > 0 ? highlights : [`Engineered ${name} production web platform`],
      education:
        formState.education.trim() ||
        `${techList.slice(0, 4).join(', ') || 'Next.js, React & Node.js'} Cloud Architecture`,
      keyFeatures:
        existingItem?.keyFeatures || [
          'Responsive Production UI',
          'Full-Stack Architecture',
          'Custom Lead & Conversion Flow',
        ],
      techStack: techList.length > 0 ? techList : ['Next.js', 'React', 'Node.js'],
      liveUrl: formState.liveUrl.trim(),
      isConfidentialBuild: Boolean(formState.isConfidentialBuild),
      githubUrl: existingItem?.githubUrl || 'https://github.com',
      bgGradient: existingItem?.bgGradient || 'linear-gradient(135deg, #0057ff 0%, #0f172a 100%)',
      metrics: existingItem?.metrics || 'Production Live • Verified Client Delivery',
      workPreviews: validPreviews.length > 0 ? validPreviews : [{ title: name, img: fallbackImg }],
      reviewsList:
        formState.reviewText.trim()
          ? [
              {
                id: `${id}-rev-1`,
                reviewerName: formState.reviewAuthor.trim() || `${name} Team`,
                reviewerCountry: formState.regionLabel.trim() || formState.regionGroup,
                rating: 5,
                text: formState.reviewText.trim(),
                completedDate: 'Verified Production Delivery',
                developerReply: 'Thank you for partnering with us on this production platform!',
              },
              ...((existingItem?.reviewsList || []).slice(1)),
            ]
          : existingItem?.reviewsList || [],
      caseStudy: {
        ...(existingItem?.caseStudy || {}),
        overview: formState.overview.trim() || `${name} — ${role}`,
        problem:
          existingItem?.caseStudy?.problem ||
          `Needed a scalable custom platform tailored for ${name}.`,
        solution:
          existingItem?.caseStudy?.solution ||
          `Delivered full-stack architecture and high-conversion workflows for ${name}.`,
        architecture:
          formState.education.trim() ||
          existingItem?.caseStudy?.architecture ||
          'Next.js, Node.js, and cloud database deployment.',
        challenges:
          existingItem?.caseStudy?.challenges ||
          'Ensuring zero-latency performance and mobile-first UX across devices.',
        results:
          formState.results.trim() ||
          existingItem?.caseStudy?.results ||
          'Successfully deployed to live production.',
        screenshots:
          validPreviews.map((w) => w.title).filter(Boolean).length > 0
            ? validPreviews.map((w) => w.title)
            : ['Production Interface'],
      },
    };

    const nextStore = {
      ...store,
      customProjects: [...(store.customProjects || [])],
      overrides: { ...(store.overrides || {}) },
    };

    if (isEditingExisting && builtInIds.has(id)) {
      nextStore.overrides[id] = payload;
    } else if (isEditingExisting) {
      const idx = nextStore.customProjects.findIndex((p) => p.id === id);
      if (idx >= 0) nextStore.customProjects[idx] = payload;
      else nextStore.customProjects.unshift(payload);
    } else {
      nextStore.customProjects.unshift(payload);
    }

    const ok = onUpdateStore(nextStore);
    if (!ok) {
      setFormError('Storage limit reached. Try smaller uploaded images or remove unused screenshots.');
      return;
    }
    showNotice(isEditingExisting ? `Updated "${name}" cleanly.` : `Published "${name}" live!`);
    setTab('list');
  };

  const handleDeleteBox = (projectId) => {
    const isBuiltIn = builtInIds.has(projectId);
    const nextStore = {
      ...store,
      customProjects: (store.customProjects || []).filter((p) => p.id !== projectId),
      deletedIds: isBuiltIn
        ? Array.from(new Set([...(store.deletedIds || []), projectId]))
        : store.deletedIds || [],
      order: (store.order || []).filter((id) => id !== projectId),
    };
    onUpdateStore(nextStore);
    showNotice('Project box removed.');
  };

  const handleMoveBox = (projectId, direction) => {
    const ids = mergedProjects.map((p) => p.id);
    const idx = ids.indexOf(projectId);
    const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (idx < 0 || swapIdx < 0 || swapIdx >= ids.length) return;
    [ids[idx], ids[swapIdx]] = [ids[swapIdx], ids[idx]];
    onUpdateStore({ ...store, order: ids });
  };

  const handleRestoreAllDefaults = () => {
    onUpdateStore(getDefaultProjectStore());
    setConfirmReset(false);
    showNotice('All project boxes restored to defaults.');
  };

  const visibleList = mergedProjects.filter((p) => {
    if (categoryFilter !== 'All' && p.category !== categoryFilter) return false;
    if (!listSearch.trim()) return true;
    const q = listSearch.toLowerCase();
    return (
      p.freelancerName.toLowerCase().includes(q) ||
      p.role.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  });

  return createPortal(
    <div className="padmin-full-overlay" role="dialog" aria-modal="true" aria-label="Project Box Studio Admin">
      <div className="padmin-console-shell">
        {/* Executive Top Gradient Stripe */}
        <div className="padmin-top-stripe" />

        {/* 58px Full-Width Enterprise App Bar */}
        <header className="padmin-appbar">
          <div className="padmin-appbar-left">
            <div className="padmin-owner-badge" title="Santhosh S • Project Studio Admin">
              S
              <span className="padmin-online-dot" />
            </div>
            <div className="padmin-brand-meta">
              <div className="padmin-brand-row">
                <span className="padmin-brand-title">Project Box Studio</span>
                <span className="padmin-console-tag">ADMIN CONSOLE</span>
              </div>
              <span className="padmin-brand-sub">
                Portfolio Showcase Manager • Ctrl+K Quick Open
              </span>
            </div>
          </div>

          <div className="padmin-appbar-right">
            {isAdmin && statusNotice && (
              <span className="padmin-status-pill">
                <FaCheckCircle /> {statusNotice}
              </span>
            )}
            {isAdmin && (
              <button type="button" className="padmin-top-btn secondary" onClick={handleLogout}>
                <FaLock /> Lock Studio
              </button>
            )}
            <button type="button" className="padmin-top-btn back" onClick={onClose}>
              <FaArrowLeft /> Back to Projects
            </button>
          </div>
        </header>

        {/* Main Scrollable Studio Content */}
        {!isAdmin ? (
          <div className="padmin-auth-stage">
            <form className="padmin-auth-card" onSubmit={handleLogin}>
              <div className="padmin-auth-icon">
                <FaShieldAlt />
              </div>
              <h2 className="padmin-auth-heading">Project Box Admin Sign-In</h2>
              <p className="padmin-auth-desc">
                Verify your owner session to manually upload brand logos, add new client boxes, edit card text, and organize screenshots.
              </p>

              {authError && <div className="padmin-error-banner">{authError}</div>}

              <div className="padmin-field">
                <label htmlFor="padmin-user">Administrator Username</label>
                <input
                  id="padmin-user"
                  type="text"
                  value={adminUser}
                  onChange={(e) => setAdminUser(e.target.value)}
                  placeholder="santhosh.dev"
                  autoFocus
                  required
                />
              </div>

              <div className="padmin-field">
                <label htmlFor="padmin-pass">Administrator Passcode</label>
                <div className="padmin-pass-wrap">
                  <input
                    id="padmin-pass"
                    type={showPass ? 'text' : 'password'}
                    value={adminPass}
                    onChange={(e) => setAdminPass(e.target.value)}
                    placeholder="Enter admin passcode"
                    required
                  />
                  <button
                    type="button"
                    className="padmin-pass-toggle"
                    onClick={() => setShowPass((v) => !v)}
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                  >
                    {showPass ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              <div className="padmin-auth-actions">
                <button type="button" className="padmin-btn-secondary" onClick={onClose}>
                  Cancel
                </button>
                <button type="submit" className="padmin-btn-primary" disabled={authLoading}>
                  <FaUnlock /> {authLoading ? 'Verifying...' : 'Unlock Studio'}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="padmin-workspace">
            <div className="padmin-workspace-inner">
              {/* Executive KPI Strip */}
              <div className="padmin-kpi-grid">
                <div className="padmin-kpi-card">
                  <span className="padmin-kpi-label">Active Project Boxes</span>
                  <strong className="padmin-kpi-value">{metrics.total}</strong>
                </div>
                <div className="padmin-kpi-card">
                  <span className="padmin-kpi-label">India &amp; APAC Clients</span>
                  <strong className="padmin-kpi-value">{metrics.apacCount}</strong>
                </div>
                <div className="padmin-kpi-card">
                  <span className="padmin-kpi-label">Global / Foreign Clients</span>
                  <strong className="padmin-kpi-value">{metrics.globalCount}</strong>
                </div>
                <div className="padmin-kpi-card accent">
                  <span className="padmin-kpi-label">Manual Custom Boxes</span>
                  <strong className="padmin-kpi-value">{metrics.customCount}</strong>
                </div>
              </div>

              {/* Navigation & Action Header */}
              <div className="padmin-nav-row">
                <div className="padmin-tabs-group">
                  <button
                    type="button"
                    className={`padmin-tab-btn ${tab === 'list' ? 'active' : ''}`}
                    onClick={() => setTab('list')}
                  >
                    Directory ({mergedProjects.length})
                  </button>
                  <button
                    type="button"
                    className={`padmin-tab-btn ${tab === 'editor' ? 'active' : ''}`}
                    onClick={() => {
                      if (tab !== 'editor') {
                        setFormState(createEmptyFormState(categories));
                        setTab('editor');
                      }
                    }}
                  >
                    <FaPlus /> {formState.id ? 'Editing Box' : 'New Manual Box Upload'}
                  </button>
                </div>

                {tab === 'list' ? (
                  <div className="padmin-nav-actions">
                    <button
                      type="button"
                      className="padmin-btn-primary"
                      onClick={() => {
                        setFormState(createEmptyFormState(categories));
                        setTab('editor');
                      }}
                    >
                      <FaPlus /> Add New Box
                    </button>
                    {!confirmReset ? (
                      <button
                        type="button"
                        className="padmin-btn-secondary"
                        onClick={() => setConfirmReset(true)}
                      >
                        <FaUndo /> Reset Defaults
                      </button>
                    ) : (
                      <div className="padmin-confirm-reset">
                        <span>Restore original defaults?</span>
                        <button type="button" className="padmin-btn-danger-sm" onClick={handleRestoreAllDefaults}>
                          Yes, Restore
                        </button>
                        <button type="button" className="padmin-btn-ghost-sm" onClick={() => setConfirmReset(false)}>
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <button type="button" className="padmin-btn-secondary" onClick={() => setTab('list')}>
                    <FaArrowLeft /> Back to Directory
                  </button>
                )}
              </div>

              {/* Tab Content */}
              {tab === 'list' ? (
                <div className="padmin-directory-card">
                  <div className="padmin-directory-filters">
                    <div className="padmin-search-wrap">
                      <FaSearch />
                      <input
                        type="text"
                        value={listSearch}
                        onChange={(e) => setListSearch(e.target.value)}
                        placeholder="Search by client name, role headline, or stack..."
                      />
                    </div>
                    <select
                      className="padmin-cat-select"
                      value={categoryFilter}
                      onChange={(e) => setCategoryFilter(e.target.value)}
                    >
                      <option value="All">All Categories</option>
                      {categories.filter((c) => c !== 'All Projects').map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div className="padmin-table-wrap">
                    <table className="padmin-table">
                      <thead>
                        <tr>
                          <th>Logo</th>
                          <th>Project / Client</th>
                          <th>Category</th>
                          <th>Market</th>
                          <th className="align-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {visibleList.map((proj, index) => (
                          <tr key={proj.id}>
                            <td>
                              <div
                                className="padmin-table-logo"
                                style={proj.avatarBg ? { background: proj.avatarBg } : undefined}
                              >
                                <img
                                  src={proj.avatar}
                                  alt={proj.freelancerName}
                                  style={proj.avatarScale ? { transform: `scale(${proj.avatarScale})` } : undefined}
                                  onError={(e) => { e.target.src = '/logo.png'; }}
                                />
                              </div>
                            </td>
                            <td>
                              <div className="padmin-table-title">{proj.freelancerName}</div>
                              <div className="padmin-table-sub">{proj.role}</div>
                            </td>
                            <td>
                              <span className="padmin-pill-cat">{proj.category}</span>
                            </td>
                            <td>
                              <span className="padmin-pill-region">{proj.regionGroup || 'India & APAC'}</span>
                            </td>
                            <td className="align-right">
                              <div className="padmin-row-controls">
                                <button
                                  type="button"
                                  className="padmin-icon-btn"
                                  onClick={() => handleMoveBox(proj.id, 'up')}
                                  disabled={index === 0}
                                  title="Move Up"
                                >
                                  <FaArrowUp />
                                </button>
                                <button
                                  type="button"
                                  className="padmin-icon-btn"
                                  onClick={() => handleMoveBox(proj.id, 'down')}
                                  disabled={index === visibleList.length - 1}
                                  title="Move Down"
                                >
                                  <FaArrowDown />
                                </button>
                                <button
                                  type="button"
                                  className="padmin-btn-edit"
                                  onClick={() => {
                                    setFormState(projectToFormState(proj));
                                    setTab('editor');
                                  }}
                                >
                                  <FaEdit /> Edit
                                </button>
                                <button
                                  type="button"
                                  className="padmin-btn-delete"
                                  onClick={() => handleDeleteBox(proj.id)}
                                  title="Delete / Hide Box"
                                >
                                  <FaTrash />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <form className="padmin-editor-grid" onSubmit={handleSaveProject}>
                  {/* Left Column: Live Box Header Preview */}
                  <aside className="padmin-live-preview-aside">
                    <div className="padmin-preview-card">
                      <div className="padmin-preview-top-label">LIVE CARD HEADER PREVIEW</div>
                      <div
                        className="padmin-preview-logo-stage"
                        style={{ background: formState.avatarBg || '#ffffff' }}
                      >
                        <img
                          src={formState.avatar || '/logo.png'}
                          alt="Live Logo Preview"
                          style={{ transform: `scale(${formState.avatarScale || 1.08})` }}
                          onError={(e) => { e.target.src = '/logo.png'; }}
                        />
                      </div>
                      <label className="padmin-upload-btn full">
                        <FaUpload /> Upload Logo File
                        <input type="file" accept="image/*" onChange={handleLogoFileChange} hidden />
                      </label>

                      <div className="padmin-preview-meta">
                        <div className="padmin-preview-name-row">
                          <strong>{formState.freelancerName.trim() || 'Client Website Name'}</strong>
                          <span className="padmin-pro-mini">PRO</span>
                        </div>
                        <p className="padmin-preview-role">
                          {formState.role.trim() || 'Full-Stack Web Platform & Custom CRM Delivery'}
                        </p>
                        <span className="padmin-preview-loc">
                          {formState.location.trim() || 'https:// • Production Live'}
                        </span>
                        {formState.liveUrl && (
                          <a href={formState.liveUrl} target="_blank" rel="noreferrer" className="padmin-preview-ext">
                            <FaExternalLinkAlt /> Test Live Link
                          </a>
                        )}
                      </div>
                    </div>
                  </aside>

                  {/* Right Column: Full Manual Fields */}
                  <div className="padmin-form-column">
                    {formError && <div className="padmin-error-banner">{formError}</div>}

                    <div className="padmin-form-section">
                      <h4 className="padmin-sec-heading">1. Logo Settings &amp; Branding</h4>
                      <div className="padmin-field">
                        <label>Logo URL or Public File Path</label>
                        <input
                          type="text"
                          value={formState.avatar}
                          onChange={(e) => setFormState((p) => ({ ...p, avatar: e.target.value }))}
                          placeholder="/client-logos/brand.png or https://..."
                        />
                      </div>
                      <div className="padmin-two-col">
                        <div className="padmin-field">
                          <label>Logo Backdrop Color</label>
                          <div className="padmin-color-row">
                            <input
                              type="color"
                              value={formState.avatarBg || '#ffffff'}
                              onChange={(e) => setFormState((p) => ({ ...p, avatarBg: e.target.value }))}
                            />
                            <button type="button" className="padmin-swatch-btn" onClick={() => setFormState((p) => ({ ...p, avatarBg: '#ffffff' }))}>White</button>
                            <button type="button" className="padmin-swatch-btn" onClick={() => setFormState((p) => ({ ...p, avatarBg: '#04060d' }))}>Dark</button>
                            <button type="button" className="padmin-swatch-btn" onClick={() => setFormState((p) => ({ ...p, avatarBg: '#f8f7f3' }))}>Cream</button>
                          </div>
                        </div>
                        <div className="padmin-field">
                          <label>Logo Zoom Scale ({Number(formState.avatarScale || 1).toFixed(2)}x)</label>
                          <input
                            type="range"
                            min="0.9"
                            max="1.8"
                            step="0.02"
                            value={formState.avatarScale}
                            onChange={(e) => setFormState((p) => ({ ...p, avatarScale: parseFloat(e.target.value) }))}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="padmin-form-section">
                      <h4 className="padmin-sec-heading">2. Client / Website Box Header</h4>
                      <div className="padmin-two-col">
                        <div className="padmin-field">
                          <label>Client / Website Name *</label>
                          <input
                            type="text"
                            value={formState.freelancerName}
                            onChange={(e) => setFormState((p) => ({ ...p, freelancerName: e.target.value }))}
                            placeholder="e.g. MM 3D Printer"
                            required
                          />
                        </div>
                        <div className="padmin-field">
                          <label>Specialty Pill</label>
                          <input
                            type="text"
                            value={formState.specialty}
                            onChange={(e) => setFormState((p) => ({ ...p, specialty: e.target.value }))}
                            placeholder="e.g. Custom Product Commerce"
                          />
                        </div>
                      </div>
                      <div className="padmin-field">
                        <label>Role / Headline Subtitle *</label>
                        <input
                          type="text"
                          value={formState.role}
                          onChange={(e) => setFormState((p) => ({ ...p, role: e.target.value }))}
                          placeholder="Custom 3D Printing E-Commerce, Parametric Wall Art & Bespoke Fabrication Portal"
                          required
                        />
                      </div>
                      <div className="padmin-two-col">
                        <div className="padmin-field">
                          <label>Website Display Label</label>
                          <input
                            type="text"
                            value={formState.location}
                            onChange={(e) => setFormState((p) => ({ ...p, location: e.target.value }))}
                            placeholder="https://mm3dprinter.com • Production Live"
                          />
                        </div>
                        <div className="padmin-field">
                          <label><FaLink /> Live URL</label>
                          <input
                            type="url"
                            value={formState.liveUrl}
                            onChange={(e) => setFormState((p) => ({ ...p, liveUrl: e.target.value }))}
                            placeholder="https://mm3dprinter.com"
                          />
                        </div>
                      </div>
                      <div className="padmin-three-col">
                        <div className="padmin-field">
                          <label>Category</label>
                          <select
                            value={formState.category}
                            onChange={(e) => setFormState((p) => ({ ...p, category: e.target.value }))}
                          >
                            {categories.filter((c) => c !== 'All Projects').map((cat) => (
                              <option key={cat} value={cat}>{cat}</option>
                            ))}
                          </select>
                        </div>
                        <div className="padmin-field">
                          <label>Market Region</label>
                          <select
                            value={formState.regionGroup}
                            onChange={(e) => setFormState((p) => ({ ...p, regionGroup: e.target.value }))}
                          >
                            <option value="India & APAC">India &amp; APAC</option>
                            <option value="Global / Foreign">Global / Foreign</option>
                          </select>
                        </div>
                        <div className="padmin-field">
                          <label>City / Country</label>
                          <input
                            type="text"
                            value={formState.regionLabel}
                            onChange={(e) => setFormState((p) => ({ ...p, regionLabel: e.target.value }))}
                            placeholder="Madurai, India"
                          />
                        </div>
                      </div>
                      <label className="padmin-checkbox-row">
                        <input
                          type="checkbox"
                          checked={formState.isConfidentialBuild}
                          onChange={(e) => setFormState((p) => ({ ...p, isConfidentialBuild: e.target.checked }))}
                        />
                        <span>Confidential Client Build (disable outbound URL link)</span>
                      </label>
                    </div>

                    <div className="padmin-form-section">
                      <h4 className="padmin-sec-heading">3. Engineering Highlights &amp; Tech Stack</h4>
                      <div className="padmin-field">
                        <label>Bullet 1</label>
                        <input type="text" value={formState.exp1} onChange={(e) => setFormState((p) => ({ ...p, exp1: e.target.value }))} placeholder="Engineered storefront architecture... (2025 - Present)" />
                      </div>
                      <div className="padmin-field">
                        <label>Bullet 2</label>
                        <input type="text" value={formState.exp2} onChange={(e) => setFormState((p) => ({ ...p, exp2: e.target.value }))} placeholder="Built automated WhatsApp/CRM workflows (Sub-1s Dispatch)" />
                      </div>
                      <div className="padmin-field">
                        <label>Bullet 3</label>
                        <input type="text" value={formState.exp3} onChange={(e) => setFormState((p) => ({ ...p, exp3: e.target.value }))} placeholder="Optimized mobile speed and conversions (+58% Orders)" />
                      </div>
                      <div className="padmin-two-col">
                        <div className="padmin-field">
                          <label>System Architecture Summary</label>
                          <input type="text" value={formState.education} onChange={(e) => setFormState((p) => ({ ...p, education: e.target.value }))} placeholder="Next.js, React, Node.js & MongoDB Cloud" />
                        </div>
                        <div className="padmin-field">
                          <label>Tech Stack Tags (comma-separated)</label>
                          <input type="text" value={formState.techStackText} onChange={(e) => setFormState((p) => ({ ...p, techStackText: e.target.value }))} placeholder="Next.js, React, TypeScript, Node.js" />
                        </div>
                      </div>
                    </div>

                    <div className="padmin-form-section">
                      <div className="padmin-sec-top">
                        <h4 className="padmin-sec-heading">4. Work Screenshots Gallery</h4>
                        <label className="padmin-upload-btn sm">
                          <FaUpload /> Upload Screenshots
                          <input type="file" accept="image/*" multiple onChange={handleWorkFilesUpload} hidden />
                        </label>
                      </div>
                      <div className="padmin-work-url-adder">
                        <input type="text" value={newWorkUrl} onChange={(e) => setNewWorkUrl(e.target.value)} placeholder="Paste image URL or /image.jpg..." />
                        <input type="text" value={newWorkTitle} onChange={(e) => setNewWorkTitle(e.target.value)} placeholder="Caption" />
                        <button type="button" className="padmin-btn-secondary" onClick={handleAddWorkUrl}>
                          <FaPlus /> Add
                        </button>
                      </div>
                      <div className="padmin-work-thumbs-grid">
                        {formState.workPreviews.map((wp, idx) => (
                          <div key={idx} className="padmin-work-thumb-item">
                            <img src={wp.img} alt={wp.title} onError={(e) => { e.target.src = '/home1.jpeg'; }} />
                            <input
                              type="text"
                              value={wp.title}
                              onChange={(e) => {
                                const updated = [...formState.workPreviews];
                                updated[idx] = { ...updated[idx], title: e.target.value };
                                setFormState((p) => ({ ...p, workPreviews: updated }));
                              }}
                              placeholder="Caption"
                            />
                            <button
                              type="button"
                              className="padmin-remove-thumb"
                              onClick={() =>
                                setFormState((p) => ({
                                  ...p,
                                  workPreviews: p.workPreviews.filter((_, i) => i !== idx),
                                }))
                              }
                              aria-label="Remove screenshot"
                            >
                              <FaTimes />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="padmin-form-section">
                      <h4 className="padmin-sec-heading">5. Case Study Outcome &amp; Review (Optional)</h4>
                      <div className="padmin-two-col">
                        <div className="padmin-field">
                          <label>Results Summary</label>
                          <input type="text" value={formState.results} onChange={(e) => setFormState((p) => ({ ...p, results: e.target.value }))} placeholder="Increased client conversions by 58%." />
                        </div>
                        <div className="padmin-field">
                          <label>Reviewer Name</label>
                          <input type="text" value={formState.reviewAuthor} onChange={(e) => setFormState((p) => ({ ...p, reviewAuthor: e.target.value }))} placeholder="Client Name" />
                        </div>
                      </div>
                      <div className="padmin-field">
                        <label>Client Review Quote</label>
                        <textarea rows={2} value={formState.reviewText} onChange={(e) => setFormState((p) => ({ ...p, reviewText: e.target.value }))} placeholder="Testimonial shown in the Read Reviews drawer..." />
                      </div>
                    </div>

                    <div className="padmin-form-footer">
                      <button type="button" className="padmin-btn-secondary" onClick={() => setTab('list')}>
                        Cancel
                      </button>
                      <button type="submit" className="padmin-btn-primary">
                        <FaCheckCircle /> {formState.id ? 'Save Box Changes' : 'Publish New Box'}
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
