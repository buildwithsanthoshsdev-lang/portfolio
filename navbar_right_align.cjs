const fs = require('fs');

const cssFile = 'src/styles/global.css';
if (fs.existsSync(cssFile)) {
    const cssToAdd = `
/* =========================================================
   NAVBAR RIGHT ALIGNMENT OVERRIDE
   ========================================================= */

/* Desktop Navbar: Push links and contact to the right */
@media (min-width: 1025px) {
    nav#navbar {
        display: flex !important;
        justify-content: flex-end !important; /* Align everything to the right */
    }
    .nav-logo {
        margin-right: auto !important; /* Push logo to the far left */
    }
    .nav-links {
        justify-content: flex-end !important;
        margin-left: 0 !important;
    }
}

/* Mobile Sidebar: Right align text for a unique look */
.sidebar-nav a {
    justify-content: flex-end !important;
    text-align: right !important;
}
.sidebar-nav a .menu-icon {
    order: 2 !important; /* Put icon on the right side of the text */
    margin-left: 15px !important;
    margin-right: 0 !important;
}
.sidebar-section-title, .sidebar-section-count {
    text-align: right !important;
    justify-content: flex-end !important;
}
.sidebar-connect {
    justify-content: flex-end !important;
    text-align: right !important;
}
`;
    fs.appendFileSync(cssFile, "\n" + cssToAdd);
    console.log('Appended Navbar Right Alignment CSS');
}
