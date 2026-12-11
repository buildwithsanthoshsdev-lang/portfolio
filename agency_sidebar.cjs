const fs = require('fs');

const cssFile = 'src/styles/global.css';
if (fs.existsSync(cssFile)) {
    let css = fs.readFileSync(cssFile, 'utf8');
    
    // Find the previous override and truncate
    const marker = '/* =========================================================';
    const index = css.indexOf(marker);
    if (index !== -1) {
        css = css.substring(0, index).trimEnd() + '\n';
    }

    const cssToAdd = `
/* =========================================================
   ULTRA PREMIUM MOBILE SIDEBAR OVERRIDE (AGENCY LIGHT)
   ========================================================= */

/* Sidebar Container */
.mobile-sidebar {
    background: rgba(255, 255, 255, 0.96) !important;
    backdrop-filter: blur(20px) !important;
    -webkit-backdrop-filter: blur(20px) !important;
    border: 1px solid rgba(0, 0, 0, 0.04) !important;
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.06), 0 8px 20px rgba(0, 0, 0, 0.04) !important;
}

/* Profile Section */
.sidebar-profile-card::after {
    background: linear-gradient(90deg, transparent, rgba(0, 0, 0, 0.04), transparent) !important;
}
.sidebar-hero-name {
    color: #0f172a !important;
    font-weight: 800 !important;
    letter-spacing: -0.5px !important;
}
.sidebar-hero-role {
    color: #64748b !important;
    font-weight: 700 !important;
    letter-spacing: 2px !important;
    font-size: 10px !important;
}
.sidebar-status-badge {
    background: #f8fafc !important;
    border: 1px solid #e2e8f0 !important;
    color: #334155 !important;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.02) !important;
    border-radius: 30px !important;
    padding: 6px 16px !important;
}
.sidebar-status-dot {
    background: #10b981 !important;
}
.sidebar-avatar-ring {
    background: conic-gradient(from 180deg, #e2e8f0, #ffffff, #e2e8f0) !important;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05) !important;
}
.sidebar-avatar-ring img {
    border-color: #ffffff !important;
    border-width: 4px !important;
}

/* Nav Section Headers */
.sidebar-section-title {
    color: #94a3b8 !important;
    letter-spacing: 2px !important;
    font-weight: 700 !important;
}
.sidebar-section-count {
    background: #f1f5f9 !important;
    color: #64748b !important;
    font-weight: 700 !important;
}

/* Nav Links */
.sidebar-nav a {
    color: #475569 !important;
    background: transparent !important;
    border: 1px solid transparent !important;
    border-radius: 12px !important;
}
.sidebar-nav a .menu-icon {
    background: #f8fafc !important;
    color: #64748b !important;
    border: 1px solid #f1f5f9 !important;
}
.sidebar-nav a:hover {
    background: #f8fafc !important;
    color: #0f172a !important;
}
.sidebar-nav a:hover .menu-icon {
    background: #ffffff !important;
    color: #0f172a !important;
    border-color: #e2e8f0 !important;
}
.sidebar-nav a.active {
    background: #ffffff !important;
    border: 1px solid #e2e8f0 !important;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04) !important;
    color: #0f172a !important;
}
.sidebar-nav a.active .menu-icon {
    background: #10b981 !important;
    color: #ffffff !important;
    border: none !important;
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3) !important;
}
.sidebar-nav a.active .menu-num {
    color: #cbd5e1 !important;
}

/* Divider */
.sidebar-divider {
    background: linear-gradient(90deg, transparent, rgba(0, 0, 0, 0.04), transparent) !important;
}

/* Connect Icons */
.sidebar-connect a {
    color: #475569 !important;
}
.sidebar-connect a:hover {
    background: #f8fafc !important;
    color: #0f172a !important;
}
.sidebar-connect a .connect-icon {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06) !important;
}

/* Footer Section */
.sidebar-footer-card {
    background: #f8fafc !important;
    border: 1px solid #e2e8f0 !important;
    border-radius: 16px !important;
}
.sidebar-footer-name {
    color: #0f172a !important;
}
.sidebar-footer-email {
    color: #64748b !important;
}
.sidebar-footer-action {
    background: #ffffff !important;
    color: #64748b !important;
    border-color: #e2e8f0 !important;
}
.sidebar-footer-action:hover {
    background: #0f172a !important;
    color: #ffffff !important;
    border-color: #0f172a !important;
    box-shadow: 0 4px 12px rgba(15, 23, 42, 0.15) !important;
}
`;
    fs.writeFileSync(cssFile, css + "\n" + cssToAdd);
    console.log('Appended Agency Light Sidebar Override to global.css');
}
