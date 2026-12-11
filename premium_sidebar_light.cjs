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
   ULTRA PREMIUM MOBILE SIDEBAR OVERRIDE (CLEAN MINIMAL LIGHT) 
   ========================================================= */

/* Sidebar Container */
.mobile-sidebar {
    background: #ffffff !important;
    border: 1px solid rgba(0, 0, 0, 0.05) !important;
    box-shadow: 0 30px 60px rgba(0, 0, 0, 0.08), inset 0 0 0 1px rgba(0, 0, 0, 0.02) !important;
}

/* Profile Section */
.sidebar-profile-card::after {
    background: linear-gradient(90deg, transparent, rgba(0, 0, 0, 0.06), transparent) !important;
}
.sidebar-hero-name {
    color: #111111 !important;
    text-shadow: none !important;
}
.sidebar-hero-role {
    color: #555555 !important;
    font-weight: 700 !important;
    letter-spacing: 2.5px !important;
}
.sidebar-status-badge {
    background: #f8f9fa !important;
    border: 1px solid #e5e7eb !important;
    color: #111111 !important;
    box-shadow: none !important;
}
.sidebar-status-dot {
    background: #111111 !important;
}
.sidebar-avatar-ring {
    background: conic-gradient(from 180deg, #dddddd, #f1f1f1, #dddddd) !important;
    box-shadow: 0 0 15px rgba(0, 0, 0, 0.05) !important;
}
.sidebar-avatar-ring img {
    border-color: #ffffff !important;
}

/* Nav Section Headers */
.sidebar-section-title {
    color: #888888 !important;
    letter-spacing: 3px !important;
}
.sidebar-section-count {
    background: #f1f5f9 !important;
    color: #64748b !important;
}

/* Nav Links */
.sidebar-nav a {
    color: #475569 !important;
    background: transparent !important;
    border: 1px solid transparent !important;
}
.sidebar-nav a .menu-icon {
    background: #f8f9fa !important;
    color: #64748b !important;
}
.sidebar-nav a:hover {
    background: #fdfdfd !important;
    color: #111111 !important;
}
.sidebar-nav a:hover .menu-icon {
    background: #f1f5f9 !important;
    color: #111111 !important;
}
.sidebar-nav a.active {
    background: #111111 !important;
    border: 1px solid #000000 !important;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15) !important;
    color: #ffffff !important;
}
.sidebar-nav a.active .menu-icon {
    background: rgba(255, 255, 255, 0.15) !important;
    color: #ffffff !important;
    box-shadow: none !important;
}
.sidebar-nav a.active .menu-num {
    color: rgba(255, 255, 255, 0.6) !important;
}

/* Divider */
.sidebar-divider {
    background: linear-gradient(90deg, transparent, rgba(0, 0, 0, 0.05), transparent) !important;
}

/* Connect Icons */
.sidebar-connect a {
    color: #475569 !important;
}
.sidebar-connect a:hover {
    background: #fdfdfd !important;
    color: #111111 !important;
}
.sidebar-connect a .connect-icon {
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08) !important;
}

/* Footer Section */
.sidebar-footer-card {
    background: #fdfdfd !important;
    border: 1px solid rgba(0, 0, 0, 0.05) !important;
}
.sidebar-footer-name {
    color: #111111 !important;
}
.sidebar-footer-email {
    color: #64748b !important;
}
.sidebar-footer-action {
    background: #f8f9fa !important;
    color: #64748b !important;
    border-color: rgba(0, 0, 0, 0.05) !important;
}
.sidebar-footer-action:hover {
    background: #111111 !important;
    color: #ffffff !important;
    border-color: #111111 !important;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15) !important;
}
`;
    fs.writeFileSync(cssFile, css + "\n" + cssToAdd);
    console.log('Appended Clean Minimal Light Sidebar Override to global.css');
}
