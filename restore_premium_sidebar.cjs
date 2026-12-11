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
   ULTRA PREMIUM MOBILE SIDEBAR OVERRIDE (MIDNIGHT GLASS) 
   ========================================================= */

/* Sidebar Container */
.mobile-sidebar {
    background: rgba(10, 15, 25, 0.85) !important;
    backdrop-filter: blur(25px) saturate(180%) !important;
    -webkit-backdrop-filter: blur(25px) saturate(180%) !important;
    border: 1px solid rgba(255, 255, 255, 0.1) !important;
    box-shadow: 0 40px 80px rgba(0, 0, 0, 0.5), inset 0 0 0 1px rgba(255, 255, 255, 0.05) !important;
}

/* Profile Section */
.sidebar-profile-card::after {
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.15), transparent) !important;
}
.sidebar-hero-name {
    color: #ffffff !important;
    text-shadow: 0 2px 10px rgba(255, 255, 255, 0.2) !important;
}
.sidebar-hero-role {
    color: #10b981 !important;
    text-shadow: 0 0 10px rgba(16, 185, 129, 0.4) !important;
}
.sidebar-status-badge {
    background: rgba(16, 185, 129, 0.15) !important;
    border: 1px solid rgba(16, 185, 129, 0.3) !important;
    box-shadow: 0 0 15px rgba(16, 185, 129, 0.2) !important;
    color: #34d399 !important;
}
.sidebar-avatar-ring {
    background: conic-gradient(from 180deg, #10b981, #064E3B, #10b981) !important;
    box-shadow: 0 0 20px rgba(16, 185, 129, 0.3) !important;
}
.sidebar-avatar-ring img {
    border-color: #0f172a !important;
}

/* Nav Section Headers */
.sidebar-section-title {
    color: #94a3b8 !important;
    letter-spacing: 3px !important;
}
.sidebar-section-count {
    background: rgba(255, 255, 255, 0.1) !important;
    color: #e2e8f0 !important;
}

/* Nav Links */
.sidebar-nav a {
    color: #cbd5e1 !important;
    background: transparent !important;
    border: 1px solid transparent !important;
}
.sidebar-nav a .menu-icon {
    background: rgba(255, 255, 255, 0.05) !important;
    color: #94a3b8 !important;
}
.sidebar-nav a:hover {
    background: rgba(255, 255, 255, 0.03) !important;
    border-color: rgba(255, 255, 255, 0.1) !important;
    color: #ffffff !important;
}
.sidebar-nav a:hover .menu-icon {
    background: rgba(255, 255, 255, 0.1) !important;
    color: #ffffff !important;
}
.sidebar-nav a.active {
    background: linear-gradient(135deg, rgba(6, 78, 59, 0.8) 0%, rgba(15, 23, 42, 0.9) 100%) !important;
    border: 1px solid rgba(16, 185, 129, 0.4) !important;
    box-shadow: 0 10px 25px rgba(6, 78, 59, 0.4) !important;
    color: #ffffff !important;
}
.sidebar-nav a.active .menu-icon {
    background: rgba(16, 185, 129, 0.2) !important;
    color: #34d399 !important;
    box-shadow: 0 0 15px rgba(16, 185, 129, 0.3) !important;
}
.sidebar-nav a.active .menu-num {
    color: rgba(255, 255, 255, 0.6) !important;
}

/* Divider */
.sidebar-divider {
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.15), transparent) !important;
}

/* Connect Icons */
.sidebar-connect a {
    color: #cbd5e1 !important;
}
.sidebar-connect a:hover {
    background: rgba(255, 255, 255, 0.05) !important;
    color: #ffffff !important;
}
.sidebar-connect a .connect-icon {
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3) !important;
}

/* Footer Section */
.sidebar-footer-card {
    background: rgba(0, 0, 0, 0.3) !important;
    border: 1px solid rgba(255, 255, 255, 0.1) !important;
}
.sidebar-footer-name {
    color: #ffffff !important;
}
.sidebar-footer-email {
    color: #94a3b8 !important;
}
.sidebar-footer-action {
    background: rgba(255, 255, 255, 0.05) !important;
    color: #cbd5e1 !important;
    border-color: rgba(255, 255, 255, 0.1) !important;
}
.sidebar-footer-action:hover {
    background: #10b981 !important;
    color: #ffffff !important;
    border-color: #10b981 !important;
    box-shadow: 0 0 15px rgba(16, 185, 129, 0.4) !important;
}
`;
    fs.writeFileSync(cssFile, css + "\n" + cssToAdd);
    console.log('Restored Midnight Glass Sidebar Override to global.css');
}
